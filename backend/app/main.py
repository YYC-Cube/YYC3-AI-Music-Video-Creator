# -*- coding: utf-8 -*-
"""
@file backend/app/main.py
@description YYC³ 音乐影像本地生成 API 入口：上传音频/角色参考、提交生成任务、查询进度。
@author YYC³ Team <admin@0379.email>
@version 1.0.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief YYC³ 音乐影像本地生成 API 入口：上传音频/角色参考、提交生成任务、查询进度。
"""

import os
from pathlib import Path

from celery.result import AsyncResult
from fastapi import FastAPI, File, HTTPException, UploadFile
from pydantic import BaseModel, Field, model_validator
from starlette.concurrency import run_in_threadpool

from app.celery_app import celery_app
from app.services.media import (
    ALLOWED_AUDIO,
    ALLOWED_IMAGES,
    MAX_AUDIO_BYTES,
    MAX_IMAGE_BYTES,
    analyze_audio,
    new_asset_id,
    save_upload,
    write_metadata,
)
from app.workers.pipeline import generate_music_video


app = FastAPI(
    title="YYC³ Music Video Creator Local API",
    description="言语云³ 音乐影像本地生成 API — 音频分析、角色参考与节拍同步视频渲染。",
    version="1.0.0",
)
DATA_ROOT = Path(os.getenv("DATA_ROOT", "./data")).resolve()


class Scene(BaseModel):
    start_seconds: float = Field(ge=0)
    end_seconds: float = Field(gt=0)
    prompt: str = Field(min_length=3, max_length=1000)


class GenerationRequest(BaseModel):
    prompt: str | None = Field(default=None, max_length=1000)
    audio_asset_id: str | None = None
    character_reference_id: str | None = None
    genre: str = "Electronic"
    mood: str = "Dreamy"
    duration_seconds: int = Field(default=90, ge=15, le=240)
    visual_prompt: str
    visual_style: str = "Cinematic"
    motion_intensity: float = Field(default=0.6, ge=0, le=1)
    beat_sync: bool = True
    separate_stems: bool = False
    scenes: list[Scene] = Field(default_factory=list)
    resolution: str = Field(default="1080p", pattern="^(1080p|4k)$")
    aspect_ratio: str = Field(default="16:9", pattern="^(16:9|9:16|1:1)$")
    interpolate_60fps: bool = False

    @model_validator(mode="after")
    def validate_audio_source(self):
        if not self.prompt and not self.audio_asset_id:
            raise ValueError("Provide a prompt or audio_asset_id")
        return self


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "engine": "local"}


@app.post("/assets/audio", status_code=201)
async def upload_audio(file: UploadFile = File(...)) -> dict:
    asset_id = new_asset_id()
    directory = DATA_ROOT / "assets" / "audio" / asset_id
    try:
        path = await save_upload(file, directory, ALLOWED_AUDIO, MAX_AUDIO_BYTES)
        analysis = await run_in_threadpool(analyze_audio, path)
        metadata = {"asset_id": asset_id, "kind": "audio", "filename": file.filename, **analysis}
        write_metadata(directory, metadata)
        return metadata
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error
    except Exception as error:
        raise HTTPException(status_code=422, detail=f"Audio analysis failed: {error}") from error


@app.post("/assets/character-reference", status_code=201)
async def upload_character_reference(file: UploadFile = File(...)) -> dict:
    asset_id = new_asset_id()
    directory = DATA_ROOT / "assets" / "references" / asset_id
    try:
        path = await save_upload(file, directory, ALLOWED_IMAGES, MAX_IMAGE_BYTES)
        metadata = {
            "asset_id": asset_id,
            "kind": "character_reference",
            "filename": file.filename,
            "media_type": file.content_type,
            "path": str(path),
        }
        write_metadata(directory, metadata)
        return metadata
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error


@app.post("/generations", status_code=202)
def create_generation(request: GenerationRequest) -> dict[str, str]:
    task = generate_music_video.delay(request.model_dump())
    return {"job_id": task.id, "status": "queued"}


@app.get("/generations/{job_id}")
def generation_status(job_id: str) -> dict:
    task = AsyncResult(job_id, app=celery_app)
    response = {"job_id": job_id, "status": task.state.lower()}
    if task.info and isinstance(task.info, dict):
        response.update(task.info)
    if task.successful():
        response["result"] = task.result
    return response


# --- End of backend/app/main.py | YYC³（YanYuCloudCube™ · 注册商标）---
# 言语云³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
