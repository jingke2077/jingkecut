import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT, SpringIn } from '../lib/primitives';
import { composeTheme } from '../lib/themes';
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
import type { PipMode, ShotPlan, VideoPlan } from './schema';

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

const AutoSpeakerPiP: React.FC<{
  videoSrc: string;
  shots: ShotPlan[];
  primaryColor: string;
}> = ({ videoSrc, shots, primaryColor }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const sec = frame / fps;

  let curIdx = shots.findIndex((s) => sec >= s.startSec && sec < s.endSec);
  if (curIdx < 0) curIdx = shots.length - 1;
  const curShot = shots[curIdx];
  const prevShot = curIdx > 0 ? shots[curIdx - 1] : curShot;

  const shotStartFrame = Math.round(curShot.startSec * fps);
  const local = frame - shotStartFrame;
  const t =
    curIdx === 0 || curShot.pipMode === prevShot.pipMode || local >= 22
      ? 1
      : spring({ frame: Math.max(0, local), fps, config: { damping: 16, stiffness: 165, mass: 0.88 } });

  const fromR = getPipRect(prevShot.pipMode, width, height);
  const toR = getPipRect(curShot.pipMode, width, height);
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
        zIndex: isCircle || isCam ? 60 : curShot.pipMode === 'center-stage' ? 40 : 12,
        border: isCircle
          ? '5px solid #FFFFFF'
          : isCam
          ? `3px solid ${primaryColor}`
          : curShot.pipMode === 'full'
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

export const JsonStoryboardRenderer: React.FC<{ plan: VideoPlan }> = ({ plan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const theme = composeTheme(plan.meta.style, plan.meta.palette, plan.meta.aspect);
  const isVert = theme.aspect.isVertical;
  const activeSub = plan.subtitles.find((c) => sec >= c.startSec && sec <= c.endSec);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        backgroundImage: `radial-gradient(${theme.accent}1A 1.5px, transparent 1.5px)`,
        backgroundSize: '30px 30px',
        fontFamily: `'JingkeNoto', ${FONT}`,
        overflow: 'hidden',
      }}
    >
      <FontLoader />

      {/* Audio Tracks */}
      {plan.meta.voiceAudio && <Audio src={staticFile(plan.meta.voiceAudio)} volume={1.0} />}
      {plan.meta.bgmAudio && (
        <Audio src={staticFile(plan.meta.bgmAudio)} volume={plan.meta.bgmVolume ?? 0.48} />
      )}

      {/* Persistent Speaker PiP */}
      {plan.meta.speakerVideo && (
        <AutoSpeakerPiP
          videoSrc={plan.meta.speakerVideo}
          shots={plan.shots}
          primaryColor={theme.accent}
        />
      )}

      {/* Data-Driven Shot Sequences */}
      {plan.shots.map((shot) => {
        const from = Math.round(shot.startSec * fps);
        const dur = Math.max(15, Math.round((shot.endSec - shot.startSec) * fps));
        const Comp = COMPONENT_MAP[shot.component] ?? PainStrikeCard;
        const isSplit = shot.pipMode === 'split-bottom';
        const isTopPortrait = shot.pipMode === 'top-portrait';
        const padTop = isTopPortrait ? Math.round(theme.aspect.height * 0.50) : isSplit ? 42 : isVert ? 66 : 56;
        const padBottom = isSplit ? Math.round(theme.aspect.height * 0.65) : isTopPortrait ? 190 : isVert ? 430 : 220;
        const padX = isVert ? 52 : 88;

        return (
          <Sequence key={shot.id} from={from} durationInFrames={dur}>
            {shot.sfx && (
              <Sequence from={0} durationInFrames={45}>
                <Audio src={staticFile(`audio/sfx/${shot.sfx}.wav`)} volume={0.74} />
              </Sequence>
            )}
            <AbsoluteFill
              style={{
                zIndex: 25,
                padding: `${padTop}px ${padX}px ${padBottom}px`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: isSplit || isTopPortrait ? 'flex-start' : 'center',
              }}
            >
              {(shot.eyebrow || shot.heading) && (
                <SpringIn delay={2} dy={20} style={{ marginBottom: 24 }}>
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

              <SpringIn delay={10} dy={24}>
                <Comp {...shot.props} theme={theme} />
              </SpringIn>
            </AbsoluteFill>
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
