/**
 * YYC³ 国际化 React 集成层
 *
 * @file src/i18n/index.tsx
 * @description I18nProvider 与 useI18n Hook，向组件暴露语种状态与翻译能力
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [i18n, react, provider]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import type { ReactNode } from "react"
import { setupDocumentDirection, type Locale } from "@yyc3/i18n-core/browser"

import { i18nEngine, SUPPORTED_LOCALES } from "./engine"

export {
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  getLocale,
  setLocale,
  translate,
  i18nEngine,
} from "./engine"
export type { Locale } from "./engine"

export interface I18nContextValue {
  /** 当前生效语种。 */
  locale: Locale
  /** 翻译函数，支持 `{param}` 占位插值。 */
  t: (key: string, params?: Record<string, string>) => string
  /** 切换语种。 */
  setLocale: (locale: Locale) => void
  /** 项目支持的语种列表。 */
  supportedLocales: readonly Locale[]
}

const I18nContext = createContext<I18nContextValue | null>(null)

/**
 * 国际化 Provider：订阅引擎语种变更并驱动全量重渲染。
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() =>
    i18nEngine.getLocale(),
  )

  useEffect(() => {
    const unsubscribe = i18nEngine.subscribe((next) => setLocaleState(next))
    setLocaleState(i18nEngine.getLocale())
    setupDocumentDirection(i18nEngine.getLocale(), document)
    return unsubscribe
  }, [])

  const changeLocale = useCallback((next: Locale) => {
    void i18nEngine.setLocale(next).then(() => {
      setupDocumentDirection(next, document)
    })
  }, [])

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: (key, params) => i18nEngine.t(key, params),
      setLocale: changeLocale,
      supportedLocales: SUPPORTED_LOCALES,
    }),
    [locale, changeLocale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

/**
 * 读取国际化上下文。必须在 `I18nProvider` 内部使用。
 */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
