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
  | 'Orbit3DMatrix';

export type PipMode =
  | 'full'
  | 'split-bottom'
  | 'top-portrait'
  | 'center-stage'
  | 'director-cam-right'
  | 'director-cam-left'
  | 'circle-right'
  | 'circle-left'
  | 'hidden';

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
  };
  subtitles: SubtitleCue[];
  shots: ShotPlan[];
}
