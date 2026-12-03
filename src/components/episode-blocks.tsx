import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme, getCardSurfaceStyle } from '../lib/themes';

export type ActiveTheme = ReturnType<typeof composeTheme>;

export const useSettledSpring = (startFrame: number, settleFrames = 22, damping = 20, stiffness = 135) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = f - startFrame;
  if (elapsed <= 0) return 0;
  if (elapsed >= settleFrames) return 1;
  return spring({ frame: elapsed, fps, config: { damping, stiffness, mass: 0.75 } });
};

export type PainStrikeVariant = 'strike' | 'flip3d' | 'stamp' | 'slide-curtain';

/**
 * 01 · PainStrikeCard（一组件多效果示范）:
 * 通过 variant 参数一键切换 4 种反转形态：
 * - 'strike'        红线划除 + 底部反转条（经典）
 * - 'flip3d'        整张卡片 3D 翻页 180° 切到背面方案卡
 * - 'stamp'         痛点被倾斜红章弹性盖章否定 + 底部方案弹出
 * - 'slide-curtain' 主色幕布从左向右横扫覆盖成新方案卡
 */
export const PainStrikeCard: React.FC<{
  variant?: PainStrikeVariant;
  tag?: string;
  painTitle: string;
  painSub: string;
  solutionTag?: string;
  solutionText: string;
  solutionSub?: string;
  stampText?: string;
  strikeFrame?: number;
  solveFrame?: number;
  theme?: ActiveTheme;
}> = ({
  variant = 'strike',
  tag = '传统痛点',
  painTitle,
  painSub,
  solutionTag = '全新解法 ✓',
  solutionText,
  solutionSub = '从底层逻辑彻底改变体验',
  stampText = '已过时',
  strikeFrame = 22,
  solveFrame = 66,
  theme = composeTheme('25d-product'),
}) => {
  const strike = useSettledSpring(strikeFrame, 20, 20, 130);
  const solve = useSettledSpring(solveFrame, 24, 18, 115);

  // Variant 2: Full 3D Card Flip (0deg -> 180deg)
  if (variant === 'flip3d') {
    const rotY = interpolate(solve, [0, 1], [0, 180]);
    const settled = solve >= 1;
    return (
      <div style={{ perspective: 1500, fontFamily: FONT }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            minHeight: 330,
            transformStyle: 'preserve-3d',
            transform: settled ? 'rotateY(180deg)' : `rotateY(${rotY.toFixed(2)}deg)`,
          }}
        >
          {/* Front Face: Pain */}
          <div
            style={{
              ...getCardSurfaceStyle(theme),
              position: 'absolute',
              inset: 0,
              padding: '42px 48px',
              backfaceVisibility: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: theme.danger, marginBottom: 14 }}>{tag}</div>
            <div style={{ fontSize: 64, fontWeight: 900, color: theme.ink, whiteSpace: 'nowrap' }}>{painTitle}</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: theme.sub, marginTop: 14 }}>{painSub}</div>
          </div>

          {/* Back Face: Solution (pre-rotated 180deg) */}
          <div
            style={{
              ...getCardSurfaceStyle(theme),
              position: 'absolute',
              inset: 0,
              padding: '42px 48px',
              background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.palette.accentDeep} 100%)`,
              borderColor: theme.accent,
              borderBottom: `7px solid ${theme.secondary}`,
              color: '#FFFFFF',
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                alignSelf: 'flex-start',
                padding: '6px 16px',
                borderRadius: 999,
                background: theme.secondary,
                color: '#FFFFFF',
                fontSize: 20,
                fontWeight: 900,
                marginBottom: 18,
              }}
            >
              {solutionTag}
            </span>
            <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>{solutionText}</div>
            <div style={{ fontSize: 28, fontWeight: 600, color: 'rgba(255,255,255,0.88)', marginTop: 14 }}>{solutionSub}</div>
          </div>
        </div>
      </div>
    );
  }

  // Variant 3: Stamp Reject + Solution Bar
  if (variant === 'stamp') {
    const stampScale = interpolate(strike, [0, 1], [1.9, 1]);
    return (
      <div style={{ ...getCardSurfaceStyle(theme), position: 'relative', padding: '40px 46px', fontFamily: FONT, overflow: 'hidden' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: theme.danger, marginBottom: 14 }}>{tag}</div>
        <div style={{ fontSize: 62, fontWeight: 900, color: theme.ink, opacity: strike > 0.3 ? 0.42 : 1, whiteSpace: 'nowrap' }}>
          {painTitle}
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, color: theme.sub, marginTop: 14, opacity: strike > 0.3 ? 0.45 : 1 }}>
          {painSub}
        </div>

        {/* Slammed Reject Stamp */}
        {strike > 0.02 ? (
          <div
            style={{
              position: 'absolute',
              right: 44,
              top: 38,
              padding: '10px 26px',
              borderRadius: 12,
              border: `5px solid ${theme.danger}`,
              color: theme.danger,
              fontSize: 38,
              fontWeight: 900,
              letterSpacing: '0.08em',
              opacity: strike,
              transform: `rotate(-12deg) scale(${stampScale.toFixed(3)})`,
            }}
          >
            ✕ {stampText}
          </div>
        ) : null}

        <div
          style={{
            marginTop: 28,
            padding: '18px 24px',
            borderRadius: Math.max(8, theme.cardRadius - 4),
            background: solve > 0.2 ? theme.accent : theme.palette.accentSoft,
            color: solve > 0.2 ? '#FFFFFF' : theme.accent,
            opacity: interpolate(solve, [0, 0.3, 1], [0.25, 1, 1]),
            fontSize: 32,
            fontWeight: 900,
            whiteSpace: 'nowrap',
          }}
        >
          {solutionText}
        </div>
      </div>
    );
  }

  // Variant 4: Slide-Curtain Wipe Reveal
  if (variant === 'slide-curtain') {
    const wipePct = interpolate(solve, [0, 1], [100, 0]);
    return (
      <div style={{ position: 'relative', minHeight: 330, fontFamily: FONT }}>
        <div style={{ ...getCardSurfaceStyle(theme), position: 'absolute', inset: 0, padding: '42px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.danger, marginBottom: 14 }}>{tag}</div>
          <div style={{ fontSize: 62, fontWeight: 900, color: theme.ink }}>{painTitle}</div>
          <div style={{ fontSize: 36, fontWeight: 700, color: theme.sub, marginTop: 14 }}>{painSub}</div>
        </div>
        <div
          style={{
            ...getCardSurfaceStyle(theme),
            position: 'absolute',
            inset: 0,
            padding: '42px 48px',
            background: theme.accent,
            borderColor: theme.accent,
            borderBottom: `7px solid ${theme.secondary}`,
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            clipPath: `inset(0 ${wipePct.toFixed(2)}% 0 0)`,
          }}
        >
          <span style={{ alignSelf: 'flex-start', padding: '6px 16px', borderRadius: 999, background: theme.secondary, fontSize: 20, fontWeight: 900, marginBottom: 16 }}>
            {solutionTag}
          </span>
          <div style={{ fontSize: 54, fontWeight: 900, color: '#FFFFFF' }}>{solutionText}</div>
          <div style={{ fontSize: 28, fontWeight: 600, color: 'rgba(255,255,255,0.9)', marginTop: 12 }}>{solutionSub}</div>
        </div>
      </div>
    );
  }

  // Variant 1 (Default): Red Strike-Through + Solution Bar
  return (
    <div
      style={{
        ...getCardSurfaceStyle(theme),
        padding: '40px 46px',
        fontFamily: FONT,
        transform: theme.use3DTilt ? 'rotateX(2deg) rotateY(3deg)' : undefined,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: theme.danger, marginBottom: 14 }}>{tag}</div>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <div style={{ fontSize: 64, fontWeight: 900, color: theme.ink, whiteSpace: 'nowrap' }}>{painTitle}</div>
        <div
          style={{
            position: 'absolute',
            left: -8,
            top: '52%',
            height: 8,
            width: `${strike * 104}%`,
            background: theme.danger,
            borderRadius: 4,
          }}
        />
      </div>
      <div style={{ fontSize: 38, fontWeight: 700, color: theme.sub, marginTop: 14, whiteSpace: 'nowrap' }}>
        {painSub}
      </div>
      <div
        style={{
          marginTop: 28,
          padding: '18px 24px',
          borderRadius: Math.max(8, theme.cardRadius - 4),
          background: solve > 0.2 ? theme.accent : theme.palette.accentSoft,
          color: solve > 0.2 ? '#FFFFFF' : theme.accent,
          opacity: interpolate(solve, [0, 0.3, 1], [0.35, 1, 1]),
          fontSize: 32,
          fontWeight: 900,
          whiteSpace: 'nowrap',
        }}
      >
        {solutionText}
      </div>
    </div>
  );
};

/** 02 · StorageProgressCard: 多轨容量/指标扩容仪表盘 */
export const StorageProgressCard: React.FC<{
  title: string;
  subtitle: string;
  items: Array<{ name: string; detail: string; targetPct: number }>;
  doneLabel?: string;
  theme?: ActiveTheme;
}> = ({
  title,
  subtitle,
  items,
  doneLabel = '✓ 扩容升级完成',
  theme = composeTheme('25d-product'),
}) => {
  const f = useCurrentFrame();
  const pct = interpolate(f, [8, 84], [32, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const done = f >= 80;

  return (
    <div
      style={{
        ...getCardSurfaceStyle(theme),
        padding: '34px 42px 38px',
        fontFamily: FONT,
        transform: theme.use3DTilt ? 'rotateX(2.2deg)' : undefined,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 32, fontWeight: 900, color: theme.ink }}>{title}</div>
          <div style={{ fontSize: 19, fontWeight: 600, color: theme.sub, marginTop: 6 }}>{subtitle}</div>
        </div>
        <div
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            background: done ? theme.secondary : theme.palette.accentSoft,
            color: done ? '#FFFFFF' : theme.accent,
            fontSize: 21,
            fontWeight: 900,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {done ? doneLabel : `进度 ${Math.round(pct)}%`}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {items.map((it, i) => (
          <div key={it.name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.ink }}>{it.name}</span>
              <span style={{ fontSize: 18, fontWeight: 600, color: theme.sub }}>{it.detail}</span>
            </div>
            <div style={{ width: '100%', height: 15, borderRadius: 999, background: theme.palette.accentSoft, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.min(it.targetPct, (pct / 100) * it.targetPct)}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${i % 2 === 0 ? theme.accent : theme.secondary}, ${theme.secondary})`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** 03 · StepDeckGrid: 2x3 多步渐进亮起网格 + 顶部联动进度条 */
export const StepDeckGrid: React.FC<{
  title: string;
  accentWord: string;
  steps: Array<{ n: string; name: string; sub: string }>;
  durationFrames?: number;
  doneBadge?: string;
  theme?: ActiveTheme;
}> = ({
  title,
  accentWord,
  steps,
  durationFrames = 260,
  doneBadge = '✓ 闭环完成',
  theme = composeTheme('25d-product'),
}) => {
  const f = useCurrentFrame();
  const activeIdx = Math.min(
    steps.length - 1,
    Math.floor(interpolate(f, [18, durationFrames - 30], [0, steps.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const done = f >= durationFrames - 20;
  const pct = ((activeIdx + 1) / steps.length) * 100;

  return (
    <div style={{ fontFamily: FONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ fontSize: 54, fontWeight: 900, color: theme.ink, whiteSpace: 'nowrap' }}>
          {title} <span style={{ color: theme.accent }}>{accentWord}</span>
        </div>
        <span
          style={{
            padding: done ? '6px 16px' : undefined,
            borderRadius: 999,
            background: done ? theme.secondary : undefined,
            color: done ? '#FFFFFF' : theme.secondary,
            fontSize: 20,
            fontWeight: 900,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {done ? doneBadge : `STEP ${activeIdx + 1} / ${steps.length}`}
        </span>
      </div>
      <div style={{ width: '100%', height: 7, borderRadius: 999, background: theme.palette.accentSoft, marginBottom: 18, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: `linear-gradient(90deg, ${theme.accent}, ${theme.secondary})` }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {steps.map((st, idx) => {
          const cur = idx === activeIdx;
          const unlocked = idx <= activeIdx;
          return (
            <div
              key={st.n}
              style={{
                ...getCardSurfaceStyle(theme),
                background: cur ? theme.accent : theme.surface,
                borderColor: unlocked ? theme.accent : undefined,
                padding: '22px 22px',
                height: 204,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: cur ? 'translateY(-6px)' : undefined,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 900, color: cur ? 'rgba(255,255,255,0.88)' : theme.accent }}>
                <span>STEP {st.n}</span>
                {unlocked && !cur ? <span style={{ color: theme.secondary }}>✓</span> : null}
              </div>
              <div>
                <div style={{ fontSize: 40, fontWeight: 900, color: cur ? '#FFFFFF' : theme.ink }}>{st.name}</div>
                <div style={{ fontSize: 19, fontWeight: 500, color: cur ? 'rgba(255,255,255,0.9)' : theme.sub, marginTop: 6 }}>{st.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 04 · NleTimelineCard: 多轨剪辑/自动化时间轴 + 实时扫描游标 */
export const NleTimelineCard: React.FC<{
  headerText?: string;
  tracks: Array<{ label: string; blocks: Array<{ l: number; w: number; text: string; highlight?: boolean }> }>;
  frames: number;
  theme?: ActiveTheme;
}> = ({
  headerText = 'AUTO WORKFLOW · 30FPS · BT.709',
  tracks,
  frames,
  theme = composeTheme('ai-cyber'),
}) => {
  const f = useCurrentFrame();
  const playheadPct = interpolate(f, [0, Math.max(1, frames - 1)], [6, 94], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ ...getCardSurfaceStyle(theme), background: '#141726', color: '#F8FAFC', padding: '24px 26px', fontFamily: FONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.05em' }}>{headerText}</div>
        <span style={{ padding: '4px 12px', borderRadius: 999, background: theme.palette.secondarySoft, color: theme.secondary, fontSize: 15, fontWeight: 800 }}>
          RENDERING
        </span>
      </div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {tracks.map((tr) => (
          <div key={tr.label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 72, fontSize: 14, fontWeight: 800, color: '#94A3B8' }}>{tr.label}</div>
            <div style={{ position: 'relative', flex: 1, height: 56, borderRadius: 10, background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {tr.blocks.map((b, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${b.l}%`,
                    width: `${b.w}%`,
                    top: 6,
                    bottom: 6,
                    borderRadius: 8,
                    background: b.highlight ? theme.palette.accentSoft : '#22263B',
                    border: `1px solid ${b.highlight ? theme.accent : 'rgba(255,255,255,0.16)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 12px',
                    fontSize: 16,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                  }}
                >
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            left: `calc(86px + (100% - 86px) * ${playheadPct / 100})`,
            top: -6,
            bottom: -6,
            width: 3,
            background: theme.secondary,
            boxShadow: `0 0 12px ${theme.secondary}`,
          }}
        />
      </div>
    </div>
  );
};

/** 05 · FormulaSynthesisBar: 双要素/方法论汇总公式条 (A + B = C) */
export const FormulaSynthesisBar: React.FC<{
  leftTerm: string;
  rightTerm: string;
  resultTerm: string;
  appearFrame?: number;
  theme?: ActiveTheme;
}> = ({ leftTerm, rightTerm, resultTerm, appearFrame = 30, theme = composeTheme('25d-product') }) => {
  const s = useSettledSpring(appearFrame, 20, 20, 130);
  return (
    <div
      style={{
        opacity: s,
        transform: s < 1 ? `translateY(${Math.round((1 - s) * 20)}px)` : undefined,
        padding: '18px 28px',
        borderRadius: theme.cardRadius,
        background: theme.accent,
        borderBottom: `6px solid ${theme.palette.accentDeep}`,
        boxShadow: '0 16px 38px rgba(30,27,75,0.24)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        color: '#FFFFFF',
        fontFamily: FONT,
        fontSize: 26,
        fontWeight: 900,
      }}
    >
      <span>{leftTerm}</span>
      <span style={{ opacity: 0.8 }}>+</span>
      <span>{rightTerm}</span>
      <span style={{ opacity: 0.8 }}>＝</span>
      <span style={{ padding: '4px 14px', borderRadius: 10, background: theme.secondary, whiteSpace: 'nowrap' }}>
        {resultTerm}
      </span>
    </div>
  );
};

/** 06 · ActionChecklistCTA: 主行动按钮 + 三步逐条打勾清单 */
export const ActionChecklistCTA: React.FC<{
  eyebrow: string;
  buttonText: string;
  actions: string[];
  theme?: ActiveTheme;
}> = ({ eyebrow, buttonText, actions, theme = composeTheme('25d-product') }) => {
  const f = useCurrentFrame();
  const activeIdx = Math.min(actions.length - 1, Math.floor(interpolate(f, [20, 180], [0, actions.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
  return (
    <div style={{ fontFamily: FONT }}>
      <div style={{ fontSize: 38, fontWeight: 700, color: '#9CA3BC', marginBottom: 18 }}>{eyebrow}</div>
      <div
        style={{
          width: '100%',
          textAlign: 'center',
          padding: '22px 32px',
          borderRadius: theme.cardRadius,
          background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.secondary} 140%)`,
          borderBottom: `6px solid ${theme.palette.accentDeep}`,
          color: '#FFFFFF',
          fontSize: 60,
          fontWeight: 900,
          whiteSpace: 'nowrap',
          boxSizing: 'border-box',
        }}
      >
        {buttonText}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 28 }}>
        {actions.map((act, idx) => {
          const cur = idx === activeIdx;
          const done = idx < activeIdx;
          return (
            <div
              key={act}
              style={{
                padding: '14px 22px',
                borderRadius: 12,
                background: cur ? theme.palette.accentSoft : 'rgba(255,255,255,0.06)',
                border: `1.5px solid ${cur ? theme.accent : 'rgba(255,255,255,0.14)'}`,
                color: cur || done ? '#FFFFFF' : '#9CA3BC',
                fontSize: 25,
                fontWeight: cur ? 900 : 600,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>{act}</span>
              {cur || done ? <span style={{ color: theme.secondary }}>✓</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
