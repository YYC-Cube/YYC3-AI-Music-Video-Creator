/**
 * YYC³ 音乐影像 — React 应用入口
 *
 * @file src/main.tsx
 * @description 挂载 React 根组件并注入全局国际化 Provider
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [entry, react, i18n]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 */

import React from "react"
import ReactDOM from "react-dom/client"

import App from "./App"
import { I18nProvider } from "./i18n"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>,
)
