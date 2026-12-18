/**
 * English locale bundle (en) — YYC³ Music Video Creator
 *
 * @file src/i18n/locales/en.ts
 * @description English resource bundle for YYC³ Music Video Creator
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [i18n, en, locale]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 */

import type { TranslationMap } from "@yyc3/i18n-core"

export const en: TranslationMap = {
  app: {
    name: "YanYu Cloud³ Music Studio",
    shortName: "YYC³",
    tagline: "An AI music video studio powered by your own GPU",
    description:
      "Generate beat-synced AI music videos in one click, with local ComfyUI rendering and character consistency control.",
  },
  nav: {
    create: "Create",
    myProjects: "My projects",
    assets: "Assets",
    recentProjects: "Recent projects",
    help: "Help & shortcuts",
    settings: "Settings",
    openProfileMenu: "Open profile menu",
  },
  topbar: {
    detecting: "Detecting backend…",
    engineOnline: "Online",
    engineOffline: "Offline",
    eyebrow: "PERSONAL AI STUDIO",
    heading: "Create without limits.",
    localHardware: "Local hardware",
    customApi: "Custom API",
    generationEngine: "Generation engine",
    notifications: "Notifications",
    language: "Language",
  },
  step: {
    one: "STEP ONE",
    two: "STEP TWO",
    sound: "Sound",
    visuals: "Visuals",
  },
  audio: {
    analyzing: "Analyzing…",
    eyebrow: "BUILD YOUR SOUNDTRACK",
    heading: "Start with a sound.",
    inspire: "Inspire me",
    sourceLabel: "Audio source",
    generate: "Generate audio",
    upload: "Upload track",
    promptLabel: "Music prompt",
    genre: "Genre",
    mood: "Mood",
    viewAll: "View all",
    dropTrack: "Drop your track here",
    dropTrackHint: "MP3, WAV or FLAC · up to 100MB",
    replace: "Replace",
    browse: "Browse",
    readyToAnalyze: "Ready to analyze",
    analysis: {
      bpm: "BPM",
      key: "KEY",
      duration: "DURATION",
      peaks: "PEAKS",
    },
    duration: "Duration",
    instrumental: "Instrumental",
    instrumentalHint: "Create without vocals",
    continueToVisuals: "Continue to visuals",
  },
  visuals: {
    eyebrow: "DIRECT YOUR VIDEO",
    heading: "Choose a visual language.",
    surprise: "Surprise me",
    characterReference: "Character reference",
    optional: "OPTIONAL",
    addCharacter: "Add character",
    addCharacterHint: "Face, pose or OC art",
    consistency: "Character consistency",
    consistencyHint: "IP-Adapter + InstantID",
    consistencyDetail:
      "Preserves identity, wardrobe, and facial features across every scene.",
    referenceLocked: "Reference locked",
    style: "Visual style",
    cameraDirection: "Camera direction",
    cameraPlaceholder:
      "Slow dolly forward, orbit around the subject, shallow depth of field.",
    sceneTimeline: "Scene timeline",
    addScene: "Add scene",
    sceneOne: "Walking alone beneath neon signs in the rain",
    sceneTwo: "Close-up, looking toward the city horizon",
    motionIntensity: "Motion intensity",
    motionSubtle: "Subtle",
    motionDynamic: "Dynamic",
    beatSynced: "Beat-synced cuts",
    beatSyncedHint: "Match scene changes and zooms to detected transients",
    generate: "Generate music video",
    generating: "Generation in progress",
    unlimited: "Unlimited",
  },
  preview: {
    simRender: "Offline demo · simulated progress",
    simCompleteHint:
      "Demo complete; connect the backend to export a real video",
    eyebrow: "LIVE PREVIEW",
    moreOptions: "More options",
    play: "Play preview",
    pause: "Pause preview",
    localRender: "Processing locally on RTX 4090",
    readyTitle: "Ready to create",
    readyHint: "Configure your visuals, then generate.",
    videoReady: "Video ready",
    videoReadyHint: "Your export is ready to preview",
    stageCompose: "Composing audio",
    stageAnalyze: "Analyzing beats",
    stageRender: "Rendering visuals",
    stageStitch: "Stitching final video",
    exportMp4: "Export MP4",
    rerun: "Re-run",
    details: "PROJECT DETAILS",
    edit: "Edit",
    audioModel: "Audio model",
    videoModel: "Video model",
    created: "Created",
    createdNow: "Just now",
  },
  export: {
    eyebrow: "FINAL RENDER",
    heading: "Export your video",
    close: "Close export dialog",
    summary: "2:14 · H.264 MP4",
    resolution: "Resolution",
    ratio: "Aspect ratio",
    widescreen: "Widescreen",
    vertical: "Reels / TikTok",
    square: "Square",
    localNote: "Rendered locally, always free.",
    localNoteHint: "Estimated export time: {minutes} minutes",
    minutesShort: "3–5",
    minutesLong: "8–12",
    startExport: "Start export",
    noCredits: "No credits",
    rife: "RIFE interpolation",
  },
  hardware: {
    simMode: "Offline demo mode",
    engine: "Local engine",
    online: "Online",
    unlimited: "Unlimited generations",
    gpuUsage: "{percent}% used",
  },
  profile: {
    name: "Jordan Davis",
    workspace: "Personal workspace",
  },
  common: {
    create: "Create",
    minutes: "minutes",
    error: "Something went wrong",
  },
}
