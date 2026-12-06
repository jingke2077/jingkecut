import type { AspectPresetId, ColorPaletteId, StylePresetId } from '../lib/themes';

export type ComponentName =
  | 'ViralSplitOpener'
  | 'NotificationCascadeStack'
  | 'LiveCodeToVideoSplit'
  | 'UglyPPTCrashMockup'
  | 'DirectorClapperboardFlip'
  | 'PainStrikeCard'
  | 'CompareVersusCards'
  | 'FlowchartPipeline'
  | 'StepDeckGrid'
  | 'StorageProgressCard'
  | 'NleTimelineCard'
  | 'FormulaSynthesisBar'
  | 'ActionChecklistCTA'
  | 'TerminalRunCard'
  | 'BentoFocusGrid'
  | 'ParagraphHighlightCard'
  | 'ChatAIFlowCard'
  | 'AnimatedLineChart'
  | 'BarRaceCompare'
  | 'KpiCounterRoll'
  | 'DonutShareChart'
  | 'MacStudioFrame'
  | 'PhoneMockupShowcase'
  | 'MatrixQuadrant2x2'
  | 'TimelineMilestone'
  | 'QuoteSpotlightCard'
  | 'ScorecardRating'
  | 'PollQuestionCard'
  | 'CodeDiffViewer'
  | 'PixelRpgDialog'
  | 'CyberHudOverlay'
  | 'PixelAdventureStage'
  | 'Orbit3DMatrix'
  | 'FullBleedRulerWipe'
  | 'SculpturalHeroRelay'
  | 'BezierDropShockwave'
  | 'DualUncroppedDraftCritique'
  | 'None';

export type BackdropMode = 'solid' | 'aroll-bokeh';

export type ShotBackdropOverride = 'inherit' | 'solid' | 'aroll-bokeh' | 'aroll-clear';

export type TransitionType = 'cut' | 'bokeh-float' | 'slide-push';

export type ShotRole = 'a-roll' | 'b-roll' | 'hybrid';

export type PipMode =
  | 'full'
  | 'split-bottom'
  | 'top-portrait'
  | 'center-stage'
  | 'director-cam-right'
  | 'director-cam-top-right'
  | 'director-cam-left'
  | 'circle-right'
  | 'circle-left'
  | 'hidden';

export type ShotTone = 'light' | 'dark';
export type SubtitleTone = 'accent' | 'gold' | 'emerald';

export type SfxName =
  | 'whoosh'
  | 'whoosh2'
  | 'pop'
  | 'spring'
  | 'impact'
  | 'confirm'
  | 'sparkle'
  | 'tick'
  | 'typewriter'
  | 'clapper'
  | 'stamp'
  | 'notify'
  | 'pixel_up'
  | 'riser'
  | 'glitch'
  | 'chime';

export interface ShotPlan {
  id: string;
  startSec: number;
  endSec: number;
  pipMode: PipMode;
  role?: ShotRole;
  backdrop?: ShotBackdropOverride;
  /** Optional per-shot light/dark polarity flip to avoid 40s monochrome white fatigue */
  tone?: ShotTone;
  blurPx?: number;
  transition?: TransitionType;
  transitionFrames?: number;
  chapterPill?: string;
  eyebrow?: string;
  heading?: string;
  highlight?: string;
  sfx?: SfxName;
  component: ComponentName;
  props: Record<string, any>;
}

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
  /** Optional keyword highlighted with a 2.5D colored pill inside the subtitle bar */
  emphasis?: string;
  tone?: SubtitleTone;
}

export interface PacingTarget {
  minArollPct?: number;
  maxArollPct?: number;
  maxAvgShotSec?: number;
}

export interface VideoPlan {
  meta: {
    title: string;
    style: StylePresetId;
    palette: ColorPaletteId;
    aspect: AspectPresetId;
    fps?: number;
    speakerVideo?: string;
    voiceAudio?: string;
    bgmAudio?: string;
    bgmVolume?: number;
    backdropMode?: BackdropMode;
    bokehBlurPx?: number;
    bokehDim?: number;
    defaultTransition?: TransitionType;
    defaultTransitionFrames?: number;
    pacingTarget?: PacingTarget;
  };
  subtitles: SubtitleCue[];
  shots: ShotPlan[];
}
