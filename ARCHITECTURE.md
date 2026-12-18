---
file: ARCHITECTURE.md
title: YYC³ 音乐影像 — 架构设计文档
description: 言语云³ 音乐影像本地优先 AI 音乐视频生成平台的系统架构、模块划分、数据流与部署拓扑
author: YYC³ Team <admin@0379.email>
version: 1.0.0
created: 2026-12-18
updated: 2026-12-18
status: published
tags: [架构设计, yyc3-music-video, 本地优先]
category: architecture
language: zh-CN
audience: developer
complexity: intermediate
---

# YYC³ 音乐影像 — 架构设计文档

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 一、架构概述

### 1.1 设计目标

言语云³ 音乐影像（`yyc3-music-video`）是一个**本地优先**的 AI 音乐视频创作平台：用户在浏览器中编排音频与画面参数，由本机 Celery Worker 驱动 ComfyUI 与 FFmpeg 完成渲染，最终导出节拍同步的 MP4。全部算力留在用户自有 GPU 上，无需云端额度。

### 1.2 当前实现（已落地）

仓库当前包含**已运行的 Web 前端**与**已就绪的后端服务层**，二者通过约定的 REST 契约衔接：

```text
yyc3-music-video/
├── src/                              # React 19 + Vite 8 + Tailwind CSS v4 前端
│   ├── main.tsx                      # 入口：挂载 I18nProvider 与 App
│   ├── App.tsx                       # 创作工作台（两步向导 + 实时预览 + 导出弹窗）
│   ├── index.css                     # 设计令牌与全量样式
│   ├── i18n/
│   │   ├── engine.ts                 # @yyc3/i18n-core 引擎装配（默认 zh-CN）
│   │   ├── index.tsx                 # I18nProvider 与 useI18n Hook
│   │   └── locales/{zh-CN,en}.ts     # 双语全维度资源包
│   └── vite-env.d.ts
├── backend/
│   ├── app/
│   │   ├── main.py                   # FastAPI 路由与任务轮询接口
│   │   ├── celery_app.py             # Redis / Celery 配置
│   │   ├── services/
│   │   │   ├── media.py              # 上传落盘、librosa 分析、Demucs 分离边界
│   │   │   └── comfyui.py            # 工作流提交、参考图上传与产物轮询客户端
│   │   └── workers/
│   │       └── pipeline.py            # 音频 → 节拍 → 画面 → FFmpeg 合成
│   ├── requirements.txt
│   └── data/                         # 运行期产物（已 gitignore）
├── public/
│   ├── yyc3-icons/                   # 全端品牌图标（Web/iOS/Android/macOS/tvOS/watchOS/Windows）
│   ├── yyc3-family.png               # 品牌顶图
│   ├── yyc3-dong-music.png           # 音乐项目配图
│   └── site.webmanifest              # PWA 清单
└── docs/                             # YYC³ 标规文档架构
```

### 1.3 生产目标（规划中）

生产部署可将前端 `src/` 替换为 Next.js 14+ App Router 客户端，**API 契约保持不变**：

```text
yyc3-music-video/                     # 生产目标结构
├── src/app/                          # Next.js App Router 客户端
│   ├── api/
│   │   ├── assets/audio/             # BFF 代理（鉴权）
│   │   ├── assets/reference/
│   │   └── generations/
│   ├── projects/[id]/page.tsx
│   ├── studio/page.tsx
│   └── layout.tsx
├── src/components/
│   ├── audio/                        # 音频源选择器、波形编辑器（WaveSurfer）
│   ├── generation/                   # 角色参考、场景时间轴、画面控制
│   ├── export/export-modal.tsx
│   └── ui/                           # 共享无障碍基础组件
├── src/stores/generation-store.ts    # Zustand
├── src/lib/{api,upload}.ts
├── backend/app/
│   ├── api/{assets,generations,projects}.py
│   ├── db/{models,session}.py        # Async SQLAlchemy / PostgreSQL
│   └── services/storage.py           # 文件系统 / MinIO 适配器
├── workflows/                        # ComfyUI 工作流 JSON
├── scripts/generate_audio.py         # MusicGen / Stable Audio 适配器
├── infra/{docker-compose.yml,nginx.conf}
└── .env.example
```

## 二、API 契约

| 方法 | 路径 | 说明 |
| ---- | ---- | ---- |
| `GET` | `/health` | 健康检查，返回 `{status, engine}` |
| `POST` | `/assets/audio` | 上传 MP3/WAV/FLAC（≤100MB），返回 BPM、时长、节拍与瞬态时间戳、能量包络 |
| `POST` | `/assets/character-reference` | 上传 JPEG/PNG/WebP（≤20MB），返回素材元数据 |
| `POST` | `/generations` | 提交生成任务，返回 `{job_id, status}` |
| `GET` | `/generations/{job_id}` | 查询 Celery 状态、阶段、百分比与产物元数据 |

音频上传采用**流式落盘**而非内存缓冲，避免大文件撑爆 API 进程内存。

## 三、Worker 流水线

`generate_music_video` 每次占用一个 GPU 槽位，串行执行五个阶段：

| 阶段 | 进度 | 动作 |
| ---- | ---- | ---- |
| `preparing_audio` | 8% | 转码上传曲目或调用 MusicGen/Stable Audio；librosa 分析 BPM/onsets/RMS；可选 Demucs 人声分离 |
| `locking_character` | 38% | 上传参考图至 ComfyUI，补丁工作流的 IP-Adapter / InstantID / ControlNet 节点 |
| 渲染画面 | 38→78% | 合并定时场景描述与风格、运动强度，运行 AnimateDiff 或 SVD |
| `interpolating_frames` | 78% | 可选：调用 RIFE 生成 60fps 插帧版本 |
| `beat_sync_and_stitch` | 90% | FFmpeg 叠加节拍色彩脉冲、裁切缩放至目标比例、封装 320kbps AAC 与 fast-start MP4 |

ComfyUI 节点 ID 全部可通过环境变量配置（`COMFY_PROMPT_NODE`、`COMFY_REFERENCE_NODE`、`COMFY_MOTION_NODE`、`COMFY_OUTPUT_NODE`），导出工作流无需改动 Python 代码。

## 四、存储与扩展

本地文件系统为默认存储后端，无需云账号。生产环境的 `storage.py` 边界应暴露 `put`、`open`、`exists` 与签名下载方法，通过 `STORAGE_BACKEND` 在文件系统与自托管 MinIO 之间切换。PostgreSQL 仅保存项目与历史等逻辑记录，大体积二进制留在对象存储。Redis 属可抛弃的队列与结果基础设施。

## 五、运行方式

在 PostgreSQL、Redis、ComfyUI、FFmpeg 与音频适配器就绪后，从 `backend/` 启动：

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
celery -A app.celery_app.celery_app worker --loglevel=info --concurrency=1
```

Worker 并发通常应保持每 GPU 一个任务。API 应限制在可信网络内，或在对外暴露前补充鉴权；本地产物路径必须通过授权下载路由分发，不可在公网部署中直接返回。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| 1.0.0 | 2026-12-18 | 按 YYC³ 标规重写：统一品牌与项目命名，区分「当前实现」与「生产目标」，补全 API 契约表与流水线阶段表 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
