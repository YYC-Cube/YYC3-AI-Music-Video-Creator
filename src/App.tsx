import { useEffect, useMemo, useState } from "react"

import { LOCALE_LABELS, useI18n } from "@/i18n"

type IconName = "sparkles" | "grid" | "folder" | "layers" | "settings" | "help" | "bell" | "chevron" | "play" | "pause" | "wand" | "clock" | "download" | "refresh" | "plus" | "music" | "film" | "sliders" | "check" | "upload" | "image" | "globe" | "x"

const iconPaths: Record<IconName, React.ReactNode> = {
  sparkles: (
    <>
      <path d="m12 3-1.25 3.2a4.5 4.5 0 0 1-2.55 2.55L5 10l3.2 1.25a4.5 4.5 0 0 1 2.55 2.55L12 17l1.25-3.2a4.5 4.5 0 0 1 2.55-2.55L19 10l-3.2-1.25a4.5 4.5 0 0 1-2.55-2.55L12 3Z" />
      <path d="m5 17-.5 1.3a2 2 0 0 1-1.2 1.2L2 20l1.3.5a2 2 0 0 1 1.2 1.2L5 23l.5-1.3a2 2 0 0 1 1.2-1.2L8 20l-1.3-.5a2 2 0 0 1-1.2-1.2L5 17Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  folder: (
    <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H9l2 2h7.5A2.5 2.5 0 0 1 21 8.5v8a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 16.5v-10Z" />
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9a2.5 2.5 0 1 1 3.45 2.32c-.7.3-1.05.8-1.05 1.68" />
      <path d="M12 17h.01" />
    </>
  ),
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  play: <path d="m8 5 11 7-11 7V5Z" />,
  pause: (
    <>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
    </>
  ),
  wand: (
    <>
      <path d="m15 4 5 5L8.5 20.5a2.1 2.1 0 0 1-3-3L17 6" />
      <path d="m6 4 .5 1.5L8 6l-1.5.5L6 8l-.5-1.5L4 6l1.5-.5L6 4ZM18 14l.5 1.5 1.5.5-1.5.5L18 18l-.5-1.5L16 16l1.5-.5L18 14Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M5 20h14" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 7v5h-5" />
      <path d="M4 17a8 8 0 0 0 13.5 1.5L20 12M4 12l2.5-6.5A8 8 0 0 1 20 7" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  music: (
    <>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="16" cy="16" r="3" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 6h6m4 0h6M4 12h10m4 0h2M4 18h2m4 0h10" />
      <circle cx="12" cy="6" r="2" />
      <circle cx="16" cy="12" r="2" />
      <circle cx="8" cy="18" r="2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  upload: (
    <>
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M5 15v4h14v-4" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 15-5-5L5 20" />
    </>
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18Z" />
    </>
  ),
}

/** Icon 组件属性。 */
interface IconProps {
  name: IconName
  size?: number
}

function Icon({ name, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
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

/** 品牌标识图标（言语云³ YanYu Cloud）。 */
const BRAND_LOGO = "/yyc3-icons/web/favicon-128.png"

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

  useEffect(() => {
    if (!generating) return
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
  }, [generating])

  const progressLabel = useMemo(() => {
    if (progress < 30) return t("preview.stageCompose")
    if (progress < 55) return t("preview.stageAnalyze")
    if (progress < 88) return t("preview.stageRender")
    return t("preview.stageStitch")
  }, [progress, t])

  function startGeneration() {
    setProgress(4)
    setGenerating(true)
  }

  function selectAudio(file?: File) {
    if (file) setAudioFile(file)
  }

  function selectReference(file?: File) {
    if (!file) return
    if (referencePreview) URL.revokeObjectURL(referencePreview)
    setReferenceFile(file)
    setReferencePreview(URL.createObjectURL(file))
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <img src={BRAND_LOGO} alt="YYC³ 言语云³" width={22} height={22} />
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
                <span className="status-dot" />
                {t("hardware.engine")}
              </span>
              <strong>{t("hardware.online")}</strong>
            </div>
            <div className="gpu-row">
              <span>RTX 4090</span>
              <span>{t("hardware.gpuUsage", { percent: "38" })}</span>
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
                      <MiniWaveform />
                      {[13, 27, 42, 61, 79, 92].map((left) => (
                        <i key={left} style={{ left: `${left}%` }} />
                      ))}
                    </div>
                    <div className="analysis-stats">
                      <span>
                        <small>{t("audio.analysis.bpm")}</small>
                        <strong>118</strong>
                      </span>
                      <span>
                        <small>{t("audio.analysis.key")}</small>
                        <strong>F min</strong>
                      </span>
                      <span>
                        <small>{t("audio.analysis.duration")}</small>
                        <strong>2:14</strong>
                      </span>
                      <span>
                        <small>{t("audio.analysis.peaks")}</small>
                        <strong>46</strong>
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
                        ? t("preview.videoReadyHint")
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
              <button onClick={() => setExportOpen(true)}>
                <Icon name="download" size={17} /> {t("preview.exportMp4")}
              </button>
              <button>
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
