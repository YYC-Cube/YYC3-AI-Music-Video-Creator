# -*- coding: utf-8 -*-
"""
@file backend/app/workers/pipeline.py
@description 生成流水线：音频准备 → 角色锁定 → 画面渲染 → 插帧 → 节拍合成。
@author YYC³ Team <admin@0379.email>
@version 1.0.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief 生成流水线：音频准备 → 角色锁定 → 画面渲染 → 插帧 → 节拍合成。
"""

import json
import os
import subprocess
import uuid
from pathlib import Path

from app.celery_app import celery_app
from app.services.comfyui import ComfyUIClient
from app.services.media import analyze_audio, separate_stems


DATA_ROOT = Path(os.getenv("DATA_ROOT", "./data")).resolve()


def run(command: list[str]) -> None:
    subprocess.run(command, check=True, capture_output=True, text=True)


def create_audio(prompt: str, duration: int, output_path: Path) -> None:
    """Invoke the configured local MusicGen adapter.

    The adapter is intentionally a process boundary so model dependencies can
    live in a dedicated CUDA environment. It must write a WAV to --output.
    """
    run([
        os.getenv("AUDIO_GENERATOR_BIN", "python"),
        os.getenv("AUDIO_GENERATOR_SCRIPT", "scripts/generate_audio.py"),
        "--prompt", prompt,
        "--duration", str(duration),
        "--output", str(output_path),
    ])


def find_asset(kind: str, asset_id: str) -> Path:
    """按严格 UUID 资产 ID 定位上传素材，防止路径穿越。"""
    if kind not in {"audio", "references"}:
        raise FileNotFoundError(f"Unsupported asset kind: {kind}")
    try:
        canonical_id = str(uuid.UUID(str(asset_id)))
    except (ValueError, AttributeError, TypeError) as exc:
        raise FileNotFoundError("Asset ID must be a valid UUID") from exc
    if canonical_id != str(asset_id).lower():
        raise FileNotFoundError("Asset ID must be a canonical lowercase UUID")
    assets_root = (DATA_ROOT / "assets" / kind).resolve()
    asset_dir = (assets_root / canonical_id).resolve()
    if not str(asset_dir).startswith(str(assets_root) + os.sep):
        raise FileNotFoundError("Asset path escapes storage root")
    matches = list(asset_dir.glob("source.*"))
    if len(matches) != 1:
        raise FileNotFoundError(f"Asset {asset_id} was not found")
    return matches[0]


def prepare_audio(request: dict, work_dir: Path, output_path: Path) -> dict:
    if request.get("audio_asset_id"):
        source = find_asset("audio", request["audio_asset_id"])
        run(["ffmpeg", "-y", "-i", str(source), "-ar", "48000", "-ac", "2", str(output_path)])
    else:
        create_audio(request["prompt"], request["duration_seconds"], output_path)
    if request.get("separate_stems"):
        separate_stems(output_path, work_dir / "stems")
    analysis = analyze_audio(output_path)
    (work_dir / "analysis.json").write_text(json.dumps(analysis, indent=2))
    return analysis


def render_visuals(request: dict, work_dir: Path, beat_times: list[float]) -> Path:
    workflow_path = Path(os.getenv("COMFYUI_WORKFLOW", "workflows/animatediff.json"))
    client = ComfyUIClient()
    reference_path = None
    if request.get("character_reference_id"):
        reference_path = find_asset("references", request["character_reference_id"])
    scene_prompt = " | ".join(scene["prompt"] for scene in request.get("scenes", []))
    prompt = scene_prompt or request["visual_prompt"]
    client.generate_with_reference(
        workflow_path,
        f"{prompt}, {request['visual_style']} style, consistent character",
        reference_path,
        request["motion_intensity"],
        str(work_dir / "frames" / "frame"),
    )
    frames_pattern = work_dir / "frames" / "frame_%05d.png"
    silent_video = work_dir / "visuals.mp4"
    fps = 30
    run([
        "ffmpeg", "-y", "-framerate", str(fps), "-i", str(frames_pattern),
        "-c:v", "libx264", "-pix_fmt", "yuv420p", str(silent_video),
    ])
    return silent_video


def interpolate(video_path: Path, output_path: Path) -> Path:
    rife_binary = os.getenv("RIFE_BIN")
    if not rife_binary:
        raise RuntimeError("RIFE_BIN is required for 60fps interpolation")
    run([rife_binary, "-i", str(video_path), "-o", str(output_path), "-f", "60"])
    return output_path


def stitch(audio_path: Path, video_path: Path, output_path: Path, request: dict, beats: list[float]) -> None:
    sizes = {
        ("1080p", "16:9"): "1920:1080", ("1080p", "9:16"): "1080:1920", ("1080p", "1:1"): "1080:1080",
        ("4k", "16:9"): "3840:2160", ("4k", "9:16"): "2160:3840", ("4k", "1:1"): "2160:2160",
    }
    size = sizes[(request["resolution"], request["aspect_ratio"])]
    filters = [f"scale={size}:force_original_aspect_ratio=increase", f"crop={size.replace(':', ':')}"]
    if request.get("beat_sync") and beats:
        pulses = "+".join(f"between(t,{beat:.3f},{beat + 0.08:.3f})" for beat in beats[::4])
        filters.append(f"eq=brightness='0.035*min(1,{pulses})':saturation=1.08")
    run([
        "ffmpeg", "-y", "-i", str(video_path), "-i", str(audio_path),
        "-vf", ",".join(filters), "-c:v", "libx264", "-preset", "slow", "-crf", "17",
        "-c:a", "aac", "-b:a", "320k", "-shortest", "-movflags", "+faststart", str(output_path),
    ])


@celery_app.task(bind=True, name="generate_music_video")
def generate_music_video(self, request: dict) -> dict[str, object]:
    """Sequential local pipeline with progress metadata for API polling."""
    job_id = self.request.id or str(uuid.uuid4())
    work_dir = DATA_ROOT / "jobs" / job_id
    (work_dir / "frames").mkdir(parents=True, exist_ok=True)
    audio_path = work_dir / "audio.wav"
    output_path = work_dir / "final.mp4"

    self.update_state(state="PROGRESS", meta={"progress": 8, "stage": "preparing_audio"})
    analysis = prepare_audio(request, work_dir, audio_path)
    beats = analysis["beat_times"] if request.get("beat_sync", True) else []

    self.update_state(state="PROGRESS", meta={"progress": 38, "stage": "locking_character"})
    video_path = render_visuals(request, work_dir, beats)

    if request.get("interpolate_60fps"):
        self.update_state(state="PROGRESS", meta={"progress": 78, "stage": "interpolating_frames"})
        video_path = interpolate(video_path, work_dir / "visuals_60fps.mp4")

    self.update_state(state="PROGRESS", meta={"progress": 90, "stage": "beat_sync_and_stitch"})
    stitch(audio_path, video_path, output_path, request, beats)

    return {
        "progress": 100,
        "stage": "complete",
        "video_path": str(output_path),
        "beat_count": len(beats),
    }


# --- End of backend/app/workers/pipeline.py | YYC³（YanYuCloudCube™ · 注册商标）---
# YYC³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
