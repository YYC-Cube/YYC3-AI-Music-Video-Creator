// @vitest-environment jsdom
/**
 * i18n 引擎层单元测试
 *
 * @file src/i18n/engine.test.ts
 * @description 覆盖键解析、参数插值、缺失键回退、语种切换与订阅通知
 * @author YYC³ Team <admin@0379.email>
 * @version 1.1.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, i18n, test]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief i18n 引擎层单元测试
 */

import { beforeEach, describe, expect, it, vi } from "vitest"

import {
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  getLocale,
  i18nEngine,
  setLocale,
  translate,
} from "./engine"

describe("YYC³ i18n 引擎", () => {
  beforeEach(async () => {
    // 每个用例回到默认语种（中文）
    await setLocale(DEFAULT_LOCALE)
  })

  it("默认语种为 zh-CN", () => {
    expect(DEFAULT_LOCALE).toBe("zh-CN")
    expect(getLocale()).toBe("zh-CN")
  })

  it("默认语种下解析中文文案", () => {
    expect(translate("nav.create")).toBe("创作")
    expect(translate("audio.heading")).toBe("从一段声音开始。")
  })

  it("嵌套键可正确解析", () => {
    expect(translate("audio.analysis.bpm")).toBe("BPM")
    expect(translate("preview.videoReady")).toBe("视频已就绪")
  })

  it("花括号占位符插值正确", () => {
    expect(translate("hardware.gpuUsage", { percent: "42" })).toBe("42% 占用")
  })

  it("缺失键回退为键名且不抛错", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    expect(translate("no.such.key")).toBe("no.such.key")
    expect(translate).not.toThrow()
    warn.mockRestore()
  })

  it("切换到英文后返回英文文案", async () => {
    await setLocale("en")
    expect(getLocale()).toBe("en")
    expect(translate("nav.create")).toBe("Create")
    expect(translate("audio.heading")).toBe("Start with a sound.")
  })

  it("切回中文后缓存被清空且返回中文", async () => {
    await setLocale("en")
    expect(translate("nav.create")).toBe("Create")
    await setLocale("zh-CN")
    expect(translate("nav.create")).toBe("创作")
  })

  it("语种切换会通知订阅者", async () => {
    const listener = vi.fn()
    const unsubscribe = i18nEngine.subscribe(listener)
    await setLocale("en")
    expect(listener).toHaveBeenCalledWith("en")
    await setLocale("zh-CN")
    unsubscribe()
    expect(listener).toHaveBeenCalledWith("zh-CN")
  })

  it("支持语种列表包含中英且显示名齐全", () => {
    expect(SUPPORTED_LOCALES).toContain("zh-CN")
    expect(SUPPORTED_LOCALES).toContain("en")
    for (const locale of SUPPORTED_LOCALES) {
      expect(LOCALE_LABELS[locale]).toBeTruthy()
    }
  })

  it("引擎统计信息暴露缓存与语种", () => {
    const stats = i18nEngine.getStats()
    expect(stats.locale).toBe(getLocale())
    expect(stats.loadedLocales).toEqual(expect.arrayContaining(["zh-CN", "en"]))
  })
})
