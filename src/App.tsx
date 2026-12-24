import { useEffect, useMemo, useState } from "react"

import {
  Bell,
  Check,
  ChevronRight,
  CircleHelp,
  Clock,
  Download,
  Film,
  Folder,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Music,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Upload,
  WandSparkles,
  X,
} from "lucide-react"

import { LOCALE_LABELS, useI18n } from "@/i18n"
import {
  checkHealth,
  buildDownloadUrl,
  pollGeneration,
  submitGeneration,
  uploadAudio,
  uploadCharacterReference,
  type AudioAnalysis,
  type GenerationPayload,
} from "@/lib/api"
import { publicAsset } from "@/lib/publicAsset"

const iconMap = {
  sparkles: Sparkles,
  grid: LayoutGrid,
  folder: Folder,
  layers: Layers,
  settings: Settings,
  help: CircleHelp,
  bell: Bell,
  chevron: ChevronRight,
  play: Play,
  pause: Pause,
  wand: WandSparkles,
  clock: Clock,
  download: Download,
  refresh: RefreshCw,
  plus: Plus,
  music: Music,
  film: Film,
  sliders: SlidersHorizontal,
  check: Check,
  upload: Upload,
  image: ImageIcon,
  globe: Globe,
  x: X,
} as const

/** 图标键名，通过 <Icon name="..." /> 使用。 */
type IconName = keyof typeof iconMap

interface IconProps {
  name: IconName
  size?: number
}

/** 统一功能图标入口（lucide-react，依据团队《品牌图标规范》§八）。 */
function Icon({ name, size = 18 }: IconProps) {
  const Component = iconMap[name]
  return <Component size={size} strokeWidth={1.8} aria-hidden="true" />
}

const genres = [
  "Electronic",
  "Ambient",
  "Hip Hop",
  "Synthwave",
  "Indie",
  "Cinematic",
]
const moods = ["Euphoric", "Dreamy", "Dark", "Energetic", "Melancholic"]
const visualStyles = [
  "Cinematic",
  "Cyberpunk",
  "Anime",
  "Photoreal",
  "Dark Fantasy",
  "Surreal",
  "3D Render",
]

const projects = [
  {
    id: 1,
    title: "Neon Afterglow",
    meta: "Synthwave · 2:14",
    art: "neon",
    status: "Ready",
  },
  {
    id: 2,
    title: "Midnight Transit",
    meta: "Ambient · 1:48",
    art: "midnight",
    status: "Ready",
  },
  {
    id: 3,
    title: "Glass Horizon",
    meta: "Electronic · 2:31",
    art: "glass",
    status: "Ready",
  },
]

/** 品牌标识图标（YYC³ 品牌标识）。 */
const BRAND_LOGO = publicAsset("yyc3-icons/web/favicon-48.png")

function MiniWaveform({ active = false }: { active?: boolean }) {
  const bars = [
    14, 8, 19, 11, 24, 16, 8, 20, 13, 25, 10, 18, 7, 16, 23, 12, 19, 9, 15, 22,
    11, 18, 8, 14,
  ]
  return (
    <div className={`mini-wave ${active ? "active" : ""}`} aria-hidden="true">
      {bars.map((height, index) => (
        <span key={index} style={{ height }} />
      ))}
    </div>
  )
}

export default function App() {
  const { t, locale, setLocale, supportedLocales } = useI18n()
  const [mode, setMode] = useState<"audio" | "visuals">("audio")
  const [audioSource, setAudioSource] = useState<"generate" | "upload">(
    "generate",
  )
  const [engine, setEngine] = useState<"local" | "api">("local")
  const [prompt, setPrompt] = useState(
    "A midnight drive through a rain-soaked neon city, pulsing analog bass, airy vocals and a euphoric cinematic build.",
  )
  const [genre, setGenre] = useState("Synthwave")
  const [mood, setMood] = useState("Dreamy")
  const [visualStyle, setVisualStyle] = useState("Cinematic")
  const [duration, setDuration] = useState(90)
  const [motion, setMotion] = useState(64)
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [selectedProject, setSelectedProject] = useState(1)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [referenceFile, setReferenceFile] = useState<File | null>(null)
  const [referencePreview, setReferencePreview] = useState("")
  const [exportOpen, setExportOpen] = useState(false)
  const [resolution, setResolution] = useState("1080p")
  const [aspectRatio, setAspectRatio] = useState("16:9")
  // 真实后端状态：null=探测中，true=在线（走真实 API），false=离线（降级模拟）
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null)
  const [jobId, setJobId] = useState<string | null>(null)
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [uploadingAudio, setUploadingAudio] = useState(false)
  const [audioAnalysis, setAudioAnalysis] = useState<AudioAnalysis | null>(null)
  const [referenceAssetId, setReferenceAssetId] = useState<string | null>(null)

  // 挂载时探测后端可达性，决定真实模式或离线模拟模式
  useEffect(() => {
    let cancelled = false
    checkHealth()
      .then(() => {
        if (!cancelled) setBackendOnline(true)
      })
      .catch(() => {
        if (!cancelled) setBackendOnline(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // 离线模拟进度（仅当后端不可达时生效）
  useEffect(() => {
    if (!generating || backendOnline !== false) return
    const interval = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          window.clearInterval(interval)
          setGenerating(false)
          return 100
        }
        return Math.min(value + Math.ceil(Math.random() * 5), 100)
      })
    }, 500)
    return () => window.clearInterval(interval)
  }, [generating, backendOnline])

  const progressLabel = useMemo(() => {
    if (progress < 30) return t("preview.stageCompose")
    if (progress < 55) return t("preview.stageAnalyze")
    if (progress < 88) return t("preview.stageRender")
    return t("preview.stageStitch")
  }, [progress, t])

  const engineLabel = useMemo(() => {
    if (backendOnline === null) return t("topbar.detecting")
    return backendOnline ? t("topbar.engineOnline") : t("topbar.engineOffline")
  }, [backendOnline, t])

  /** 真实模式：提交任务并轮询后端进度。 */
  async function runRealGeneration() {
    setProgress(4)
    setGenerating(true)
    setDownloadUrl(null)
    try {
      const payload: GenerationPayload = {
        prompt: audioSource === "generate" ? prompt : null,
        audio_asset_id: audioAnalysis?.asset_id ?? null,
        character_reference_id: referenceAssetId,
        genre,
        mood,
        duration_seconds: duration,
        visual_prompt: `${prompt}, ${visualStyle} style`,
        visual_style: visualStyle,
        motion_intensity: motion / 100,
        beat_sync: true,
        separate_stems: false,
        scenes: [],
        resolution:
          resolution === "4K + 60fps" ? "4k" : resolution.toLowerCase(),
        aspect_ratio: aspectRatio,
        interpolate_60fps: resolution.includes("60"),
      }
      const { job_id } = await submitGeneration(payload)
      setJobId(job_id)
      pollGeneration(
        job_id,
        (info) => {
          setProgress(Math.min(100, info.progress ?? 0))
          if (info.status === "success") {
            setProgress(100)
            setGenerating(false)
            setDownloadUrl(info.download_url ? buildDownloadUrl(job_id) : null)
          } else if (info.status === "failure") {
            setGenerating(false)
            console.error("[generation] task failed", info.result)
          }
        },
        (error) => {
          setGenerating(false)
          console.error(
            "[generation] polling error",
            error.status,
            error.message,
          )
        },
      )
    } catch (error) {
      setGenerating(false)
      console.error("[generation] submit failed", error)
    }
  }

  function startGeneration() {
    setProgress(4)
    if (backendOnline) {
      void runRealGeneration()
    } else {
      setGenerating(true)
    }
  }

  function selectAudio(file?: File) {
    if (!file) return
    setAudioFile(file)
    setAudioAnalysis(null)
    // 后端在线时立即上传并回填真实分析（BPM / 时长）
    if (backendOnline) {
      setUploadingAudio(true)
      uploadAudio(file)
        .then((analysis) => {
          setAudioAnalysis(analysis)
          if (analysis.duration_seconds >= 15) {
            setDuration(Math.min(240, Math.round(analysis.duration_seconds)))
          }
        })
        .catch((error: unknown) => {
          console.error("[audio] upload/analysis failed", error)
        })
        .finally(() => {
          setUploadingAudio(false)
        })
    }
  }

  function selectReference(file?: File) {
    if (!file) return
    if (referencePreview) URL.revokeObjectURL(referencePreview)
    setReferenceFile(file)
    setReferencePreview(URL.createObjectURL(file))
    setReferenceAssetId(null)
    if (backendOnline) {
      uploadCharacterReference(file)
        .then((meta) => setReferenceAssetId(meta.asset_id))
        .catch((error: unknown) => {
          console.error("[reference] upload failed", error)
        })
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <img src={BRAND_LOGO} alt="YYC³" width={22} height={22} />
          </span>
          <span className="brand-name">{t("app.shortName")} / STUDIO</span>
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          <button className="nav-item active">
            <Icon name="grid" />
            <span>{t("nav.create")}</span>
          </button>
          <button className="nav-item">
            <Icon name="folder" />
            <span>{t("nav.myProjects")}</span>
            <span className="nav-count">12</span>
          </button>
          <button className="nav-item">
            <Icon name="layers" />
            <span>{t("nav.assets")}</span>
          </button>
        </nav>

        <div className="sidebar-section">
          <p className="eyebrow">{t("nav.recentProjects")}</p>
          <div className="recent-list">
            {projects.map((project) => (
              <button
                className={`recent-project ${
                  selectedProject === project.id ? "selected" : ""
                }`}
                key={project.id}
                onClick={() => setSelectedProject(project.id)}
              >
                <span className={`project-thumb ${project.art}`} />
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.meta}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="hardware-card">
            <div className="hardware-head">
              <span>
                <span
                  className={`status-dot ${
                    backendOnline === false ? "offline" : ""
                  }`}
                />
                {t("hardware.engine")}
              </span>
              <strong>{engineLabel}</strong>
            </div>
            <div className="gpu-row">
              <span>{backendOnline === false ? "—" : "RTX 4090"}</span>
              <span>
                {backendOnline === false
                  ? t("hardware.simMode")
                  : t("hardware.gpuUsage", { percent: "38" })}
              </span>
            </div>
            <div className="gpu-meter">
              <span />
            </div>
            <p>{t("hardware.unlimited")}</p>
          </div>
          <button className="nav-item">
            <Icon name="help" />
            <span>{t("nav.help")}</span>
          </button>
          <button className="nav-item">
            <Icon name="settings" />
            <span>{t("nav.settings")}</span>
          </button>
          <div className="profile">
            <span className="avatar">JD</span>
            <span>
              <strong>{t("profile.name")}</strong>
              <small>{t("profile.workspace")}</small>
            </span>
            <button aria-label={t("nav.openProfileMenu")}>
              <Icon name="chevron" size={16} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow purple">{t("topbar.eyebrow")}</p>
            <h1>{t("topbar.heading")}</h1>
          </div>
          <div className="topbar-actions">
            <div
              className="engine-switch"
              role="group"
              aria-label={t("topbar.generationEngine")}
            >
              <button
                className={engine === "local" ? "active" : ""}
                onClick={() => setEngine("local")}
              >
                <span className="status-dot" /> {t("topbar.localHardware")}
              </button>
              <button
                className={engine === "api" ? "active" : ""}
                onClick={() => setEngine("api")}
              >
                {t("topbar.customApi")}
              </button>
            </div>
            <div
              className="locale-switch"
              role="group"
              aria-label={t("topbar.language")}
            >
              <Icon name="globe" size={15} />
              {supportedLocales.map((item) => (
                <button
                  key={item}
                  className={locale === item ? "active" : ""}
                  onClick={() => setLocale(item)}
                  aria-pressed={locale === item}
                  title={LOCALE_LABELS[item]}
                >
                  {item === "zh-CN" ? "中文" : "EN"}
                </button>
              ))}
            </div>
            <button
              className="icon-button"
              aria-label={t("topbar.notifications")}
            >
              <Icon name="bell" />
            </button>
          </div>
        </header>

        <div className="workspace">
          <section className="creator-panel">
            <div className="step-tabs" role="tablist">
              <button
                className={mode === "audio" ? "active" : ""}
                onClick={() => setMode("audio")}
              >
                <span className="step-number">1</span>
                <span>
                  <small>{t("step.one")}</small>
                  <strong>{t("step.sound")}</strong>
                </span>
                {mode !== "audio" && <Icon name="check" size={16} />}
              </button>
              <span className="step-line" />
              <button
                className={mode === "visuals" ? "active" : ""}
                onClick={() => setMode("visuals")}
              >
                <span className="step-number">2</span>
                <span>
                  <small>{t("step.two")}</small>
                  <strong>{t("step.visuals")}</strong>
                </span>
              </button>
            </div>

            {mode === "audio" ? (
              <div className="form-content">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{t("audio.eyebrow")}</p>
                    <h2>{t("audio.heading")}</h2>
                  </div>
                  {audioSource === "generate" && (
                    <button className="text-button">
                      <Icon name="wand" size={16} /> {t("audio.inspire")}
                    </button>
                  )}
                </div>

                <div
                  className="source-tabs"
                  role="group"
                  aria-label={t("audio.sourceLabel")}
                >
                  <button
                    className={audioSource === "generate" ? "active" : ""}
                    onClick={() => setAudioSource("generate")}
                  >
                    <Icon name="sparkles" size={15} /> {t("audio.generate")}
                  </button>
                  <button
                    className={audioSource === "upload" ? "active" : ""}
                    onClick={() => setAudioSource("upload")}
                  >
                    <Icon name="upload" size={15} /> {t("audio.upload")}
                  </button>
                </div>

                {audioSource === "generate" ? (
                  <>
                    <div className="prompt-box">
                      <textarea
                        value={prompt}
                        onChange={(event) => setPrompt(event.target.value)}
                        maxLength={500}
                        aria-label={t("audio.promptLabel")}
                      />
                      <span>{prompt.length} / 500</span>
                    </div>
                    <div className="field-group">
                      <div className="field-label">
                        <label>{t("audio.genre")}</label>
                        <button>{t("audio.viewAll")}</button>
                      </div>
                      <div className="chip-row">
                        {genres.map((item) => (
                          <button
                            key={item}
                            className={genre === item ? "selected" : ""}
                            onClick={() => setGenre(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="field-group">
                      <div className="field-label">
                        <label>{t("audio.mood")}</label>
                      </div>
                      <div className="chip-row">
                        {moods.map((item) => (
                          <button
                            key={item}
                            className={mood === item ? "selected" : ""}
                            onClick={() => setMood(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <label
                    className={`upload-zone ${audioFile ? "has-file" : ""}`}
                  >
                    <input
                      type="file"
                      accept=".mp3,.wav,.flac,audio/mpeg,audio/wav,audio/flac"
                      onChange={(event) => selectAudio(event.target.files?.[0])}
                    />
                    <span className="upload-icon">
                      <Icon name={audioFile ? "check" : "upload"} size={21} />
                    </span>
                    <span>
                      <strong>
                        {audioFile ? audioFile.name : t("audio.dropTrack")}
                      </strong>
                      <small>
                        {audioFile
                          ? `${(audioFile.size / 1024 / 1024).toFixed(1)} MB · ${t("audio.readyToAnalyze")}`
                          : t("audio.dropTrackHint")}
                      </small>
                    </span>
                    <b>{audioFile ? t("audio.replace") : t("audio.browse")}</b>
                  </label>
                )}

                {audioSource === "upload" && audioFile && (
                  <div className="analysis-card">
                    <div className="analysis-wave">
                      <MiniWaveform active={uploadingAudio} />
                      {[13, 27, 42, 61, 79, 92].map((left) => (
                        <i key={left} style={{ left: `${left}%` }} />
                      ))}
                    </div>
                    <div className="analysis-stats">
                      <span>
                        <small>{t("audio.analysis.bpm")}</small>
                        <strong>
                          {uploadingAudio
                            ? t("audio.analyzing")
                            : (audioAnalysis?.bpm?.toFixed(0) ?? "118")}
                        </strong>
                      </span>
                      <span>
                        <small>{t("audio.analysis.key")}</small>
                        <strong>{t("audio.analysis.keyAuto")}</strong>
                      </span>
                      <span>
                        <small>{t("audio.analysis.duration")}</small>
                        <strong>
                          {uploadingAudio
                            ? t("audio.analyzing")
                            : audioAnalysis
                              ? `${Math.floor(audioAnalysis.duration_seconds / 60)}:${String(
                                  Math.round(
                                    audioAnalysis.duration_seconds % 60,
                                  ),
                                ).padStart(2, "0")}`
                              : "2:14"}
                        </strong>
                      </span>
                      <span>
                        <small>{t("audio.analysis.peaks")}</small>
                        <strong>
                          {uploadingAudio
                            ? t("audio.analyzing")
                            : (audioAnalysis?.transient_times?.length ?? 46)}
                        </strong>
                      </span>
                    </div>
                  </div>
                )}

                <div className="controls-grid">
                  <div className="range-field">
                    <div className="field-label">
                      <label htmlFor="duration">{t("audio.duration")}</label>
                      <output>{duration}s</output>
                    </div>
                    <input
                      id="duration"
                      type="range"
                      min="15"
                      max="240"
                      value={duration}
                      onChange={(event) =>
                        setDuration(Number(event.target.value))
                      }
                    />
                    <div className="range-limits">
                      <span>0:15</span>
                      <span>4:00</span>
                    </div>
                  </div>
                  <div className="instrumental-control">
                    <div>
                      <strong>{t("audio.instrumental")}</strong>
                      <small>{t("audio.instrumentalHint")}</small>
                    </div>
                    <button
                      className="toggle active"
                      aria-label={t("audio.instrumental")}
                    >
                      <span />
                    </button>
                  </div>
                </div>

                <button
                  className="continue-button"
                  onClick={() => setMode("visuals")}
                >
                  {t("audio.continueToVisuals")}{" "}
                  <Icon name="chevron" size={18} />
                </button>
              </div>
            ) : (
              <div className="form-content">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{t("visuals.eyebrow")}</p>
                    <h2>{t("visuals.heading")}</h2>
                  </div>
                  <button className="text-button">
                    <Icon name="wand" size={16} /> {t("visuals.surprise")}
                  </button>
                </div>
                <div className="visual-columns">
                  <div className="reference-block">
                    <div className="field-label">
                      <label>{t("visuals.characterReference")}</label>
                      <span className="optional">{t("visuals.optional")}</span>
                    </div>
                    <label
                      className={`reference-upload ${
                        referencePreview ? "has-image" : ""
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(event) =>
                          selectReference(event.target.files?.[0])
                        }
                      />
                      {referencePreview ? (
                        <img
                          src={referencePreview}
                          alt={t("visuals.addCharacter")}
                        />
                      ) : (
                        <span>
                          <Icon name="image" size={21} />
                          <strong>{t("visuals.addCharacter")}</strong>
                          <small>{t("visuals.addCharacterHint")}</small>
                        </span>
                      )}
                    </label>
                  </div>
                  <div className="consistency-card">
                    <div>
                      <strong>{t("visuals.consistency")}</strong>
                      <small>{t("visuals.consistencyHint")}</small>
                    </div>
                    <button
                      className="toggle active"
                      aria-label={t("visuals.consistency")}
                    >
                      <span />
                    </button>
                    <p>{t("visuals.consistencyDetail")}</p>
                    {referenceFile && (
                      <em>
                        <Icon name="check" size={12} />{" "}
                        {t("visuals.referenceLocked")}
                      </em>
                    )}
                  </div>
                </div>
                <div className="style-grid">
                  {visualStyles.map((style, index) => (
                    <button
                      key={style}
                      className={`style-card style-${index} ${
                        visualStyle === style ? "selected" : ""
                      }`}
                      onClick={() => setVisualStyle(style)}
                    >
                      <span className="style-image" />
                      <strong>{style}</strong>
                    </button>
                  ))}
                </div>
                <div className="field-group">
                  <div className="field-label">
                    <label htmlFor="camera">
                      {t("visuals.cameraDirection")}
                    </label>
                  </div>
                  <textarea
                    id="camera"
                    className="compact-textarea"
                    defaultValue={t("visuals.cameraPlaceholder")}
                  />
                </div>
                <div className="scene-builder">
                  <div className="field-label">
                    <label>{t("visuals.sceneTimeline")}</label>
                    <button>
                      <Icon name="plus" size={13} /> {t("visuals.addScene")}
                    </button>
                  </div>
                  <div className="scene-row">
                    <span>00:00 — 00:24</span>
                    <input
                      aria-label={t("visuals.sceneOne")}
                      defaultValue={t("visuals.sceneOne")}
                    />
                  </div>
                  <div className="scene-row">
                    <span>00:24 — 00:48</span>
                    <input
                      aria-label={t("visuals.sceneTwo")}
                      defaultValue={t("visuals.sceneTwo")}
                    />
                  </div>
                </div>
                <div className="range-field">
                  <div className="field-label">
                    <label htmlFor="motion">
                      {t("visuals.motionIntensity")}
                    </label>
                    <output>{motion}%</output>
                  </div>
                  <input
                    id="motion"
                    type="range"
                    min="0"
                    max="100"
                    value={motion}
                    onChange={(event) => setMotion(Number(event.target.value))}
                  />
                  <div className="range-limits">
                    <span>{t("visuals.motionSubtle")}</span>
                    <span>{t("visuals.motionDynamic")}</span>
                  </div>
                </div>
                <label className="sync-option">
                  <input type="checkbox" defaultChecked />
                  <span className="custom-checkbox">
                    <Icon name="check" size={13} />
                  </span>
                  <span>
                    <strong>{t("visuals.beatSynced")}</strong>
                    <small>{t("visuals.beatSyncedHint")}</small>
                  </span>
                </label>
                <button
                  className="generate-button"
                  onClick={startGeneration}
                  disabled={generating}
                >
                  <Icon name="sparkles" size={19} />
                  {generating ? t("visuals.generating") : t("visuals.generate")}
                  {!generating && <span>{t("visuals.unlimited")}</span>}
                </button>
              </div>
            )}
          </section>

          <aside className="preview-panel">
            <div className="preview-header">
              <div>
                <p className="eyebrow">{t("preview.eyebrow")}</p>
                <h3>Neon Afterglow</h3>
              </div>
              <button
                className="more-button"
                aria-label={t("preview.moreOptions")}
              >
                •••
              </button>
            </div>

            <div className="video-frame">
              <div className="video-art">
                <div className="sun" />
                <div className="horizon" />
                <div className="road" />
                <div className="city city-left" />
                <div className="city city-right" />
              </div>
              <button
                className="video-play"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? t("preview.pause") : t("preview.play")}
              >
                <Icon name={playing ? "pause" : "play"} size={22} />
              </button>
              <span className="resolution">1080P</span>
              <div className="video-time">
                <span>0:32</span>
                <span>2:14</span>
              </div>
              <div className="video-progress">
                <span />
              </div>
            </div>

            <div className="track-card">
              <button
                className="track-play"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? t("preview.pause") : t("preview.play")}
              >
                <Icon name={playing ? "pause" : "play"} size={16} />
              </button>
              <div className="track-info">
                <strong>Neon Afterglow</strong>
                <small>
                  {genre} · {mood}
                </small>
              </div>
              <MiniWaveform active={playing} />
              <span className="track-time">2:14</span>
            </div>

            {generating || progress === 100 ? (
              <div
                className={`render-card ${progress === 100 ? "complete" : ""}`}
              >
                <div className="render-top">
                  <span className="render-icon">
                    <Icon
                      name={progress === 100 ? "check" : "sparkles"}
                      size={17}
                    />
                  </span>
                  <span>
                    <strong>
                      {progress === 100
                        ? t("preview.videoReady")
                        : progressLabel}
                    </strong>
                    <small>
                      {progress === 100
                        ? backendOnline === false
                          ? t("preview.simCompleteHint")
                          : t("preview.videoReadyHint")
                        : backendOnline === false
                          ? t("preview.simRender")
                          : t("preview.localRender")}
                    </small>
                  </span>
                  <strong>{progress}%</strong>
                </div>
                <div className="render-progress">
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : (
              <div className="empty-render">
                <Icon name="sliders" size={20} />
                <span>
                  <strong>{t("preview.readyTitle")}</strong>
                  <small>{t("preview.readyHint")}</small>
                </span>
              </div>
            )}

            <div className="action-grid">
              {downloadUrl ? (
                <a
                  className="action-download"
                  href={downloadUrl}
                  download
                  rel="noopener"
                >
                  <Icon name="download" size={17} /> {t("preview.exportMp4")}
                </a>
              ) : (
                <button onClick={() => setExportOpen(true)}>
                  <Icon name="download" size={17} /> {t("preview.exportMp4")}
                </button>
              )}
              <button onClick={startGeneration}>
                <Icon name="refresh" size={17} /> {t("preview.rerun")}
              </button>
            </div>

            <div className="project-details">
              <div className="details-title">
                <p className="eyebrow">{t("preview.details")}</p>
                <button>{t("preview.edit")}</button>
              </div>
              <dl>
                <div>
                  <dt>
                    <Icon name="music" size={15} />
                    {t("preview.audioModel")}
                  </dt>
                  <dd>MusicGen Large</dd>
                </div>
                <div>
                  <dt>
                    <Icon name="film" size={15} />
                    {t("preview.videoModel")}
                  </dt>
                  <dd>AnimateDiff XL</dd>
                </div>
                <div>
                  <dt>
                    <Icon name="clock" size={15} />
                    {t("preview.created")}
                  </dt>
                  <dd>{t("preview.createdNow")}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </main>

      <button className="mobile-create" onClick={startGeneration}>
        <Icon name="plus" /> {t("common.create")}
      </button>
      {exportOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={() => setExportOpen(false)}
        >
          <section
            className="export-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="export-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">{t("export.eyebrow")}</p>
                <h2 id="export-title">{t("export.heading")}</h2>
              </div>
              <button
                onClick={() => setExportOpen(false)}
                aria-label={t("export.close")}
              >
                <Icon name="x" />
              </button>
            </div>
            <div className="export-summary">
              <span className="project-thumb neon" />
              <span>
                <strong>Neon Afterglow</strong>
                <small>{t("export.summary")}</small>
              </span>
            </div>
            <fieldset>
              <legend>{t("export.resolution")}</legend>
              <div className="option-grid resolution-options">
                {["1080p", "4K", "4K + 60fps"].map((option) => (
                  <button
                    key={option}
                    className={resolution === option ? "selected" : ""}
                    onClick={() => setResolution(option)}
                  >
                    <strong>{option}</strong>
                    <small>
                      {option.includes("60")
                        ? t("export.rife")
                        : option === "4K"
                          ? "3840 × 2160"
                          : "1920 × 1080"}
                    </small>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>{t("export.ratio")}</legend>
              <div className="option-grid ratio-options">
                {["16:9", "9:16", "1:1"].map((option) => (
                  <button
                    key={option}
                    className={aspectRatio === option ? "selected" : ""}
                    onClick={() => setAspectRatio(option)}
                  >
                    <i
                      className={`ratio-shape ratio-${option.replace(":", "")}`}
                    />
                    <span>
                      <strong>{option}</strong>
                      <small>
                        {option === "16:9"
                          ? t("export.widescreen")
                          : option === "9:16"
                            ? t("export.vertical")
                            : t("export.square")}
                      </small>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="export-note">
              <Icon name="sparkles" size={16} />
              <span>
                <strong>{t("export.localNote")}</strong>
                <small>
                  {t("export.localNoteHint", {
                    minutes: t(
                      resolution.includes("4K")
                        ? "export.minutesLong"
                        : "export.minutesShort",
                    ),
                  })}
                </small>
              </span>
            </div>
            <button
              className="generate-button"
              onClick={() => setExportOpen(false)}
            >
              <Icon name="download" size={18} /> {t("export.startExport")}{" "}
              <span>{t("export.noCredits")}</span>
            </button>
          </section>
        </div>
      )}
    </div>
  )
}
