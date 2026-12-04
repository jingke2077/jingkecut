import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../lib/primitives';
import type { ThemeTokens } from '../lib/themes';

const HEX_LEFT = ['0xA7F2', 'AI.CUT', 'BT.709', '0x3C9E', 'FPS:30', 'JSON→V', '0x91D0', 'HUD.ON'];
const HEX_RIGHT = ['REM.4X', '0x88F1', 'GPU:ON', '0x2D4E', 'CRF:15', '0x6B91', 'MAT.3D', 'SYS.OK'];

/**
 * 31. CyberHudOverlay — Dual-layer Sci-Fi Holographic HUD Stage
 * Rotating concentric radar rings + scrolling hex streams + live spectrum bars + targeting brackets + laser scan.
 */
export interface CyberHudOverlayProps {
  theme: ThemeTokens;
  title?: string;
  subtitle?: string;
  metricLabel?: string;
  metricValue?: string;
  statusText?: string;
  targetTag?: string;
}

export const CyberHudOverlay: React.FC<CyberHudOverlayProps> = ({
  theme,
  title = '暗黑赛博 HUD',
  subtitle = 'JSON 实时驱动 · 零抖动渲染',
  metricLabel = 'TELEMETRY · 实时负载',
  metricValue = '96.4%',
  statusText = '● CYBER-HUD ACTIVE · LOCK ON',
  targetTag = '◉ TARGET LOCKED · AI-DIRECTOR',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = frame >= 20 ? 1 : spring({ frame, fps, config: { damping: 16, stiffness: 180, mass: 0.8 } });
  const rotOuter = frame * 0.65;
  const rotMid = -frame * 0.95;
  const scanY = interpolate(frame, [0, 32], [-40, 620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const loopScanY = frame <= 32 ? -80 : (frame * 7) % 560;
  const accent = theme.accent || '#10B981';
  const secondary = theme.secondary || '#38BDF8';
  const bars = [0.45, 0.85, 0.62, 0.96, 0.72, 0.88, 0.54, 0.92, 0.68, 0.82];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 540,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#040A12',
        backgroundImage: `linear-gradient(to right, ${accent}1F 1px, transparent 1px), linear-gradient(to bottom, ${secondary}1C 1px, transparent 1px)`,
        backgroundSize: '36px 36px',
        backgroundPosition: `0px ${Math.round((frame * 1.1) % 36)}px`,
        border: `2px solid ${accent}99`,
        boxShadow: `0 22px 52px rgba(0,0,0,0.55), 0 0 36px ${accent}33`,
        fontFamily: FONT,
        color: '#FFFFFF',
        opacity: enterP,
      }}
    >
      {/* Ambient Radial Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, ${accent}33 0%, ${secondary}18 42%, rgba(4,10,18,0.92) 78%)`,
        }}
      />

      {/* Left & Right Scrolling Hex Code Streams */}
      <div
        style={{
          position: 'absolute',
          left: 12,
          top: 24,
          bottom: 58,
          width: 60,
          overflow: 'hidden',
          opacity: 0.45,
          fontFamily: 'Consolas, monospace',
          fontSize: 12,
          fontWeight: 800,
          color: accent,
          lineHeight: '24px',
        }}
      >
        <div style={{ transform: `translateY(${-((frame * 2) % 192)}px)` }}>
          {[...HEX_LEFT, ...HEX_LEFT, ...HEX_LEFT].map((c, i) => (
            <div key={i}>{c}</div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 12,
          top: 24,
          bottom: 58,
          width: 60,
          overflow: 'hidden',
          opacity: 0.45,
          fontFamily: 'Consolas, monospace',
          fontSize: 12,
          fontWeight: 800,
          color: secondary,
          textAlign: 'right',
          lineHeight: '24px',
        }}
      >
        <div style={{ transform: `translateY(${-((frame * 1.8 + 40) % 192)}px)` }}>
          {[...HEX_RIGHT, ...HEX_RIGHT, ...HEX_RIGHT].map((c, i) => (
            <div key={i}>{c}</div>
          ))}
        </div>
      </div>

      {/* Concentric Counter-Rotating Radar SVG */}
      <svg width="100%" height="100%" viewBox="0 0 960 540" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(480 250) rotate(${rotOuter.toFixed(1)})`}>
          <circle r="215" fill="none" stroke={`${accent}55`} strokeWidth="2" strokeDasharray="16 12" />
          <circle r="196" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="85 110 40 100" opacity="0.75" />
        </g>
        <g transform={`translate(480 250) rotate(${rotMid.toFixed(1)})`}>
          <circle r="160" fill="none" stroke={secondary} strokeWidth="3" strokeDasharray="48 64" opacity="0.72" />
          <circle r="144" fill="none" stroke={`${accent}66`} strokeWidth="5" strokeDasharray="3 16" />
        </g>
        {frame > 32 && <rect x="0" y={loopScanY} width="960" height="3" fill={accent} opacity="0.45" />}
      </svg>

      {/* Center Target Frame + Telemetry Cards */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          height: '100%',
          padding: '28px 84px 72px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            padding: '22px 24px',
            borderRadius: 16,
            backgroundColor: 'rgba(8,16,30,0.88)',
            border: `1.5px solid ${accent}88`,
            borderLeft: `5px solid ${accent}`,
          }}
        >
          <div style={{ fontFamily: 'Consolas, monospace', fontSize: 14, fontWeight: 900, color: accent }}>
            {targetTag}
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, marginTop: 10 }}>{title}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#94A3B8', marginTop: 8 }}>{subtitle}</div>
          {/* Live Audio Spectrum */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 48, marginTop: 18 }}>
            {bars.map((b, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: Math.round(8 + 38 * b * Math.abs(Math.sin(frame * 0.24 + i * 0.7))),
                  borderRadius: 3,
                  background: i % 2 === 0 ? accent : secondary,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            padding: '22px 24px',
            borderRadius: 16,
            backgroundColor: 'rgba(8,16,30,0.88)',
            border: `1.5px solid ${secondary}88`,
            borderRight: `5px solid ${secondary}`,
          }}
        >
          <div style={{ fontFamily: 'Consolas, monospace', fontSize: 14, fontWeight: 900, color: secondary }}>
            {metricLabel}
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, color: accent, marginTop: 8, lineHeight: 1.05 }}>
            {metricValue}
          </div>
          <div style={{ marginTop: 18, height: 10, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${68 + Math.round(Math.sin(frame * 0.12) * 22)}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${accent}, ${secondary})`,
              }}
            />
          </div>
          <div style={{ fontFamily: 'Consolas, monospace', fontSize: 14, color: '#94A3B8', marginTop: 10 }}>
            RADAR {String(Math.round(rotOuter) % 360).padStart(3, '0')}° · 30FPS LOCKED
          </div>
        </div>
      </div>

      {/* Bottom HUD Status Bar */}
      <div
        style={{
          position: 'absolute',
          left: 24,
          right: 24,
          bottom: 16,
          zIndex: 5,
          padding: '10px 20px',
          borderRadius: 12,
          backgroundColor: 'rgba(6,14,26,0.92)',
          border: `1px solid ${accent}66`,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'Consolas, monospace',
          fontSize: 15,
          fontWeight: 900,
          color: accent,
        }}
      >
        <span>{statusText}</span>
        <span style={{ color: secondary }}>FRAME #{String(frame).padStart(4, '0')}</span>
      </div>

      {/* Entry Laser Scan Curtain */}
      {frame <= 32 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: scanY - 70,
            height: 76,
            zIndex: 8,
            background: `linear-gradient(180deg, transparent 0%, ${accent}44 82%, #FFFFFF 96%, ${secondary} 100%)`,
          }}
        />
      )}
    </div>
  );
};

/**
 * 32. PixelAdventureStage — Living 8-Bit Retro Pixel Game World
 * Animated 8-bit Hero running & jumping along XP bar + '?' Mystery Blocks + Pixel Cat Mascot + LEVEL UP confetti.
 */
export interface PixelAdventureStageProps {
  theme: ThemeTokens;
  stageBadge?: string;
  xpLabel?: string;
  levelUpText?: string;
  leftTitle?: string;
  leftValue?: string;
  rightTitle?: string;
  rightValue?: string;
  fillFrames?: number;
}

export const PixelAdventureStage: React.FC<PixelAdventureStageProps> = ({
  stageBadge = '★ STAGE 02 · 8-BIT 像素模式',
  xpLabel = '👾 EXP 经验条 · 技能升级中',
  levelUpText = '★ LEVEL UP! 100/100 ★',
  leftTitle = 'CLASS · 职业',
  leftValue = 'AI 导演',
  rightTitle = 'EQUIP · 组件库',
  rightValue = '33+ 模块',
  fillFrames = 75,
}) => {
  const frame = useCurrentFrame();
  const xp = Math.round(interpolate(frame, [8, Math.max(20, fillFrames)], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const leveledUp = xp >= 100;
  const step = Math.floor(frame / 4) % 2;
  const tailUp = Math.floor(frame / 9) % 2 === 0;
  const coinPhase = Math.floor(frame / 4) % 4;
  const coinW = [8, 6, 3, 6][coinPhase];
  const heroPct = 4 + (xp / 100) * 86;

  // Timed arcade jump at 30%, 62%, and victory hops at 100%
  const jumpNear = (targetPct: number) => Math.max(0, 1 - Math.abs(xp - targetPct) / 10);
  const jumpAmt = leveledUp
    ? Math.round(Math.abs(Math.sin(frame * 0.24)) * 28)
    : Math.round(Math.max(jumpNear(32), jumpNear(68)) * 38);
  const confettiCols = ['#FDE047', '#10B981', '#FB7185', '#38BDF8', '#A78BFA', '#FB923C'];
  const burstT = Math.max(0, frame - Math.max(20, fillFrames));

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 540,
        backgroundColor: '#1A1438',
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.06) 3px, transparent 3px), linear-gradient(to bottom, rgba(255,255,255,0.06) 3px, transparent 3px)',
        backgroundSize: '32px 32px',
        border: '5px solid #F8FAFC',
        boxShadow: '10px 10px 0 #090B12',
        padding: '24px 28px',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      {/* Top Arcade HUD Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ padding: '7px 16px', backgroundColor: '#1E2547', border: '4px solid #F8FAFC', boxShadow: '5px 5px 0 #090B12', color: '#FDE047', fontSize: 20, fontWeight: 900 }}>
          {stageBadge}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', backgroundColor: '#1E2547', border: '4px solid #F8FAFC', boxShadow: '5px 5px 0 #090B12', color: '#FEF08A', fontSize: 19, fontWeight: 900 }}>
            <svg width="20" height="20" viewBox="0 0 10 10" shapeRendering="crispEdges">
              <rect x={Math.floor((10 - coinW) / 2)} y="1" width={coinW} height="8" fill="#FDE047" />
            </svg>
            ×{String(10 + Math.floor(xp * 0.89)).padStart(2, '0')}
          </div>
          <div style={{ padding: '7px 14px', backgroundColor: '#1E2547', border: '4px solid #F8FAFC', boxShadow: '5px 5px 0 #090B12', color: '#FB7185', fontSize: 19, fontWeight: 900 }}>
            HP ♥♥♥♥♥
          </div>
        </div>
      </div>

      {/* Middle 2 Stat Blocks + Animated 8-Bit Pixel Cat Mascot */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 1fr', gap: 20, alignItems: 'center', marginTop: 26 }}>
        <div style={{ padding: '16px 20px', backgroundColor: '#1E2547', border: '4px solid #F8FAFC', boxShadow: '7px 7px 0 #090B12' }}>
          <div style={{ fontSize: 14, color: '#34D399', fontWeight: 900 }}>{leftTitle}</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#FEF08A', marginTop: 6 }}>{leftValue}</div>
        </div>

        {/* Cute Animated 8-Bit Pixel Cat */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${Math.round(Math.sin(frame * 0.2) * 4)}px)` }}>
          <div style={{ fontSize: 18, color: '#FB7185', fontWeight: 900, opacity: frame % 30 < 20 ? 1 : 0 }}>♥</div>
          <svg width="76" height="76" viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="3" y="2" width="2" height="2" fill="#FB923C" />
            <rect x="9" y="2" width="2" height="2" fill="#FB923C" />
            <rect x="3" y="4" width="8" height="5" fill="#FB923C" />
            <rect x="5" y="7" width="4" height="2" fill="#FFF7ED" />
            <rect x="4" y="5" width="2" height="2" fill="#0F172A" />
            <rect x="8" y="5" width="2" height="2" fill="#0F172A" />
            <rect x="6" y="7" width="2" height="1" fill="#F43F5E" />
            <rect x="4" y="9" width="7" height="5" fill="#FB923C" />
            <rect x="5" y="10" width="4" height="3" fill="#FFF7ED" />
            {tailUp ? (
              <rect x="12" y="8" width="2" height="5" fill="#FB923C" />
            ) : (
              <rect x="11" y="11" width="4" height="2" fill="#FB923C" />
            )}
          </svg>
        </div>

        <div style={{ padding: '16px 20px', backgroundColor: '#1E2547', border: '4px solid #F8FAFC', boxShadow: '7px 7px 0 #090B12' }}>
          <div style={{ fontSize: 14, color: '#F59E0B', fontWeight: 900 }}>{rightTitle}</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#38BDF8', marginTop: 6 }}>{rightValue}</div>
        </div>
      </div>

      {/* Interactive '?' Mystery Blocks + Running 8-Bit Hero */}
      <div style={{ position: 'relative', height: 92, marginTop: 22 }}>
        {[32, 68].map((pct, i) => {
          const hit = xp >= pct;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${pct}%`,
                top: hit ? 2 : 10,
                width: 38,
                height: 38,
                backgroundColor: hit ? '#78350F' : '#F59E0B',
                border: '3px solid #090B12',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 900,
                color: hit ? '#F59E0B' : '#090B12',
              }}
            >
              {hit ? '✓' : '?'}
            </div>
          );
        })}

        {/* Running 8-Bit Pixel Hero */}
        <div style={{ position: 'absolute', left: `${heroPct}%`, bottom: jumpAmt }}>
          <svg width="56" height="56" viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="4" y="1" width="7" height="2" fill="#EF4444" />
            <rect x="3" y="3" width="10" height="2" fill="#EF4444" />
            <rect x="4" y="5" width="7" height="3" fill="#FDBA74" />
            <rect x="9" y="5" width="1" height="2" fill="#0F172A" />
            <rect x="4" y="8" width="7" height="4" fill="#3B82F6" />
            <rect x={step === 0 ? 3 : 5} y="12" width="3" height="3" fill="#1D4ED8" />
            <rect x={step === 0 ? 9 : 8} y="12" width="3" height="3" fill="#1D4ED8" />
          </svg>
        </div>
      </div>

      {/* Segmented 8-Bit XP Bar + Brick Strip */}
      <div style={{ backgroundColor: '#0E1224', border: `4px solid ${leveledUp ? '#FDE047' : '#F8FAFC'}`, padding: '14px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 900, color: '#FEF08A' }}>{xpLabel}</span>
          <span style={{ padding: '4px 14px', backgroundColor: leveledUp ? '#F59E0B' : '#10B981', color: '#090B12', fontSize: 21, fontWeight: 900 }}>
            {leveledUp ? levelUpText : `${xp} / 100`}
          </span>
        </div>
        <div style={{ height: 30, backgroundColor: '#1E293B', border: '3px solid #F8FAFC', padding: 3, display: 'grid', gridTemplateColumns: 'repeat(20, 1fr)', gap: 3 }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} style={{ height: '100%', backgroundColor: xp >= (i + 1) * 5 ? (leveledUp ? '#FDE047' : '#10B981') : 'rgba(255,255,255,0.08)' }} />
          ))}
        </div>
      </div>
      <div
        style={{
          marginTop: 8,
          height: 18,
          backgroundColor: '#B45309',
          border: '3px solid #090B12',
          backgroundImage: 'repeating-linear-gradient(90deg, transparent 0px, transparent 34px, #090B12 34px, #090B12 38px)',
        }}
      />

      {/* LEVEL UP Pixel Confetti Burst */}
      {leveledUp && burstT <= 65 && (
        <>
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i / 18) * Math.PI * 2;
            const px = 440 + Math.cos(a) * (6 + (i % 4) * 2) * burstT;
            const py = 260 + Math.sin(a) * (5 + (i % 3) * 2) * burstT + 0.12 * burstT * burstT;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: Math.round(px),
                  top: Math.round(py),
                  width: 12,
                  height: 12,
                  backgroundColor: confettiCols[i % confettiCols.length],
                  border: '2px solid #090B12',
                  opacity: Math.max(0, 1 - burstT / 65),
                }}
              />
            );
          })}
        </>
      )}
    </div>
  );
};

/**
 * 33. Orbit3DMatrix — True Stereoscopic Pinhole-Perspective 3D Orbiting Card Matrix
 * Real perspective(880px) + tangent rotateY yaw + back/front depth fog + painter's z-sort + moving 3D floor grid.
 */
export interface OrbitCardItem {
  title: string;
  tag?: string;
  accent?: string;
}

export interface Orbit3DMatrixProps {
  theme: ThemeTokens;
  centerTitle?: string;
  centerSubtitle?: string;
  items?: OrbitCardItem[];
}

const DEFAULT_ORBIT_ITEMS: OrbitCardItem[] = [
  { title: '折线增长图', tag: 'DATA' },
  { title: '赛博 HUD', tag: 'CYBER' },
  { title: '像素冒险台', tag: '8-BIT' },
  { title: '3D 环绕矩阵', tag: '3D' },
  { title: '终端命令行', tag: 'CODE' },
  { title: '左右 PK 卡', tag: 'COMPARE' },
  { title: '流程管道', tag: 'FLOW' },
  { title: '真机展示壳', tag: 'DEVICE' },
  { title: '四象限图', tag: 'LOGIC' },
  { title: '评分进度条', tag: 'SCORE' },
  { title: '代码 Diff', tag: 'GIT' },
  { title: '便当盒网格', tag: 'BENTO' },
];

export const Orbit3DMatrix: React.FC<Orbit3DMatrixProps> = ({
  theme,
  centerTitle = '30+ 组件 3D 环绕',
  centerSubtitle = '真透视纵深 · 切向偏转',
  items = DEFAULT_ORBIT_ITEMS,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const burstP = frame >= 24 ? 1 : spring({ frame, fps, config: { damping: 14, stiffness: 120, mass: 0.9 } });
  const spin = frame * 0.032;
  const accent = theme.accent || '#10B981';
  const secondary = theme.secondary || '#38BDF8';
  const fov = 980;
  const cx = 470;
  const cy = 260;

  const list = items.length >= 6 ? items : DEFAULT_ORBIT_ITEMS;
  const projected = list.map((item, idx) => {
    const theta = (idx / list.length) * Math.PI * 2 + spin;
    const R = 320 * burstP;
    const x3d = Math.cos(theta) * R;
    const z3d = Math.sin(theta) * R;
    const y3d = 105 * (z3d / Math.max(1, R)) * burstP + 36 * (x3d / Math.max(1, R)) * burstP;
    const persp = fov / (fov - z3d);
    const depth01 = (Math.sin(theta) + 1) / 2;
    return {
      idx,
      item,
      sx: cx + x3d * persp * 0.96,
      sy: cy + y3d * persp,
      z3d,
      scale: persp * 0.88,
      rotY: Math.cos(theta) * 62,
      opacity: burstP * (0.42 + depth01 * 0.58),
      brightness: 0.52 + depth01 * 0.56,
      isFront: z3d > 0,
    };
  });

  const backCards = projected.filter((c) => !c.isFront).sort((a, b) => a.z3d - b.z3d);
  const frontCards = projected.filter((c) => c.isFront).sort((a, b) => a.z3d - b.z3d);

  const renderCard = (c: (typeof projected)[number]) => {
    const col = c.item.accent || (c.idx % 2 === 0 ? accent : secondary);
    return (
      <div
        key={c.idx}
        style={{
          position: 'absolute',
          left: Math.round(c.sx - 78),
          top: Math.round(c.sy - 48),
          width: 156,
          height: 96,
          opacity: c.opacity,
          transform: `perspective(840px) rotateY(${c.rotY.toFixed(1)}deg) rotateX(-8deg) scale(${c.scale.toFixed(3)})`,
          borderRadius: 14,
          backgroundColor: '#0D1526',
          border: `2px solid ${c.isFront ? col : `${col}66`}`,
          boxShadow: c.isFront ? `0 18px 36px rgba(0,0,0,0.75), 0 0 22px ${col}66` : '0 8px 18px rgba(0,0,0,0.5)',
          filter: `brightness(${c.brightness.toFixed(2)})`,
          padding: '12px 14px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ fontFamily: 'Consolas, monospace', fontSize: 12, fontWeight: 900, color: col }}>
          {c.item.tag || `COMP #${String(c.idx + 1).padStart(2, '0')}`}
        </span>
        <span style={{ fontSize: 19, fontWeight: 900, color: '#F8FAFC' }}>{c.item.title}</span>
      </div>
    );
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 540,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#040812',
        border: `2px solid ${secondary}66`,
        boxShadow: '0 24px 56px rgba(0,0,0,0.6)',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      {/* Cosmic Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, ${secondary}33 0%, ${accent}1A 38%, rgba(4,8,18,0.98) 78%)`,
        }}
      />

      {/* Moving 3D Perspective Floor Grid */}
      <div style={{ position: 'absolute', left: -160, right: -160, bottom: -60, height: 280, perspective: 520, overflow: 'hidden' }}>
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: 'rotateX(70deg)',
            transformOrigin: '50% 100%',
            backgroundImage: `linear-gradient(to right, ${accent}44 2px, transparent 2px), linear-gradient(to bottom, ${secondary}44 2px, transparent 2px)`,
            backgroundSize: '48px 48px',
            backgroundPosition: `0px ${Math.round((frame * 3) % 48)}px`,
          }}
        />
      </div>

      {/* Back Half Orbiting Cards (Behind Center Core!) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>{backCards.map(renderCard)}</div>

      {/* Center Core Hologram Stage */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
          padding: '24px 36px',
          borderRadius: 22,
          backgroundColor: 'rgba(8,15,28,0.92)',
          border: `2.5px solid ${accent}`,
          boxShadow: `0 0 44px ${accent}44`,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>{centerTitle}</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: secondary, marginTop: 8 }}>{centerSubtitle}</div>
      </div>

      {/* Front Half Orbiting Cards (In Front of Center Core — True 3D Occlusion!) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>{frontCards.map(renderCard)}</div>
    </div>
  );
};
