# -*- coding: utf-8 -*-
"""
@file backend/app/celery_app.py
@description Celery 应用装配：Redis 队列与结果后端配置。
@author YYC³ Team <admin@0379.email>
@version 1.0.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend]

copyright YanYuCloudCube Team
license MIT

@brief Celery 应用装配：Redis 队列与结果后端配置。
"""

import os

from celery import Celery


celery_app = Celery(
    "yyc3_music_video",
    broker=os.getenv("REDIS_URL", "redis://localhost:6379/0"),
    backend=os.getenv("REDIS_URL", "redis://localhost:6379/0"),
    include=["app.workers.pipeline"],
)

celery_app.conf.update(
    task_track_started=True,
    task_time_limit=60 * 60,
    result_expires=60 * 60 * 24,
    worker_prefetch_multiplier=1,
)


# --- End of backend/app/celery_app.py | YYC³（YanYuCloudCube™ · 注册商标）---
# YYC³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
