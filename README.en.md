<div align="center">

<img src="./public/yyc3-family.png" alt="YYC³ Family Banner" />

# YYC³ Music Studio

**An AI music video studio powered by your own GPU**

English | [简体中文](./README.md)

</div>

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## Badge System

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square&logo=opensourceinitiative&logoColor=white" alt="MIT License" /></a>
  <a href="https://github.com/YYC-Cube/YYC3-AI-Music-Video-Creator/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/YYC-Cube/YYC3-AI-Music-Video-Creator/ci.yml?branch=main&style=flat-square&label=CI" alt="CI Status" /></a>
  <a href="https://github.com/YYC-Cube/YYC3-AI-Music-Video-Creator/actions"><img src="https://img.shields.io/github/actions/workflow/status/YYC-Cube/YYC3-AI-Music-Video-Creator/ci.yml?branch=main&style=flat-square&label=Build&logo=githubactions&logoColor=white" alt="Build Status" /></a>
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=20232a" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=646cff" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=06b6d4" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Python-3.11-3776ab?style=flat-square&logo=python&logoColor=3776ab" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi&logoColor=009688" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Celery-5.4-3776ab?style=flat-square&logo=celery&logoColor=3776ab" alt="Celery" />
</p>

<p align="center">
  <a href="./CONTRIBUTING.md"><img src="https://img.shields.io/badge/Contributing-Welcome-ff69b4?style=flat-square&logo=github&logoColor=white" alt="Contributing" /></a>
  <a href="./CODE_OF_CONDUCT.md"><img src="https://img.shields.io/badge/Code%20of%20Conduct-Contributor%20Covenant-blue?style=flat-square&logo=opencollective&logoColor=white" alt="Code of Conduct" /></a>
  <a href="./SECURITY.md"><img src="https://img.shields.io/badge/Security-Policy-critical?style=flat-square&logo=ossec&logoColor=white" alt="Security Policy" /></a>
  <a href="./docs/00-YYC3-项目总览-目录索引/0001-YYC3-项目总览-文档架构导航.md"><img src="https://img.shields.io/badge/Docs-YYC3%20Standard-9a70ff?style=flat-square&logo=readthedocs&logoColor=8b5cf6" alt="Documentation" /></a>
  <img src="https://img.shields.io/badge/Language-zh--CN%20%7C%20en-brightgreen?style=flat-square&logo=googletranslate&logoColor=white" alt="Languages" />
  <img src="https://img.shields.io/badge/i18n-@yyc3/i18n--core-3.6.1-blueviolet?style=flat-square&logo=translate&logoColor=white" alt="i18n" />
  <img src="https://img.shields.io/badge/license-MIT-success?style=flat-square&logo=npm&logoColor=white" alt="npm license" />
  <img src="https://img.shields.io/badge/pnpm-10.34.3-F9AD00?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/local--first-privacy-73e7aa?style=flat-square&logo=shield&logoColor=white" alt="Local First" />
  <img src="https://img.shields.io/badge/GPU-ComfyUI-9a70ff?style=flat-square&logo=github&logoColor=white" alt="ComfyUI" />
  <img src="https://img.shields.io/badge/render-4K%20%2F%2060fps-9a70ff?style=flat-square&logo=4k&logoColor=white" alt="4K 60fps" />
  <img src="https://img.shields.io/badge/beat--sync-FFmpeg-007272?style=flat-square&logo=ffmpeg&logoColor=white" alt="FFmpeg" />
  <img src="https://img.shields.io/badge/tests-27%20passed-brightgreen?style=flat-square&logo=vitest&logoColor=white" alt="27 Tests Passed" />
  <img src="https://img.shields.io/badge/coverage-93%25%20stmts-brightgreen?style=flat-square&logo=vitest&logoColor=white" alt="93% Statements Coverage" />
  <img src="https://img.shields.io/badge/audit-pip--audit--strict-success?style=flat-square&logo=snyk&logoColor=white" alt="pip-audit" />
</p>

> Badge data provenance: CI / Build reflect the `main` branch workflow status (latest run `50261151327` concluded `success` with all 4 jobs passing); the `audit` badge maps to the `pip-audit -r backend/requirements.txt --strict` gate in the CI `backend` job, currently reporting `No known vulnerabilities found` with all 7 Dependabot alerts resolved (state `fixed`); the `tests` badge maps to the current CI gate set (typecheck, format check, production build, bilingual key parity, documentation metadata and link validation, dependency audit, Python syntax compile). Coverage reflects the CI `vitest run --coverage` evidence (2026-12-18: 27 tests, 93.1% statements, 95% lines).**

---

## Core Philosophy

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 1. Introduction

YYC³ Music Studio (`yyc3-music-video`) is a **local-first** AI music video creation platform. You arrange audio and visual parameters in the browser; a local Celery worker drives ComfyUI and FFmpeg to render, and finally exports a beat-synced MP4. All compute stays on your own GPU — no cloud credits, no asset upload, no content-review queue.

**Key capabilities**: prompt-driven or uploaded-track soundtrack generation, precise beat analysis with librosa, cross-scene character consistency locking, AnimateDiff / SVD visual rendering, optional RIFE 60fps interpolation, beat-synced color pulses, three aspect ratios (16:9 / 9:16 / 1:1) and 1080p / 4K output.

<div align="center">
  <img src="./public/yyc3-dong-music.png" alt="YYC³ Music Studio — creation workspace" width="1804" />
</div>

## 2. Architecture Visualization

### 2.1 System Architecture

```mermaid
graph TB
    subgraph FE["Frontend · React 19 + Vite 8"]
        UI["Creation Studio<br/>App.tsx two-step wizard"]
        I18N["i18n Layer<br/>@yyc3/i18n-core<br/>zh-CN default · en"]
        CSS["Design Tokens<br/>index.css"]
        UI --> I18N
        UI --> CSS
    end

    subgraph API["API Layer · FastAPI"]
        H["GET /health"]
        A["POST /assets/audio"]
        R["POST /assets/character-reference"]
        G["POST /generations"]
        S["GET /generations/{job_id}"]
    end

    subgraph Q["Queue · Celery + Redis"]
        T["generate_music_video"]
    end

    subgraph GPU["Local Rendering · GPU"]
        AUD["Audio Adapter<br/>MusicGen / Stable Audio"]
        CMP["ComfyUI<br/>AnimateDiff / SVD<br/>IP-Adapter / InstantID"]
        FF["FFmpeg<br/>Beat sync + mux"]
    end

    I18N --> API
    UI --> API
    API --> Q
    Q --> AUD
    Q --> CMP
    Q --> FF
    FF --> OUT["final.mp4<br/>H.264 + AAC 320k"]

    style FE fill:#1a1423,stroke:#9a70ff,color:#f4f2f8
    style API fill:#14121a,stroke:#7050a5,color:#f4f2f8
    style Q fill:#14121a,stroke:#7050a5,color:#f4f2f8
    style GPU fill:#100f14,stroke:#73e7aa,color:#f4f2f8
    style OUT fill:#1d1629,stroke:#b99aff,color:#f4f2f8
```

### 2.2 Generation Pipeline

```mermaid
graph LR
    A["① Audio Prep<br/>8%"] --> B["② Character Lock<br/>38%"]
    B --> C["③ Visual Render<br/>38-78%"]
    C --> D["④ Interpolation<br/>78%"]
    D --> E["⑤ Beat Sync & Stitch<br/>90%"]
    E --> F["Complete<br/>100%"]

    A -.->|Transcode / MusicGen<br/>librosa beat analysis<br/>Demucs separation| B
    B -.->|Upload reference<br/>Patch IP-Adapter node| C
    C -.->|Merge scenes<br/>Style + motion strength| D
    D -.->|RIFE 60fps<br/>optional| E
    E -.->|Color pulses<br/>Crop & scale<br/>AAC mux| F

    style A fill:#1a1423,stroke:#9a70ff,color:#f4f2f8
    style F fill:#1d1629,stroke:#73e7aa,color:#f4f2f8
```

### 2.3 Project Structure

```text
yyc3-music-video/
├── src/                          # Frontend application
│   ├── main.tsx                  # Entry: mounts I18nProvider
│   ├── App.tsx                   # Creation studio main component
│   ├── index.css                 # Design tokens and full stylesheet
│   ├── i18n/
│   │   ├── engine.ts             # i18n engine wiring (default zh-CN)
│   │   ├── index.tsx             # I18nProvider and useI18n
│   │   └── locales/{zh-CN,en}.ts # Bilingual bundles (124 keys each)
│   └── vite-env.d.ts
├── backend/
│   ├── app/
│   │   ├── main.py               # FastAPI routes and polling endpoint
│   │   ├── celery_app.py         # Redis / Celery configuration
│   │   ├── services/
│   │   │   ├── media.py          # Upload persistence, audio analysis, stem separation
│   │   │   └── comfyui.py        # ComfyUI workflow client
│   │   └── workers/pipeline.py   # Five-stage generation pipeline
│   ├── requirements.txt          # Python dependencies (exact pins)
│   └── data/                     # Runtime artifacts (gitignored)
├── public/
│   ├── yyc3-icons/               # Brand icons for all platforms (7 platforms)
│   ├── yyc3-family.png           # Brand banner
│   ├── yyc3-dong-music.png       # Product screenshot
│   └── site.webmanifest          # PWA manifest
├── scripts/                      # CI validation scripts
│   ├── check-i18n-parity.mjs     # Bilingual key parity
│   └── check-docs-frontmatter.mjs # Documentation metadata validation
├── .github/workflows/ci.yml      # Continuous integration pipeline
├── docs/                         # YYC³ standard documentation architecture
└── ARCHITECTURE.md               # Architecture design document
```

### 2.4 Module Dependencies

```mermaid
graph TD
    MAIN["main.tsx"] --> PROV["i18n/index.tsx<br/>I18nProvider"]
    PROV --> ENG["i18n/engine.ts<br/>i18nEngine"]
    PROV --> APP["App.tsx"]
    ENG --> CORE["@yyc3/i18n-core<br/>/browser subpath"]
    APP --> ICONS["Inline SVG icon set"]
    CORE --> L10N["locales/zh-CN.ts"]
    CORE --> L11N["locales/en.ts"]

    style ENG fill:#1a1423,stroke:#9a70ff,color:#f4f2f8
    style CORE fill:#100f14,stroke:#73e7aa,color:#f4f2f8
```

## 3. Quick Start

### 3.1 Frontend

```bash
# Requirements: Node.js 22+, pnpm 10.34.3+
pnpm install
pnpm dev          # Dev server, default http://localhost:8443
pnpm build        # Typecheck + production build
pnpm preview      # Preview the production build
```

### 3.2 Backend (optional, for the full render chain)

```bash
# Requirements: Python 3.11+, Redis, FFmpeg, ComfyUI
cd backend
pip install -r requirements.txt

# Terminal 1: API
uvicorn app.main:app --host 0.0.0.0 --port 8000

# Terminal 2: GPU worker (one task per GPU)
celery -A app.celery_app.celery_app worker --loglevel=info --concurrency=1
```

### 3.3 Smoke Check

```bash
curl http://localhost:8000/health
# {"status":"ok","engine":"local"}
```

Full guide: [Quick Start](./docs/03-YYC3-开发-实施阶段/0301-YYC3-开发-快速开始.md).

## 4. Common Commands

| Command | Description |
| ------- | ----------- |
| `pnpm dev` | Start the dev server (port from `PORT`, default 8443) |
| `pnpm build` | TypeScript typecheck + Vite production build |
| `pnpm preview` | Preview the production build locally |
| `pnpm typecheck` | Run `tsc --noEmit` only |
| `pnpm format` | Format the code with oxfmt |
| `pnpm format:check` | Verify code formatting (CI gate) |
| `pnpm test` / `pnpm test:coverage` | Run unit and component tests / with coverage |
| `node --experimental-strip-types scripts/check-i18n-parity.mjs` | Verify bilingual bundle key parity |
| `node scripts/check-docs-frontmatter.mjs` | Verify documentation header/footer compliance |

## 5. Internationalization Design

The project uses YYC³'s own language infrastructure [`@yyc3/i18n-core`](https://www.npmjs.com/package/@yyc3/i18n-core) for **full-dimension bilingual coverage**.

| Dimension | Detail |
| --------- | ------ |
| Locales | Chinese (`zh-CN`) and English (`en`), 124 keys each with identical key sets |
| Default locale | **Chinese (`zh-CN`)** — the engine declares `locale` explicitly, so browser-language probing never overrides it |
| Switching | Top-bar locale switcher; updates `<html lang>` and `dir` attributes |
| Key paths | Dot-separated, e.g. `audio.heading`, `visuals.beatSyncedHint` |
| Parameter interpolation | Brace placeholders, e.g. `t("hardware.gpuUsage", { percent: "38" })` |
| Missing keys | Warned in development and fall back to the key name; CI blocks untranslated additions |
| Bundling | Imported from the `@yyc3/i18n-core/browser` subpath to avoid Node built-in externalization and redundant locale chunks |

```typescript
// Usage inside components
import { useI18n } from "@/i18n";

function Example() {
  const { t, locale, setLocale } = useI18n();
  return <button onClick={() => setLocale("en")}>{t("nav.create")}</button>;
}
```

## 6. Documentation Map

| Document | Description |
| -------- | ----------- |
| [Documentation Architecture](./docs/00-YYC3-项目总览-目录索引/0001-YYC3-项目总览-文档架构导航.md) | Documentation index and reading paths |
| [Industry Benchmark Analysis](./docs/00-YYC3-项目总览-目录索引/0004-YYC3-项目总览-行业对标分析.md) | Competitor teardown and positioning |
| [Production Loop and Roadmap](./docs/00-YYC3-项目总览-目录索引/0005-YYC3-项目总览-生产闭环与演进路线.md) | Loop status and four-phase evolution |
| [Architecture Design](./ARCHITECTURE.md) | System architecture, API contract, worker pipeline |
| [Quick Start](./docs/03-YYC3-开发-实施阶段/0301-YYC3-开发-快速开始.md) | Environment setup and launch guide |
| [Environment Configuration](./docs/03-YYC3-开发-实施阶段/0302-YYC3-开发-环境配置.md) | Environment variables, ComfyUI integration, GPU requirements |
| [Project Structure and Conventions](./docs/03-YYC3-开发-实施阶段/0303-YYC3-开发-项目结构与开发规范.md) | Directory tree, naming rules, i18n integration guide |
| [FAQ and Debugging](./docs/03-YYC3-开发-实施阶段/0304-YYC3-开发-常见问题与调试.md) | FAQ and troubleshooting handbook |
| [Test Strategy and Report](./docs/04-YYC3-测试-审核阶段/0401-YYC3-测试-测试策略.md) | Test layers, CI gates, boundary cases |
| [Deployment and Operations](./docs/05-YYC3-部署-文档闭环/0501-YYC3-部署-部署运维.md) | Deployment topology, release rollback, monitoring probes |
| [Security Policy](./docs/07-YYC3-合规-安全保障/0701-YYC3-合规-安全政策.md) | Trust boundaries, supply chain security, incident response |

## 7. Continuous Integration

`.github/workflows/ci.yml` runs four jobs on pushes to `main`, pull requests targeting `main`, and manual dispatch:

| Job | Checks |
| --- | ------ |
| `frontend` | Dependency install, typecheck, format check, production build, artifact upload |
| `backend` | `pip-audit --strict` vulnerability gate, Python syntax compile |
| `i18n` | Chinese/English bundle key-set parity |
| `docs` | Front matter and header/footer compliance for all project documents |

## 8. Contributing

Issues and pull requests are welcome. Please read the [Contributing Guide](./CONTRIBUTING.md) and [Code of Conduct](./CODE_OF_CONDUCT.md) first.

Make sure these commands pass before submitting:

```bash
pnpm typecheck && pnpm format:check && pnpm test && pnpm build
node --experimental-strip-types scripts/check-i18n-parity.mjs
node scripts/check-docs-frontmatter.mjs
```

## 9. License

Released under the [MIT License](./LICENSE).

Copyright © 2026 YanYuCloudCube™ (YYC³). Please report security issues privately — see the [Security Policy](./SECURITY.md).

---

## Changelog

| Version | Date | Change | Author |
| ------- | ---- | ------ | ------ |
| 1.0.0 | 2026-12-18 | Initial release: unified project naming, YYC³ i18n-core bilingual integration, all-platform icon replacement, CI pipeline, community health files and developer documentation | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
