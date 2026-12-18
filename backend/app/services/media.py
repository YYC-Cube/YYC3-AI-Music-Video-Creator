# -*- coding: utf-8 -*-
"""
@file backend/app/services/media.py
@description 媒体服务：上传落盘、音频节拍分析与人声分离边界。
@author YYC³ Team <admin@0379.email>
@version 1.0.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief 媒体服务：上传落盘、音频节拍分析与人声分离边界。
"""

import json
import shutil
import subprocess
import uuid
from pathlib import Path

import librosa
import numpy as np
from fastapi import UploadFile


ALLOWED_AUDIO = {".mp3", ".wav", ".flac"}
ALLOWED_IMAGES = {".jpg", ".jpeg", ".png", ".webp"}
MAX_AUDIO_BYTES = 100 * 1024 * 1024
MAX_IMAGE_BYTES = 20 * 1024 * 1024


async def save_upload(upload: UploadFile, directory: Path, allowed: set[str], limit: int) -> Path:
    extension = Path(upload.filename or "").suffix.lower()
    if extension not in allowed:
        raise ValueError(f"Unsupported file type: {extension or 'unknown'}")
    directory.mkdir(parents=True, exist_ok=False)
    destination = directory / f"source{extension}"
    written = 0
    with destination.open("wb") as output:
        while chunk := await upload.read(1024 * 1024):
            written += len(chunk)
            if written > limit:
                output.close()
                shutil.rmtree(directory, ignore_errors=True)
                raise ValueError(f"Upload exceeds {limit // 1024 // 1024}MB")
            output.write(chunk)
    return destination


def analyze_audio(audio_path: Path) -> dict[str, object]:
    waveform, sample_rate = librosa.load(audio_path, sr=None, mono=True)
    tempo, beat_frames = librosa.beat.beat_track(y=waveform, sr=sample_rate)
    onset_frames = librosa.onset.onset_detect(y=waveform, sr=sample_rate, backtrack=True)
    rms = librosa.feature.rms(y=waveform)[0]
    duration = librosa.get_duration(y=waveform, sr=sample_rate)
    return {
        "duration_seconds": round(float(duration), 3),
        "bpm": round(float(np.asarray(tempo).item()), 2),
        "beat_times": librosa.frames_to_time(beat_frames, sr=sample_rate).round(3).tolist(),
        "transient_times": librosa.frames_to_time(onset_frames, sr=sample_rate).round(3).tolist(),
        "energy_envelope": rms[:: max(1, len(rms) // 256)].round(5).tolist(),
        "sample_rate": sample_rate,
    }


def separate_stems(audio_path: Path, output_directory: Path) -> None:
    subprocess.run(
        ["python", "-m", "demucs", "--two-stems=vocals", "-o", str(output_directory), str(audio_path)],
        check=True,
        capture_output=True,
        text=True,
    )


def new_asset_id() -> str:
    return str(uuid.uuid4())


def write_metadata(directory: Path, metadata: dict) -> None:
    (directory / "metadata.json").write_text(json.dumps(metadata, indent=2))


# --- End of backend/app/services/media.py | YYC³（YanYuCloudCube™ · 注册商标）---
# 言语云³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
