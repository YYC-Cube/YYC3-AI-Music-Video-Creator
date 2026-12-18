/**
 * YYC³ 国际化引擎装配层
 *
 * @file src/i18n/engine.ts
 * @description 基于 @yyc3/i18n-core 的全局国际化引擎装配
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [i18n, engine]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 */

import {
  I18nEngine,
  setupDocumentDirection,
  type Locale,
  type TranslationMap,
} from "@yyc3/i18n-core/browser"

import { en } from "./locales/en"
import { zhCN } from "./locales/zh-CN"

/** 当前项目默认语种：中文。 */
export const DEFAULT_LOCALE: Locale = "zh-CN"

/** 项目支持语种列表（双语全局全维度覆盖）。 */
export const SUPPORTED_LOCALES: readonly Locale[] = ["zh-CN", "en"] as const

/** 语种显示名，语言切换器使用。 */
export const LOCALE_LABELS: Record<string, string> = {
  "zh-CN": "简体中文",
  en: "English",
}

const bundles: Record<string, TranslationMap> = {
  "zh-CN": zhCN,
  en,
}

/**
 * 全局 i18n 引擎单例。
 *
 * 显式声明 `locale` 使引擎以中文作为默认展示语种，同时保留用户偏好持久化，
 * 并在语种切换时同步 `<html lang>` 与 `dir` 属性以满足无障碍要求。
 */
export const i18nEngine = new I18nEngine({
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  cache: { enabled: true, maxSize: 512, ttl: 60 * 60 * 1000 },
  debug: import.meta.env.DEV,
  missingKeyHandler: (key, locale) => {
    if (import.meta.env.DEV) {
      console.warn(`[i18n] missing key "${key}" for locale "${locale}"`)
    }
    return key
  },
})

for (const [locale, bundle] of Object.entries(bundles)) {
  i18nEngine.registerTranslation(locale as Locale, bundle)
}

/** 读取当前语种。 */
export function getLocale(): Locale {
  return i18nEngine.getLocale()
}

/** 切换语种，并同步持久化与文档方向。 */
export async function setLocale(locale: Locale): Promise<void> {
  await i18nEngine.setLocale(locale)
  setupDocumentDirection(locale, document)
}

/** 翻译函数（全局便捷入口）。 */
export function translate(
  key: string,
  params?: Record<string, string>,
): string {
  return i18nEngine.t(key, params)
}

export type { Locale }
