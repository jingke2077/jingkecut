import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme } from '../lib/themes';
import { ActiveTheme } from './episode-blocks';

const resolveSrc = (src: string) => (src.startsWith('http') ? src : staticFile(src));

/**
 * 34 · FullBleedRulerWipe (v2.0):
 * 满屏发光拉尺 Before/After 前后对比（支持两张图片直传或文字对比，纯浮点 GPU 扫光零抖动）
 */
export const FullBleedRulerWipe: React.FC<{
  beforeImageSrc?: string;
  afterImageSrc?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeTitle?: string;
  afterTitle?: string;
  beforeSub?: string;
  afterSub?: string;
  sweepStartFrame?: number;
  sweepEndFrame?: number;
  theme?: ActiveTheme;
}> = ({
  beforeImageSrc,
  afterImageSrc,
  beforeLabel = '✗ 优化前 · 廉价 PPT 感',
  afterLabel = '✓ 优化后 · 高定视觉质感',
  beforeTitle = '默认无规范直出',
  afterTitle = '注入视觉规则直出',
  beforeSub = '配色杂乱 · 毫无层级 · 拥挤刺眼',
  afterSub = '高对比色板 · 清晰字阶 · 30% 呼吸留白',
  sweepStartFrame = 12,
  sweepEndFrame = 78,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const wipePct = interpolate(frame, [sweepStartFrame, sweepEndFrame], [8, 92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 620,
        borderRadius: 24,
        overflow: 'hidden',
        border: '2px solid rgba(15,23,42,0.16)',
        borderBottom: `8px solid ${theme.accent}`,
        boxShadow: '0 26px 60px rgba(15,23,42,0.22)',
        fontFamily: FONT,
        backgroundColor: '#0D0E12',
      }}
    >
      {/* BEFORE LAYER (Right Side) */}
      <div style={{ position: 'absolute', inset: 0, background: '#E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 36 }}>
        {beforeImageSrc ? (
          <Img src={resolveSrc(beforeImageSrc)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '90%', border: '4px dashed #DC2626', background: '#FEF9C3', padding: 32, textAlign: 'center' }}>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#1D4ED8', textDecoration: 'underline' }}>{beforeTitle}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#B91C1C', marginTop: 14 }}>{beforeSub}</div>
          </div>
        )}
        <div style={{ position: 'absolute', right: 22, bottom: 22, padding: '10px 20px', borderRadius: 12, background: '#DC2626', color: '#FFFFFF', fontSize: 20, fontWeight: 900 }}>
          {beforeLabel}
        </div>
      </div>

      {/* AFTER LAYER (Left Side, Revealed by Glowing Ruler) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: `inset(0 ${(100 - wipePct).toFixed(3)}% 0 0)`,
          background: 'radial-gradient(circle at 20% 15%, #261622 0%, #0D0E12 65%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 36,
        }}
      >
        {afterImageSrc ? (
          <Img
            src={resolveSrc(afterImageSrc)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${(1.04 - 0.04 * (wipePct / 100)).toFixed(4)})`,
              willChange: 'transform',
            }}
          />
        ) : (
          <div style={{ width: '90%', borderRadius: 22, background: '#161925', border: `2px solid ${theme.accent}`, borderBottom: `8px solid ${theme.accent}`, padding: 36, textAlign: 'center', color: '#FFFFFF' }}>
            <div style={{ fontSize: 48, fontWeight: 900 }}>{afterTitle}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#FBBF24', marginTop: 14 }}>{afterSub}</div>
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            left: 22,
            bottom: 22,
            padding: '10px 20px',
            borderRadius: 999,
            background: 'rgba(13,14,18,0.88)',
            border: '2px solid #FBBF24',
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: 900,
          }}
        >
          {afterLabel}
        </div>
      </div>

      {/* GLOWING SWEEP RULER */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${wipePct.toFixed(3)}%`,
          width: 6,
          marginLeft: -3,
          background: '#FFFFFF',
          boxShadow: `0 0 22px 6px #F59E0B, 0 0 46px 12px ${theme.accent}`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: -24,
            marginTop: -26,
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: '#0D0E12',
            border: '3px solid #FBBF24',
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ⇄
        </div>
      </div>
    </div>
  );
};

/**
 * 35 · SculpturalHeroRelay (v2.0):
 * 单物 2.5D 巨型雕塑特写 + 顶部面包屑接力（每次只展示 1 个大主角，告别拥挤三栏墙）
 */
export const SculpturalHeroRelay: React.FC<{
  items?: Array<{
    badge: string;
    title: string;
    bigMetric?: string;
    desc: string;
    accent?: string;
  }>;
  framesPerItem?: number;
  theme?: ActiveTheme;
}> = ({
  items = [
    { badge: '01 配色', title: '高对比色板比例', bigMetric: '18:1', desc: '瓷白与炭黑定骨架，单焦点色打记忆点', accent: '#DC2626' },
    { badge: '02 字阶', title: '4× 字体层级落差', bigMetric: 'Aa 72pt', desc: '主标题 / 副标 / 正文字号一眼拉开主次', accent: '#F59E0B' },
    { badge: '03 留白', title: '8pt 基准呼吸留白', bigMetric: '≥ 30%', desc: '留白就是高级感的第一生产力', accent: '#10B981' },
  ],
  framesPerItem = 36,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const safePer = Math.max(15, framesPerItem);
  const activeIdx = Math.min(items.length - 1, Math.floor(frame / safePer));
  const localF = frame - activeIdx * safePer;
  const pop = spring({ frame: Math.max(0, localF), fps, config: { damping: 14, stiffness: 210 } });
  const cur = items[activeIdx] || items[0];
  const color = cur.accent || theme.accent;

  return (
    <div style={{ fontFamily: FONT, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Breadcrumb Relay */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {items.map((it, i) => {
          const isAct = i === activeIdx;
          const isDone = i < activeIdx;
          return (
            <div
              key={i}
              style={{
                padding: '9px 20px',
                borderRadius: 14,
                background: isAct ? color : isDone ? '#0D0E12' : '#FFFFFF',
                color: isAct || isDone ? '#FFFFFF' : '#64748B',
                border: `1.5px solid ${isAct ? color : 'rgba(15,23,42,0.14)'}`,
                borderBottom: `4px solid ${isAct ? 'rgba(0,0,0,0.32)' : isDone ? '#000000' : '#CBD5E1'}`,
                fontSize: 20,
                fontWeight: 900,
              }}
            >
              {isDone ? '✓ ' : ''}
              {it.badge}
            </div>
          );
        })}
      </div>

      {/* Single Giant 2.5D Sculptural Hero Stage */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 26,
          border: '1.5px solid rgba(15,23,42,0.12)',
          borderBottom: `10px solid ${color}`,
          boxShadow: '0 24px 54px rgba(15,23,42,0.14)',
          padding: '42px 44px',
          minHeight: 440,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: pop,
          transform: `translate3d(0, ${((1 - pop) * 26).toFixed(2)}px, 0) scale(${(0.94 + 0.06 * pop).toFixed(4)})`,
          willChange: 'transform, opacity',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'Consolas, monospace', fontSize: 18, fontWeight: 900, color }}>{cur.badge}</span>
          <span style={{ padding: '5px 14px', borderRadius: 999, background: '#0D0E12', color: '#FBBF24', fontFamily: 'Consolas, monospace', fontSize: 15, fontWeight: 900 }}>
            {activeIdx + 1} / {items.length}
          </span>
        </div>

        <div style={{ margin: '18px 0' }}>
          {cur.bigMetric && (
            <div style={{ fontSize: 108, fontWeight: 900, color, lineHeight: 0.96, letterSpacing: '-0.04em' }}>
              {cur.bigMetric}
            </div>
          )}
          <div style={{ fontSize: 48, fontWeight: 900, color: '#0D0E12', marginTop: 14, letterSpacing: '-0.03em' }}>
            {cur.title}
          </div>
        </div>

        <div style={{ fontSize: 26, fontWeight: 700, color: '#475569', lineHeight: 1.45, borderTop: '1.5px solid rgba(15,23,42,0.08)', paddingTop: 18 }}>
          {cur.desc}
        </div>
      </div>
    </div>
  );
};

/**
 * 36 · BezierDropShockwave (v2.0):
 * 零抖动纯浮点 GPU 抛物线投递 + 磁吸高亮 + 冲击波蜕变成品展示
 */
export const BezierDropShockwave: React.FC<{
  chipText?: string;
  dropPrompt?: string;
  beforeTitle?: string;
  afterImageSrc?: string;
  resultTitle?: string;
  resultSubtitle?: string;
  dropStartFrame?: number;
  dropEndFrame?: number;
  theme?: ActiveTheme;
}> = ({
  chipText = '📄 DESIGN.md',
  dropPrompt = '⬇ 直接把规则文件丢进项目 ⬇',
  beforeTitle = '普通未配置规则项目（廉价白框）',
  afterImageSrc,
  resultTitle = '高定质感界面 · 一次直出',
  resultSubtitle = '配色、字阶与 2.5D 物理厚度自动对齐',
  dropStartFrame = 8,
  dropEndFrame = 46,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const dropP = interpolate(frame, [dropStartFrame, dropEndFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const revealP = interpolate(frame, [dropEndFrame + 1, dropEndFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ringP = interpolate(frame, [dropEndFrame, dropEndFrame + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth sub-pixel parabolic drop arc (ZERO Math.round jitter!)
  const xPx = 150 + 290 * dropP;
  const yPx = 100 + 215 * dropP - 68 * Math.sin(Math.PI * dropP);
  const rot = -10 * (1 - dropP);
  const scale = 1.12 - 0.16 * dropP + 0.05 * Math.sin(Math.PI * dropP);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 580,
        borderRadius: 26,
        overflow: 'hidden',
        border: `2px solid ${revealP > 0.3 ? '#FBBF24' : 'rgba(15,23,42,0.16)'}`,
        borderBottom: `10px solid ${theme.accent}`,
        boxShadow: '0 28px 64px rgba(15,23,42,0.24)',
        fontFamily: FONT,
        backgroundColor: '#E2E8F0',
      }}
    >
      {/* BEFORE DROP */}
      {revealP < 0.99 && (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - revealP, padding: 32, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ background: '#1D4ED8', color: '#FFFFFF', padding: '16px 22px', fontSize: 24, fontWeight: 900 }}>{beforeTitle}</div>
          <div
            style={{
              flex: 1,
              borderRadius: 20,
              border: `4px dashed ${dropP > 0.72 ? '#F59E0B' : theme.accent}`,
              background: dropP > 0.72 ? `${theme.accent}24` : `${theme.accent}0E`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 900,
              color: theme.accent,
            }}
          >
            {dropPrompt}
          </div>
        </div>
      )}

      {/* AFTER SHOCKWAVE REVEAL */}
      {revealP > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: revealP,
            transform: `scale(${(0.95 + 0.05 * revealP).toFixed(4)})`,
            background: '#0D0E12',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: afterImageSrc ? 0 : 40,
            willChange: 'transform, opacity',
          }}
        >
          {afterImageSrc ? (
            <Img src={resolveSrc(afterImageSrc)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ textAlign: 'center', color: '#FFFFFF' }}>
              <span style={{ padding: '7px 18px', borderRadius: 999, background: '#10B981', color: '#FFFFFF', fontSize: 18, fontWeight: 900 }}>
                ✓ 规则已生效
              </span>
              <div style={{ fontSize: 52, fontWeight: 900, marginTop: 22 }}>{resultTitle}</div>
              <div style={{ fontSize: 24, color: '#FBBF24', fontWeight: 700, marginTop: 14 }}>{resultSubtitle}</div>
            </div>
          )}
        </div>
      )}

      {/* PURE GPU SCALE SHOCKWAVE RING */}
      {ringP > 0 && ringP < 1 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 200,
            height: 200,
            marginLeft: -100,
            marginTop: -100,
            borderRadius: '50%',
            border: '4px solid #FBBF24',
            boxShadow: `0 0 34px ${theme.accent}`,
            transform: `scale(${(0.45 + ringP * 4.6).toFixed(4)})`,
            opacity: Math.max(0, 1 - ringP),
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
        />
      )}

      {/* FLYING 2.5D CHIP (Sub-pixel GPU translate3d) */}
      {frame <= dropEndFrame + 2 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 268,
            height: 70,
            borderRadius: 18,
            background: theme.accent,
            borderBottom: '6px solid rgba(0,0,0,0.32)',
            color: '#FFFFFF',
            fontFamily: 'Consolas, monospace',
            fontSize: 24,
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translate3d(${(xPx - 134).toFixed(2)}px, ${(yPx - 35).toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
            boxShadow: '0 20px 44px rgba(0,0,0,0.36)',
            zIndex: 12,
            willChange: 'transform',
          }}
        >
          {chipText}
        </div>
      )}
    </div>
  );
};

/**
 * 37 · DualUncroppedDraftCritique (v2.0):
 * 双 3:4 完整无裁切并排对比 + 动态红章（支持传两张图或文字要点，绝不裁切人物额头）
 */
export const DualUncroppedDraftCritique: React.FC<{
  headerTag?: string;
  headerTitle?: string;
  leftLabel?: string;
  rightLabel?: string;
  leftImageSrc?: string;
  rightImageSrc?: string;
  leftFallbackText?: string;
  rightFallbackText?: string;
  leftStamp?: string;
  rightStamp?: string;
  switchFrame?: number;
  theme?: ActiveTheme;
}> = ({
  headerTag = '● 真实对比复盘',
  headerTitle = '初版踩坑 vs 精修迭代',
  leftLabel = '版本 #01 · 僵硬分屏',
  rightLabel = '版本 #02 · 干巴巴 PPT',
  leftImageSrc,
  rightImageSrc,
  leftFallbackText = '50/50 僵硬上下分屏 · 毫无设计节奏',
  rightFallbackText = '惨白平铺卡片 · 观众 3 秒划走',
  leftStamp = '✗ 僵硬 · 打回',
  rightStamp = '✗ 太干 · 打回',
  switchFrame = 42,
  theme = composeTheme('25d-product'),
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rightActive = frame >= switchFrame;
  const s1 = frame >= 12 ? spring({ frame: frame - 12, fps, config: { damping: 11, stiffness: 280, mass: 0.7 } }) : 0;
  const s2 = frame >= switchFrame + 10 ? spring({ frame: frame - (switchFrame + 10), fps, config: { damping: 11, stiffness: 280, mass: 0.7 } }) : 0;

  const renderCard = (
    active: boolean,
    label: string,
    imgSrc: string | undefined,
    fallback: string,
    stamp: string,
    stampP: number,
    rotDeg: number
  ) => (
    <div
      style={{
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        background: '#0D0E12',
        border: `3px solid ${active ? '#DC2626' : 'rgba(15,23,42,0.16)'}`,
        boxShadow: active ? '0 20px 44px rgba(220,38,38,0.26)' : '0 10px 24px rgba(15,23,42,0.10)',
        opacity: active ? 1 : 0.58,
        transform: `scale(${active ? 1.0 : 0.96})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {imgSrc ? (
        <Img src={resolveSrc(imgSrc)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      ) : (
        <div style={{ padding: 28, textAlign: 'center', color: '#E2E8F0', fontSize: 26, fontWeight: 800, lineHeight: 1.5 }}>
          {fallback}
        </div>
      )}
      <div style={{ position: 'absolute', left: 12, top: 12, padding: '5px 12px', borderRadius: 999, background: 'rgba(13,14,18,0.88)', color: '#FBBF24', fontSize: 14, fontWeight: 900 }}>
        {label}
      </div>
      {stampP > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            padding: '12px 22px',
            borderRadius: 14,
            background: '#DC2626',
            border: '2.5px solid #FFFFFF',
            borderBottom: '6px solid #7F1D1D',
            color: '#FFFFFF',
            fontSize: 26,
            fontWeight: 900,
            whiteSpace: 'nowrap',
            transform: `translate(-50%, -50%) rotate(${rotDeg}deg) scale(${(1.34 - 0.34 * stampP).toFixed(3)})`,
            opacity: stampP,
          }}
        >
          {stamp}
        </div>
      )}
    </div>
  );

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 26,
        border: '1.5px solid rgba(15,23,42,0.12)',
        borderBottom: `10px solid ${theme.accent}`,
        boxShadow: '0 24px 54px rgba(15,23,42,0.14)',
        padding: '22px 24px 24px',
        height: 620,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        fontFamily: FONT,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ padding: '5px 14px', borderRadius: 999, background: '#DC2626', color: '#FFFFFF', fontSize: 15, fontWeight: 900 }}>
          {headerTag}
        </span>
        <span style={{ fontSize: 26, fontWeight: 900, color: '#0D0E12' }}>{headerTitle}</span>
      </div>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {renderCard(!rightActive, leftLabel, leftImageSrc, leftFallbackText, leftStamp, s1, -7)}
        {renderCard(rightActive, rightLabel, rightImageSrc, rightFallbackText, rightStamp, s2, 6)}
      </div>
    </div>
  );
};
