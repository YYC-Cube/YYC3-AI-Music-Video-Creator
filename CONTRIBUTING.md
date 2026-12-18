# 贡献指南（Contributing Guide）

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

欢迎参与 **YYC³ 音乐影像（`yyc3-music-video`）**。本项目遵循 YYC³「五高五标五化五维」核心理念，以开源级标准接受社区贡献。

贡献本项目即表示你同意遵守本指南与[行为准则](./CODE_OF_CONDUCT.md)。

## 贡献类型

| 类型 | 说明 | 适合人群 |
| ---- | ---- | -------- |
| 缺陷报告 | 复现并描述不符合预期的行为 | 所有人 |
| 功能建议 | 提出新的能力或改进方向 | 所有人 |
| 文档修订 | 修正错别字、补充示例、完善说明 | 所有人 |
| 缺陷修复 | 提交 Pull Request 修复已知问题 | 开发者 |
| 功能实现 | 提交 Pull Request 实现新能力 | 开发者 |
| 国际化 | 补充或校准语言包条目 | 多语言使用者 |

## 快速开始

```bash
# 1. Fork 仓库后克隆你的副本
git clone https://github.com/<your-username>/yyc3-music-video.git
cd yyc3-music-video

# 2. 安装前端依赖
pnpm install

# 3. 创建分支
git checkout -b feat/your-feature

# 4. 本地校验（提交前必须全部通过）
pnpm typecheck
pnpm format:check
pnpm build

# 5. 提交并推送
git commit -m "feat(ui): 新增xxx能力"
git push origin feat/your-feature
```

## 分支与提交规范

**分支命名**：`<type>/<short-description>`，`type` 取值如下。

| type | 用途 |
| ---- | ---- |
| `feat` | 新功能 |
| `fix` | 缺陷修复 |
| `docs` | 文档变更 |
| `refactor` | 重构，不改变外部行为 |
| `perf` | 性能优化 |
| `test` | 测试补充 |
| `ci` | 流水线与配置 |
| `chore` | 构建、依赖等杂项 |

**提交信息**：采用 Conventional Commits 规范，格式为 `<type>(<scope>): <subject>`。示例：`feat(i18n): 支持 zh-TW 语言包`、`fix(pipeline): 修复节拍时间戳越界`。

提交信息使用中文或英文均可，但须清晰描述变更意图与影响范围。

## 代码规范

### 前端

- 组件文件使用 `PascalCase.tsx`，Hook、工具与类型使用 `camelCase.ts`
- 样式使用 Tailwind CSS v4 工具类；全局样式与设计令牌集中在 `src/index.css`
- 类型定义使用 `interface` 或 `type`，禁止使用 `any`
- 提交前执行 `pnpm format` 让代码符合 oxfmt 标准风格
- **新增任何界面文案，必须同时在 `src/i18n/locales/zh-CN.ts` 与 `src/i18n/locales/en.ts` 中添加同名键**，否则 CI 的双语一致性校验会失败
- 文案通过 `useI18n()` 返回的 `t()` 调用，禁止在组件中硬编码可见文本

### 后端

- 遵循 PEP 8，类型注解使用现代写法（`str | None`）
- 每个新增源文件须包含 YYC³ 标头与标尾（参见 `docs/03-YYC3-开发-实施阶段/0303-YYC3-开发-项目结构与开发规范.md`）
- 外部调用一律设置超时；文件上传须校验扩展名白名单与体积上限
- 敏感信息使用环境变量注入，禁止硬编码

### 依赖变更

- 升级依赖前须确认其在 CI 目标 Python 版本（3.11）与 Node 版本（22）下可安装
- 依赖升级需通过 `pip-audit -r backend/requirements.txt --strict` 漏洞门禁

## 提交前自检清单

```bash
pnpm typecheck                          # TypeScript 类型检查
pnpm format:check                       # 格式校验
pnpm build                              # 生产构建
node --experimental-strip-types scripts/check-i18n-parity.mjs   # 双语键一致性
node scripts/check-docs-frontmatter.mjs                        # 文档元数据
python -m compileall -q backend/app                            # Python 语法
```

## Pull Request 要求

1. PR 标题遵循 Conventional Commits
2. PR 描述说明变更动机、实现方式与验证手段
3. 关联对应 Issue（如有）
4. 上述自检清单全部通过
5. 涉及界面变更时，在 PR 中附上中文与英文两种语种的界面截图
6. 涉及视觉改动时，说明是否影响既有设计令牌

## 代码审查

所有 PR 均需维护者审查。审查关注点包括：功能正确性、与 API 契约的一致性、i18n 覆盖完整性、安全边界、性能影响、文档同步。审查意见以建设性为原则；如对意见有异议，请说明理由并给出替代方案。

## 报告漏洞

**请勿通过公开 Issue 报告安全漏洞**。请按 [安全政策](./SECURITY.md) 中的渠道私下提交。

## 行为准则

参与即表示同意遵守[行为准则](./CODE_OF_CONDUCT.md)。违反准则的报告请发送至 `admin@0379.email`。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| 1.0.0 | 2026-12-18 | 初始版本 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
