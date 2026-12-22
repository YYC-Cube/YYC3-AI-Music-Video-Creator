// @vitest-environment 覆盖见各测试文件内联注记
/**
 * vitest 配置
 *
 * @file vitest.config.ts
 * @description 单元测试与组件测试配置：jsdom 环境、@ 别名与覆盖率阈值
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, test, vitest]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief vitest 配置
 */

import path from "node:path"

import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    globals: false,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "json-summary"],
      include: ["src/i18n/**", "src/lib/**"],
      exclude: ["src/**/*.test.*", "src/**/__tests__/**"],
      thresholds: {
        lines: 60,
        functions: 60,
        statements: 60,
        branches: 50,
      },
    },
  },
})
