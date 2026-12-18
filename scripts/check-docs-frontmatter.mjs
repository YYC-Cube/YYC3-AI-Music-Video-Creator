#!/usr/bin/env node
/**
 * 文档元数据校验脚本
 *
 * @file scripts/check-docs-frontmatter.mjs
 * @description 按 YYC³《标头标尾》v1.1.0 校验项目文档 front matter 必填字段、日期格式与标签语法
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, docs, ci]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief 文档元数据校验脚本
 */

import { readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

/** 需校验的文档范围（跳过团队通用标规文档与开发指南，它们由标规仓库独立维护）。 */
const TARGET_DIRECTORIES = ["docs"]
const SKIP_DIRECTORIES = new Set([
  "YYC3-团队通用-标规文档",
  "YYC3-团队通用-开发指南",
  "node_modules",
  ".git",
])

const REQUIRED_FIELDS = [
  "file",
  "title",
  "description",
  "author",
  "version",
  "created",
  "updated",
  "status",
  "tags",
  "category",
  "language",
]

/** 收集目标目录下的全部 Markdown 文件。 */
function collectMarkdownFiles(directory, accumulator = []) {
  for (const entry of readdirSync(directory)) {
    if (SKIP_DIRECTORIES.has(entry)) continue
    const full = path.join(directory, entry)
    const stats = statSync(full)
    if (stats.isDirectory()) {
      collectMarkdownFiles(full, accumulator)
    } else if (entry.endsWith(".md")) {
      accumulator.push(full)
    }
  }
  return accumulator
}

/** 解析 YAML front matter 为简单键值映射（仅支持标规所需标量与行内数组）。 */
function parseFrontMatter(text) {
  if (!text.startsWith("---\n")) return null
  const end = text.indexOf("\n---\n", 4)
  if (end === -1) return null
  const block = text.slice(4, end)
  const fields = {}
  for (const line of block.split("\n")) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const separator = trimmed.indexOf(":")
    if (separator === -1) continue
    const key = trimmed.slice(0, separator).trim()
    const value = trimmed.slice(separator + 1).trim()
    fields[key] = value
  }
  return fields
}

const errors = []
const warnings = []
let checked = 0

for (const directory of TARGET_DIRECTORIES) {
  const absolute = path.join(root, directory)
  let files
  try {
    files = collectMarkdownFiles(absolute)
  } catch {
    continue
  }

  for (const file of files) {
    const relative = path.relative(root, file)
    const text = readFileSync(file, "utf8")
    const fields = parseFrontMatter(text)

    if (!fields) {
      errors.push(`${relative}：缺少 YAML front matter（须以 --- 开头）`)
      continue
    }

    checked += 1

    for (const field of REQUIRED_FIELDS) {
      if (!fields[field]) {
        errors.push(`${relative}：缺少必填字段 ${field}`)
      }
    }

    // file 必须与磁盘文件名一致
    const diskName = path.basename(file)
    if (fields.file && fields.file !== diskName) {
      errors.push(
        `${relative}：file 字段 "${fields.file}" 与磁盘名 "${diskName}" 不一致`,
      )
    }

    // title 必须与正文 H1 一致
    const h1Match = text.match(/^#\s+(.+)$/m)
    if (fields.title && h1Match && h1Match[1].trim() !== fields.title.trim()) {
      errors.push(
        `${relative}：title 字段与正文 H1 "${h1Match[1].trim()}" 不一致`,
      )
    }

    // 日期格式 YYYY-MM-DD
    for (const field of ["created", "updated"]) {
      const value = fields[field]
      if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        errors.push(
          `${relative}：${field} 日期格式应为 YYYY-MM-DD，实际为 "${value}"`,
        )
      }
    }

    // SemVer 版本号
    if (fields.version && !/^v?\d+\.\d+\.\d+$/.test(fields.version)) {
      errors.push(
        `${relative}：version 应为 SemVer（主版本.次版本.修订版本），实际为 "${fields.version}"`,
      )
    }

    // tags 必须为合法 YAML 行内序列，禁止 [a],[b] 写法
    if (fields.tags) {
      const tags = fields.tags
      if (!/^\[[^\]]*\]$/.test(tags)) {
        errors.push(
          `${relative}：tags 必须为合法 YAML 行内序列，实际为 "${tags}"`,
        )
      } else if (tags.includes("],[")) {
        errors.push(`${relative}：tags 禁止使用 [a],[b] 写法，实际为 "${tags}"`)
      } else {
        const count = tags
          .slice(1, -1)
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean).length
        if (count < 2 || count > 4) {
          errors.push(`${relative}：tags 数量应为 2–4 个，实际为 ${count}`)
        }
      }
    }

    // description 长度不超过 50 字
    if (fields.description && [...fields.description].length > 50) {
      warnings.push(
        `${relative}：description 超过 50 字（${[...fields.description].length}）`,
      )
    }

    // 标尾必须包含变更历史与品牌页脚
    // 章节标题允许带中文序号前缀（如「## 八、变更历史」）
    if (!/^##\s+(?:[一二三四五六七八九十]+、)?\s*变更历史\s*$/m.test(text)) {
      warnings.push(`${relative}：建议补全「变更历史」章节`)
    }
    if (!text.includes('align="center"')) {
      warnings.push(`${relative}：建议补全 YYC³ 品牌页脚（<p align="center">）`)
    }
  }
}

for (const warning of warnings) console.warn(`⚠️  ${warning}`)

if (errors.length > 0) {
  for (const error of errors) console.error(`❌ ${error}`)
  console.error(
    `\n文档校验失败：${errors.length} 个错误，${warnings.length} 个警告`,
  )
  process.exit(1)
}

console.log(
  `✅ 文档元数据校验通过（${checked} 份文档，${warnings.length} 个提示）`,
)
