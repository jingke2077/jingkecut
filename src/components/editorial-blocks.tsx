import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme, getCardSurfaceStyle } from '../lib/themes';
import { ActiveTheme } from './episode-blocks';

/** 24 · MatrixQuadrant2x2: 2×2 四象限法则图 */
export const MatrixQuadrant2x2: React.FC<{
  xAxisLabel?: string;
  yAxisLabel?: string;
  quadrants?: [string, string, string, string];
  highlightIdx?: number;
  theme?: ActiveTheme;
}> = ({
  xAxisLabel = '制作效率 →',
  yAxisLabel = '↑ 视觉审美',
  quadrants = ['专业外包团队（高审美 / 慢）', 'JingkeCut 体系（高审美 / 极快）★', '传统手剪摸索（低效 / 慢）', '普通 AI 盲写（PPT 感 / 快）'],
  highlightIdx = 1,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '26px 30px', fontFamily: FONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 900, color: theme.sub, marginBottom: 14 }}>
        <span>{yAxisLabel}</span>
        <span>{xAxisLabel}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {quadrants.map((q, i) => {
          const p = interpolate(frame, [6 + i * 8, 22 + i * 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const isHi = i === highlightIdx;
          return (
            <div
              key={i}
              style={{
                padding: '28px 22px',
                borderRadius: 16,
                background: isHi ? theme.accent : 'rgba(148,163,184,0.12)',
                color: isHi ? '#FFFFFF' : theme.ink,
                border: isHi ? `3px solid ${theme.secondary}` : '1.5px solid rgba(148,163,184,0.22)',
                fontSize: 22,
                fontWeight: 900,
                lineHeight: 1.4,
                opacity: p,
              }}
            >
              {q}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 25 · TimelineMilestone: 里程碑纵向时间轴 */
export const TimelineMilestone: React.FC<{
  nodes?: Array<{ date: string; title: string; desc: string }>;
  theme?: ActiveTheme;
}> = ({
  nodes = [
    { date: 'v1.0', title: '12 套零抖动核心组件开源', desc: '建立 4×8×4 正交主题引擎与在线调参台' },
    { date: 'v1.2', title: '开源 JSON 驱动渲染引擎', desc: '零手写 CSS，DeepSeek 填表即出片' },
    { date: 'v1.3', title: '扩充至 30 组件 × 8 套风格', desc: '补齐数据图表、真机壳、像素风与评测矩阵' },
  ],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '28px 34px', fontFamily: FONT }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, borderLeft: `4px solid ${theme.accent}`, paddingLeft: 26 }}>
        {nodes.map((n, i) => {
          const p = interpolate(frame, [6 + i * 14, 24 + i * 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={n.date} style={{ position: 'relative', opacity: p, transform: p < 1 ? `translate3d(${Math.round((1 - p) * 20)}px,0,0)` : 'none' }}>
              <span style={{ position: 'absolute', left: -37, top: 6, width: 18, height: 18, borderRadius: '50%', background: i === nodes.length - 1 ? theme.secondary : theme.accent, border: '3px solid #FFFFFF' }} />
              <span style={{ padding: '3px 12px', borderRadius: 999, background: `${theme.accent}1A`, color: theme.accent, fontSize: 16, fontWeight: 900 }}>{n.date}</span>
              <div style={{ fontSize: 26, fontWeight: 900, color: theme.ink, marginTop: 6 }}>{n.title}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: theme.sub, marginTop: 4 }}>{n.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 26 · QuoteSpotlightCard: 名人金句 / 书摘聚光卡 */
export const QuoteSpotlightCard: React.FC<{
  quote?: string;
  author?: string;
  source?: string;
  theme?: ActiveTheme;
}> = ({
  quote = '别把 AI 当切图仔，要按产品与导演的工程思维，给它建立清晰的视觉与分镜约束。',
  author = '荆轲2077',
  source = 'JingkeCut 设计笔记',
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [4, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '38px 42px', position: 'relative', fontFamily: FONT, opacity: p }}>
      <div style={{ fontSize: 88, lineHeight: 0.7, fontWeight: 900, color: theme.accent, opacity: 0.25 }}>“</div>
      <div style={{ fontSize: 34, fontWeight: 900, color: theme.ink, lineHeight: 1.48, marginTop: 8 }}>{quote}</div>
      <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 12, fontSize: 20, fontWeight: 800, color: theme.sub }}>
        <span style={{ width: 28, height: 4, borderRadius: 2, background: theme.secondary }} />
        <span style={{ color: theme.ink, fontWeight: 900 }}>{author}</span>
        <span>· {source}</span>
      </div>
    </div>
  );
};

/** 27 · ScorecardRating: 多维度百分制/星级测评打分卡 */
export const ScorecardRating: React.FC<{
  subject?: string;
  overallScore?: number;
  items?: Array<{ label: string; score: number }>;
  theme?: ActiveTheme;
}> = ({
  subject = 'DeepSeek + JSON 引擎实测评分',
  overallScore = 91,
  items = [
    { label: '出片稳定性（0 报错）', score: 96 },
    { label: '视觉审美与留白', score: 89 },
    { label: '上手门槛与速度', score: 94 },
  ],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const mainP = interpolate(frame, [6, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '28px 34px', fontFamily: FONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: theme.ink }}>{subject}</div>
        <div style={{ padding: '8px 20px', borderRadius: 16, background: theme.accent, color: '#FFFFFF', fontSize: 32, fontWeight: 900 }}>
          {Math.round(overallScore * mainP)} / 100
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {items.map((it, i) => {
          const p = interpolate(frame, [12 + i * 8, 40 + i * 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={it.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, color: theme.ink, marginBottom: 6 }}>
                <span>{it.label}</span>
                <span style={{ color: theme.secondary, fontWeight: 900 }}>{Math.round(it.score * p)} 分</span>
              </div>
              <div style={{ height: 14, borderRadius: 999, background: 'rgba(148,163,184,0.18)', overflow: 'hidden' }}>
                <div style={{ width: `${it.score * p}%`, height: '100%', borderRadius: 999, background: theme.accent }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 28 · PollQuestionCard: A vs B 投票进度条灵魂拷问卡 */
export const PollQuestionCard: React.FC<{
  question?: string;
  optionA?: string;
  pctA?: number;
  optionB?: string;
  pctB?: number;
  theme?: ActiveTheme;
}> = ({
  question = '你更想用哪种方式剪口播视频？',
  optionA = 'A. 填一份 JSON 让 AI 自动渲染',
  pctA = 78,
  optionB = 'B. 剪映逐帧手动拉关键帧',
  pctB = 22,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 42], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rows = [
    { label: optionA, pct: pctA, hi: pctA >= pctB },
    { label: optionB, pct: pctB, hi: pctB > pctA },
  ];
  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '30px 34px', fontFamily: FONT }}>
      <div style={{ fontSize: 30, fontWeight: 900, color: theme.ink, marginBottom: 22 }}>🗳️ {question}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {rows.map((r) => (
          <div key={r.label} style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: r.hi ? `2.5px solid ${theme.accent}` : '1.5px solid rgba(148,163,184,0.3)', padding: '18px 22px' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${r.pct * p}%`, background: r.hi ? `${theme.accent}24` : 'rgba(148,163,184,0.12)' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', fontSize: 22, fontWeight: 900, color: theme.ink }}>
              <span>{r.label}</span>
              <span style={{ color: r.hi ? theme.accent : theme.sub }}>{Math.round(r.pct * p)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** 29 · CodeDiffViewer: 红绿代码 Diff 对比窗 */
export const CodeDiffViewer: React.FC<{
  fileName?: string;
  removedLines?: string[];
  addedLines?: string[];
  theme?: ActiveTheme;
}> = ({
  fileName = 'src/storyboard.json',
  removedLines = ['- "palette": "indigo-coral", // 默认靛蓝', '- "component": "RawDivBox" // 手写容易翻车'],
  addedLines = ['+ "palette": "emerald-amber", // 一行切换翡翠青+金', '+ "component": "AnimatedLineChart" // 零抖动图表组件'],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const addOp = interpolate(frame, [20, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ background: '#0F111A', borderRadius: 22, overflow: 'hidden', border: `2px solid ${theme.accent}`, fontFamily: 'Consolas, monospace', boxShadow: '0 22px 48px rgba(15,17,26,0.28)' }}>
      <div style={{ padding: '12px 22px', background: '#181B29', color: '#E2E8F0', fontSize: 18, fontWeight: 800, display: 'flex', justifyContent: 'space-between' }}>
        <span>git diff · {fileName}</span>
        <span style={{ color: '#34D399' }}>+{addedLines.length} -{removedLines.length}</span>
      </div>
      <div style={{ padding: '18px 0', fontSize: 20, lineHeight: 1.8 }}>
        {removedLines.map((l, i) => (
          <div key={i} style={{ padding: '2px 24px', background: 'rgba(239,68,68,0.18)', color: '#FCA5A5', fontWeight: 700 }}>{l}</div>
        ))}
        <div style={{ opacity: addOp }}>
          {addedLines.map((l, i) => (
            <div key={i} style={{ padding: '2px 24px', background: 'rgba(16,185,129,0.20)', color: '#6EE7B7', fontWeight: 700 }}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** 30 · PixelRpgDialog: 像素复古游戏对话框 + 经验值升级条 (LVL UP!) */
export const PixelRpgDialog: React.FC<{
  speaker?: string;
  levelTag?: string;
  dialogText?: string;
  xpPercent?: number;
  theme?: ActiveTheme;
}> = ({
  speaker = '荆轲2077',
  levelTag = 'LVL 99 · AI 导演',
  dialogText = '恭喜解锁新技能：用 JSON 驱动 30 套组件，一键渲染高审美成片！',
  xpPercent = 92,
  theme = composeTheme('pixel-retro'),
}) => {
  const frame = useCurrentFrame();
  const chars = Math.min(dialogText.length, Math.floor(frame * 1.6));
  const xp = interpolate(frame, [10, 44], [12, xpPercent], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ background: '#131624', border: '4px solid #F8FAFC', boxShadow: '10px 10px 0px #090B12', padding: '26px 30px', color: '#F8FAFC', fontFamily: FONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ padding: '6px 16px', background: theme.accent, color: '#090B12', fontSize: 20, fontWeight: 900 }}>▶ {speaker}</span>
        <span style={{ padding: '6px 16px', background: theme.secondary, color: '#090B12', fontSize: 18, fontWeight: 900 }}>★ {levelTag}</span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.5, minHeight: 88, color: '#FEF08A' }}>
        {dialogText.slice(0, chars)}
        {chars < dialogText.length && <span>▌</span>}
      </div>
      <div style={{ marginTop: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 900, color: '#94A3B8', marginBottom: 6 }}>
          <span>EXP · 视频质感经验槽</span>
          <span style={{ color: '#34D399' }}>{Math.round(xp)}% LVL UP!</span>
        </div>
        <div style={{ height: 18, background: '#090B12', border: '3px solid #F8FAFC', padding: 2 }}>
          <div style={{ width: `${xp}%`, height: '100%', background: '#10B981' }} />
        </div>
      </div>
    </div>
  );
};
