# -*- coding: utf-8 -*-
"""
@file backend/app/main.py
@description YYC³ 音乐影像本地生成 API 入口：上传音频/角色参考、提交生成任务、查询进度与授权下载成片。
@author YYC³ Team <admin@0379.email>
@version 1.1.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief YYC³ 音乐影像本地生成 API 入口：上传音频/角色参考、提交生成任务、查询进度与授权下载成片。
"""

import os
from pathlib import Path

from celery.result import AsyncResult
from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field, model_validator
from starlette.concurrency import run_in_threadpool

from app.celery_app import celery_app
from app.security import (
    SlidingWindowRateLimiter,
    get_allowed_origins,
    get_rate_limit,
    is_api_key_enforced,
    verify_api_key,
)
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
    description="YYC³ 音乐影像本地生成 API — 音频分析、角色参考与节拍同步视频渲染。",
    version="1.1.0",
)
DATA_ROOT = Path(os.getenv("DATA_ROOT", "./data")).resolve()

# 鉴权开放路径：健康探针与自文档端点保持公开，其余端点在配置 YYC3_API_KEY 后强制鉴权
PUBLIC_PATHS = {"/health", "/openapi.json", "/docs", "/redoc", "/docs/oauth2-redirect"}
# 限流覆盖的写操作路径前缀
RATE_LIMITED_PREFIXES = ("/assets/", "/generations")

rate_limiter = SlidingWindowRateLimiter(limit=get_rate_limit())


@app.middleware("http")
async def api_key_guard(request: Request, call_next):
    """API Key 鉴权：支持 X-API-Key 请求头或 ?key= 查询参数（供成片直链下载）。"""
    if is_api_key_enforced() and request.method != "OPTIONS" and request.url.path not in PUBLIC_PATHS:
        provided = request.headers.get("x-api-key") or request.query_params.get("key")
        if not verify_api_key(provided):
            return JSONResponse({"detail": "Invalid or missing API key"}, status_code=401)
    return await call_next(request)


@app.middleware("http")
async def write_rate_limit(request: Request, call_next):
    """上传与任务提交接口的滑动窗口限流，防止大文件与任务风暴占满 GPU 队列。"""
    path = request.url.path
    if request.method in {"POST", "PUT", "PATCH"} and path.startswith(RATE_LIMITED_PREFIXES):
        client = request.client.host if request.client else "anonymous"
        if not rate_limiter.allow(client):
            return JSONResponse(
                {"detail": "Rate limit exceeded, retry later"}, status_code=429
            )
    return await call_next(request)


# CORS 白名单：默认空即仅同源；配置 ALLOWED_ORIGINS 后按声明放行
_allowed_origins = get_allowed_origins()
if _allowed_origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=_allowed_origins,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["Content-Disposition"],
    )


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
    """查询任务状态；成功响应剥离本地绝对路径，仅暴露授权下载入口。

    队列后端（Redis）不可达时返回 503 而非 500，客户端可据此提示「后端队列未就绪」。
    """
    task = AsyncResult(job_id, app=celery_app)
    try:
        state = task.state.lower()
    except Exception as error:
        raise HTTPException(
            status_code=503, detail=f"Task backend unavailable: {type(error).__name__}"
        ) from error
    response: dict = {"job_id": job_id, "status": state}
    if task.info and isinstance(task.info, dict):
        response.update(task.info)
    if task.successful():
        result = dict(task.result) if isinstance(task.result, dict) else {}
        result.pop("video_path", None)
        response["result"] = result
        response["has_video"] = True
        response["download_url"] = f"/generations/{job_id}/download"
    return response


@app.get("/generations/{job_id}/download")
def download_generation(job_id: str):
    """授权下载渲染成片；仅当任务成功且产物存在时可用。"""
    task = AsyncResult(job_id, app=celery_app)
    try:
        task_state = task.state
        finished = task.successful()
        result = task.result if isinstance(task.result, dict) else {}
    except Exception as error:
        raise HTTPException(
            status_code=503, detail=f"Task backend unavailable: {type(error).__name__}"
        ) from error
    if not finished:
        raise HTTPException(
            status_code=409, detail=f"Generation is not finished (state: {task_state.lower()})"
        )
    video_path = result.get("video_path")
    if not video_path or not Path(video_path).is_file():
        raise HTTPException(status_code=404, detail="Rendered video is not available")
    return FileResponse(
        video_path,
        media_type="video/mp4",
        filename=f"yyc3-music-video-{job_id}.mp4",
    )


# --- End of backend/app/main.py | YYC³（YanYuCloudCube™ · 注册商标）---
# YYC³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
