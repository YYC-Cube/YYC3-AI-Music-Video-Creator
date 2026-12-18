#!/usr/bin/env node
/**
 * 双语键一致性校验脚本
 *
 * @file scripts/check-i18n-parity.mjs
 * @description 校验 zh-CN 与 en 语言包的键集合完全一致，防止某一语种漏翻
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, i18n, ci]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief 双语键一致性校验脚本
 */

import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

/** 递归展开嵌套翻译对象为点号路径集合。 */
function flatten(map, prefix = "") {
  const keys = new Set()
  for (const [name, value] of Object.entries(map)) {
    const full = prefix ? `${prefix}.${name}` : name
    if (value && typeof value === "object") {
      for (const nested of flatten(value, full)) keys.add(nested)
    } else {
      keys.add(full)
    }
  }
  return keys
}

async function loadBundle(relativePath, exportName) {
  const absolute = path.join(root, relativePath)
  const module = await import(pathToFileURL(absolute).href)
  const bundle = module[exportName]
  if (!bundle || typeof bundle !== "object") {
    throw new Error(`语言包导出无效：${relativePath}#${exportName}`)
  }
  return bundle
}

const zhBundle = await loadBundle("src/i18n/locales/zh-CN.ts", "zhCN")
const enBundle = await loadBundle("src/i18n/locales/en.ts", "en")

const zhKeys = flatten(zhBundle)
const enKeys = flatten(enBundle)

const missingInEn = [...zhKeys].filter((key) => !enKeys.has(key))
const missingInZh = [...enKeys].filter((key) => !zhKeys.has(key))

let failed = false

if (missingInEn.length > 0) {
  failed = true
  console.error("❌ 英文语言包缺少以下键：")
  for (const key of missingInEn.sort()) console.error(`   - ${key}`)
}

if (missingInZh.length > 0) {
  failed = true
  console.error("❌ 中文字符串包缺少以下键：")
  for (const key of missingInZh.sort()) console.error(`   - ${key}`)
}

if (failed) {
  console.error(`\n键总数：zh-CN=${zhKeys.size}，en=${enKeys.size}`)
  process.exit(1)
}

console.log(
  `✅ 双语键一致性校验通过（zh-CN=${zhKeys.size}，en=${enKeys.size}）`,
)
