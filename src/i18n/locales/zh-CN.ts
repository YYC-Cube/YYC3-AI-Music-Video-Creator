/**
 * 中文语言包（zh-CN）— YYC³ 音乐视频创作器
 *
 * @file src/i18n/locales/zh-CN.ts
 * @description YYC³ 音乐视频创作器简体中文资源包
 * @author YYC³ Team <admin@0379.email>
 * @version 1.0.0
 * @created 2026-12-18
 * @updated 2026-12-18
 * @status active
 * @tags [i18n, zh-CN, locale]
 *
 * copyright YanYuCloudCube Team
 * license MIT
 */

import type { TranslationMap } from "@yyc3/i18n-core"

export const zhCN: TranslationMap = {
  app: {
    name: "YYC³ 音乐影像",
    shortName: "YYC³",
    tagline: "本地算力驱动的 AI 音乐视频创作台",
    description:
      "一键生成节拍同步的 AI 音乐视频，支持本地 ComfyUI 渲染与角色一致性控制。",
  },
  nav: {
    create: "创作",
    myProjects: "我的项目",
    assets: "素材库",
    recentProjects: "最近项目",
    help: "帮助与快捷键",
    settings: "设置",
    openProfileMenu: "打开个人菜单",
  },
  topbar: {
    detecting: "探测后端…",
    engineOnline: "在线",
    engineOffline: "离线",
    eyebrow: "个人 AI 创作台",
    heading: "无限创意，一键成片。",
    localHardware: "本地算力",
    customApi: "自定义 API",
    generationEngine: "生成引擎",
    notifications: "通知",
    language: "语言",
  },
  step: {
    one: "第一步",
    two: "第二步",
    sound: "声音",
    visuals: "画面",
  },
  audio: {
    analyzing: "分析中…",
    eyebrow: "构建你的配乐",
    heading: "从一段声音开始。",
    inspire: "给我灵感",
    sourceLabel: "音频来源",
    generate: "生成音频",
    upload: "上传曲目",
    promptLabel: "音乐提示词",
    genre: "风格",
    mood: "情绪",
    viewAll: "查看全部",
    dropTrack: "将音频拖放到此处",
    dropTrackHint: "支持 MP3、WAV、FLAC · 最大 100MB",
    replace: "替换",
    browse: "浏览",
    readyToAnalyze: "可开始分析",
    analysis: {
      bpm: "BPM",
      key: "调性",
      duration: "时长",
      peaks: "峰值",
    },
    duration: "时长",
    instrumental: "纯音乐",
    instrumentalHint: "生成不含人声的版本",
    continueToVisuals: "继续设置画面",
  },
  visuals: {
    eyebrow: "导演你的视频",
    heading: "选择视觉语言。",
    surprise: "给我惊喜",
    characterReference: "角色参考",
    optional: "可选",
    addCharacter: "添加角色",
    addCharacterHint: "人脸、姿态或原创角色图",
    consistency: "角色一致性",
    consistencyHint: "IP-Adapter + InstantID",
    consistencyDetail: "在每个场景中保持身份、服装与面部特征一致。",
    referenceLocked: "参考图已锁定",
    style: "视觉风格",
    cameraDirection: "镜头语言",
    cameraPlaceholder: "缓慢推轨，围绕主体环绕，浅景深。",
    sceneTimeline: "场景时间轴",
    addScene: "添加场景",
    sceneOne: "独自走在雨夜的霓虹招牌下",
    sceneTwo: "特写镜头，望向城市地平线",
    motionIntensity: "运动强度",
    motionSubtle: "轻微",
    motionDynamic: "强烈",
    beatSynced: "节拍同步剪辑",
    beatSyncedHint: "让转场与推拉镜头对齐检测到的节奏瞬态",
    generate: "生成音乐视频",
    generating: "正在生成",
    unlimited: "无限额度",
  },
  preview: {
    simRender: "离线演示 · 模拟进度",
    simCompleteHint: "演示完成；连接后端后可导出真实成片",
    eyebrow: "实时预览",
    moreOptions: "更多选项",
    play: "播放预览",
    pause: "暂停预览",
    localRender: "本地渲染 · RTX 4090",
    readyTitle: "准备开始创作",
    readyHint: "配置画面参数后即可生成。",
    videoReady: "视频已就绪",
    videoReadyHint: "你的成片已可预览导出",
    stageCompose: "正在编排音频",
    stageAnalyze: "正在分析节拍",
    stageRender: "正在渲染画面",
    stageStitch: "正在合成最终视频",
    exportMp4: "导出 MP4",
    rerun: "重新生成",
    details: "项目详情",
    edit: "编辑",
    audioModel: "音频模型",
    videoModel: "视频模型",
    created: "创建时间",
    createdNow: "刚刚",
  },
  export: {
    eyebrow: "最终渲染",
    heading: "导出你的视频",
    close: "关闭导出对话框",
    summary: "2:14 · H.264 MP4",
    resolution: "分辨率",
    ratio: "画面比例",
    widescreen: "宽屏",
    vertical: "竖屏 / 短视频",
    square: "方形",
    localNote: "本地渲染，始终免费。",
    localNoteHint: "预计导出耗时：{minutes} 分钟",
    minutesShort: "3–5",
    minutesLong: "8–12",
    startExport: "开始导出",
    noCredits: "不消耗额度",
    rife: "RIFE 插帧",
  },
  hardware: {
    simMode: "离线演示模式",
    engine: "本地引擎",
    online: "在线",
    unlimited: "无限次生成",
    gpuUsage: "{percent}% 占用",
  },
  profile: {
    name: "Jordan Davis",
    workspace: "个人工作区",
  },
  common: {
    create: "创建",
    minutes: "分钟",
    error: "发生错误",
  },
}
