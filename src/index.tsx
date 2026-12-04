import React from 'react';
import { AbsoluteFill, Composition, Sequence, interpolate, registerRoot, useCurrentFrame } from 'remotion';
import { FONT } from './lib/primitives';
import { ASPECT_PRESETS, composeTheme } from './lib/themes';
import { JsonStoryboardRenderer } from './engine/JsonStoryboardRenderer';
import type { VideoPlan } from './engine/schema';
import planJson from './storyboard.json';
import {
  BentoFocusGrid,
  ChatAIFlowCard,
  CompareVersusCards,
  FlowchartPipeline,
  PainStrikeCard,
  ParagraphHighlightCard,
  TerminalRunCard,
} from './components';

const Stage: React.FC<{
  theme: ReturnType<typeof composeTheme>;
  badge: string;
  children: React.ReactNode;
}> = ({ theme, badge, children }) => (
  <AbsoluteFill
    style={{
      background: theme.bg,
      backgroundImage: theme.bgPattern,
      backgroundSize: theme.id === 'flat-editorial' ? '36px 36px' : '30px 30px',
      fontFamily: FONT,
      padding: `64px ${theme.aspect.marginX}px`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <div style={{ position: 'absolute', left: theme.aspect.marginX, top: 44, display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ padding: '7px 18px', borderRadius: 999, background: theme.accent, color: '#FFFFFF', fontSize: 19, fontWeight: 900 }}>
        {badge}
      </span>
      <span style={{ fontSize: 19, fontWeight: 700, color: theme.sub }}>
        {theme.name} · {theme.palette.name}
      </span>
    </div>
    <div style={{ marginTop: 28 }}>{children}</div>
  </AbsoluteFill>
);

const DemoPainFlip: React.FC = () => {
  const t = composeTheme('25d-product', 'indigo-coral', '4:3');
  return (
    <Stage theme={t} badge="01 · PainStrikeCard (variant='flip3d')">
      <PainStrikeCard
        variant="flip3d"
        theme={t}
        tag="传统剪辑痛点"
        painTitle="手动拉关键帧太耗时"
        painSub="调完一版改需求又要重来"
        solutionText="组件化 + 4×8×4 主题一键切换"
        solutionSub="改一行参数即可输出全新画风"
        solveFrame={34}
      />
    </Stage>
  );
};

const DemoCompare: React.FC = () => {
  const t = composeTheme('25d-product', 'indigo-coral', '4:3');
  return (
    <Stage theme={t} badge="07 · CompareVersusCards">
      <CompareVersusCards
        theme={t}
        leftTitle="传统 PPT 拼接"
        leftTag="旧方式"
        leftPoints={['一句话换一个模板', '风格割裂不统一', '文字边缘轻微抖动']}
        rightTitle="jingke2077 Kit"
        rightTag="开源组件库 ✓"
        rightPoints={['零抖动整数像素落位', '4 风格 × 8 色组一键换肤', '12 个即插即用整镜组件']}
        revealRightFrame={28}
      />
    </Stage>
  );
};

const DemoFlowRed: React.FC = () => {
  const t = composeTheme('25d-product', 'crimson-gold', '4:3');
  return (
    <Stage theme={t} badge="08 · FlowchartPipeline (crimson-gold)">
      <FlowchartPipeline
        theme={t}
        durationFrames={90}
        nodes={[
          { icon: '🎨', title: '选风格骨架', desc: '4 套官方预设' },
          { icon: '🌈', title: '切主色组', desc: '8 套热插拔配色' },
          { icon: '📐', title: '定画幅比例', desc: '4:3 / 16:9 / 3:4 / 9:16' },
          { icon: '🎬', title: '导出成片', desc: 'BT.709 锐利封装' },
        ]}
      />
    </Stage>
  );
};

const DemoTerminal: React.FC = () => {
  const t = composeTheme('ai-cyber', 'cyber-cyan', '4:3');
  return (
    <Stage theme={t} badge="09 · TerminalRunCard (ai-cyber)">
      <TerminalRunCard
        theme={t}
        title="JINGKE2077 · REMOTION KIT"
        lines={[
          { text: 'npm install && npm run studio', type: 'cmd', atFrame: 6 },
          { text: '✓ Loaded 12 zero-jitter Remotion components', type: 'info', atFrame: 26 },
          { text: '✓ Theme: ai-cyber × cyber-cyan (1440x1080)', type: 'ok', atFrame: 48 },
          { text: '✓ Ready for BT.709 lossless PNG render', type: 'ok', atFrame: 66 },
        ]}
      />
    </Stage>
  );
};

const DemoBento: React.FC = () => {
  const f = useCurrentFrame();
  const t = composeTheme('cartoon-playful', 'mango-sky', '4:3');
  const focusIndex = Math.min(2, Math.floor(interpolate(f, [0, 80], [0, 3], { extrapolateRight: 'clamp' })));
  return (
    <Stage theme={t} badge="10 · BentoFocusGrid (cartoon-playful)">
      <BentoFocusGrid
        theme={t}
        focusIndex={focusIndex}
        heroCard={{
          badge: '★ 轻卡通插画风',
          title: '便当盒聚光网格',
          desc: '粗黑描边 + 6px 硬实投影，随节奏逐块聚光提亮',
          metric: '12+',
        }}
        sideCards={[
          { title: '热插拔主色', desc: '8 套色组一行代码切换' },
          { title: '全画幅适配', desc: '4:3 / 16:9 / 3:4 / 9:16' },
        ]}
      />
    </Stage>
  );
};

const DemoEditorial: React.FC = () => {
  const t = composeTheme('flat-editorial', 'klein-red', '4:3');
  return (
    <Stage theme={t} badge="11 · ParagraphHighlightCard (flat-editorial)">
      <ParagraphHighlightCard
        theme={t}
        sourceLabel="EDITORIAL · 极简扁平社论风"
        beforeText="好的组件库不是堆砌花哨特效，而是"
        highlightText="把干净的排版秩序、零抖动物理动效和可切换的色彩体系"
        afterText="沉淀成每个人都能直接复用的工程资产。"
        highlightFrame={18}
      />
    </Stage>
  );
};

const DemoChat: React.FC = () => {
  const t = composeTheme('25d-product', 'emerald-amber', '4:3');
  return (
    <Stage theme={t} badge="12 · ChatAIFlowCard">
      <ChatAIFlowCard
        theme={t}
        messages={[
          { role: 'user', text: '我想用中国红主色 + 极简扁平风做一期 9:16 竖屏视频', atFrame: 6 },
          { role: 'ai', text: '只需一行 composeTheme("flat-editorial", "crimson-gold", "9:16") 即可全局生效。', atFrame: 30 },
          { role: 'user', text: '太清晰了，马上去 Star！', atFrame: 58 },
        ]}
      />
    </Stage>
  );
};

const DemoShowcase: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={90}><DemoPainFlip /></Sequence>
    <Sequence from={90} durationInFrames={90}><DemoCompare /></Sequence>
    <Sequence from={180} durationInFrames={90}><DemoFlowRed /></Sequence>
    <Sequence from={270} durationInFrames={90}><DemoTerminal /></Sequence>
    <Sequence from={360} durationInFrames={90}><DemoBento /></Sequence>
    <Sequence from={450} durationInFrames={90}><DemoEditorial /></Sequence>
    <Sequence from={540} durationInFrames={90}><DemoChat /></Sequence>
  </>
);

const jsonPlan = planJson as unknown as VideoPlan;
const jsonFps = jsonPlan.meta.fps ?? 30;
const jsonAspect = ASPECT_PRESETS[jsonPlan.meta.aspect] ?? ASPECT_PRESETS['3:4'];
const jsonMaxSec = Math.max(
  ...jsonPlan.shots.map((s) => s.endSec),
  ...(jsonPlan.subtitles.length ? jsonPlan.subtitles.map((c) => c.endSec) : [5])
);

const Root: React.FC = () => (
  <>
    <Composition id="DEMO-SHOWCASE" component={DemoShowcase} durationInFrames={630} fps={30} width={1440} height={1080} />
    <Composition
      id="JSON-VIDEO"
      component={JsonStoryboardRenderer}
      defaultProps={{ plan: jsonPlan }}
      durationInFrames={Math.max(60, Math.ceil(jsonMaxSec * jsonFps))}
      fps={jsonFps}
      width={jsonAspect.width}
      height={jsonAspect.height}
    />
  </>
);

registerRoot(Root);
