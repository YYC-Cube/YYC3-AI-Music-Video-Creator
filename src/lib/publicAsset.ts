/**
 * public 资源路径工具
 *
 * @file src/lib/publicAsset.ts
 * @description 按团队《品牌图标规范》§五提供 Vite base 兼容的 public 资源路径，子路径部署不 404
 * @author YYC³ Team <admin@0379.email>
 * @version 1.1.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, asset, brand]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief public 资源路径工具
 */

/**
 * 将 public 目录相对路径转换为与 Vite `base` 配置兼容的绝对 URL。
 *
 * @example publicAsset('yyc3-icons/web/favicon-64.png')
 */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  return `${base}${path.replace(/^\/+/, "")}`
}
