import React from 'react';

export type StylePresetId =
  | '25d-product'
  | 'flat-editorial'
  | 'cartoon-playful'
  | 'ai-cyber'
  | 'pixel-retro'
  | 'notion-paper'
  | 'apple-keynote'
  | 'glass-os';
export type AspectPresetId = '4:3' | '16:9' | '3:4' | '9:16';
export type ColorPaletteId =
  | 'indigo-coral'
  | 'crimson-gold'
  | 'klein-red'
  | 'emerald-amber'
  | 'mango-sky'
  | 'cyber-cyan'
  | 'amber-obsidian'
  | 'rose-violet';

export type AspectPreset = {
  id: AspectPresetId;
  label: string;
  width: number;
  height: number;
  marginX: number;
  topSafe: number;
  captionTop: number;
  contentMaxY: number;
  captionFontSize: number;
  captionMaxWidth: number;
  isVertical: boolean;
};

/** 4 Standard Video Aspect Ratios & Safe-Zone Geometry */
export const ASPECT_PRESETS: Record<AspectPresetId, AspectPreset> = {
  '4:3': {
    id: '4:3',
    label: '4:3 经典口播 (1440×1080)',
    width: 1440,
    height: 1080,
    marginX: 90,
    topSafe: 56,
    captionTop: 936,
    contentMaxY: 890,
    captionFontSize: 40,
    captionMaxWidth: 1320,
    isVertical: false,
  },
  '16:9': {
    id: '16:9',
    label: '16:9 宽屏横版 (1920×1080)',
    width: 1920,
    height: 1080,
    marginX: 140,
    topSafe: 56,
    captionTop: 936,
    contentMaxY: 890,
    captionFontSize: 42,
    captionMaxWidth: 1620,
    isVertical: false,
  },
  '3:4': {
    id: '3:4',
    label: '3:4 小红书/图文竖版 (1080×1440)',
    width: 1080,
    height: 1440,
    marginX: 64,
    topSafe: 72,
    captionTop: 1264,
    contentMaxY: 1210,
    captionFontSize: 38,
    captionMaxWidth: 960,
    isVertical: true,
  },
  '9:16': {
    id: '9:16',
    label: '9:16 抖音/视频号竖屏 (1080×1920)',
    width: 1080,
    height: 1920,
    marginX: 64,
    topSafe: 140,
    captionTop: 1580,
    contentMaxY: 1510,
    captionFontSize: 42,
    captionMaxWidth: 950,
    isVertical: true,
  },
};

export type ColorPalette = {
  id: ColorPaletteId;
  name: string;
  useCase: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  accentBorder: string;
  secondary: string;
  secondaryDeep: string;
  secondarySoft: string;
  lightBg: string;
  lightBevel: string;
  darkBg: string;
  darkSurface: string;
};

/** 8 Hot-Swappable Color Palettes (works across ALL 4 style skeletons) */
export const COLOR_PALETTES: Record<ColorPaletteId, ColorPalette> = {
  'indigo-coral': {
    id: 'indigo-coral',
    name: '靛蓝 + 暖橙',
    useCase: '科技产品 / 系统演示（默认）',
    accent: '#4F46E5',
    accentDeep: '#3730A3',
    accentSoft: 'rgba(79,70,229,0.10)',
    accentBorder: 'rgba(79,70,229,0.28)',
    secondary: '#F97316',
    secondaryDeep: '#C2410C',
    secondarySoft: 'rgba(249,115,22,0.12)',
    lightBg: '#F5F7FC',
    lightBevel: '#D5DAF0',
    darkBg: '#121420',
    darkSurface: '#1B1E30',
  },
  'crimson-gold': {
    id: 'crimson-gold',
    name: '中国红 + 琥珀金',
    useCase: '红色主题 / 爆款观点 / 强情绪 / 活动宣发',
    accent: '#DC2626',
    accentDeep: '#991B1B',
    accentSoft: 'rgba(220,38,38,0.10)',
    accentBorder: 'rgba(220,38,38,0.30)',
    secondary: '#F59E0B',
    secondaryDeep: '#B45309',
    secondarySoft: 'rgba(245,158,11,0.14)',
    lightBg: '#FDF8F7',
    lightBevel: '#F0D5D5',
    darkBg: '#1A1113',
    darkSurface: '#26181B',
  },
  'klein-red': {
    id: 'klein-red',
    name: '克莱因蓝 + 朱砂红',
    useCase: '极简社论 / 深度复盘 / 认知干货',
    accent: '#1D4ED8',
    accentDeep: '#1E3A8A',
    accentSoft: 'rgba(29,78,216,0.10)',
    accentBorder: 'rgba(29,78,216,0.28)',
    secondary: '#E11D48',
    secondaryDeep: '#9F1239',
    secondarySoft: 'rgba(225,29,72,0.11)',
    lightBg: '#FAF9F5',
    lightBevel: '#DDDCD4',
    darkBg: '#11131A',
    darkSurface: '#1A1E2A',
  },
  'emerald-amber': {
    id: 'emerald-amber',
    name: '翡翠青 + 暖金',
    useCase: '教育人文 / 效率工具 / 成长方法论',
    accent: '#0D9488',
    accentDeep: '#115E59',
    accentSoft: 'rgba(13,148,136,0.10)',
    accentBorder: 'rgba(13,148,136,0.28)',
    secondary: '#F59E0B',
    secondaryDeep: '#B45309',
    secondarySoft: 'rgba(245,158,11,0.12)',
    lightBg: '#F5F7F6',
    lightBevel: '#CFE3E0',
    darkBg: '#101818',
    darkSurface: '#182424',
  },
  'mango-sky': {
    id: 'mango-sky',
    name: '芒果橙 + 天空青',
    useCase: '轻卡通 / 趣味英语 / 新手教学',
    accent: '#FF7A00',
    accentDeep: '#C25900',
    accentSoft: 'rgba(255,122,0,0.12)',
    accentBorder: 'rgba(255,122,0,0.34)',
    secondary: '#0EA5E9',
    secondaryDeep: '#0369A1',
    secondarySoft: 'rgba(14,165,233,0.12)',
    lightBg: '#FFFBF0',
    lightBevel: '#F2E0BD',
    darkBg: '#1C1712',
    darkSurface: '#29221A',
  },
  'cyber-cyan': {
    id: 'cyber-cyan',
    name: '电光青 + 霓虹紫',
    useCase: 'AI 科技 / 大模型评测 / 极客开发',
    accent: '#06B6D4',
    accentDeep: '#0E7490',
    accentSoft: 'rgba(6,182,212,0.14)',
    accentBorder: 'rgba(6,182,212,0.36)',
    secondary: '#8B5CF6',
    secondaryDeep: '#6D28D9',
    secondarySoft: 'rgba(139,92,246,0.16)',
    lightBg: '#F2F9FB',
    lightBevel: '#C9E5EC',
    darkBg: '#090B12',
    darkSurface: '#121625',
  },
  'amber-obsidian': {
    id: 'amber-obsidian',
    name: '黑金琥珀',
    useCase: '财经商业 / 商业洞察 / 高客单产品',
    accent: '#D97706',
    accentDeep: '#92400E',
    accentSoft: 'rgba(217,119,6,0.12)',
    accentBorder: 'rgba(217,119,6,0.32)',
    secondary: '#FBBF24',
    secondaryDeep: '#B45309',
    secondarySoft: 'rgba(251,191,36,0.14)',
    lightBg: '#FAF8F3',
    lightBevel: '#E7DEC8',
    darkBg: '#111216',
    darkSurface: '#1B1D24',
  },
  'rose-violet': {
    id: 'rose-violet',
    name: '玫粉 + 紫罗兰',
    useCase: '创意设计 / 潮流生活方式 / 品牌故事',
    accent: '#E11D48',
    accentDeep: '#9F1239',
    accentSoft: 'rgba(225,29,72,0.10)',
    accentBorder: 'rgba(225,29,72,0.28)',
    secondary: '#7C3AED',
    secondaryDeep: '#5B21B6',
    secondarySoft: 'rgba(124,58,237,0.12)',
    lightBg: '#FDF6F9',
    lightBevel: '#EED4DF',
    darkBg: '#18111B',
    darkSurface: '#241A29',
  },
};

export type StylePreset = {
  id: StylePresetId;
  name: string;
  tagline: string;
  bestFor: string;
  defaultPalette: ColorPaletteId;
  isDarkDefault: boolean;
  bg: string;
  bgPattern: string;
  surface: string;
  ink: string;
  sub: string;
  accent: string;
  secondary: string;
  danger: string;
  cardBorder: string;
  cardBottomBorder: string;
  cardShadow: string;
  cardRadius: number;
  use3DTilt: boolean;
  captionBg: string;
  captionColor: string;
  captionBorder: string;
};

export const THEMES: Record<StylePresetId, StylePreset> = {
  '25d-product': {
    id: '25d-product',
    name: '#01 · 2.5D 物理质感风',
    tagline: '静置透视 + 物理厚边 + 三层空间阴影',
    bestFor: '产品上线、系统演示、功能推介、商业复盘',
    defaultPalette: 'indigo-coral',
    isDarkDefault: false,
    bg: '#F5F7FC',
    bgPattern: 'radial-gradient(rgba(79,70,229,0.08) 1px, transparent 1px)',
    surface: '#FFFFFF',
    ink: '#171923',
    sub: '#575E72',
    accent: '#4F46E5',
    secondary: '#F97316',
    danger: '#E11D48',
    cardBorder: '1.5px solid rgba(30,27,75,0.11)',
    cardBottomBorder: '7px solid #D5DAF0',
    cardShadow: '0 3px 8px rgba(30,27,75,0.09), 0 22px 44px -8px rgba(30,27,75,0.16)',
    cardRadius: 18,
    use3DTilt: true,
    captionBg: 'rgba(23,25,35,0.92)',
    captionColor: '#FFFFFF',
    captionBorder: '1px solid rgba(255,255,255,0.10)',
  },
  'flat-editorial': {
    id: 'flat-editorial',
    name: '#02 · 极简扁平社论风',
    tagline: '零透视 + 1px 瑞士网格线 + 极致字阶反差',
    bestFor: '深度方法论、个人复盘、认知拆解、书摘观点',
    defaultPalette: 'klein-red',
    isDarkDefault: false,
    bg: '#FAF9F5',
    bgPattern: 'linear-gradient(to right, rgba(20,20,22,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,22,0.035) 1px, transparent 1px)',
    surface: '#FFFFFF',
    ink: '#141416',
    sub: '#5E5D58',
    accent: '#1D4ED8',
    secondary: '#DC2626',
    danger: '#DC2626',
    cardBorder: '1.5px solid #E2E0D8',
    cardBottomBorder: '1.5px solid #E2E0D8',
    cardShadow: '0 2px 10px rgba(20,20,22,0.04)',
    cardRadius: 10,
    use3DTilt: false,
    captionBg: '#141416',
    captionColor: '#FAF9F5',
    captionBorder: '1px solid rgba(255,255,255,0.08)',
  },
  'cartoon-playful': {
    id: 'cartoon-playful',
    name: '#03 · 轻卡通插画风',
    tagline: '粗黑描边 + 6px 硬实投影 + 奶油暖色贴纸感',
    bestFor: '趣味英语科普、学习故事、轻松吐槽、新手教学',
    defaultPalette: 'mango-sky',
    isDarkDefault: false,
    bg: '#FFFBF0',
    bgPattern: 'radial-gradient(rgba(255,122,0,0.14) 1.5px, transparent 1.5px)',
    surface: '#FFFFFF',
    ink: '#1E1B18',
    sub: '#61584E',
    accent: '#FF7A00',
    secondary: '#0EA5E9',
    danger: '#EF4444',
    cardBorder: '2.5px solid #1E1B18',
    cardBottomBorder: '2.5px solid #1E1B18',
    cardShadow: '6px 6px 0px #1E1B18',
    cardRadius: 22,
    use3DTilt: false,
    captionBg: '#1E1B18',
    captionColor: '#FFFBF0',
    captionBorder: '2px solid #FF7A00',
  },
  'ai-cyber': {
    id: 'ai-cyber',
    name: '#04 · AI 科技深邃风',
    tagline: '极夜暗底 + 电光青/霓虹紫细光边 + 极客终端感',
    bestFor: 'AI 自动剪辑、大模型评测、独立开发硬核技术栈',
    defaultPalette: 'cyber-cyan',
    isDarkDefault: true,
    bg: '#090B12',
    bgPattern: 'linear-gradient(to right, rgba(6,182,212,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,182,212,0.06) 1px, transparent 1px)',
    surface: '#121625',
    ink: '#F8FAFC',
    sub: '#94A3B8',
    accent: '#06B6D4',
    secondary: '#8B5CF6',
    danger: '#F43F5E',
    cardBorder: '1px solid rgba(6,182,212,0.32)',
    cardBottomBorder: '1px solid rgba(139,92,246,0.45)',
    cardShadow: '0 0 0 1px rgba(6,182,212,0.12), 0 20px 50px rgba(0,0,0,0.65)',
    cardRadius: 16,
    use3DTilt: false,
    captionBg: 'rgba(18,22,37,0.92)',
    captionColor: '#F8FAFC',
    captionBorder: '1px solid rgba(6,182,212,0.40)',
  },
  'pixel-retro': {
    id: 'pixel-retro',
    name: '#05 · 像素复古风',
    tagline: '8-bit 硬像素阶梯边 + 0圆角硬投影 + 游戏对话框感',
    bestFor: '独立开发日记、工具测评、打怪升级成长故事、趣味科普',
    defaultPalette: 'emerald-amber',
    isDarkDefault: true,
    bg: '#131624',
    bgPattern: 'linear-gradient(to right, rgba(255,255,255,0.04) 2px, transparent 2px), linear-gradient(to bottom, rgba(255,255,255,0.04) 2px, transparent 2px)',
    surface: '#1E2338',
    ink: '#F8FAFC',
    sub: '#A3B1CC',
    accent: '#10B981',
    secondary: '#F59E0B',
    danger: '#EF4444',
    cardBorder: '4px solid #F8FAFC',
    cardBottomBorder: '6px solid #F59E0B',
    cardShadow: '8px 8px 0px #090B12',
    cardRadius: 0,
    use3DTilt: false,
    captionBg: '#090B12',
    captionColor: '#FDE047',
    captionBorder: '3px solid #F8FAFC',
  },
  'notion-paper': {
    id: 'notion-paper',
    name: '#06 · 纸感手账笔记风',
    tagline: '温润再生纸底 + 细腻虚线框 + 荧光笔划重点',
    bestFor: '小红书干货笔记、英语学习、读书拆解、效率复盘',
    defaultPalette: 'amber-obsidian',
    isDarkDefault: false,
    bg: '#FBF8F1',
    bgPattern: 'radial-gradient(rgba(120,113,108,0.12) 1px, transparent 1px)',
    surface: '#FFFFFF',
    ink: '#292524',
    sub: '#78716C',
    accent: '#D97706',
    secondary: '#0D9488',
    danger: '#DC2626',
    cardBorder: '1.5px solid #E7E5E4',
    cardBottomBorder: '4px solid #D6D3D1',
    cardShadow: '0 6px 20px rgba(41,37,36,0.06)',
    cardRadius: 14,
    use3DTilt: false,
    captionBg: '#292524',
    captionColor: '#FBF8F1',
    captionBorder: '1px solid #D97706',
  },
  'apple-keynote': {
    id: 'apple-keynote',
    name: '#07 · 苹果发布会极简风',
    tagline: '纯黑大留白 + 柔和霓虹光晕 + 超大单句数字冲击',
    bestFor: '产品发布会、年度复盘、商业洞察、重磅数据揭晓',
    defaultPalette: 'rose-violet',
    isDarkDefault: true,
    bg: '#000000',
    bgPattern: 'radial-gradient(circle at 50% 0%, rgba(124,58,237,0.18), transparent 60%)',
    surface: '#111114',
    ink: '#FFFFFF',
    sub: '#A1A1AA',
    accent: '#7C3AED',
    secondary: '#E11D48',
    danger: '#F43F5E',
    cardBorder: '1px solid rgba(255,255,255,0.14)',
    cardBottomBorder: '1px solid rgba(255,255,255,0.18)',
    cardShadow: '0 24px 64px rgba(0,0,0,0.75)',
    cardRadius: 24,
    use3DTilt: false,
    captionBg: 'rgba(24,24,27,0.92)',
    captionColor: '#FFFFFF',
    captionBorder: '1px solid rgba(255,255,255,0.14)',
  },
  'glass-os': {
    id: 'glass-os',
    name: '#08 · 毛玻璃拟态 OS 风',
    tagline: '半透明柔雾层叠 + 灵动岛光边 + macOS/VisionOS 质感',
    bestFor: '软件推介、AI 工作流演示、效率工具盘点、SaaS 介绍',
    defaultPalette: 'indigo-coral',
    isDarkDefault: false,
    bg: '#EEF2FF',
    bgPattern: 'radial-gradient(circle at 15% 15%, rgba(79,70,229,0.16), transparent 42%), radial-gradient(circle at 85% 85%, rgba(249,115,22,0.14), transparent 42%)',
    surface: 'rgba(255,255,255,0.82)',
    ink: '#0F172A',
    sub: '#475569',
    accent: '#4F46E5',
    secondary: '#F97316',
    danger: '#E11D48',
    cardBorder: '1.5px solid rgba(255,255,255,0.88)',
    cardBottomBorder: '2px solid rgba(79,70,229,0.20)',
    cardShadow: '0 18px 42px rgba(15,23,42,0.10)',
    cardRadius: 22,
    use3DTilt: false,
    captionBg: 'rgba(15,23,42,0.86)',
    captionColor: '#FFFFFF',
    captionBorder: '1px solid rgba(255,255,255,0.22)',
  },
};

/**
 * 3D Orthogonal Theme Composer:
 * Mix ANY Style Skeleton × ANY Color Palette × ANY Aspect Ratio in one line!
 * Example: composeTheme('25d-product', 'crimson-gold', '9:16')
 */
export function composeTheme(
  styleId: StylePresetId,
  paletteId?: ColorPaletteId,
  aspectId: AspectPresetId = '4:3'
) {
  const base = THEMES[styleId];
  const palette = COLOR_PALETTES[paletteId ?? base.defaultPalette];
  const aspect = ASPECT_PRESETS[aspectId];
  const isDark = base.isDarkDefault;

  return {
    ...base,
    palette,
    aspect,
    bg: isDark ? palette.darkBg : palette.lightBg,
    surface: isDark ? palette.darkSurface : '#FFFFFF',
    accent: palette.accent,
    secondary: palette.secondary,
    cardBottomBorder:
      styleId === '25d-product'
        ? `7px solid ${palette.lightBevel}`
        : styleId === 'ai-cyber'
          ? `1px solid ${palette.accentBorder}`
          : base.cardBottomBorder,
    cardBorder:
      styleId === 'ai-cyber'
        ? `1px solid ${palette.accentBorder}`
        : base.cardBorder,
    captionBorder:
      styleId === 'cartoon-playful'
        ? `2px solid ${palette.accent}`
        : styleId === 'ai-cyber'
          ? `1px solid ${palette.accentBorder}`
          : base.captionBorder,
  };
}

export const getCardSurfaceStyle = (preset: ReturnType<typeof composeTheme> | StylePreset): React.CSSProperties => ({
  background: preset.surface,
  borderRadius: preset.cardRadius,
  border: preset.cardBorder,
  borderBottom: preset.cardBottomBorder,
  boxShadow: preset.cardShadow,
  color: preset.ink,
  boxSizing: 'border-box',
});
