import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { page } from './shell';

export const FONT = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";

/**
 * Native 句趣 JUKU Brand Palette:
 * Primary: JUKU Indigo (#4F46E5)
 * Secondary: JUKU Warm Coral-Orange (#F97316)
 */
export const COLORS = {
  accent: '#4F46E5',
  accentDeep: '#3730A3',
  accentBright: '#818CF8',
  accentSoft: 'rgba(79,70,229,0.10)',
  accentBorder: 'rgba(79,70,229,0.28)',
  warm: '#F97316',
  warmDeep: '#C2410C',
  warmSoft: 'rgba(249,115,22,0.12)',
  warmBorder: 'rgba(249,115,22,0.34)',
  crimson: '#E11D48',
  crimsonSoft: 'rgba(225,29,72,0.10)',
  light: {
    bg: '#F5F7FC',
    surface: '#FFFFFF',
    ink: '#171923',
    sub: '#575E72',
    rule: '#E2E6F2',
    border: 'rgba(30,27,75,0.11)',
    bevel: '#D5DAF0',
    shadow: '0 2px 6px rgba(30,27,75,0.07), 0 18px 40px rgba(30,27,75,0.11), 0 36px 76px rgba(30,27,75,0.09)',
    shadow25d:
      '0 3px 8px rgba(30,27,75,0.09), 0 22px 44px -8px rgba(30,27,75,0.16), 0 44px 86px -16px rgba(79,70,229,0.14)',
  },
  dark: {
    bg: '#121420',
    surface: '#1B1E30',
    ink: '#F4F5FA',
    sub: '#9CA3BC',
    rule: 'rgba(255,255,255,0.12)',
    border: 'rgba(255,255,255,0.13)',
    bevel: '#090B14',
    shadow: '0 4px 12px rgba(0,0,0,0.38), 0 28px 64px rgba(0,0,0,0.52)',
    shadow25d:
      '0 4px 12px rgba(0,0,0,0.42), 0 24px 50px -8px rgba(0,0,0,0.58), 0 48px 92px -12px rgba(15,17,38,0.65)',
  },
} as const;

export type ThemeMode = 'light' | 'dark';

/**
 * Zero-jitter SpringIn:
 * Snaps cleanly to exact resting state (transform: undefined) once settled
 * so Chromium never subpixel-jitters crisp typography or UI borders.
 */
export const SpringIn: React.FC<{
  delay?: number;
  y?: number;
  x?: number;
  scaleFrom?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, y = 20, x = 0, scaleFrom = 1, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = f - delay;
  const rawS = spring({
    frame: Math.max(0, elapsed),
    fps,
    config: { damping: 22, stiffness: 175, mass: 0.65 },
  });
  const settled = elapsed >= 22 || Math.abs(1 - rawS) < 0.004;
  const s = settled ? 1 : rawS;
  const opacity = settled
    ? 1
    : delay === 0
      ? interpolate(s, [0, 0.35, 1], [0.8, 1, 1], { extrapolateRight: 'clamp' })
      : interpolate(s, [0, 0.55, 1], [0, 1, 1], { extrapolateRight: 'clamp' });
  const dy = settled ? 0 : interpolate(s, [0, 1], [delay === 0 ? Math.min(y, 10) : y, 0]);
  const dx = settled ? 0 : interpolate(s, [0, 1], [x, 0]);
  const sc = settled ? 1 : interpolate(s, [0, 1], [scaleFrom, 1]);

  return (
    <div
      style={{
        opacity,
        transform: settled ? undefined : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const SceneFrame: React.FC<{
  id: string;
  theme: ThemeMode;
  children: React.ReactNode;
}> = ({ id, theme, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = page(id);
  const sec = f / fps;
  const cues = p.cues.filter((c) => sec >= c.start && sec < c.end);
  const t = COLORS[theme];

  return (
    <AbsoluteFill
      style={{
        background: t.bg,
        fontFamily: FONT,
        overflow: 'hidden',
      }}
    >
      {/* Rock-steady architectural dot-grid + studio ambient glow (zero jitter) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            theme === 'light'
              ? 'radial-gradient(rgba(79,70,229,0.08) 1px, transparent 1px)'
              : 'radial-gradient(rgba(129,140,248,0.09) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
          opacity: 0.72,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            theme === 'light'
              ? 'radial-gradient(1080px 680px at 48% 30%, rgba(79,70,229,0.07) 0%, rgba(249,115,22,0.03) 48%, rgba(245,247,252,0) 100%)'
              : 'radial-gradient(1080px 680px at 50% 34%, rgba(79,70,229,0.16) 0%, rgba(249,115,22,0.05) 48%, rgba(18,20,32,0) 100%)',
        }}
      />

      {/* Exact 1:1 integer pixel stage (NO full-stage subpixel scale/translate) */}
      {children}

      {/* Unified floating caption pill */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          right: 56,
          top: 936,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 40,
        }}
      >
        {cues.map((c) => {
          const longLine = c.text.length > 22;
          return (
            <div
              key={c.i}
              style={{
                display: 'inline-block',
                maxWidth: 1320,
                padding: '10px 26px',
                borderRadius: 12,
                background: theme === 'light' ? 'rgba(23,25,35,0.92)' : 'rgba(255,255,255,0.13)',
                border:
                  theme === 'light'
                    ? '1px solid rgba(255,255,255,0.10)'
                    : '1px solid rgba(255,255,255,0.18)',
                boxShadow: '0 8px 24px rgba(18,20,32,0.24)',
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: longLine ? 35 : 40,
                lineHeight: 1.32,
                letterSpacing: '0.01em',
                color: '#FFFFFF',
                textAlign: 'center',
                whiteSpace: c.text.length <= 28 ? 'nowrap' : 'normal',
              }}
            >
              {c.text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Rock-steady 2.5D ImageCard:
 * - Static crisp 3D perspective tilt (no oscillating sin/angle jitter)
 * - Silky GPU-composited <img> zoom instead of stair-stepping backgroundPosition
 */
export const ImageCard: React.FC<{
  src: string;
  aspect: number;
  x: number;
  y: number;
  w: number;
  h: number;
  theme?: ThemeMode;
  z0?: number;
  z1?: number;
  cx0?: number;
  cx1?: number;
  cy0?: number;
  cy1?: number;
  radius?: number;
  delay?: number;
  fit?: 'cover' | 'contain';
  bg?: string;
  windowTitle?: string;
  tiltX?: number;
  tiltY?: number;
  bevel?: boolean;
  frames: number;
}> = ({
  src,
  x,
  y,
  w,
  h,
  theme = 'light',
  z0 = 1.0,
  z1 = 1.04,
  cx0 = 0.5,
  cy0 = 0.5,
  radius = 18,
  delay = 0,
  fit = 'cover',
  bg = '#FFFFFF',
  windowTitle,
  tiltX = 0,
  tiltY = 0,
  bevel = false,
  frames,
}) => {
  const f = useCurrentFrame();
  const t = COLORS[theme];
  const barH = windowTitle ? 38 : 0;

  const p = interpolate(f, [0, Math.max(1, frames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const z = z0 + (z1 - z0) * p;
  const has3D = tiltX !== 0 || tiltY !== 0 || bevel;

  return (
    <div
      style={{
        position: 'absolute',
        left: Math.round(x),
        top: Math.round(y),
        width: Math.round(w),
        height: Math.round(h),
        perspective: has3D ? 1480 : undefined,
      }}
    >
      <SpringIn delay={delay} y={16} scaleFrom={0.985} style={{ width: '100%', height: '100%' }}>
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: radius,
            overflow: 'hidden',
            background: bg,
            border: `1.5px solid ${t.border}`,
            borderTop: theme === 'light' ? '1.5px solid rgba(255,255,255,0.92)' : '1.5px solid rgba(255,255,255,0.22)',
            borderBottom: bevel ? `7px solid ${t.bevel}` : `1.5px solid ${t.border}`,
            boxShadow: has3D ? t.shadow25d : t.shadow,
            display: 'flex',
            flexDirection: 'column',
            transform: has3D && (tiltX !== 0 || tiltY !== 0)
              ? `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
              : undefined,
            boxSizing: 'border-box',
          }}
        >
          {windowTitle ? (
            <div
              style={{
                height: barH,
                background: theme === 'light' ? '#EEF1FA' : '#24283D',
                borderBottom: `1px solid ${t.border}`,
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                gap: 8,
                flexShrink: 0,
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }} />
              <div
                style={{
                  marginLeft: 12,
                  padding: '3px 14px',
                  borderRadius: 6,
                  background: theme === 'light' ? 'rgba(79,70,229,0.07)' : 'rgba(255,255,255,0.08)',
                  fontSize: 15,
                  fontWeight: 700,
                  color: theme === 'light' ? COLORS.accentDeep : COLORS.dark.ink,
                  letterSpacing: '0.01em',
                }}
              >
                {windowTitle}
              </div>
            </div>
          ) : null}
          <div style={{ position: 'relative', width: '100%', flex: 1, overflow: 'hidden', background: bg }}>
            <img
              src={staticFile(src)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: fit,
                objectPosition: `${Math.round(cx0 * 100)}% ${Math.round(cy0 * 100)}%`,
                transform: z !== 1 ? `scale(${z.toFixed(4)})` : undefined,
                transformOrigin: `${Math.round(cx0 * 100)}% ${Math.round(cy0 * 100)}%`,
                display: 'block',
              }}
            />
          </div>
        </div>
      </SpringIn>
    </div>
  );
};

/**
 * Rock-steady 2.5D VideoCard (zero oscillating bob/angle jitter)
 */
export const VideoCard: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  theme?: ThemeMode;
  startFrom?: number;
  radius?: number;
  delay?: number;
  windowTitle?: string;
  badge?: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
  tiltX?: number;
  tiltY?: number;
  bevel?: boolean;
  frames?: number;
  overlay?: React.ReactNode;
}> = ({
  src,
  x,
  y,
  w,
  h,
  theme = 'light',
  startFrom = 0,
  radius = 18,
  delay = 0,
  windowTitle,
  badge,
  objectPosition = 'center center',
  objectFit = 'cover',
  tiltX = 0,
  tiltY = 0,
  bevel = false,
  overlay,
}) => {
  const t = COLORS[theme];
  const barH = windowTitle ? 38 : 0;
  const has3D = tiltX !== 0 || tiltY !== 0 || bevel;

  return (
    <div
      style={{
        position: 'absolute',
        left: Math.round(x),
        top: Math.round(y),
        width: Math.round(w),
        height: Math.round(h),
        perspective: has3D ? 1480 : undefined,
      }}
    >
      <SpringIn delay={delay} y={14} scaleFrom={0.985} style={{ width: '100%', height: '100%' }}>
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: radius,
            overflow: 'hidden',
            background: '#FFFFFF',
            border: `1.5px solid ${t.border}`,
            borderTop: theme === 'light' ? '1.5px solid rgba(255,255,255,0.92)' : '1.5px solid rgba(255,255,255,0.20)',
            borderBottom: bevel ? `7px solid ${t.bevel}` : `1.5px solid ${t.border}`,
            boxShadow: has3D ? t.shadow25d : t.shadow,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            transform: has3D && (tiltX !== 0 || tiltY !== 0)
              ? `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
              : undefined,
            boxSizing: 'border-box',
          }}
        >
          {windowTitle ? (
            <div
              style={{
                height: barH,
                background: theme === 'light' ? '#EEF1FA' : '#24283D',
                borderBottom: `1px solid ${t.border}`,
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                gap: 8,
                flexShrink: 0,
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }} />
              <div
                style={{
                  marginLeft: 12,
                  padding: '3px 14px',
                  borderRadius: 6,
                  background: theme === 'light' ? 'rgba(79,70,229,0.07)' : 'rgba(255,255,255,0.08)',
                  fontSize: 15,
                  fontWeight: 700,
                  color: theme === 'light' ? COLORS.accentDeep : COLORS.dark.ink,
                }}
              >
                {windowTitle}
              </div>
            </div>
          ) : null}
          <div style={{ position: 'relative', width: '100%', flex: 1, overflow: 'hidden', background: '#0F1115' }}>
            <OffthreadVideo
              src={staticFile(src)}
              startFrom={startFrom}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit,
                objectPosition,
              }}
            />
            {overlay}
            {badge ? (
              <div
                style={{
                  position: 'absolute',
                  left: 18,
                  bottom: 18,
                  padding: '6px 14px',
                  borderRadius: 8,
                  background: 'rgba(23,25,35,0.84)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                }}
              >
                {badge}
              </div>
            ) : null}
          </div>
        </div>
      </SpringIn>
    </div>
  );
};

/**
 * Signature 2.5D Dual-Card Z-Depth Stage (clamped settle for zero post-swap jitter)
 */
export const DualStage25D: React.FC<{
  frontSrc: string;
  backSrc: string;
  frontLabel: string;
  backLabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  frames: number;
  swapAt?: number;
}> = ({ frontSrc, backSrc, frontLabel, backLabel, x, y, w, h, frames, swapAt = 0.38 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const swapFrame = Math.round(frames * swapAt);
  const rawSwap = spring({
    frame: Math.max(0, f - swapFrame),
    fps,
    config: { damping: 20, stiffness: 105, mass: 0.9 },
  });
  const swap = f < swapFrame ? 0 : f - swapFrame >= 28 ? 1 : rawSwap;

  const cardW = Math.round(w * 0.78);
  const cardH = Math.round(h * 0.80);

  const aX = Math.round(interpolate(swap, [0, 1], [12, -16]));
  const aY = Math.round(interpolate(swap, [0, 1], [54, 14]));
  const aZ = Math.round(interpolate(swap, [0, 1], [44, -68]));
  const aRotY = Number(interpolate(swap, [0, 1], [7.5, 11]).toFixed(2));
  const aRotX = Number(interpolate(swap, [0, 1], [2.4, 3.6]).toFixed(2));
  const aScale = Number(interpolate(swap, [0, 1], [1.0, 0.90]).toFixed(3));
  const aOp = Number(interpolate(swap, [0, 1], [1, 0.86]).toFixed(3));

  const bX = Math.round(interpolate(swap, [0, 1], [w - cardW + 8, w - cardW - 14]));
  const bY = Math.round(interpolate(swap, [0, 1], [16, 56]));
  const bZ = Math.round(interpolate(swap, [0, 1], [-68, 52]));
  const bRotY = Number(interpolate(swap, [0, 1], [-10.5, -6.2]).toFixed(2));
  const bRotX = Number(interpolate(swap, [0, 1], [3.4, 2.0]).toFixed(2));
  const bScale = Number(interpolate(swap, [0, 1], [0.90, 1.0]).toFixed(3));
  const bOp = Number(interpolate(swap, [0, 1], [0.88, 1]).toFixed(3));

  const cardStyle = (active: boolean): React.CSSProperties => ({
    width: cardW,
    height: cardH,
    borderRadius: 18,
    overflow: 'hidden',
    background: '#FFFFFF',
    border: active ? `1.5px solid ${COLORS.accentBorder}` : `1.5px solid ${COLORS.light.border}`,
    borderTop: '1.5px solid rgba(255,255,255,0.95)',
    borderBottom: `7px solid ${active ? '#C7D2FE' : COLORS.light.bevel}`,
    boxShadow: active ? COLORS.light.shadow25d : COLORS.light.shadow,
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
  });

  const pillStyle = (active: boolean): React.CSSProperties => ({
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: 999,
    fontSize: 17,
    fontWeight: 800,
    background: active ? COLORS.accent : '#FFFFFF',
    color: active ? '#FFFFFF' : COLORS.light.ink,
    border: active ? `1px solid ${COLORS.accent}` : `1px solid ${COLORS.light.border}`,
    boxShadow: active ? '0 8px 20px rgba(79,70,229,0.28)' : '0 6px 18px rgba(30,27,75,0.10)',
    marginBottom: 10,
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        perspective: 1550,
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: aX,
          top: aY,
          zIndex: swap < 0.5 ? 20 : 10,
          opacity: aOp,
          transform: `translateZ(${aZ}px) rotateX(${aRotX}deg) rotateY(${aRotY}deg) scale(${aScale})`,
          transformOrigin: 'center center',
        }}
      >
        <div style={{ textAlign: 'left', paddingLeft: 6 }}>
          <span style={pillStyle(swap < 0.5)}>{frontLabel}</span>
        </div>
        <div style={cardStyle(swap < 0.5)}>
          <img
            src={staticFile(frontSrc)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: bX,
          top: bY,
          zIndex: swap >= 0.5 ? 20 : 10,
          opacity: bOp,
          transform: `translateZ(${bZ}px) rotateX(${bRotX}deg) rotateY(${bRotY}deg) scale(${bScale})`,
          transformOrigin: 'center center',
        }}
      >
        <div style={{ textAlign: 'right', paddingRight: 6 }}>
          <span style={pillStyle(swap >= 0.5)}>{backLabel}</span>
        </div>
        <div style={cardStyle(swap >= 0.5)}>
          <img
            src={staticFile(backSrc)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          />
        </div>
      </div>
    </div>
  );
};

export const CounterNum: React.FC<{
  to: number;
  delay?: number;
  durationFrames?: number;
  size?: number;
  color?: string;
  suffix?: string;
}> = ({ to, delay = 0, durationFrames = 24, size = 250, color = COLORS.accent, suffix = '' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = f - delay;
  const progress =
    elapsed >= durationFrames
      ? 1
      : spring({
          frame: Math.max(0, elapsed),
          fps,
          config: { damping: 24, stiffness: 100, mass: 0.85 },
          durationInFrames: durationFrames,
        });
  const val = Math.round(interpolate(progress, [0, 1], [0, to], { extrapolateRight: 'clamp' }));
  return (
    <span
      style={{
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 0.96,
        letterSpacing: '-0.03em',
        fontVariantNumeric: 'tabular-nums',
        color,
        whiteSpace: 'nowrap',
      }}
    >
      {val}
      {suffix}
    </span>
  );
};

export const AccentRule: React.FC<{ color?: string; width?: number; delay?: number }> = ({
  color = COLORS.accent,
  width = 56,
  delay = 0,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = f - delay;
  const s = elapsed >= 18 ? 1 : spring({ frame: Math.max(0, elapsed), fps, config: { damping: 22, stiffness: 170 } });
  return (
    <div
      style={{
        width: Math.round(Math.max(18, width * s)),
        height: 4,
        borderRadius: 2,
        background: `linear-gradient(90deg, ${color}, ${COLORS.warm})`,
        marginBottom: 20,
      }}
    />
  );
};

export const ModuleStepper: React.FC<{ active: 1 | 2 | 3 | 4 }> = ({ active }) => {
  const steps = [
    { n: 1, label: '01 单词' },
    { n: 2, label: '02 句子' },
    { n: 3, label: '03 视频课' },
    { n: 4, label: '04 六步法' },
  ] as const;

  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        right: 90,
        top: 48,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 24px',
        borderRadius: 14,
        background: '#FFFFFF',
        border: `1px solid ${COLORS.light.border}`,
        borderBottom: `4px solid ${COLORS.light.bevel}`,
        boxShadow: '0 4px 14px rgba(30,27,75,0.06)',
        zIndex: 30,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.light.ink, letterSpacing: '0.02em' }}>
        句趣 JUKU · <span style={{ color: COLORS.accent }}>四大模块</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {steps.map((st) => {
          const isActive = st.n === active;
          const isDone = st.n < active;
          return (
            <div
              key={st.n}
              style={{
                padding: '7px 18px',
                borderRadius: 999,
                fontSize: 20,
                fontWeight: isActive ? 800 : 600,
                background: isActive
                  ? COLORS.accent
                  : isDone
                    ? COLORS.accentSoft
                    : 'rgba(30,27,75,0.05)',
                color: isActive ? '#FFFFFF' : isDone ? COLORS.accent : COLORS.light.sub,
                boxShadow: isActive ? '0 4px 12px rgba(79,70,229,0.28)' : undefined,
                whiteSpace: 'nowrap',
              }}
            >
              {st.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
