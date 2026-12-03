import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme, getCardSurfaceStyle } from '../lib/themes';
import { ActiveTheme, useSettledSpring } from './episode-blocks';

/** 07 · CompareVersusCards (ported from body-compare-cards / macfx-versus): 左右方案 PK 对比卡 */
export const CompareVersusCards: React.FC<{
  leftTitle: string;
  leftTag?: string;
  leftPoints: string[];
  rightTitle: string;
  rightTag?: string;
  rightPoints: string[];
  revealRightFrame?: number;
  theme?: ActiveTheme;
}> = ({
  leftTitle,
  leftTag = '传统方案',
  leftPoints,
  rightTitle,
  rightTag = '新方案 ✓',
  rightPoints,
  revealRightFrame = 42,
  theme = composeTheme('25d-product'),
}) => {
  const rightIn = useSettledSpring(revealRightFrame, 22, 20, 130);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 24, alignItems: 'stretch', fontFamily: FONT }}>
      {/* Left (Old / Baseline) */}
      <div style={{ ...getCardSurfaceStyle(theme), padding: '32px 34px', opacity: 0.88 }}>
        <span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 999, background: 'rgba(100,116,139,0.14)', color: theme.sub, fontSize: 18, fontWeight: 800 }}>
          {leftTag}
        </span>
        <div style={{ fontSize: 42, fontWeight: 900, color: theme.ink, marginTop: 14 }}>{leftTitle}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 22 }}>
          {leftPoints.map((pt) => (
            <div key={pt} style={{ fontSize: 24, fontWeight: 600, color: theme.sub, display: 'flex', gap: 10 }}>
              <span style={{ color: theme.danger }}>✕</span>
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Center VS Pill */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: '50%',
            background: theme.secondary,
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            fontWeight: 900,
            boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
          }}
        >
          VS
        </div>
      </div>

      {/* Right (Winner) */}
      <div
        style={{
          ...getCardSurfaceStyle(theme),
          padding: '32px 34px',
          border: `2px solid ${theme.accent}`,
          opacity: interpolate(rightIn, [0, 1], [0.25, 1]),
          transform: rightIn < 1 ? `translateY(${Math.round((1 - rightIn) * 20)}px)` : undefined,
        }}
      >
        <span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 999, background: theme.accent, color: '#FFFFFF', fontSize: 18, fontWeight: 800 }}>
          {rightTag}
        </span>
        <div style={{ fontSize: 42, fontWeight: 900, color: theme.accent, marginTop: 14 }}>{rightTitle}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 22 }}>
          {rightPoints.map((pt) => (
            <div key={pt} style={{ fontSize: 24, fontWeight: 700, color: theme.ink, display: 'flex', gap: 10 }}>
              <span style={{ color: theme.accent }}>✓</span>
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** 08 · FlowchartPipeline (ported from macfx-flowchart): 3~4 节点水平流程管道 + 动态连线推进 */
export const FlowchartPipeline: React.FC<{
  nodes: Array<{ icon: string; title: string; desc: string }>;
  durationFrames?: number;
  theme?: ActiveTheme;
}> = ({ nodes, durationFrames = 180, theme = composeTheme('25d-product') }) => {
  const f = useCurrentFrame();
  const activeIdx = Math.min(
    nodes.length - 1,
    Math.floor(interpolate(f, [12, durationFrames - 24], [0, nodes.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT }}>
      {nodes.map((nd, idx) => {
        const cur = idx === activeIdx;
        const done = idx <= activeIdx;
        return (
          <React.Fragment key={nd.title}>
            <div
              style={{
                ...getCardSurfaceStyle(theme),
                flex: 1,
                padding: '28px 24px',
                background: cur ? theme.accent : theme.surface,
                borderColor: done ? theme.accent : undefined,
                transform: cur ? 'translateY(-8px)' : undefined,
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{nd.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: cur ? '#FFFFFF' : theme.ink, whiteSpace: 'nowrap' }}>
                {nd.title}
              </div>
              <div style={{ fontSize: 19, fontWeight: 500, color: cur ? 'rgba(255,255,255,0.9)' : theme.sub, marginTop: 8, lineHeight: 1.45 }}>
                {nd.desc}
              </div>
            </div>
            {idx < nodes.length - 1 ? (
              <div style={{ fontSize: 32, fontWeight: 900, color: idx < activeIdx ? theme.secondary : theme.sub, flexShrink: 0 }}>
                →
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** 09 · TerminalRunCard (ported from scene-terminal-run): 极客终端逐行输出命令与执行结果 */
export const TerminalRunCard: React.FC<{
  title?: string;
  lines: Array<{ text: string; type?: 'cmd' | 'ok' | 'info'; atFrame: number }>;
  theme?: ActiveTheme;
}> = ({ title = 'AI WORKFLOW TERMINAL', lines, theme = composeTheme('ai-cyber') }) => {
  const f = useCurrentFrame();
  const cursorOn = Math.floor(f / 14) % 2 === 0;
  return (
    <div
      style={{
        ...getCardSurfaceStyle(theme),
        background: '#0D101B',
        border: `1.5px solid ${theme.palette.accentBorder}`,
        overflow: 'hidden',
        fontFamily: "'JetBrains Mono', Consolas, 'Noto Sans SC', monospace",
      }}
    >
      <div style={{ height: 38, background: '#171C2E', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 8 }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }} />
        <span style={{ marginLeft: 10, fontSize: 14, fontWeight: 700, color: '#94A3B8' }}>{title}</span>
      </div>
      <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 280 }}>
        {lines.map((ln, idx) => {
          if (f < ln.atFrame) return null;
          const color = ln.type === 'cmd' ? '#F8FAFC' : ln.type === 'ok' ? '#34D399' : theme.accent;
          return (
            <div key={idx} style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1.45 }}>
              {ln.type === 'cmd' ? <span style={{ color: theme.secondary }}>$ </span> : null}
              {ln.text}
            </div>
          );
        })}
        <div style={{ width: 12, height: 24, background: cursorOn ? theme.accent : 'transparent' }} />
      </div>
    </div>
  );
};

/** 10 · BentoFocusGrid (ported from body-bento-focus): 非对称便当盒布局 + 随口播逐块聚光 */
export const BentoFocusGrid: React.FC<{
  heroCard: { badge: string; title: string; desc: string; metric?: string };
  sideCards: Array<{ title: string; desc: string }>;
  focusIndex?: number;
  theme?: ActiveTheme;
}> = ({ heroCard, sideCards, focusIndex = 0, theme = composeTheme('25d-product') }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 22, fontFamily: FONT }}>
      {/* Main Bento Hero */}
      <div
        style={{
          ...getCardSurfaceStyle(theme),
          padding: '34px 36px',
          background: focusIndex === 0 ? theme.accent : theme.surface,
          opacity: focusIndex === 0 ? 1 : 0.72,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: 360,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ padding: '6px 14px', borderRadius: 999, background: focusIndex === 0 ? 'rgba(255,255,255,0.18)' : theme.palette.accentSoft, color: focusIndex === 0 ? '#FFFFFF' : theme.accent, fontSize: 18, fontWeight: 800 }}>
            {heroCard.badge}
          </span>
          {heroCard.metric ? (
            <span style={{ fontSize: 48, fontWeight: 900, color: focusIndex === 0 ? '#FDBA74' : theme.secondary }}>{heroCard.metric}</span>
          ) : null}
        </div>
        <div>
          <div style={{ fontSize: 46, fontWeight: 900, color: focusIndex === 0 ? '#FFFFFF' : theme.ink }}>{heroCard.title}</div>
          <div style={{ fontSize: 24, fontWeight: 500, color: focusIndex === 0 ? 'rgba(255,255,255,0.9)' : theme.sub, marginTop: 12, lineHeight: 1.5 }}>
            {heroCard.desc}
          </div>
        </div>
      </div>

      {/* Right Stacked Sub-Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {sideCards.slice(0, 2).map((sc, idx) => {
          const isFocus = focusIndex === idx + 1;
          return (
            <div
              key={sc.title}
              style={{
                ...getCardSurfaceStyle(theme),
                flex: 1,
                padding: '26px 30px',
                border: isFocus ? `2px solid ${theme.accent}` : theme.cardBorder,
                opacity: isFocus ? 1 : 0.72,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: isFocus ? theme.accent : theme.ink }}>{sc.title}</div>
              <div style={{ fontSize: 21, fontWeight: 500, color: theme.sub, marginTop: 8 }}>{sc.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 11 · ParagraphHighlightCard (ported from rc-paragraph-lift): 文章/干货段落荧光笔划重点 + 金句摘录 */
export const ParagraphHighlightCard: React.FC<{
  sourceLabel?: string;
  beforeText: string;
  highlightText: string;
  afterText: string;
  highlightFrame?: number;
  theme?: ActiveTheme;
}> = ({
  sourceLabel = '核心摘录',
  beforeText,
  highlightText,
  afterText,
  highlightFrame = 24,
  theme = composeTheme('flat-editorial'),
}) => {
  const hl = useSettledSpring(highlightFrame, 22, 20, 125);
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '42px 48px', fontFamily: FONT }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: theme.accent, marginBottom: 20, letterSpacing: '0.04em' }}>
        {sourceLabel}
      </div>
      <div style={{ fontSize: 36, fontWeight: 700, color: theme.ink, lineHeight: 1.75 }}>
        <span style={{ opacity: 0.52 }}>{beforeText}</span>
        <span
          style={{
            padding: '4px 12px',
            margin: '0 4px',
            borderRadius: 8,
            background: hl > 0.1 ? theme.palette.secondarySoft : 'transparent',
            borderBottom: `4px solid ${theme.secondary}`,
            color: theme.ink,
            fontWeight: 900,
          }}
        >
          {highlightText}
        </span>
        <span style={{ opacity: 0.52 }}>{afterText}</span>
      </div>
    </div>
  );
};

/** 12 · ChatAIFlowCard (ported from chat-ai-flow): AI / 用户对话气泡流 */
export const ChatAIFlowCard: React.FC<{
  messages: Array<{ role: 'user' | 'ai'; text: string; atFrame: number }>;
  theme?: ActiveTheme;
}> = ({ messages, theme = composeTheme('25d-product') }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT }}>
      {messages.map((m, idx) => {
        if (f < m.atFrame) return null;
        const isUser = m.role === 'user';
        return (
          <div key={idx} style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
            <div
              style={{
                maxWidth: '82%',
                padding: '16px 22px',
                borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: isUser ? theme.accent : theme.palette.accentSoft,
                color: isUser ? '#FFFFFF' : theme.ink,
                fontSize: 24,
                fontWeight: isUser ? 800 : 700,
                lineHeight: 1.5,
              }}
            >
              {!isUser ? <span style={{ color: theme.secondary, marginRight: 8 }}>✦ AI</span> : null}
              {m.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};
