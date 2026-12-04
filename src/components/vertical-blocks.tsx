import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme, getCardSurfaceStyle } from '../lib/themes';
import { ActiveTheme, useSettledSpring } from './episode-blocks';

/** 13 · ViralSplitOpener: 杂志感开场大字 + 动态上下分屏展示窗 + 环绕追问气泡 */
export const ViralSplitOpener: React.FC<{
  badgeText?: string;
  headline: string;
  highlightText?: string;
  windowTitle: string;
  windowStatus?: string;
  reactionPills?: string[];
  splitFrame?: number;
  mediaSlot?: React.ReactNode;
  theme?: ActiveTheme;
}> = ({
  badgeText = '🔥 99+ 评论私聊追问',
  headline = '用 AI 做出',
  highlightText = '高审美视频',
  windowTitle = '昨日上线演示视频',
  windowStatus = 'LIVE',
  reactionPills = ['💬 “这视频怎么剪的？”', '🔥 “太丝滑了求教程！”', '✨ “代码直接渲染？！”'],
  splitFrame = 46,
  mediaSlot,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const introIn = useSettledSpring(1, 20, 18, 160);
  const splitIn = useSettledSpring(splitFrame, 22, 17, 175);
  const showSplit = frame >= splitFrame - 2;

  return (
    <div style={{ position: 'relative', width: '100%', fontFamily: FONT }}>
      {!showSplit ? (
        <div
          style={{
            padding: '32px 36px',
            borderRadius: 26,
            background: '#121420',
            color: '#FFFFFF',
            transform: introIn < 1 ? `translate3d(0,${Math.round((1 - introIn) * -28)}px,0)` : 'none',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              borderRadius: 999,
              background: theme.accent,
              color: '#FFFFFF',
              fontSize: 20,
              fontWeight: 900,
              marginBottom: 16,
            }}
          >
            {badgeText}
          </span>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.14, letterSpacing: '-0.025em' }}>
            {headline}
            {highlightText && <span style={{ color: '#FDBA74', marginLeft: 8 }}>{highlightText}</span>}
          </div>
        </div>
      ) : (
        <div
          style={{
            position: 'relative',
            paddingTop: 10,
            transform: splitIn < 1 ? `translate3d(0,${Math.round((1 - splitIn) * -26)}px,0)` : 'none',
          }}
        >
          <div
            style={{
              ...getCardSurfaceStyle(theme),
              width: 550,
              margin: '0 auto',
              padding: '12px 14px 14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: theme.ink }}>{windowTitle}</span>
              <span
                style={{
                  padding: '3px 12px',
                  borderRadius: 999,
                  background: theme.primary,
                  color: '#FFFFFF',
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                {windowStatus}
              </span>
            </div>
            <div
              style={{
                borderRadius: 14,
                overflow: 'hidden',
                border: `1px solid ${theme.cardBorder}`,
                aspectRatio: '4 / 3',
                background: '#121420',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#CBD5E1',
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              {mediaSlot ?? '4:3 演示画面插槽'}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginTop: 16 }}>
            {reactionPills.map((pill, i) => {
              const st = splitFrame + 14 + i * 14;
              const p = interpolate(frame, [st, st + 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={pill}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 999,
                    background: i === 1 ? theme.accent : i === 0 ? '#121420' : '#FFFFFF',
                    color: i === 2 ? theme.primary : '#FFFFFF',
                    border: i === 2 ? `2px solid ${theme.primary}` : 'none',
                    fontSize: 20,
                    fontWeight: 900,
                    opacity: p,
                    transform: p < 1 ? `translate3d(0,${Math.round((1 - p) * 14)}px,0)` : 'none',
                  }}
                >
                  {pill}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/** 14 · NotificationCascadeStack: iOS 推送消息瀑布流 + 荧光笔动态划重点 */
export const NotificationCascadeStack: React.FC<{
  headerTitle?: string;
  countBadge?: string;
  items: Array<{ sender: string; time?: string; message: string; accent?: boolean }>;
  highlightSummary?: string;
  highlightStartFrame?: number;
  theme?: ActiveTheme;
}> = ({
  headerTitle = '评论区 & 私聊消息爆了',
  countBadge = '刚收到 20+ 条',
  items,
  highlightSummary = '关键：组件库 + 导演分镜 + 线稿约束 → 一键出片',
  highlightStartFrame = 72,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const hlWidth = interpolate(frame, [highlightStartFrame, highlightStartFrame + 32], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 24px',
          borderRadius: 20,
          background: '#121420',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#EF4444' }} />
          <span style={{ fontSize: 22, fontWeight: 900 }}>{headerTitle}</span>
        </div>
        <span style={{ padding: '4px 14px', borderRadius: 999, background: theme.accent, fontSize: 18, fontWeight: 900 }}>
          {countBadge}
        </span>
      </div>

      {items.map((it, idx) => {
        const st = 10 + idx * 20;
        const p = interpolate(frame, [st, st + 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={idx}
            style={{
              ...getCardSurfaceStyle(theme),
              padding: '18px 24px',
              borderColor: it.accent ? theme.primary : undefined,
              opacity: p,
              transform: p < 1 ? `translate3d(0,${Math.round((1 - p) * 22)}px,0)` : 'none',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800, color: theme.sub }}>
              <span>{it.sender}</span>
              {it.time && <span>{it.time}</span>}
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: theme.ink, marginTop: 6, lineHeight: 1.38 }}>
              {it.message}
            </div>
          </div>
        );
      })}

      {highlightSummary && (
        <div style={{ position: 'relative', alignSelf: 'flex-start', padding: '8px 16px', borderRadius: 10, overflow: 'hidden' }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${hlWidth}%`,
              background: 'rgba(253, 224, 71, 0.55)',
            }}
          />
          <span style={{ position: 'relative', fontSize: 22, fontWeight: 900, color: theme.ink }}>
            {highlightSummary}
          </span>
        </div>
      )}
    </div>
  );
};

/** 15 · LiveCodeToVideoSplit: 暗黑 IDE 逐行敲代码 + 激光扫描线实时把线稿渲染成 2.5D 成片 */
export const LiveCodeToVideoSplit: React.FC<{
  fileName?: string;
  agentBadge?: string;
  codeLines?: string[];
  scanStartFrame?: number;
  scanEndFrame?: number;
  outputCards?: [string, string];
  theme?: ActiveTheme;
}> = ({
  fileName = 'Scene.tsx',
  agentBadge = 'AI Agent · Remotion 4',
  codeLines = [
    'import { composeTheme } from "./themes";',
    'const theme = composeTheme("25d-product", "3:4");',
    '<DirectorScene title="高审美代码出片">',
    '  <PainStrikeCard variant="flip3d" />',
    '</DirectorScene>',
  ],
  scanStartFrame = 120,
  scanEndFrame = 175,
  outputCards = ['2.5D 物理卡', '代码直出 MP4'],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const scanP = interpolate(frame, [scanStartFrame, scanEndFrame], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const palette = ['#C084FC', '#93C5FD', '#FDBA74', '#34D399', '#FDBA74'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT }}>
      {/* Top Dark IDE Window */}
      <div
        style={{
          background: '#0F111A',
          borderRadius: 22,
          overflow: 'hidden',
          border: `2px solid ${theme.primary}`,
          boxShadow: '0 20px 44px rgba(15,17,26,0.24)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 20px',
            background: '#181B29',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{ fontFamily: 'Consolas, monospace', fontSize: 18, color: '#E2E8F0', fontWeight: 700 }}>
            ● ● ●  {fileName}
          </span>
          <span
            style={{
              padding: '4px 14px',
              borderRadius: 999,
              background: theme.accent,
              color: '#FFFFFF',
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            {agentBadge}
          </span>
        </div>
        <div style={{ padding: '18px 22px', fontFamily: 'Consolas, monospace', fontSize: 21, lineHeight: 1.7 }}>
          {codeLines.map((line, i) => {
            const start = 16 + i * 20;
            const chars = frame >= start ? Math.min(line.length, Math.floor((frame - start) * 2.4)) : 0;
            return (
              <div key={i} style={{ display: 'flex', gap: 16, opacity: frame >= start ? 1 : 0.16 }}>
                <span style={{ color: '#475569' }}>0{i + 1}</span>
                <span style={{ color: palette[i % palette.length], fontWeight: 700 }}>{line.slice(0, chars)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Live Scanline Render Viewport */}
      <div
        style={{
          ...getCardSurfaceStyle(theme),
          position: 'relative',
          height: 260,
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, padding: '20px 26px', background: '#F8FAFC' }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#94A3B8', fontFamily: 'Consolas, monospace', marginBottom: 14 }}>
            WIREFRAME_BLUEPRINT
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ height: 145, borderRadius: 14, border: '2px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8', fontWeight: 800 }}>[ 骨架 A ]</div>
            <div style={{ height: 145, borderRadius: 14, border: '2px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8', fontWeight: 800 }}>[ 骨架 B ]</div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `inset(0 ${100 - scanP}% 0 0)`,
            padding: '20px 26px',
            background: '#FFFFFF',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: theme.primary }}>✨ RENDERED · BT.709 实时成片</span>
            <span style={{ fontSize: 16, fontWeight: 900, color: '#10B981' }}>{Math.round(scanP)}%</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ height: 145, borderRadius: 14, background: theme.primary, color: '#FFFFFF', padding: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900 }}>
              {outputCards[0]}
            </div>
            <div style={{ height: 145, borderRadius: 14, background: '#121420', color: '#FFFFFF', padding: 18, borderBottom: `6px solid ${theme.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900 }}>
              {outputCards[1]}
            </div>
          </div>
        </div>

        {scanP > 0 && scanP < 100 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${scanP}%`,
              width: 6,
              background: theme.accent,
              boxShadow: '0 0 24px 6px rgba(249,115,22,0.75)',
            }}
          />
        )}
      </div>
    </div>
  );
};

/** 16 · UglyPPTCrashMockup: 老式 PPT 窗口 + 斜向红警示带砸印 + 底部聚光灯悬念条 */
export const UglyPPTCrashMockup: React.FC<{
  windowTitle?: string;
  slideTitle?: string;
  bullets?: string[];
  cautionText?: string;
  spotlightTitle?: string;
  slashFrame?: number;
  spotlightFrame?: number;
  theme?: ActiveTheme;
}> = ({
  windowTitle = '📊 演示文稿1.pptx — 传统 AI 盲写直出',
  slideTitle = '单击此处添加标题',
  bullets = ['• 字体挤成一团，毫无呼吸留白', '• 配色廉价撞色，动效像飞入飞出', '• 没有分镜节奏，看 3 秒就想划走'],
  cautionText = '✕ 像廉价 PPT · 一眼 AI 味 ✕',
  spotlightTitle = '核心原因只有一个 →',
  slashFrame = 90,
  spotlightFrame = 150,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const slashP = useSettledSpring(slashFrame, 16, 13, 240);
  const spotP = useSettledSpring(spotlightFrame, 20, 16, 170);

  return (
    <div style={{ position: 'relative', fontFamily: FONT }}>
      <div
        style={{
          position: 'relative',
          background: '#E5E7EB',
          borderRadius: 18,
          overflow: 'hidden',
          border: '3px solid #9CA3AF',
          opacity: frame >= spotlightFrame ? 0.35 : 1,
        }}
      >
        <div style={{ background: '#B7472A', color: '#FFFFFF', padding: '12px 20px', fontSize: 19, fontWeight: 800 }}>
          {windowTitle}
        </div>
        <div style={{ padding: 22, background: '#D1D5DB' }}>
          <div style={{ background: '#FFFFFF', border: '2px dashed #94A3B8', padding: '24px 26px', minHeight: 240 }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: '#1E3A8A', textAlign: 'center', borderBottom: '3px solid #93C5FD', paddingBottom: 8 }}>
              {slideTitle}
            </div>
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 23, color: '#374151', fontWeight: 700 }}>
              {bullets.map((b, i) => <div key={i}>{b}</div>)}
            </div>
          </div>
        </div>

        {frame >= slashFrame && (
          <div
            style={{
              position: 'absolute',
              left: -60,
              right: -60,
              top: '44%',
              padding: '14px 0',
              background: '#E11D48',
              color: '#FFFFFF',
              textAlign: 'center',
              fontSize: 34,
              fontWeight: 900,
              borderTop: '4px solid #FFF1F2',
              borderBottom: '4px solid #FFF1F2',
              transform: slashP < 1 ? `rotate(-8deg) scale(${(1.5 - 0.5 * slashP).toFixed(3)})` : 'rotate(-8deg)',
            }}
          >
            {cautionText}
          </div>
        )}
      </div>

      {frame >= spotlightFrame && (
        <div
          style={{
            marginTop: -64,
            position: 'relative',
            zIndex: 10,
            background: '#121420',
            color: '#FFFFFF',
            borderRadius: 24,
            padding: '28px 34px',
            borderBottom: `8px solid ${theme.accent}`,
            boxShadow: '0 26px 60px rgba(18,20,32,0.42)',
            opacity: spotP,
            transform: spotP < 1 ? `translate3d(0,${Math.round((1 - spotP) * 28)}px,0)` : 'none',
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 900, color: '#FDBA74' }}>CORE INSIGHT · 根本原因</div>
          <div style={{ fontSize: 42, fontWeight: 900, marginTop: 6 }}>{spotlightTitle}</div>
        </div>
      )}
    </div>
  );
};

/** 17 · DirectorClapperboardFlip: 审美对比进度条 → 电影打板 180° 3D 翻页 */
export const DirectorClapperboardFlip: React.FC<{
  highLabel?: string;
  highScore?: number;
  lowLabel?: string;
  lowScore?: number;
  warningText?: string;
  backBadge?: string;
  backTitle?: string;
  backSub?: string;
  flipFrame?: number;
  theme?: ActiveTheme;
}> = ({
  highLabel = '顶级原生审美',
  highScore = 94,
  lowLabel = '大多数模型随意直出',
  lowScore = 46,
  warningText = '⚠️ 不能完全任由 AI 随意创作，要建立工程约束！',
  backBadge = '🎬 DIRECTOR MODE · ACTION',
  backTitle = '把 AI 培养成专业影视导演',
  backSub = '用规则 + 分镜架构锁死审美下限，让任何模型都能稳定出大片。',
  flipFrame = 120,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const bar1 = interpolate(frame, [14, 65], [0, highScore], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bar2 = interpolate(frame, [30, 80], [0, lowScore], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flipP = useSettledSpring(flipFrame, 22, 15, 160);
  const deg = flipP * 180;

  return (
    <div style={{ perspective: 1400, height: 460, position: 'relative', fontFamily: FONT }}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: flipP >= 1 ? 'rotateY(180deg)' : `rotateY(${deg.toFixed(2)}deg)`,
        }}
      >
        {/* Front: Score Comparison */}
        <div
          style={{
            ...getCardSurfaceStyle(theme),
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 900, color: theme.ink, marginBottom: 8 }}>
                <span>{highLabel}</span>
                <span style={{ color: theme.primary }}>{Math.round(bar1)} 分</span>
              </div>
              <div style={{ height: 22, borderRadius: 999, background: '#EEF2FF', overflow: 'hidden' }}>
                <div style={{ width: `${bar1}%`, height: '100%', borderRadius: 999, background: theme.primary }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 900, color: theme.ink, marginBottom: 8 }}>
                <span>{lowLabel}</span>
                <span style={{ color: '#E11D48' }}>{Math.round(bar2)} 分</span>
              </div>
              <div style={{ height: 22, borderRadius: 999, background: '#FFF1F2', overflow: 'hidden' }}>
                <div style={{ width: `${bar2}%`, height: '100%', borderRadius: 999, background: '#E11D48' }} />
              </div>
            </div>
          </div>
          <div style={{ padding: '18px 22px', borderRadius: 16, background: '#FFF7ED', border: '2px solid #FDBA74', fontSize: 22, fontWeight: 900, color: '#9A3412' }}>
            {warningText}
          </div>
        </div>

        {/* Back: Cinema Clapperboard */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: '#121420',
            color: '#FFFFFF',
            borderRadius: 24,
            overflow: 'hidden',
            borderBottom: `9px solid ${theme.accent}`,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              height: 54,
              background: 'repeating-linear-gradient(-45deg, #FFFFFF 0px, #FFFFFF 24px, #121420 24px, #121420 48px)',
              borderBottom: '4px solid #FFFFFF',
            }}
          />
          <div style={{ padding: '32px 36px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ alignSelf: 'flex-start', padding: '6px 18px', borderRadius: 999, background: theme.accent, fontSize: 19, fontWeight: 900, marginBottom: 14 }}>
              {backBadge}
            </span>
            <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.18 }}>{backTitle}</div>
            <div style={{ fontSize: 22, color: '#CBD5E1', marginTop: 14, fontWeight: 700, lineHeight: 1.5 }}>{backSub}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
