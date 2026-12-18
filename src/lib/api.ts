/**
 * 后端 API 客户端
 *
 * @file src/lib/api.ts
 * @description 上传素材、提交生成任务、轮询进度与授权下载的统一前端边界；后端不可达时抛出带状态码的错误供降级
 * @author YYC³ Team <admin@0379.email>
 * @version 1.1.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, api, client]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief 后端 API 客户端
 */

const API_BASE = (import.meta.env.VITE_API_BASE ?? "").replace(/\/+$/, "")
const API_KEY = (import.meta.env.VITE_API_KEY ?? "").trim()

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

interface FetchOptions {
  method?: string
  body?: BodyInit
  headers?: Record<string, string>
  /** 请求超时毫秒数，默认 8000（健康探测用短超时）。 */
  timeoutMs?: number
}

async function request<T>(
  path: string,
  options: FetchOptions = {},
): Promise<T> {
  const controller = new AbortController()
  const timer = window.setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? 15_000,
  )
  try {
    const headers: Record<string, string> = { ...options.headers }
    if (API_KEY) headers["X-API-Key"] = API_KEY
    const response = await fetch(`${API_BASE}${path}`, {
      method: options.method ?? "GET",
      body: options.body,
      headers,
      signal: controller.signal,
    })
    if (!response.ok) {
      let detail = `HTTP ${response.status}`
      try {
        const payload = (await response.json()) as { detail?: string }
        if (payload?.detail) detail = String(payload.detail)
      } catch {
        // 非 JSON 错误体，保留状态码描述
      }
      throw new ApiError(detail, response.status)
    }
    if (response.status === 204) return undefined as T
    return (await response.json()) as T
  } finally {
    window.clearTimeout(timer)
  }
}

/** 健康检查响应。 */
export interface HealthResponse {
  status: string
  engine: string
}

/** 后端可达性探测（1.5 秒短超时，用于决定真实/离线模拟模式）。 */
export async function checkHealth(): Promise<HealthResponse> {
  return request<HealthResponse>("/health", { timeoutMs: 1500 })
}

/** 音频分析元数据（上传后返回）。 */
export interface AudioAnalysis {
  asset_id: string
  kind: string
  filename: string | null
  duration_seconds: number
  bpm: number
  beat_times: number[]
  transient_times: number[]
  energy_envelope: number[]
  sample_rate: number
}

/** 上传音频文件，返回 BPM / 时长 / 节拍等分析结果。 */
export async function uploadAudio(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<AudioAnalysis> {
  const body = new FormData()
  body.append("file", file)
  // 大文件分析耗时较长，放宽超时并上报进度事件
  if (onProgress) onProgress(10)
  const result = await request<AudioAnalysis>("/assets/audio", {
    method: "POST",
    body,
    timeoutMs: 120_000,
  })
  if (onProgress) onProgress(100)
  return result
}

/** 角色参考图元数据。 */
export interface CharacterReference {
  asset_id: string
  kind: string
  filename: string | null
  media_type: string | null
}

/** 上传角色参考图。 */
export async function uploadCharacterReference(
  file: File,
): Promise<CharacterReference> {
  const body = new FormData()
  body.append("file", file)
  return request<CharacterReference>("/assets/character-reference", {
    method: "POST",
    body,
  })
}

/** 场景片段（与后端 Scene 契约对齐）。 */
export interface SceneSegment {
  start_seconds: number
  end_seconds: number
  prompt: string
}

/** 生成任务提交参数（与后端 GenerationRequest 契约对齐）。 */
export interface GenerationPayload {
  prompt?: string | null
  audio_asset_id?: string | null
  character_reference_id?: string | null
  genre: string
  mood: string
  duration_seconds: number
  visual_prompt: string
  visual_style: string
  motion_intensity: number
  beat_sync: boolean
  separate_stems: boolean
  scenes: SceneSegment[]
  resolution: string
  aspect_ratio: string
  interpolate_60fps: boolean
}

/** 任务轮询响应。 */
export interface GenerationProgress {
  job_id: string
  status: string
  progress?: number
  stage?: string
  has_video?: boolean
  download_url?: string
  result?: Record<string, unknown>
}

/** 任务提交响应。 */
export interface GenerationSubmission {
  job_id: string
  status: string
}

/** 提交生成任务，返回 job_id。 */
export async function submitGeneration(
  payload: GenerationPayload,
): Promise<GenerationSubmission> {
  return request<GenerationSubmission>("/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
}

/** 查询单次任务进度（不轮询）。 */
export async function fetchGeneration(
  jobId: string,
): Promise<GenerationProgress> {
  return request<GenerationProgress>(
    `/generations/${encodeURIComponent(jobId)}`,
  )
}

/**
 * 轮询任务进度直至终态。
 *
 * @returns 取消轮询的清理函数
 */
export function pollGeneration(
  jobId: string,
  onProgress: (progress: GenerationProgress) => void,
  onError: (error: ApiError) => void,
  intervalMs = 2000,
): () => void {
  const timer = window.setInterval(() => {
    void fetchGeneration(jobId)
      .then((progress) => {
        onProgress(progress)
        if (progress.status === "success" || progress.status === "failure") {
          window.clearInterval(timer)
        }
      })
      .catch((error: unknown) => {
        window.clearInterval(timer)
        onError(
          error instanceof ApiError ? error : new ApiError(String(error), 0),
        )
      })
  }, intervalMs)
  return () => window.clearInterval(timer)
}

/** 构建成片下载 URL（可带 ?key= 直链鉴权）。 */
export function buildDownloadUrl(jobId: string): string {
  const suffix = API_KEY ? `?key=${encodeURIComponent(API_KEY)}` : ""
  return `${API_BASE}/generations/${encodeURIComponent(jobId)}/download${suffix}`
}
