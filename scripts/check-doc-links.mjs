#!/usr/bin/env node
/**
 * 文档链接校验脚本
 *
 * @file scripts/check-doc-links.mjs
 * @description 校验 Markdown 文档中的相对链接与图片路径是否真实存在，锚点是否命中标题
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
 * @brief 文档链接校验脚本
 */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const SKIP_DIRECTORIES = new Set(["node_modules", ".git", "dist", ".figma"])

/** 收集仓库内全部 Markdown 文件。 */
function collectMarkdown(directory, accumulator = []) {
  for (const entry of readdirSync(directory)) {
    if (SKIP_DIRECTORIES.has(entry)) continue
    const full = path.join(directory, entry)
    if (statSync(full).isDirectory()) {
      collectMarkdown(full, accumulator)
    } else if (entry.endsWith(".md")) {
      accumulator.push(full)
    }
  }
  return accumulator
}

/** 按 GitHub slug 规则生成标题锚点。 */
function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^\p{Letter}\p{Number}\s-]/gu, "")
    .replace(/\s+/g, "-")
}

/** 提取文件内所有标题的锚点集合。 */
function collectAnchors(content) {
  const anchors = new Set()
  for (const match of content.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    anchors.add(slugify(match[1]))
  }
  return anchors
}

const errors = []
let checkedLinks = 0

const files = collectMarkdown(root)

for (const file of files) {
  const relative = path.relative(root, file)
  const content = readFileSync(file, "utf8")
  const anchorCache = new Map()

  // 匹配 Markdown 链接与图片：![alt](target) 或 [text](target)
  const linkPattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
  for (const match of content.matchAll(linkPattern)) {
    const target = match[1]
    if (/^(https?:|mailto:|data:|#)/i.test(target)) continue

    // 跳过文档中的示例占位路径（如 path/to/file.py），它们不是真实链接
    if (/^(path\/to\/|\.\.\/path\/|example\.com\/)/i.test(target)) continue

    checkedLinks += 1

    const [pathPart, anchor] = target.split("#")
    const resolved = pathPart
      ? path.resolve(path.dirname(file), decodeURIComponent(pathPart))
      : file

    if (pathPart && !existsSync(resolved)) {
      errors.push(`${relative}: 链接目标不存在 -> ${target}`)
      continue
    }

    if (anchor) {
      if (!anchorCache.has(resolved)) {
        anchorCache.set(
          resolved,
          collectAnchors(readFileSync(resolved, "utf8")),
        )
      }
      const anchors = anchorCache.get(resolved)
      if (!anchors.has(decodeURIComponent(anchor).toLowerCase())) {
        errors.push(`${relative}: 锚点未命中 -> ${target}`)
      }
    }
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(`❌ ${error}`)
  console.error(
    `\n链接校验失败：${errors.length} 个断链（已检查 ${checkedLinks} 条）`,
  )
  process.exit(1)
}

console.log(
  `✅ 文档链接校验通过（${files.length} 份文档，${checkedLinks} 条链接）`,
)
