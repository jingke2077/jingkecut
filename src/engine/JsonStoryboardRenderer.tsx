import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT, SpringIn } from '../lib/primitives';
import { composeTheme, type ThemeTokens } from '../lib/themes';
import {
  ActionChecklistCTA,
  AnimatedLineChart,
  BarRaceCompare,
  BentoFocusGrid,
  ChatAIFlowCard,
  CodeDiffViewer,
  CompareVersusCards,
  CyberHudOverlay,
  DirectorClapperboardFlip,
  DonutShareChart,
  FlowchartPipeline,
  FormulaSynthesisBar,
  KpiCounterRoll,
  LiveCodeToVideoSplit,
  MacStudioFrame,
  MatrixQuadrant2x2,
  NleTimelineCard,
  NotificationCascadeStack,
  Orbit3DMatrix,
  PainStrikeCard,
  ParagraphHighlightCard,
  PhoneMockupShowcase,
  PixelAdventureStage,
  PixelRpgDialog,
  PollQuestionCard,
  QuoteSpotlightCard,
  ScorecardRating,
  StepDeckGrid,
  StorageProgressCard,
  TerminalRunCard,
  TimelineMilestone,
  UglyPPTCrashMockup,
  ViralSplitOpener,
} from '../components';
import type { PipMode, ShotBackdropOverride, ShotPlan, TransitionType, VideoPlan } from './schema';

const FontLoader: React.FC = () => (
  <style>{`* { box-sizing: border-box; }`}</style>
);

const COMPONENT_MAP: Record<string, React.FC<any>> = {
  ViralSplitOpener,
  NotificationCascadeStack,
  LiveCodeToVideoSplit,
  UglyPPTCrashMockup,
  DirectorClapperboardFlip,
  PainStrikeCard,
  CompareVersusCards,
  FlowchartPipeline,
  StepDeckGrid,
  StorageProgressCard,
  NleTimelineCard,
  FormulaSynthesisBar,
  ActionChecklistCTA,
  TerminalRunCard,
  BentoFocusGrid,
  ParagraphHighlightCard,
  ChatAIFlowCard,
  AnimatedLineChart,
  BarRaceCompare,
  KpiCounterRoll,
  DonutShareChart,
  MacStudioFrame,
  PhoneMockupShowcase,
  MatrixQuadrant2x2,
  TimelineMilestone,
  QuoteSpotlightCard,
  ScorecardRating,
  PollQuestionCard,
  CodeDiffViewer,
  PixelRpgDialog,
  CyberHudOverlay,
  PixelAdventureStage,
  Orbit3DMatrix,
};

function resolveBackdrop(
  shot: ShotPlan,
  metaMode: 'solid' | 'aroll-bokeh'
): Exclude<ShotBackdropOverride, 'inherit'> {
  if (shot.backdrop && shot.backdrop !== 'inherit') return shot.backdrop;
  if (metaMode === 'aroll-bokeh') {
    if (shot.pipMode === 'full' || shot.component === 'None') return 'aroll-clear';
    return 'aroll-bokeh';
  }
  return 'solid';
}

function getPipRect(mode: PipMode, w: number, h: number) {
  const isVert = h > w;
  const pipSize = isVert ? 216 : 210;
  const pipTop = isVert ? h - 432 : h - 340;
  const camW = isVert ? 236 : 230;
  const camH = isVert ? 310 : 290;
  const camTop = isVert ? h - 508 : h - 380;
  switch (mode) {
    case 'full':
      return { left: 0, top: 0, width: w, height: h, radius: 0, isCircle: false, isCam: false, opacity: 1 };
    case 'split-bottom':
      return { left: 0, top: Math.round(h * 0.36), width: w, height: Math.round(h * 0.64), radius: 32, isCircle: false, isCam: false, opacity: 1 };
    case 'top-portrait':
      return { left: 52, top: 64, width: w - 104, height: Math.round(h * 0.45), radius: 28, isCircle: false, isCam: false, opacity: 1 };
    case 'center-stage': {
      const cw = isVert ? 440 : 380;
      const ch = isVert ? 560 : 480;
      return { left: Math.round((w - cw) / 2), top: Math.round((h - ch) / 2), width: cw, height: ch, radius: 26, isCircle: false, isCam: false, opacity: 1 };
    }
    case 'director-cam-right':
      return { left: w - camW - 48, top: camTop, width: camW, height: camH, radius: 24, isCircle: false, isCam: true, opacity: 1 };
    case 'director-cam-left':
      return { left: 48, top: camTop, width: camW, height: camH, radius: 24, isCircle: false, isCam: true, opacity: 1 };
    case 'circle-left':
      return { left: 56, top: pipTop, width: pipSize, height: pipSize, radius: pipSize / 2, isCircle: true, isCam: false, opacity: 1 };
    case 'circle-right':
      return { left: w - pipSize - 56, top: pipTop, width: pipSize, height: pipSize, radius: pipSize / 2, isCircle: true, isCam: false, opacity: 1 };
    case 'hidden':
    default:
      return { left: w - camW - 48, top: camTop, width: camW, height: camH, radius: 24, isCircle: false, isCam: true, opacity: 0 };
  }
}

/**
 * Parameterized A-Roll Live Bokeh Backdrop Spine:
 * Keeps the talking-head video continuous underneath B-roll floating cards with smooth blur/focus transitions.
 * Per-shot backdrop override ('solid' | 'aroll-bokeh' | 'aroll-clear') adjusts cleanly to spoken content.
 */
const ArollBokehBackdrop: React.FC<{
  plan: VideoPlan;
  theme: ThemeTokens;
}> = ({ plan, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const metaMode = plan.meta.backdropMode ?? 'solid';
  const defaultBlur = plan.meta.bokehBlurPx ?? 24;
  const defaultDim = plan.meta.bokehDim ?? 0.42;
  const defaultTransFrames = plan.meta.defaultTransitionFrames ?? 12;

  const sec = frame / fps;
  let curIdx = plan.shots.findIndex((s) => sec >= s.startSec && sec < s.endSec);
  if (curIdx < 0) curIdx = Math.max(0, plan.shots.length - 1);
  const curShot = plan.shots[curIdx];
  const prevShot = curIdx > 0 ? plan.shots[curIdx - 1] : curShot;

  const curBd = curShot ? resolveBackdrop(curShot, metaMode) : 'solid';
  const prevBd = prevShot ? resolveBackdrop(prevShot, metaMode) : 'solid';

  const curStart = curShot ? Math.round(curShot.startSec * fps) : 0;
  const tf = Math.max(4, curShot?.transitionFrames ?? defaultTransFrames);
  const local = frame - curStart;
  const t =
    curIdx === 0 || curBd === prevBd || local >= tf
      ? 1
      : interpolate(local, [0, tf], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const blurFor = (bd: Exclude<ShotBackdropOverride, 'inherit'>, s?: ShotPlan) =>
    bd === 'aroll-bokeh' ? (s?.blurPx ?? defaultBlur) : 0;
  const dimFor = (bd: Exclude<ShotBackdropOverride, 'inherit'>) =>
    bd === 'aroll-bokeh' ? defaultDim : 0;
  const solidOpFor = (bd: Exclude<ShotBackdropOverride, 'inherit'>) => (bd === 'solid' ? 1 : 0);

  const blurPx = blurFor(prevBd, prevShot) + (blurFor(curBd, curShot) - blurFor(prevBd, prevShot)) * t;
  const dimOp = dimFor(prevBd) + (dimFor(curBd) - dimFor(prevBd)) * t;
  const solidOp = solidOpFor(prevBd) + (solidOpFor(curBd) - solidOpFor(prevBd)) * t;

  const usesLiveAroll =
    Boolean(plan.meta.speakerVideo) &&
    (metaMode === 'aroll-bokeh' || plan.shots.some((s) => s.backdrop === 'aroll-bokeh' || s.backdrop === 'aroll-clear'));

  return (
    <AbsoluteFill style={{ zIndex: 1, pointerEvents: 'none' }}>
      {/* Continuous Live A-Roll Depth-of-Field Layer */}
      {usesLiveAroll && plan.meta.speakerVideo && (
        <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0B0E18' }}>
          <OffthreadVideo
            src={staticFile(plan.meta.speakerVideo)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 46%',
              transform: blurPx > 0.5 ? 'scale(1.08)' : 'none',
              filter: blurPx > 0.5 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
            }}
          />
          {dimOp > 0.005 && (
            <AbsoluteFill
              style={{
                background: `radial-gradient(circle at 50% 45%, rgba(8,12,24,${(dimOp * 0.72).toFixed(3)}) 0%, rgba(8,12,24,${Math.min(0.88, dimOp * 1.25).toFixed(3)}) 100%)`,
              }}
            />
          )}
        </AbsoluteFill>
      )}

      {/* Solid Theme Canvas Veil (cross-fades cleanly when backdrop='solid') */}
      {solidOp > 0.005 && (
        <AbsoluteFill
          style={{
            opacity: solidOp,
            backgroundColor: theme.bg,
            backgroundImage: `radial-gradient(${theme.accent}1A 1.5px, transparent 1.5px)`,
            backgroundSize: '30px 30px',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

const AutoSpeakerPiP: React.FC<{
  videoSrc: string;
  shots: ShotPlan[];
  primaryColor: string;
  backdropMode: 'solid' | 'aroll-bokeh';
}> = ({ videoSrc, shots, primaryColor, backdropMode }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const sec = frame / fps;

  let curIdx = shots.findIndex((s) => sec >= s.startSec && sec < s.endSec);
  if (curIdx < 0) curIdx = shots.length - 1;
  const curShot = shots[curIdx];
  const prevShot = curIdx > 0 ? shots[curIdx - 1] : curShot;

  // When aroll-clear is already rendering full sharp A-roll on the backdrop spine, avoid double-rendering full PiP
  const curBd = resolveBackdrop(curShot, backdropMode);
  const effectiveCurMode: PipMode = curBd === 'aroll-clear' && curShot.pipMode === 'full' ? 'hidden' : curShot.pipMode;
  const prevBd = resolveBackdrop(prevShot, backdropMode);
  const effectivePrevMode: PipMode = prevBd === 'aroll-clear' && prevShot.pipMode === 'full' ? 'hidden' : prevShot.pipMode;

  const shotStartFrame = Math.round(curShot.startSec * fps);
  const local = frame - shotStartFrame;
  const t =
    curIdx === 0 || effectiveCurMode === effectivePrevMode || local >= 22
      ? 1
      : spring({ frame: Math.max(0, local), fps, config: { damping: 16, stiffness: 165, mass: 0.88 } });

  const fromR = getPipRect(effectivePrevMode, width, height);
  const toR = getPipRect(effectiveCurMode, width, height);
  const arc = fromR.isCircle && toR.isCircle && fromR.left !== toR.left ? Math.sin(t * Math.PI) * -42 : 0;

  const left = Math.round(fromR.left + (toR.left - fromR.left) * t);
  const top = Math.round(fromR.top + (toR.top - fromR.top) * t + arc);
  const w = Math.round(fromR.width + (toR.width - fromR.width) * t);
  const h = Math.round(fromR.height + (toR.height - fromR.height) * t);
  const radius = Math.round(fromR.radius + (toR.radius - fromR.radius) * t);
  const opacity = fromR.opacity + (toR.opacity - fromR.opacity) * t;
  const isCircle = toR.isCircle && t > 0.35;
  const isCam = toR.isCam && t > 0.35;

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width: w,
        height: h,
        borderRadius: radius,
        overflow: 'hidden',
        opacity,
        zIndex: isCircle || isCam ? 60 : effectiveCurMode === 'center-stage' ? 40 : 12,
        border: isCircle
          ? '5px solid #FFFFFF'
          : isCam
          ? `3px solid ${primaryColor}`
          : effectiveCurMode === 'full'
          ? 'none'
          : '4px solid #FFFFFF',
        boxShadow: isCircle || isCam
          ? `0 0 0 3px ${primaryColor}88, 0 18px 40px rgba(18,20,32,0.34)`
          : '0 18px 44px rgba(18,20,32,0.22)',
        backgroundColor: '#121420',
      }}
    >
      <OffthreadVideo
        src={staticFile(videoSrc)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: isCircle ? 'center 44%' : 'center 45%',
          transform: isCircle ? 'scale(1.16)' : 'none',
          transformOrigin: 'center 45%',
        }}
      />
      {isCam && (
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            padding: '3px 10px',
            borderRadius: 6,
            backgroundColor: 'rgba(8,14,26,0.84)',
            border: `1px solid ${primaryColor}`,
            color: primaryColor,
            fontFamily: 'Consolas, monospace',
            fontSize: 13,
            fontWeight: 900,
          }}
        >
          ● CAM-01
        </div>
      )}
    </div>
  );
};

/**
 * Parameterized Shot Transition Wrapper (Base Open-Source Edition: cut | bokeh-float | slide-push).
 * Smooth physical entry + exit momentum with hard-locked zero-jitter steady state.
 */
const ShotStageWrapper: React.FC<{
  shot: ShotPlan;
  theme: ThemeTokens;
  nominalDur: number;
  exitOverlap: number;
  transition: TransitionType;
  transFrames: number;
  isLast: boolean;
}> = ({ shot, theme, nominalDur, exitOverlap, transition, transFrames, isLast }) => {
  const frame = useCurrentFrame(); // local 0 .. nominalDur + exitOverlap
  const { fps } = useVideoConfig();

  const isVert = theme.aspect.isVertical;
  const isSplit = shot.pipMode === 'split-bottom';
  const isTopPortrait = shot.pipMode === 'top-portrait';
  const padTop = isTopPortrait ? Math.round(theme.aspect.height * 0.5) : isSplit ? 42 : isVert ? 66 : 56;
  const padBottom = isSplit ? Math.round(theme.aspect.height * 0.65) : isTopPortrait ? 190 : isVert ? 430 : 220;
  const padX = isVert ? 52 : 88;

  const tf = Math.max(4, transFrames);
  const enterSettled = transition === 'cut' || frame >= tf;
  const enterP = enterSettled
    ? 1
    : spring({ frame, fps, config: { damping: 16, stiffness: 190, mass: 0.8 } });

  const isExiting = !isLast && exitOverlap > 0 && frame >= nominalDur;
  const exitP = isExiting
    ? interpolate(frame, [nominalDur, nominalDur + exitOverlap], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;

  let opacity = 1;
  let transform: string | undefined = undefined;

  if (transition === 'bokeh-float') {
    if (!enterSettled) {
      opacity = enterP;
      transform = `translateY(${Math.round(28 * (1 - enterP))}px) scale(${(0.96 + 0.04 * enterP).toFixed(4)})`;
    } else if (isExiting) {
      opacity = 1 - exitP;
      transform = `translateY(${Math.round(-18 * exitP)}px) scale(${(1 - 0.04 * exitP).toFixed(4)})`;
    }
  } else if (transition === 'slide-push') {
    if (!enterSettled) {
      opacity = Math.min(1, enterP * 1.25);
      transform = `translateX(${Math.round(140 * (1 - enterP))}px)`;
    } else if (isExiting) {
      opacity = 1 - exitP;
      transform = `translateX(${Math.round(-140 * exitP)}px)`;
    }
  }

  const Comp = shot.component === 'None' ? null : COMPONENT_MAP[shot.component] ?? PainStrikeCard;

  return (
    <AbsoluteFill
      style={{
        zIndex: isExiting ? 22 : 25,
        padding: `${padTop}px ${padX}px ${padBottom}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: isSplit || isTopPortrait ? 'flex-start' : 'center',
        opacity,
        transform,
        pointerEvents: 'none',
      }}
    >
      {/* Optional Floating Glass Chapter Pill Anchor */}
      {shot.chapterPill && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 23, 42, 0.82)',
              border: `1.5px solid ${theme.accent}AA`,
              boxShadow: '0 10px 28px rgba(0,0,0,0.34)',
              color: '#FFFFFF',
              fontSize: isVert ? 22 : 20,
              fontWeight: 900,
              letterSpacing: '0.03em',
            }}
          >
            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: theme.accent }} />
            {shot.chapterPill}
          </span>
        </div>
      )}

      {(shot.eyebrow || shot.heading) && (
        <SpringIn delay={2} dy={18} style={{ marginBottom: 22 }}>
          {shot.eyebrow && (
            <span
              style={{
                display: 'inline-block',
                padding: '6px 16px',
                borderRadius: 999,
                backgroundColor: theme.accentSoft,
                color: theme.accent,
                fontSize: isVert ? 20 : 18,
                fontWeight: 900,
                marginBottom: 10,
              }}
            >
              {shot.eyebrow}
            </span>
          )}
          {shot.heading && (
            <div
              style={{
                fontSize: isVert ? 50 : 48,
                fontWeight: 900,
                lineHeight: 1.18,
                color: theme.ink,
                letterSpacing: '-0.02em',
              }}
            >
              {shot.heading}
              {shot.highlight && (
                <span style={{ color: theme.accent, marginLeft: 6 }}>{shot.highlight}</span>
              )}
            </div>
          )}
        </SpringIn>
      )}

      {Comp && (
        <SpringIn delay={6} dy={16}>
          <Comp {...shot.props} theme={theme} />
        </SpringIn>
      )}
    </AbsoluteFill>
  );
};

export const JsonStoryboardRenderer: React.FC<{ plan: VideoPlan }> = ({ plan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const theme = composeTheme(plan.meta.style, plan.meta.palette, plan.meta.aspect);
  const isVert = theme.aspect.isVertical;
  const activeSub = plan.subtitles.find((c) => sec >= c.startSec && sec <= c.endSec);

  const metaBackdrop = plan.meta.backdropMode ?? 'solid';
  const defaultTransition: TransitionType = plan.meta.defaultTransition ?? 'bokeh-float';
  const defaultTransFrames = plan.meta.defaultTransitionFrames ?? 12;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        fontFamily: `'JingkeNoto', ${FONT}`,
        overflow: 'hidden',
      }}
    >
      <FontLoader />

      {/* Parameterized Backdrop Spine (Solid Theme Canvas OR Live A-Roll Depth-of-Field Bokeh!) */}
      <ArollBokehBackdrop plan={plan} theme={theme} />

      {/* Audio Tracks */}
      {plan.meta.voiceAudio && <Audio src={staticFile(plan.meta.voiceAudio)} volume={1.0} />}
      {plan.meta.bgmAudio && (
        <Audio src={staticFile(plan.meta.bgmAudio)} volume={plan.meta.bgmVolume ?? 0.48} />
      )}

      {/* Persistent Flexible Speaker PiP */}
      {plan.meta.speakerVideo && (
        <AutoSpeakerPiP
          videoSrc={plan.meta.speakerVideo}
          shots={plan.shots}
          primaryColor={theme.accent}
          backdropMode={metaBackdrop}
        />
      )}

      {/* Data-Driven Shot Sequences with Smooth Overlapping Entry/Exit Transitions */}
      {plan.shots.map((shot, idx) => {
        const from = Math.round(shot.startSec * fps);
        const nominalDur = Math.max(15, Math.round((shot.endSec - shot.startSec) * fps));
        const trans: TransitionType = shot.transition ?? defaultTransition;
        const tf = shot.transitionFrames ?? defaultTransFrames;
        const isLast = idx === plan.shots.length - 1;
        const nextShot = !isLast ? plan.shots[idx + 1] : null;
        const nextTrans = nextShot ? nextShot.transition ?? defaultTransition : 'cut';
        const exitOverlap = !isLast && nextTrans !== 'cut' ? Math.min(12, Math.max(6, tf - 2)) : 0;

        return (
          <Sequence key={shot.id} from={from} durationInFrames={nominalDur + exitOverlap}>
            {shot.sfx && (
              <Sequence from={0} durationInFrames={45}>
                <Audio src={staticFile(`audio/sfx/${shot.sfx}.wav`)} volume={0.74} />
              </Sequence>
            )}
            <ShotStageWrapper
              shot={shot}
              theme={theme}
              nominalDur={nominalDur}
              exitOverlap={exitOverlap}
              transition={trans}
              transFrames={tf}
              isLast={isLast}
            />
          </Sequence>
        );
      })}

      {/* Safe-Zone Subtitle Bar */}
      {activeSub && (
        <div
          style={{
            position: 'absolute',
            bottom: isVert ? 58 : 42,
            left: 44,
            right: 44,
            zIndex: 80,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              maxWidth: theme.aspect.captionMaxWidth,
              padding: '15px 28px',
              borderRadius: 18,
              backgroundColor: 'rgba(18, 20, 32, 0.88)',
              border: '1.5px solid rgba(255,255,255,0.16)',
              color: '#FFFFFF',
              fontSize: isVert ? 33 : 36,
              fontWeight: 900,
              lineHeight: 1.38,
              textAlign: 'center',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.32)',
            }}
          >
            {activeSub.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
