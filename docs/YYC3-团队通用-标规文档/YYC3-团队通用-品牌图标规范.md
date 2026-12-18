---
file: YYC3-团队通用-品牌图标规范.md
title: YYC³ 团队品牌图标规范 — 全端图标 · PWA · 桌面端
description: YYC³ 全端品牌图标资产目录、尺寸矩阵、引用方式、生成脚本与验收清单
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [standard, brand, icon, asset]
category: policy
language: zh-CN
audience: developers,designers
complexity: basic
---

# YYC³ 团队品牌图标规范 — 全端图标 · PWA · 桌面端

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

## 一、目的与适用范围

本规范统一 YYC³ Family 全端品牌图标的存放位置、尺寸矩阵、命名、引用与验收要求，替代早期 `yanyu-cloud-logo.md`（「言语云」独立 logo 命名）方案。适用于 Web / PWA / Android / iOS / macOS / watchOS / tvOS / Windows 全部端形态。

强制约定：

1. 全端品牌图标统一存放于各仓库 `public/yyc3-icons/`，**禁止新增独立 logo 目录或 logo 文件名**（如 `logo.png`、`yanyu-cloud-logo.png`）
2. 正文品牌统一写作 `YYC³`；目录、文件名、代码标识使用 ASCII `yyc3-*`
3. 不再生成、引用或分发旧版「言语云」独立 logo 文件；既有项目按本规范迁移
4. README 顶图固定使用 `public/yyc3-family.png`，保持原尺寸展示（不强制指定宽度）

## 二、目录结构

```text
public/
├── yyc3-family.png                     # README 顶图 / 品牌全家福（1800×450，原尺寸展示）
├── manifest.webmanifest                # PWA 清单（引用 web 图标 192 / 512）
└── yyc3-icons/
    ├── web/                            # 16 / 32 / 48 / 64 / 128 / 180 / 192 / 256 / 512
    ├── android/                        # mipmap ldpi–xxxhdpi、playstore-icon
    ├── ios/AppIcon.appiconset/         # 20–1024 多倍图 + Contents.json
    ├── macos/AppIcon.iconset/          # 16–512（@2x）
    ├── watchos/AppIcon.appiconset/     # 24–1024
    ├── tvos/AppIcon.brandassets/       # 图标与 TopShelf 横幅
    └── windows/                        # 16 / 32 / 48 / 64 / 128 / 256
```

## 三、Web 与 PWA 尺寸矩阵

| 用途 | 尺寸 | 文件路径 | 接入位置 |
| ---- | ---- | ---- | ---- |
| 浏览器标签小图标 | 16×16 | `public/yyc3-icons/web/favicon-16.png` | `index.html` `<link rel="icon">` |
| 浏览器标签 / 书签 | 32×32 | `public/yyc3-icons/web/favicon-32.png` | `index.html` `<link rel="icon">` |
| 收藏夹 / 桌面快捷方式 | 48×48 | `public/yyc3-icons/web/favicon-48.png` | `index.html` `<link rel="icon">` |
| 页面头部品牌标识 | 64×64 | `public/yyc3-icons/web/favicon-64.png` | 组件 `publicAsset('yyc3-icons/web/favicon-64.png')` |
| 网页大图标 / 书签 | 128×128 | `public/yyc3-icons/web/favicon-128.png` | 按需引用 |
| iOS 主屏图标 | 180×180 | `public/yyc3-icons/web/favicon-180.png` | `index.html` `apple-touch-icon` |
| PWA 常规图标 | 192×192 | `public/yyc3-icons/web/favicon-192.png` | `manifest.webmanifest` |
| 桌面大图 / 启动页 | 256×256 | `public/yyc3-icons/web/favicon-256.png` | 按需引用 |
| PWA 启动图标 / 商店素材 | 512×512 | `public/yyc3-icons/web/favicon-512.png` | `manifest.webmanifest`（`any maskable`） |

## 四、全端尺寸清单

| 平台 | 目录 | 关键尺寸 | 备注 |
| ---- | ---- | ---- | ---- |
| Android | `public/yyc3-icons/android/` | mipmap ldpi / mdpi / hdpi / xhdpi / xxhdpi / xxxhdpi | 另含 `playstore-icon.png` |
| iOS | `public/yyc3-icons/ios/AppIcon.appiconset/` | 20 / 29 / 40 / 60 / 76 / 83.5 / 1024（含 @2x/@3x 与 iPad 变体） | 通过 `Contents.json` 配置 |
| macOS | `public/yyc3-icons/macos/AppIcon.iconset/` | 16 / 32 / 128 / 256 / 512（含 @2x） | 可用 `iconutil` 打包 `.icns` |
| watchOS | `public/yyc3-icons/watchos/AppIcon.appiconset/` | 24 / 27.5 / 29 / 33 / 40 / 43.5 / 50 / 98 / 108 / 1024（@2x） | 圆形表盘裁切安全区 |
| tvOS | `public/yyc3-icons/tvos/AppIcon.brandassets/` | 400×240 / 800×480 / 1280×768 / 2560×1536 + TopShelf 1920×720 / 3840×1440 | 分层与横幅素材 |
| Windows | `public/yyc3-icons/windows/` | 16 / 32 / 48 / 64 / 128 / 256 | 可打包 `.ico` |
| README | `public/yyc3-family.png` | 1800×450 | 原尺寸展示，不写 `width` / `height` |

## 五、HTML 与 PWA 接入

`index.html` 标准接入片段：

```html
<link rel="icon" type="image/png" sizes="16x16" href="/yyc3-icons/web/favicon-16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/yyc3-icons/web/favicon-32.png" />
<link rel="icon" type="image/png" sizes="48x48" href="/yyc3-icons/web/favicon-48.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/yyc3-icons/web/favicon-180.png" />
<link rel="manifest" href="/manifest.webmanifest" />
```

`public/manifest.webmanifest` 关键字段：

```json
{
  "name": "YYC³ SaaS Website Builder Dashboard",
  "short_name": "YYC³ Builder",
  "lang": "zh-CN",
  "display": "standalone",
  "background_color": "#0D0F17",
  "theme_color": "#0D0F17",
  "icons": [
    { "src": "/yyc3-icons/web/favicon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/yyc3-icons/web/favicon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ]
}
```

组件内引用必须使用 Vite base 兼容路径，禁止硬编码根路径：

```ts
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
```

## 六、图标批量生成脚本（从品牌母版导出）

母版图标由品牌团队统一提供（透明底 PNG 1024×1024，不落入业务仓库的新 logo 路径）。如需重新导出 Web 全尺寸，可在项目根目录临时执行以下脚本，输出到 `public/yyc3-icons/web/`：

```javascript
// file: scripts/export-yyc3-web-icons.mjs（按需临时执行，不长期提交）
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const sizes = [16, 32, 48, 64, 128, 180, 192, 256, 512];
const source = 'yyc3-brand-master-1024.png'; // 品牌母版，仅本地使用
const outDir = 'public/yyc3-icons/web';

await fs.mkdir(outDir, { recursive: true });
for (const size of sizes) {
  await sharp(source)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, `favicon-${size}.png`));
  console.log(`generated favicon-${size}.png`);
}
```

注意事项：

- 输出命名必须为 `favicon-{size}.png`，与 `index.html`、`manifest.webmanifest` 引用保持一致
- 透明底、等比缩放、不裁切；小尺寸（16/32）须人工确认轮廓可辨识
- 生成后须更新 macOS `.icns`（`iconutil`）与 Windows `.ico` 的平台产物（如涉及桌面端发布）
- 不得在仓库提交用于生成的母版图到独立 `logo` 目录；母版资产由品牌仓统一管理

## 七、验收清单

| 编号 | 检查项 | 通过标准 |
| ---- | ---- | ---- |
| I-01 | 目录结构 | `public/yyc3-icons/{web,android,ios,macos,watchos,tvos,windows}` 存在且无独立 `logo` 文件 |
| I-02 | 尺寸完整 | Web 9 个尺寸齐全；`file public/yyc3-icons/web/favicon-*.png` 尺寸与命名一致 |
| I-03 | HTML 接入 | `index.html` 含 16 / 32 / 48 favicon、180 apple-touch-icon、manifest 链接 |
| I-04 | PWA | `manifest.webmanifest` 可访问且 192 / 512 图标返回 200 |
| I-05 | 组件引用 | 头部品牌图使用 `publicAsset('yyc3-icons/web/favicon-64.png')`，子路径部署不 404 |
| I-06 | 品牌写法 | 正文与 `alt` 使用 `YYC³`；路径与文件名使用 `yyc3-` |
| I-07 | README 顶图 | 引用 `public/yyc3-family.png` 且未强制指定宽度 |
| I-08 | 旧资产清理 | 仓库内无 `yanyu-cloud-logo`、`logo.png`、「言语云」独立 logo 引用 |

## 八、禁止事项

1. 禁止新增任何独立 logo 文件或目录（包括临时测试 logo）
2. 禁止在界面中使用 emoji 替代品牌图标或功能图标（功能图标统一使用 lucide-react）
3. 禁止将母版 PSD / AI 源文件或未压缩大图提交到业务仓库
4. 禁止绕过 `publicAsset()` 在组件内硬编码绝对路径（除非项目无子路径部署需求且已在文档说明）

## 九、关联文档

- [YYC³ 团队通用-标头标尾](./YYC3-团队通用-标头标尾.md)
- [YYC³ 团队通用-命名规范](./YYC3-团队通用-命名规范.md)
- [YYC³ 团队通用-多端适配](./YYC3-团队通用-多端适配.md)
- [YYC³ 团队通用-开发标准](./YYC3-团队通用-开发标准.md)

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-12-18 | 由旧版 `yanyu-cloud-logo.md` 升级而来：统一为 YYC³ 品牌图标规范，补齐标头标尾、全端尺寸矩阵、PWA 接入、生成脚本与验收清单 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
