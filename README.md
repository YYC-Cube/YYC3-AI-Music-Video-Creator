<div align="center">

<img src="./public/yyc3-family.png" alt="YYC³ Family Banner" />

# YYC³ 音乐影像

**本地算力驱动的 AI 音乐视频创作台**

**简体中文** | [English](./README.en.md)

</div>

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 徽章体系
[![Coverage](https://img.shields.io/badge/coverage-95%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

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

> 徽章数据口径：CI / Build 取自 `main` 分支工作流状态（最近一次运行 `50261151327` 结论为 success，4 个作业全部通过）；`audit` 徽章对应 CI `backend` 作业的 `pip-audit -r backend/requirements.txt --strict` 门禁，当前输出 `No known vulnerabilities found`，7 个 Dependabot 告警已全部关闭（状态 `fixed`）；`tests` 徽章对应当前 CI 门禁集合（类型检查、格式校验、生产构建、双语键一致性、文档元数据与链接校验、依赖漏洞审计、Python 语法编译），**覆盖率取自 CI `vitest run --coverage` 实证（2026-12-18，27 用例、语句 93.1%、行 95%）。**

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 一、项目简介

YYC³ 音乐影像（`yyc3-music-video`）是一个**本地优先**的 AI 音乐视频创作平台。你在浏览器中编排音频与画面参数，由本机 Celery Worker 驱动 ComfyUI 与 FFmpeg 完成渲染，最终导出节拍同步的 MP4。全部算力留在自有 GPU 上，无需云端额度、不上传素材、无内容审核排队。

**核心能力**：提示词或上传曲目生成配乐、librosa 精确节拍分析、角色参考图跨场景一致性锁定、AnimateDiff / SVD 画面渲染、可选 RIFE 60fps 插帧、节拍同步色彩脉冲、16:9 / 9:16 / 1:1 三种比例与 1080p / 4K 输出。

<div align="center">
  <img src="./public/yyc3-dong-music.png" alt="YYC³ 音乐影像 — 创作工作台" width="1804" />
</div>

## 二、架构可视化

### 2.1 系统架构

```mermaid
graph TB
    subgraph FE["前端 · React 19 + Vite 8"]
        UI["创作工作台<br/>App.tsx 两步向导"]
        I18N["国际化层<br/>@yyc3/i18n-core<br/>zh-CN 默认 · en"]
        CSS["设计令牌<br/>index.css"]
        UI --> I18N
        UI --> CSS
    end

    subgraph API["API 层 · FastAPI"]
        H["GET /health"]
        A["POST /assets/audio"]
        R["POST /assets/character-reference"]
        G["POST /generations"]
        S["GET /generations/{job_id}"]
    end

    subgraph Q["队列 · Celery + Redis"]
        T["generate_music_video"]
    end

    subgraph GPU["本地渲染 · GPU"]
        AUD["音频适配器<br/>MusicGen / Stable Audio"]
        CMP["ComfyUI<br/>AnimateDiff / SVD<br/>IP-Adapter / InstantID"]
        FF["FFmpeg<br/>节拍同步 + 封装"]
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

### 2.2 生成流水线

```mermaid
graph LR
    A["① 音频准备<br/>8%"] --> B["② 角色锁定<br/>38%"]
    B --> C["③ 画面渲染<br/>38-78%"]
    C --> D["④ 插帧<br/>78%"]
    D --> E["⑤ 节拍合成<br/>90%"]
    E --> F["完成<br/>100%"]

    A -.->|转码 / MusicGen<br/>librosa 节拍分析<br/>Demucs 分离| B
    B -.->|上传参考图<br/>补丁 IP-Adapter 节点| C
    C -.->|场景合并<br/>风格 + 运动强度| D
    D -.->|RIFE 60fps<br/>可选| E
    E -.->|色彩脉冲<br/>裁切缩放<br/>AAC 封装| F

    style A fill:#1a1423,stroke:#9a70ff,color:#f4f2f8
    style F fill:#1d1629,stroke:#73e7aa,color:#f4f2f8
```

### 2.3 目录结构

```text
yyc3-music-video/
├── src/                          # 前端应用
│   ├── main.tsx                  # 入口：挂载 I18nProvider
│   ├── App.tsx                   # 创作工作台主组件
│   ├── index.css                 # 设计令牌与全量样式
│   ├── i18n/
│   │   ├── engine.ts             # i18n 引擎装配（默认 zh-CN）
│   │   ├── index.tsx             # I18nProvider 与 useI18n
│   │   └── locales/{zh-CN,en}.ts # 双语资源包（各 124 键）
│   └── vite-env.d.ts
├── backend/
│   ├── app/
│   │   ├── main.py               # FastAPI 路由与轮询接口
│   │   ├── celery_app.py         # Redis / Celery 配置
│   │   ├── services/
│   │   │   ├── media.py          # 上传落盘、音频分析、人声分离
│   │   │   └── comfyui.py        # ComfyUI 工作流客户端
│   │   └── workers/pipeline.py   # 五阶段生成流水线
│   ├── requirements.txt          # Python 依赖（精确锁定）
│   └── data/                     # 运行期产物（gitignored）
├── public/
│   ├── yyc3-icons/               # 全端品牌图标（7 平台）
│   ├── yyc3-family.png           # 品牌顶图
│   ├── yyc3-dong-music.png       # 产品配图
│   └── site.webmanifest          # PWA 清单
├── scripts/                      # CI 校验脚本
│   ├── check-i18n-parity.mjs     # 双语键一致性
│   └── check-docs-frontmatter.mjs # 文档元数据校验
├── .github/workflows/ci.yml      # 持续集成流水线
├── docs/                         # YYC³ 标规文档架构
└── ARCHITECTURE.md               # 架构设计文档
```

### 2.4 模块依赖

```mermaid
graph TD
    MAIN["main.tsx"] --> PROV["i18n/index.tsx<br/>I18nProvider"]
    PROV --> ENG["i18n/engine.ts<br/>i18nEngine"]
    PROV --> APP["App.tsx"]
    ENG --> CORE["@yyc3/i18n-core<br/>/browser 子路径"]
    APP --> ICONS["内联 SVG 图标集"]
    CORE --> L10N["locales/zh-CN.ts"]
    CORE --> L11N["locales/en.ts"]

    style ENG fill:#1a1423,stroke:#9a70ff,color:#f4f2f8
    style CORE fill:#100f14,stroke:#73e7aa,color:#f4f2f8
```

## 三、快速开始

### 3.1 前端

```bash
# 环境要求：Node.js 22+、pnpm 10.34.3+
pnpm install
pnpm dev          # 开发服务器，默认 http://localhost:8443
pnpm build        # 类型检查 + 生产构建
pnpm preview      # 预览构建产物
```

### 3.2 后端（可选，完整渲染链路）

```bash
# 环境要求：Python 3.11+、Redis、FFmpeg、ComfyUI
cd backend
pip install -r requirements.txt

# 终端 1：启动 API
uvicorn app.main:app --host 0.0.0.0 --port 8000

# 终端 2：启动 GPU Worker（每 GPU 一个任务）
celery -A app.celery_app.celery_app worker --loglevel=info --concurrency=1
```

### 3.3 冒烟验证

```bash
curl http://localhost:8000/health
# {"status":"ok","engine":"local"}
```

完整指引见 [快速开始文档](./docs/03-YYC3-开发-实施阶段/0301-YYC3-开发-快速开始.md)。

## 四、常用命令

| 命令 | 说明 |
| ---- | ---- |
| `pnpm dev` | 启动开发服务器（端口由 `PORT` 决定，默认 8443） |
| `pnpm build` | TypeScript 类型检查 + Vite 生产构建 |
| `pnpm preview` | 本地预览构建产物 |
| `pnpm typecheck` | 仅执行 `tsc --noEmit` |
| `pnpm format` | 使用 oxfmt 格式化代码 |
| `pnpm format:check` | 校验代码格式（CI 门禁） |
| `pnpm test` / `pnpm test:coverage` | 运行单元与组件测试 / 含覆盖率 |
| `node --experimental-strip-types scripts/check-i18n-parity.mjs` | 校验双语语言包键一致性 |
| `node scripts/check-docs-frontmatter.mjs` | 校验文档标头标尾合规性 |

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 六、文档导航

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-music-video/README.md) · [架构说明](./docs/yyc3-music-video/yyc3-music-video-架构说明.md) · [快速开始与构建测试](./docs/yyc3-music-video/yyc3-music-video-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-music-video/yyc3-music-video-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| ---- | ---- |
| [文档架构导航](./docs/00-YYC3-项目总览-目录索引/0001-YYC3-项目总览-文档架构导航.md) | 文档体系总索引与阅读路径 |
| [行业对标分析](./docs/00-YYC3-项目总览-目录索引/0004-YYC3-项目总览-行业对标分析.md) | 竞品技术拆解与定位评估 |
| [生产闭环与演进路线](./docs/00-YYC3-项目总览-目录索引/0005-YYC3-项目总览-生产闭环与演进路线.md) | 闭环现状与四阶段演进路线 |
| [架构设计文档](./ARCHITECTURE.md) | 系统架构、API 契约、Worker 流水线 |
| [快速开始](./docs/03-YYC3-开发-实施阶段/0301-YYC3-开发-快速开始.md) | 环境准备与启动指引 |
| [环境配置](./docs/03-YYC3-开发-实施阶段/0302-YYC3-开发-环境配置.md) | 环境变量、ComfyUI 集成、GPU 要求 |
| [项目结构与开发规范](./docs/03-YYC3-开发-实施阶段/0303-YYC3-开发-项目结构与开发规范.md) | 目录树、命名约定、i18n 接入规范 |
| [常见问题与调试](./docs/03-YYC3-开发-实施阶段/0304-YYC3-开发-常见问题与调试.md) | FAQ 与排障手册 |
| [测试策略与测试报告](./docs/04-YYC3-测试-审核阶段/0401-YYC3-测试-测试策略.md) | 测试分层、CI 门禁、边界用例 |
| [部署运维](./docs/05-YYC3-部署-文档闭环/0501-YYC3-部署-部署运维.md) | 部署拓扑、发布回滚、监控探针 |
| [安全政策](./docs/07-YYC3-合规-安全保障/0701-YYC3-合规-安全政策.md) | 信任边界、供应链安全、漏洞响应 |

## 七、持续集成

`.github/workflows/ci.yml` 在 `push` 至 `main`、向 `main` 发起 PR 以及手动触发时执行四个作业：

| 作业 | 检查内容 |
| ---- | -------- |
| `frontend` | 依赖安装、类型检查、格式校验、生产构建、产物归档 |
| `backend` | `pip-audit --strict` 漏洞门禁、Python 语法编译 |
| `i18n` | 中英文语言包键集合一致性 |
| `docs` | 全部项目文档的 front matter 与标头标尾合规性 |

## 八、贡献指南

欢迎提交 Issue 与 Pull Request。贡献前请阅读 [贡献指南](./CONTRIBUTING.md) 与 [行为准则](./CODE_OF_CONDUCT.md)。

提交前请确保以下命令全部通过：

```bash
pnpm typecheck && pnpm format:check && pnpm test && pnpm build
node --experimental-strip-types scripts/check-i18n-parity.mjs
node scripts/check-docs-frontmatter.mjs
```

## 九、许可证

本项目采用 [MIT 许可证](./LICENSE)。

版权 © 2026 YanYuCloudCube™（YYC³）。安全问题请私下报告，参见 [安全政策](./SECURITY.md)。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| 1.0.0 | 2026-12-18 | 初始版本：统一项目命名、接入 YYC³ i18n-core 双语体系、全端图标替换、建立 CI 流水线、补全社区健康文件与开发者文档 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
