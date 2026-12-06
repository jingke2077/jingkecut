import React from 'react';
import { Img, staticFile } from 'remotion';
import { FONT } from '../lib/primitives';
import { composeTheme } from '../lib/themes';
import { ActiveTheme, useSettledSpring } from './episode-blocks';

/** 22 · MacStudioFrame: 铝合金 Mac 显示器真机外框 + 支架底座 + 支持 JSON 直传截图局部放大聚焦 (v2.0) */
export const MacStudioFrame: React.FC<{
  windowTitle?: string;
  badgeText?: string;
  screenHeadline?: string;
  screenSub?: string;
  /** Optional relative path inside public/ (e.g. "media/screen.png") for JSON-driven UI demos */
  mediaSrc?: string;
  /** Local focus magnification (default 1.0; use 1.4~1.8 to avoid microscopic full-page ant text!) */
  zoom?: number;
  /** Focus anchor X% (0..100, default 50) */
  focusX?: number;
  /** Focus anchor Y% (0..100, default 35) */
  focusY?: number;
  mediaSlot?: React.ReactNode;
  theme?: ActiveTheme;
}> = ({
  windowTitle = 'Studio Display · 桌面演示',
  badgeText = '5K Retina',
  screenHeadline = '你的产品 / 系统实景演示区',
  screenSub = '支持直接嵌入高清滑屏录屏或高清产品截图',
  mediaSrc,
  zoom = 1,
  focusX = 50,
  focusY = 35,
  mediaSlot,
  theme = composeTheme('25d-product'),
}) => {
  const p = useSettledSpring(4, 22, 16, 150);
  const clampedZoom = Math.max(1, Math.min(2.4, zoom));
  const resolvedMedia = mediaSrc ? (
    <Img
      src={mediaSrc.startsWith('http') ? mediaSrc : staticFile(mediaSrc)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: `${focusX}% ${focusY}%`,
        transform: clampedZoom > 1.01 ? `scale(${clampedZoom.toFixed(3)})` : 'none',
        transformOrigin: `${focusX}% ${focusY}%`,
      }}
    />
  ) : null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: FONT,
        transform: p < 1 ? `translate3d(0,${((1 - p) * 24).toFixed(2)}px,0) scale(${(0.95 + 0.05 * p).toFixed(4)})` : 'none',
      }}
    >
      {/* Aluminum Bezel Display */}
      <div
        style={{
          width: '100%',
          maxWidth: 860,
          background: '#11131A',
          borderRadius: 24,
          padding: 16,
          border: '4px solid #D1D5DB',
          borderBottom: '10px solid #6B7280',
          boxShadow: '0 28px 64px rgba(15,23,42,0.32)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, padding: '0 6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#F87171' }} />
            <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FBBF24' }} />
            <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#34D399' }} />
            <span style={{ fontSize: 16, fontWeight: 800, color: '#CBD5E1', marginLeft: 8 }}>{windowTitle}</span>
          </div>
          <span style={{ padding: '3px 12px', borderRadius: 999, background: theme.accent, color: '#FFFFFF', fontSize: 14, fontWeight: 900 }}>
            {badgeText}
          </span>
        </div>
        <div
          style={{
            borderRadius: 12,
            overflow: 'hidden',
            aspectRatio: '16 / 9',
            background: `linear-gradient(135deg, ${theme.accent}22, #1E293B)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            padding: mediaSlot || resolvedMedia ? 0 : 28,
            textAlign: 'center',
          }}
        >
          {mediaSlot ?? resolvedMedia ?? (
            <>
              <div style={{ fontSize: 34, fontWeight: 900 }}>{screenHeadline}</div>
              <div style={{ fontSize: 19, color: '#CBD5E1', marginTop: 10, fontWeight: 700 }}>{screenSub}</div>
            </>
          )}
        </div>
      </div>
      {/* Aluminum Stand Neck & Base */}
      <div style={{ width: 110, height: 42, background: 'linear-gradient(180deg, #9CA3AF 0%, #E5E7EB 100%)' }} />
      <div style={{ width: 240, height: 14, borderRadius: '8px 8px 4px 4px', background: 'linear-gradient(180deg, #F3F4F6 0%, #9CA3AF 100%)', boxShadow: '0 10px 20px rgba(0,0,0,0.18)' }} />
    </div>
  );
};

/** 23 · PhoneMockupShowcase: iPhone 灵动岛竖屏真机壳 + 屏幕内容插槽 */
export const PhoneMockupShowcase: React.FC<{
  appName?: string;
  headline?: string;
  bulletPoints?: string[];
  mediaSlot?: React.ReactNode;
  theme?: ActiveTheme;
}> = ({
  appName = '移动端 App 实景',
  headline = '随时随地打开即用',
  bulletPoints = ['✓ 竖屏原生沉浸交互', '✓ 云端进度自动同步', '✓ 适配小红书/抖音竖版演示'],
  mediaSlot,
  theme = composeTheme('25d-product'),
}) => {
  const p = useSettledSpring(4, 22, 16, 155);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 32, alignItems: 'center', fontFamily: FONT }}>
      {/* iPhone Titanium Frame */}
      <div
        style={{
          width: 290,
          height: 540,
          borderRadius: 46,
          background: '#0F172A',
          padding: 12,
          border: '4px solid #64748B',
          boxShadow: '0 26px 56px rgba(15,23,42,0.34)',
          position: 'relative',
          transform: p < 1 ? `translate3d(0,${Math.round((1 - p) * 28)}px,0)` : 'none',
        }}
      >
        {/* Dynamic Island */}
        <div style={{ position: 'absolute', top: 22, left: '50%', transform: 'translateX(-50%)', width: 92, height: 24, borderRadius: 999, background: '#000000', zIndex: 10 }} />
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 36,
            overflow: 'hidden',
            background: `linear-gradient(180deg, ${theme.accent} 0%, #121420 100%)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            padding: 24,
            textAlign: 'center',
          }}
        >
          {mediaSlot ?? (
            <>
              <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.2)', fontSize: 14, fontWeight: 900 }}>{appName}</span>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 14, lineHeight: 1.25 }}>{headline}</div>
            </>
          )}
        </div>
      </div>

      {/* Right Feature Callouts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: theme.ink }}>{headline}</div>
        {bulletPoints.map((b, i) => (
          <div key={i} style={{ padding: '16px 20px', borderRadius: 16, background: theme.surface, border: theme.cardBorder, fontSize: 22, fontWeight: 800, color: theme.ink }}>
            {b}
          </div>
        ))}
      </div>
    </div>
  );
};
