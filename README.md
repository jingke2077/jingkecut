<div align="center">

# 🎬 JingkeCut

**零抖动、可热换肤的 Remotion AI 口播动效组件库与主题引擎**

**8 套**视觉风格骨架 × **8 套**热插拔主色组 × **4 种**标准画幅 × **33 个（6 大 AI 语义分类）**零抖动组件 × **全参数化 A/B Roll 景深衔接 JSON 引擎（`v1.6`）**

[![Live Demo](https://img.shields.io/badge/🌐_在线预览与调参台-jingkestudy.cn-4F46E5?style=for-the-badge)](https://jingkestudy.cn)
[![JUKU English](https://img.shields.io/badge/📘_作者自研-句趣英语系统-F97316?style=for-the-badge)](https://english.jingkestudy.cn)
[![Remotion](https://img.shields.io/badge/Remotion-4.x-0B84F3?style=for-the-badge&logo=react&logoColor=white)](https://remotion.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)

[效果预览](#-效果预览) · [能达到什么效果](#-能达到什么效果) · [两种使用方式](#-怎么使用2-种方式) · [迭代路线图](#️-持续迭代路线图roadmap) · [开源版 vs Pro](#-开源版-vs-jingkecut-pro-全自动流水线) · [联系作者](#-关于作者与交流)

</div>

---

## 🎯 为什么做 JingkeCut？能达到什么效果？

用 AI + Remotion 做知识口播/产品演示视频时，最常见的 4 个翻车点：
1. **文字发抖发糊**：普通 `spring()` 或持续缩放动画在 Chromium 渲染下极易出现字体子像素抖动；
2. **画风割裂**：每做一期新视频都要重调配色、圆角、阴影和横竖屏安全区；
3. **组件单调**：同一个组件每次出来都一模一样，观众审美疲劳；
4. **AI 写不出高质感 UI**：直接让大模型裸写 Remotion 代码，产出的往往是“廉价 PPT 感”。

**使用 JingkeCut 后，你可以直接达到：**
- **彻底零抖动 + 广电级 BT.709 色彩**：底层 `primitives.tsx` 在动效落位后自动锁死整数坐标并清除多余 `transform`，配合 `--pixel-format=yuv420p --crf=15 --color-space=bt709` 导出，画面锐利不发灰。
- **一行代码切风格/换肤/改画幅**：通过 `composeTheme(styleId, paletteId, aspectId)`，同一套分镜脚本可在 **2.5D 物理风 / 极简扁平社论风 / 轻卡通插画风 / AI 科技深邃风** 与 **4:3、16:9、3:4、9:16** 之间一键切换。
- **参数化多变体**：例如 `PainStrikeCard` 支持 `strike`（红线划除）、`flip3d`（3D 整卡翻页）、`stamp`（红章砸印）、`slide-curtain`（幕布横扫）4 种完全不同的视觉反转。
- **天然适配 AI Agent 编程出片**：所有组件接口语义化、类型完整，可直接交给 Cursor / Claude Code / Codex / Antigravity 按口播稿自动拼装。

---

## 👀 效果预览

> 👉 **强烈推荐打开在线官网体验交互式调参台 + 全部 12 个组件 + 音效试听**：[https://jingkestudy.cn](https://jingkestudy.cn)

| 01 · 痛点划除反转卡 (`PainStrikeCard`) | 02 · 多轨扩容进度仪 (`StorageProgressCard`) | 04 · 暗黑剪辑时间轴 (`NleTimelineCard`) |
| :---: | :---: | :---: |
| <img src="docs/previews/comp_01.gif" width="280" alt="PainStrikeCard"/> | <img src="docs/previews/comp_02.gif" width="280" alt="StorageProgressCard"/> | <img src="docs/previews/comp_04.gif" width="280" alt="NleTimelineCard"/> |
| 支持 4 种动效变体一键切换 | 数据增长 / 扩容对比动态推进 | 多轨工作流 + 实时扫描游标 |

| 06 · 三步打卡 CTA (`ActionChecklistCTA`) | 07 · 左右 PK 对比卡 (`CompareVersusCards`) | 09 · 极客终端运行 (`TerminalRunCard`) |
| :---: | :---: | :---: |
| <img src="docs/previews/comp_06.gif" width="280" alt="ActionChecklistCTA"/> | <img src="docs/previews/comp_07.gif" width="280" alt="CompareVersusCards"/> | <img src="docs/previews/comp_09.gif" width="280" alt="TerminalRunCard"/> |
| 渐变主按钮 + 随口播逐条打勾 | 传统 vs 新方案高反差对决 | 命令与状态逐行打印 · AI 科技风 |

<details>
<summary><b>📦 点击展开查看全部 33 个开源组件（按 6 大 AI 语义分类）、8 套风格与 16 个 CC0 音效清单</b></summary>

> 🤖 **AI 自动匹配专用注册表**：项目根目录新增 **`registry/components.json`** 与 **`AI_GUIDE.md`**，把全部 33 个组件按视频叙事意图拆分为 **6 大语义分类**（附 `whenToUse` 口播触发词、`supportedAspects` 适配画幅与 `exampleProps`），让 DeepSeek / Cursor / Claude / Trae 两步精准命中组件！

**8 套视觉风格骨架（`src/lib/themes.ts`）**：`25d-product`、`flat-editorial`、`cartoon-playful`、`ai-cyber`、`pixel-retro`（像素复古）、`notion-paper`（纸感手账）、`apple-keynote`（苹果发布会）、`glass-os`（毛玻璃 OS）。

**9 种灵动出镜模式（`pipMode`，告别呆板圆形横移）**：`full` · `split-bottom` · `top-portrait` · **`center-stage`** · **`director-cam-right`（推荐！圆角竖窗保留手势）** · **`director-cam-left`** · `circle-right` · `circle-left` · `hidden`。

**33 个即插即用组件（按 6 大 AI 语义分类，全部接入 JSON 驱动引擎）**：
- **01 · 开场钩子 & 视觉奇观（`hook_hero`，6 个）**：`ViralSplitOpener` · `PainStrikeCard`（4 变体）· `UglyPPTCrashMockup` · **`CyberHudOverlay`（v1.5 双层赛博全息 HUD）** · **`PixelAdventureStage`（v1.5 8-bit 可动像素游戏舞台）** · **`Orbit3DMatrix`（v1.5 真 3D 透视双层环绕矩阵）**
- **02 · 对比 PK & 流程拆解（`compare_process`，6 个）**：`CompareVersusCards` · `FlowchartPipeline` · `StepDeckGrid` · `MatrixQuadrant2x2` · `TimelineMilestone` · `DirectorClapperboardFlip`
- **03 · 数据图表 & 核心指标（`data_metrics`，6 个）**：`AnimatedLineChart` · `BarRaceCompare` · `KpiCounterRoll` · `DonutShareChart` · `StorageProgressCard` · `ScorecardRating`
- **04 · 观点金句 & 互动叙事（`editorial_story`，6 个）**：`ParagraphHighlightCard` · `QuoteSpotlightCard` · `ChatAIFlowCard` · `NotificationCascadeStack` · `PollQuestionCard` · `PixelRpgDialog`
- **05 · 代码终端 & 真机演示（`code_device`，5 个）**：`TerminalRunCard` · `CodeDiffViewer` · `LiveCodeToVideoSplit` · `MacStudioFrame` · `PhoneMockupShowcase`
- **06 · 架构汇总 & 结尾收口（`summary_cta`，4 个）**：`BentoFocusGrid` · `NleTimelineCard` · `FormulaSynthesisBar` · `ActionChecklistCTA`

**工程与防限流配套脚本（`scripts/`）**：
- `scripts/import_srt.py` — 一键导入剪映 `.srt` 字幕生成骨架 JSON
- `scripts/validate_plan.py` — 动态读取 `registry/components.json` 校验组件名/画幅/帧数 + **内置短视频防限流敏感词与零网址扫描（支持 `--strict-social`）**
- `scripts/render_covers.py` — 一条命令同时输出 **`3:4`（`1080×1440`）+ `4:3`（`1440×1080`）双封面**

内置 **16 个可商用 CC0 高频卡点音效**（`docs/sfx/`）与 **4 首低通防抢词口播 BGM 循环版**（`docs/bgm/`）。

</details>

---

## 🚀 怎么使用？（2 种方式）

### 方式一：本地 30 秒启动可视化 Studio & 渲染演示视频

环境要求：`Node.js >= 18`

```bash
git clone https://github.com/jingke2077/jingkecut.git
cd jingkecut
npm install

# 1. 打开 Remotion Studio 实时预览与逐帧调试
npm run studio

# 2. 一键渲染 BT.709 广电级高清演示成片（输出至 out/demo.mp4）
npm run render:demo
```

在代码里一行切换风格、主色与画幅：

```tsx
import { composeTheme } from './lib/themes';
import { PainStrikeCard } from './components';

// 2.5D 物理风 + 中国红主色 + 9:16 竖屏安全区
const theme = composeTheme('25d-product', 'crimson-gold', '9:16');

export const MyScene = () => (
  <PainStrikeCard
    variant="flip3d"
    painTitle="手动拉关键帧太耗时"
    painSub="改一次需求就要整条重做"
    solutionText="组件化 + 主题引擎一键出片"
    theme={theme}
  />
);
```

### 方式二：JSON 驱动一键出片（强烈推荐 · 专为 DeepSeek / Cursor / 豆包等 AI 优化！）

`v1.2` 内置了 **`src/engine/JsonStoryboardRenderer.tsx`** 与防呆校验器 **`scripts/validate_plan.py`**。
AI **不需要写一行 React 或 CSS**，只需要根据你的字幕填写 `src/storyboard.json`，就能稳定渲染出 **80~90 分的高审美成片**：

```bash
# 1. （推荐）把剪映导出的 .srt 字幕一键导入 storyboard.json，省去 AI 手抄时间戳
python scripts/import_srt.py 你的字幕.srt

# 2. 让 DeepSeek / Cursor 只负责规划 shots 镜头，然后运行校验防出错
python scripts/validate_plan.py src/storyboard.json

# 3. 一键渲染 BT.709 成片（输出至 out/json_video.mp4）
npm run render:json
```

给 DeepSeek Harness / Cursor / Claude Code 的极简提示词模板：

```text
请先阅读 src/engine/schema.ts 和 src/storyboard.json 样例。
不要修改任何 .tsx 代码或手写 CSS！请严格根据我提供的口播字幕，选择最合适的风格/色组与 17 个组件，
直接生成完整的 src/storyboard.json（确保相邻镜头时间连续、*Frame 字段小于本镜总帧数、不出现任何真实网址），
然后运行 python scripts/validate_plan.py src/storyboard.json 校验通过后执行 npm run render:json 渲染成片。
```

---

## 🧑‍🎓 小白 5 分钟零基础上手 & 常见问题 FAQ

1. **前置准备**：安装免费的 [Node.js (LTS ≥ 18)](https://nodejs.org/) 和 [Python 3](https://www.python.org/)（Mac / Windows 均可，**不需要独立显卡**，普通笔记本纯 CPU 即可渲染）。
2. **如何准备口播与字幕**：手机竖拍或横拍一段口播放入 `public/media/person.mp4`，用剪映「识别字幕 → 导出 `.srt`」，运行 `python scripts/import_srt.py 字幕.srt` 即可自动灌入时间轴。
3. **支持哪些 AI 工具？**：实测完美支持 **DeepSeek Harness / Cursor / Claude Code / Trae / Windsurf / 豆包**——因为只需编辑 `src/storyboard.json`，不考验大模型手写 CSS 的能力。
4. **可以商用吗？**：本仓库代码采用 **MIT 协议**、内置 16 个 SFX 音效均为 **CC0 可商用**，放心用于个人自媒体与商业视频制作。

---

## 🗺️ 持续迭代路线图（Roadmap）

本项目由作者自己在真实自媒体频道中高频实战驱动，**会持续长期迭代公开组件**：

- [x] **v1.0**：12 个零抖动核心整镜组件 + 4×8×4 正交主题引擎 + 8 个 CC0 音效 + 在线交互预览站（[jingkestudy.cn](https://jingkestudy.cn)）
- [x] **v1.1**：新增 5 套实战沉淀的竖屏高质感组件（`ViralSplitOpener`、`NotificationCascadeStack`、`LiveCodeToVideoSplit`、`UglyPPTCrashMockup`、`DirectorClapperboardFlip`），组件总数扩充至 **17 个**
- [x] **v1.2**：开源 **JSON 驱动全自动渲染引擎**（`JsonStoryboardRenderer` + `validate_plan.py`），零手写 CSS，让 DeepSeek / 豆包 / Cursor 填表即可稳定出片
- [x] **v1.3**：扩充至 **30 个开源组件 × 8 套视觉风格**（新增折线图/柱状图/KPI/环形图、Mac 显示器与 iPhone 真机壳、四象限/时间轴/打分/投票/Diff/像素复古风）
- [x] **v1.4（当前版本）**：音频库翻倍升级至 **16 个全场景 CC0 卡点音效 + 4 首防抢词口播 BGM**，官网支持在线一键试听与 JSON 引擎直接调用
- [ ] **v1.5**：`npx create-jingkecut` 一键脚手架 + 更多 Flow Music 原创音乐扩充
- [ ] **v1.3**：提供 `npx create-jingkecut` 一键脚手架与完整示例字幕对轨 Demo

欢迎点右上角 ⭐ **Star** 或 **Watch**，第一时间收到新组件更新通知！

---

## 💎 开源版 vs JingkeCut Pro 全自动流水线

本仓库遵循 **MIT 协议永久免费开源**，任何人均可自由学习、二开与商用。
如果你想直接拥有作者每期在用的**端到端 AI 全自动出片生产线**（无需自己手写分镜与调审美），欢迎了解 Pro 方案：

| 能力维度 | 🆓 JingkeCut 开源版（本仓库） | 🚀 JingkeCut Pro（课程 / 专属会员 / 代剪辑） |
| :--- | :--- | :--- |
| **12+ 高质感零抖动 Remotion 组件** | ✅ 完整 MIT 源码，持续更新 | ✅ 含开源全部 + 进阶 Pro 变体与每期真实工程源码 |
| **4 风格 × 8 色组 × 4 画幅引擎** | ✅ 完整开源 | ✅ 完整支持 + 定制频道专属视觉规范 |
| **私有审美宪法 & AI 导演 Skill** | ❌ 不包含（需自行编排分镜） | ✅ **核心壁垒**：口播自动拆镜、节奏把控、防抖防重叠铁律 |
| **自动化工具链脚本** | ❌ 不包含 | ✅ 高清网页滑屏实录 + 0 闪帧/0 黑场自动质检 + 一键 4:3/3:4 封面 |
| **配乐与音效库** | 8 个轻量 CC0 交互音效 | ✅ 75 首分类精选 BGM + 200+ 进阶 SFX + 帧级自动卡点混音模板 |
| **交付与服务** | GitHub Issue 社区交流 | ✅ 系统实操视频课 / 专属会员答疑 / 高客单代剪辑服务 |

---

## 👨‍💻 关于作者与交流

**荆轲2077（微信：荆轲与喵）** — 独立开发者 · 「[句趣 JUKU](https://english.jingkestudy.cn)」英语学习系统作者 · AI 全自动视频剪辑探索者。

- 🌐 **JingkeCut 在线组件与调参官网**：[https://jingkestudy.cn](https://jingkestudy.cn)
- 📘 **句趣 JUKU 英语学习系统**：[https://english.jingkestudy.cn](https://english.jingkestudy.cn)
- 🤝 **交流与合作**：开源交流 / 课程咨询 / 深度专属会员 / 高质感口播代剪辑 / 句趣体验反馈，欢迎微信扫码添加并备注来意：

<p align="center">
  <img src="docs/assets/wechat_qr.jpg" width="210" alt="微信二维码：荆轲与喵" />
</p>

## 📄 License

[MIT](LICENSE) © jingke2077
