import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme, getCardSurfaceStyle } from '../lib/themes';
import { ActiveTheme } from './episode-blocks';

/** 18 · AnimatedLineChart: 动态 SVG 折线增长图 + 峰值拐点标注 */
export const AnimatedLineChart: React.FC<{
  title?: string;
  subtitle?: string;
  unit?: string;
  points?: Array<{ label: string; value: number }>;
  highlightIndex?: number;
  drawStartFrame?: number;
  drawEndFrame?: number;
  theme?: ActiveTheme;
}> = ({
  title = '内容曝光增长趋势',
  subtitle = '近 6 周真实数据复盘',
  unit = 'w',
  points = [
    { label: 'W1', value: 12 },
    { label: 'W2', value: 24 },
    { label: 'W3', value: 29 },
    { label: 'W4', value: 52 },
    { label: 'W5', value: 78 },
    { label: 'W6', value: 118 },
  ],
  highlightIndex = 5,
  drawStartFrame = 8,
  drawEndFrame = 58,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [drawStartFrame, drawEndFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const W = 760;
  const H = 260;
  const padX = 48;
  const padY = 32;
  const maxVal = Math.max(...points.map((p) => p.value), 1) * 1.15;
  const coords = points.map((p, i) => ({
    x: padX + (i / Math.max(1, points.length - 1)) * (W - padX * 2),
    y: H - padY - (p.value / maxVal) * (H - padY * 2),
    ...p,
  }));
  const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaD = `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${H - padY} L ${coords[0].x.toFixed(1)} ${H - padY} Z`;
  const hi = coords[Math.min(highlightIndex, coords.length - 1)];

  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '28px 32px', fontFamily: FONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 30, fontWeight: 900, color: theme.ink }}>{title}</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: theme.sub, marginTop: 2 }}>{subtitle}</div>
        </div>
        <span style={{ padding: '6px 16px', borderRadius: 999, background: theme.accent, color: '#FFFFFF', fontSize: 20, fontWeight: 900 }}>
          峰值 {hi.value}{unit} ↑
        </span>
      </div>
      <svg width="100%" viewBox={`0 0 ${W} ${H + 26}`} style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <clipPath id="lineClip">
            <rect x="0" y="0" width={W * prog} height={H + 26} />
          </clipPath>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <line key={r} x1={padX} x2={W - padX} y1={H - padY - r * (H - padY * 2)} y2={H - padY - r * (H - padY * 2)} stroke="rgba(148,163,184,0.22)" strokeDasharray="6 6" />
        ))}
        <g clipPath="url(#lineClip)">
          <path d={areaD} fill={`${theme.accent}22`} />
          <path d={pathD} fill="none" stroke={theme.accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {coords.map((c, i) => (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r={i === highlightIndex ? 10 : 6} fill={i === highlightIndex ? theme.secondary : theme.accent} stroke="#FFFFFF" strokeWidth="3" />
              <text x={c.x} y={c.y - 16} textAnchor="middle" fill={theme.ink} fontSize="17" fontWeight="900">
                {c.value}{unit}
              </text>
            </g>
          ))}
        </g>
        {coords.map((c, i) => (
          <text key={i} x={c.x} y={H + 14} textAnchor="middle" fill={theme.sub} fontSize="16" fontWeight="800">
            {c.label}
          </text>
        ))}
      </svg>
    </div>
  );
};

/** 19 · BarRaceCompare: 动态横向柱状对比图 */
export const BarRaceCompare: React.FC<{
  title?: string;
  unit?: string;
  bars?: Array<{ label: string; value: number; highlight?: boolean }>;
  theme?: ActiveTheme;
}> = ({
  title = '剪辑一条 2 分钟口播耗时对比',
  unit = ' 分钟',
  bars = [
    { label: '纯手动剪映拉关键帧', value: 180 },
    { label: '普通 AI 对话反复返工', value: 75 },
    { label: 'JingkeCut JSON 引擎', value: 12, highlight: true },
  ],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const maxVal = Math.max(...bars.map((b) => b.value), 1);

  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '28px 32px', fontFamily: FONT }}>
      <div style={{ fontSize: 30, fontWeight: 900, color: theme.ink, marginBottom: 22 }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {bars.map((b, i) => {
          const p = interpolate(frame, [6 + i * 10, 36 + i * 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const pct = Math.max(8, (b.value / maxVal) * 100 * p);
          return (
            <div key={b.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 21, fontWeight: 900, color: b.highlight ? theme.accent : theme.ink, marginBottom: 8 }}>
                <span>{b.label}</span>
                <span>{Math.round(b.value * p)}{unit}</span>
              </div>
              <div style={{ height: 24, borderRadius: 999, background: 'rgba(148,163,184,0.18)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: b.highlight ? theme.accent : 'rgba(100,116,139,0.55)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 20 · KpiCounterRoll: 核心指标数字滚动大卡 + 趋势箭头 */
export const KpiCounterRoll: React.FC<{
  metrics?: Array<{ label: string; value: number; prefix?: string; suffix?: string; trend?: string }>;
  theme?: ActiveTheme;
}> = ({
  metrics = [
    { label: '单条渲染效率', value: 15, suffix: '×', trend: '↑ 提速' },
    { label: '开源动效组件', value: 30, suffix: '+', trend: '持续迭代' },
    { label: '文字子像素抖动', value: 0, suffix: ' 帧', trend: '✓ 零抖动' },
  ],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${metrics.length}, 1fr)`, gap: 18, fontFamily: FONT }}>
      {metrics.map((m, i) => {
        const p = interpolate(frame, [4 + i * 8, 38 + i * 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const cur = Math.round(m.value * p);
        return (
          <div key={m.label} style={{ ...getCardSurfaceStyle(theme), padding: '26px 22px', textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: theme.sub }}>{m.label}</div>
            <div style={{ fontSize: 58, fontWeight: 900, color: i === 1 ? theme.secondary : theme.accent, marginTop: 10, lineHeight: 1.05 }}>
              {m.prefix ?? ''}{cur}{m.suffix ?? ''}
            </div>
            {m.trend && (
              <div style={{ display: 'inline-block', marginTop: 12, padding: '4px 12px', borderRadius: 999, background: `${theme.accent}1A`, color: theme.accent, fontSize: 15, fontWeight: 900 }}>
                {m.trend}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/** 21 · DonutShareChart: SVG 动态环形占比图 + 图例 */
export const DonutShareChart: React.FC<{
  title?: string;
  centerLabel?: string;
  centerValue?: string;
  segments?: Array<{ label: string; pct: number; color?: string }>;
  theme?: ActiveTheme;
}> = ({
  title = 'AI 视频流水线耗时占比',
  centerLabel = '总占比',
  centerValue = '100%',
  segments = [
    { label: '导演分镜与构图', pct: 50 },
    { label: '组件与主题配置', pct: 30 },
    { label: '自动渲染与质检', pct: 20 },
  ],
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [6, 46], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const r = 82;
  const circ = 2 * Math.PI * r;
  const defaultColors = [theme.accent, theme.secondary, '#10B981', '#0EA5E9'];
  let acc = 0;

  return (
    <div style={{ ...getCardSurfaceStyle(theme), padding: '28px 32px', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 28, alignItems: 'center', fontFamily: FONT }}>
      <div style={{ position: 'relative', width: 210, height: 210, margin: '0 auto' }}>
        <svg width="210" height="210" viewBox="0 0 210 210" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="105" cy="105" r={r} fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="26" />
          {segments.map((s, i) => {
            const len = (s.pct / 100) * circ * prog;
            const offset = -(acc / 100) * circ * prog;
            acc += s.pct;
            return (
              <circle
                key={s.label}
                cx="105"
                cy="105"
                r={r}
                fill="none"
                stroke={s.color ?? defaultColors[i % defaultColors.length]}
                strokeWidth="26"
                strokeDasharray={`${len} ${circ}`}
                strokeDashoffset={offset}
              />
            );
          })}
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: theme.sub }}>{centerLabel}</div>
          <div style={{ fontSize: 32, fontWeight: 900, color: theme.ink }}>{centerValue}</div>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 28, fontWeight: 900, color: theme.ink, marginBottom: 18 }}>{title}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {segments.map((s, i) => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 21, fontWeight: 800, color: theme.ink }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, background: s.color ?? defaultColors[i % defaultColors.length], display: 'inline-block' }} />
                <span>{s.label}</span>
              </div>
              <span style={{ color: theme.accent, fontWeight: 900 }}>{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
