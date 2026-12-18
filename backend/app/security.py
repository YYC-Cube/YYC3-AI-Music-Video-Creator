# -*- coding: utf-8 -*-
"""
@file backend/app/security.py
@description YYC³ 音乐影像 API 安全层：API Key 鉴权与滑动窗口限流。
@author YYC³ Team <admin@0379.email>
@version 1.1.0
@created 2026-12-18
@updated 2026-12-18
@status active
@tags [yyc3-music-video, backend, security]

copyright YanYuCloudCube Team
license MIT

@brief YYC³ 音乐影像 API 安全层：API Key 鉴权与滑动窗口限流。
"""

import os
import secrets
import time
from collections import defaultdict, deque


def get_api_key() -> str | None:
    """读取服务端 API Key；未配置时返回 None 表示本地开放模式。"""
    return os.getenv("YYC3_API_KEY") or None


def is_api_key_enforced() -> bool:
    return get_api_key() is not None


def verify_api_key(provided: str | None) -> bool:
    """常数时间比对请求侧凭据与服务端密钥，防止时序攻击。"""
    expected = get_api_key()
    if expected is None:
        return True
    if not provided:
        return False
    return secrets.compare_digest(provided, expected)


class SlidingWindowRateLimiter:
    """按客户端标识的内存滑动窗口限流器（单进程语义，适配本地单机部署）。"""

    def __init__(self, limit: int, window_seconds: float = 60.0) -> None:
        self.limit = limit
        self.window_seconds = window_seconds
        self._hits: dict[str, deque[float]] = defaultdict(deque)

    def allow(self, key: str) -> bool:
        now = time.monotonic()
        hits = self._hits[key]
        while hits and now - hits[0] > self.window_seconds:
            hits.popleft()
        if len(hits) >= self.limit:
            return False
        hits.append(now)
        return True


def get_rate_limit() -> int:
    """每分钟每客户端允许的写操作次数，可通过 RATE_LIMIT_PER_MINUTE 配置。"""
    raw = os.getenv("RATE_LIMIT_PER_MINUTE", "30")
    try:
        return max(1, int(raw))
    except ValueError:
        return 30


def get_allowed_origins() -> list[str]:
    """CORS 白名单，逗号分隔；默认为空表示仅同源访问。"""
    raw = os.getenv("ALLOWED_ORIGINS", "")
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


# --- End of backend/app/security.py | YYC³（YanYuCloudCube™ · 注册商标）---
# YYC³ | 言启象限 | 语枢未来
# Words Initiate Quadrants, Language Serves as Core for Future
# (c) 2026 YanYuCloudCube™（YYC³）· admin@0379.email
