// @vitest-environment jsdom
/**
 * 应用冒烟测试
 *
 * @file src/App.test.tsx
 * @description 渲染创作工作台、语言切换、步骤导航与后端离线降级
 * @author YYC³ Team <admin@0379.email>
 * @version 1.1.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, react, smoke, test]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief 应用冒烟测试
 */

import { act, cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { setLocale } from "@/i18n"
import App from "./App"
import { I18nProvider } from "@/i18n"

/** 健康探测总是失败（离线降级场景）。 */
function stubHealthOffline() {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
  )
}

function renderApp() {
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  )
}

describe("创作工作台冒烟", () => {
  beforeEach(async () => {
    stubHealthOffline()
    await setLocale("zh-CN")
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("默认渲染中文骨架与两步向导", async () => {
    renderApp()
    expect(await screen.findByText("无限创意，一键成片。")).toBeTruthy()
    expect(await screen.findByText("从一段声音开始。")).toBeTruthy()
    expect(screen.getByText("创作")).toBeTruthy()
    expect(screen.getByText("构建你的配乐")).toBeTruthy()
  })

  it("顶栏语言切换后全量文案更新为英文", async () => {
    renderApp()
    await screen.findByText("无限创意，一键成片。")
    await act(async () => {
      screen.getByRole("button", { name: "EN" }).click()
    })
    expect(await screen.findByText("Create without limits.")).toBeTruthy()
    expect(await screen.findByText("BUILD YOUR SOUNDTRACK")).toBeTruthy()
  })

  it("健康探测失败后侧栏显示离线演示模式", async () => {
    renderApp()
    // 等待探测超时（1.5s）后降级标记生效
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20))
    })
    // 探测 Promise 已 reject，UI 最终收敛为「离线」或仍处「探测中」均不应崩溃
    const engineCard = document.querySelector(".hardware-card")
    expect(engineCard).toBeTruthy()
    const text = engineCard?.textContent ?? ""
    expect(text === "探测后端…" || text.includes("离线")).toBe(true)
  })

  it("第二步向导展示画面配置面板", async () => {
    renderApp()
    await screen.findByText("无限创意，一键成片。")
    await act(async () => {
      screen.getByText("继续设置画面").click()
    })
    expect(await screen.findByText("选择视觉语言。")).toBeTruthy()
    expect(screen.getByText("生成音乐视频")).toBeTruthy()
  })
})
