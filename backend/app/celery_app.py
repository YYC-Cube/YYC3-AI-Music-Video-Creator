import os

from celery import Celery


celery_app = Celery(
    "flo_studio",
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
