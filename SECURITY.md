# 安全政策（Security Policy）

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

## 支持版本

| 版本 | 状态 | 接收安全修复 |
| ---- | ---- | ------------ |
| `1.0.x` | 当前主版本 | 是 |
| `< 1.0` | 历史版本 | 否 |

本项目目前处于早期阶段，仅维护 `main` 分支的最新版本。

## 报告漏洞

**请勿通过公开 Issue 报告安全漏洞。** 公开 Issue 会让漏洞细节对所有人可见，从而给用户带来风险。

请通过以下渠道私下报告：

- 邮箱：`admin@0379.email`
- 加密通信：可使用 PGP 公钥加密后发送（公钥见仓库 `SECURITY.md` 同目录或通过邮箱索取）

报告时请尽可能包含：

1. 漏洞类型与影响范围
2. 复现步骤或最小复现示例
3. 受影响的文件、组件或端点
4. 已知可能受影响的版本
5. 任何缓解措施或绕过方法的说明

## 响应承诺

| 阶段 | 目标时限 |
| ---- | -------- |
| 确认收到报告 | 3 个工作日 |
| 初步评估与定级 | 7 个工作日 |
| 修复方案发布 | 评估后 14 个工作日 |
| 公开披露 | 修复发布后 30 天 |

我们会在处理过程中保持沟通，若延期会主动说明原因。

## 已知安全边界

本项目定位为**本地优先**工具，后端 API 默认设计为在可信网络中运行。当前已知的安全缺口如下，均已在文档中记录：

| 编号 | 缺口 | 风险 | 建议 |
| ---- | ---- | ---- | ---- |
| GAP-01 | API 无鉴权 | 中 | 对外暴露前增加鉴权中间件或置于反向代理之后 |
| GAP-02 | `GET /generations/{job_id}` 返回本地绝对路径 | 中 | 生产环境改为授权下载路由 |
| GAP-03 | `POST /assets/audio` 允许 100MB 上传 | 低 | 已在流式落盘与体积上限处收敛，建议增加速率限制 |
| GAP-04 | Celery 结果保留 1 小时 | 低 | 确认合规要求后调整 `result_expires` |

已实现的安全措施包括：上传扩展名白名单校验、体积上限校验、流式落盘避免内存缓冲、超限时清理临时目录、Pydantic 字段范围约束、`model_validator` 强制音频来源必填、CI 阶段的 `pip-audit --strict` 漏洞门禁。

## 供应链安全

本项目的依赖安全由以下机制保障：

- `backend/requirements.txt` 全部锁定精确版本
- CI 的 `backend` job 执行 `pip-audit -r backend/requirements.txt --strict`，存在高危漏洞即阻断合并
- Dependabot 监控 npm、pip 与 GitHub Actions 三类依赖
- 前端依赖使用 `pnpm-lock.yaml` 锁定，并通过 `pnpm install --frozen-lockfile` 安装

## 致谢

感谢负责任地报告漏洞的每一位研究者。确认修复后，我们会在致谢列表中记录你的贡献（除非你希望匿名）。
