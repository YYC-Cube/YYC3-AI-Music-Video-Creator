// @vitest-environment jsdom
/**
 * API 客户端单元测试
 *
 * @file src/lib/api.test.ts
 * @description 覆盖请求头注入、错误归一化、轮询终态与下载直链构建
 * @author YYC³ Team <admin@0379.email>
 * @version 1.1.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [yyc3-music-video, api, test]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 *
 * @brief API 客户端单元测试
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import type { GenerationProgress } from "./api"

import {
  ApiError,
  buildDownloadUrl,
  checkHealth,
  fetchGeneration,
  pollGeneration,
  submitGeneration,
  uploadAudio,
} from "./api"

type FetchMock = ReturnType<typeof vi.fn>

function mockFetchOnce(
  payload: unknown,
  init: ResponseInit = { status: 200 },
): FetchMock {
  const mock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(payload), init))
  vi.stubGlobal("fetch", mock)
  return mock
}

describe("API 客户端", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it("checkHealth 解析健康响应", async () => {
    const mock = mockFetchOnce({ status: "ok", engine: "local" })
    const health = await checkHealth()
    expect(health).toEqual({ status: "ok", engine: "local" })
    expect(mock).toHaveBeenCalledOnce()
  })

  it("业务错误被归一化为 ApiError 且携带 detail", async () => {
    mockFetchOnce({ detail: "Invalid or missing API key" }, { status: 401 })
    await expect(checkHealth()).rejects.toSatisfy((error: unknown) => {
      const apiError = error as ApiError
      return (
        apiError instanceof ApiError &&
        apiError.status === 401 &&
        apiError.message.includes("API key")
      )
    })
  })

  it("网络错误传播为原始异常", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
    )
    await expect(checkHealth()).rejects.toThrow(TypeError)
  })

  it("submitGeneration 发送 JSON 请求体", async () => {
    const mock = mockFetchOnce({ job_id: "job-123", status: "queued" })
    const result = await submitGeneration({
      genre: "Synthwave",
      mood: "Dreamy",
      duration_seconds: 90,
      visual_prompt: "test",
      visual_style: "Cinematic",
      motion_intensity: 0.64,
      beat_sync: true,
      separate_stems: false,
      scenes: [],
      resolution: "1080p",
      aspect_ratio: "16:9",
      interpolate_60fps: false,
    })
    expect(result.job_id).toBe("job-123")
    const [url, init] = mock.mock.calls[0] as [string, RequestInit]
    expect(url).toContain("/generations")
    expect(init.method).toBe("POST")
    expect(init.headers).toMatchObject({ "Content-Type": "application/json" })
  })

  it("uploadAudio 以 FormData 提交且超时放宽", async () => {
    const mock = mockFetchOnce({
      asset_id: "asset-1",
      kind: "audio",
      filename: "track.mp3",
      duration_seconds: 134.2,
      bpm: 118,
      beat_times: [],
      transient_times: [0.5, 1.2],
      energy_envelope: [],
      sample_rate: 48000,
    })
    const file = new File(["fake-audio"], "track.mp3", { type: "audio/mpeg" })
    const progressEvents: number[] = []
    const analysis = await uploadAudio(file, (percent) =>
      progressEvents.push(percent),
    )
    expect(analysis.bpm).toBe(118)
    expect(progressEvents).toEqual([10, 100])
    const init = (mock.mock.calls[0] as unknown[])[1] as RequestInit
    expect(init.body).toBeInstanceOf(FormData)
  })

  it("pollGeneration 在 success 终态时停止轮询", async () => {
    let calls = 0
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation(async () => {
        calls += 1
        const payload =
          calls === 1
            ? {
                job_id: "j1",
                status: "progress",
                progress: 38,
                stage: "locking_character",
              }
            : {
                job_id: "j1",
                status: "success",
                progress: 100,
                has_video: true,
                download_url: "/generations/j1/download",
              }
        return new Response(JSON.stringify(payload), { status: 200 })
      }),
    )
    const seen: GenerationProgress[] = []
    const stop = pollGeneration(
      "j1",
      (progress) => seen.push(progress),
      () => {},
      1000,
    )
    await vi.advanceTimersByTimeAsync(1000)
    await vi.advanceTimersByTimeAsync(1000)
    await vi.advanceTimersByTimeAsync(5000)
    expect(seen.map((item) => item.status)).toEqual(["progress", "success"])
    expect(calls).toBe(2) // 终态后不再发请求
    stop()
  })

  it("pollGeneration 在请求失败时停止并回调错误", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("{}", { status: 503 })),
    )
    const onError = vi.fn()
    const stop = pollGeneration("j1", () => {}, onError, 1000)
    await vi.advanceTimersByTimeAsync(1100)
    expect(onError).toHaveBeenCalledOnce()
    const error = onError.mock.calls[0][0] as ApiError
    expect(error.status).toBe(503)
    stop()
  })

  it("fetchGeneration 对 job_id 做 URL 编码", async () => {
    const mock = mockFetchOnce({ job_id: "a/b c", status: "pending" })
    await fetchGeneration("a/b c")
    const [url] = mock.mock.calls[0] as [string, RequestInit]
    expect(url).toContain(encodeURIComponent("a/b c"))
  })

  it("buildDownloadUrl 保持相对形态（未配置 base 时）", () => {
    const url = buildDownloadUrl("job-9")
    expect(url).toBe("/generations/job-9/download")
  })
})
