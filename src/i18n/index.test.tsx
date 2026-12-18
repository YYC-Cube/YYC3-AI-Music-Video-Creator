// @vitest-environment jsdom
/**
 * React 国际化集成层测试
 *
 * @file src/i18n/index.test.tsx
 * @description 覆盖 I18nProvider 与 useI18n 的渲染、切换与错误边界
 * @author YYC³ Team <admin@0379.email>
 * @version 1.1.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, i18n, react, test]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief React 国际化集成层测试
 */

import { act, cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { DEFAULT_LOCALE, setLocale } from "./engine"
import { I18nProvider, useI18n } from "./index"

function Probe() {
  const { t, locale, setLocale: change } = useI18n()
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="label">{t("nav.create")}</span>
      <button type="button" onClick={() => change("en")}>
        switch
      </button>
    </div>
  )
}

describe("I18nProvider 与 useI18n", () => {
  beforeEach(async () => {
    await setLocale(DEFAULT_LOCALE)
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it("默认渲染中文文案", () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId("locale").textContent).toBe("zh-CN")
    expect(screen.getByTestId("label").textContent).toBe("创作")
  })

  it("切换语种后实时更新渲染", async () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    await act(async () => {
      screen.getByRole("button", { name: "switch" }).click()
    })
    expect((await screen.findByTestId("locale")).textContent).toBe("en")
    expect(screen.getByTestId("label").textContent).toBe("Create")
  })

  it("语种切换同步 <html lang> 属性", async () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    expect(document.documentElement.getAttribute("lang")).toBe("zh-CN")
    await act(async () => {
      screen.getByRole("button", { name: "switch" }).click()
    })
    expect(document.documentElement.getAttribute("lang")).toBe("en")
    expect(document.documentElement.getAttribute("dir")).toBe("ltr")
  })

  it("Provider 缺失时 useI18n 抛出明确错误", () => {
    // 抑制 React 错误边界日志
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<Probe />)).toThrow(/I18nProvider/)
    errorSpy.mockRestore()
  })
})
