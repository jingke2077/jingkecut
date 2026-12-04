<div align="center">

# 🎬 JingkeCut

**零抖动、可热换肤的 Remotion AI 口播动效组件库与主题引擎**

4 套视觉风格骨架 × 8 套热插拔主色组 × 4 种标准画幅 × **17 个**零抖动组件 × **JSON 驱动一键渲染引擎（`v1.2` 新增）**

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
<summary><b>📦 点击展开查看全部 17 个开源组件与 8 个 CC0 音效清单</b></summary>

1. `PainStrikeCard` — 痛点反转卡（内置 `strike` / `flip3d` / `stamp` / `slide-curtain` 4 种变体）
2. `StorageProgressCard` — 多轨容量/指标扩容进度仪
3. `StepDeckGrid` — 2×3 多步渐进亮起网格 + 顶部联动进度条
4. `NleTimelineCard` — 暗黑多轨剪辑/自动化时间轴
5. `FormulaSynthesisBar` — 双要素汇总公式条（`A + B ＝ C`）
6. `ActionChecklistCTA` — 渐变主按钮 + 三步逐条打勾行动清单
7. `CompareVersusCards` — 左右方案 PK 对比卡 + VS 徽章
8. `FlowchartPipeline` — 多节点水平流程管道
9. `TerminalRunCard` — 极客终端逐行打印命令与回显
10. `BentoFocusGrid` — 非对称便当盒聚光网格
11. `ParagraphHighlightCard` — 长文/干货段落荧光笔划重点
12. `ChatAIFlowCard` — AI / 用户对话气泡流
13. **`ViralSplitOpener`（v1.1 新增）** — 杂志感大字开场 + 动态上下分屏 + 环绕追问气泡
14. **`NotificationCascadeStack`（v1.1 新增）** — iOS 推送消息瀑布流 + 荧光笔动态划重点
15. **`LiveCodeToVideoSplit`（v1.1 新增）** — 暗黑 IDE 敲代码 + 激光扫描线实时把线稿渲染成片
16. **`UglyPPTCrashMockup`（v1.1 新增）** — 老式 PPT 窗口 + 斜向红警示带砸印 + 底部聚光灯悬念
17. **`DirectorClapperboardFlip`（v1.1 新增）** — 审美对比进度条 → 电影打板 180° 3D 翻页

内置 8 个可商用 CC0 高频交互卡点音效（`docs/sfx/`）：`whoosh`、`whoosh2`、`pop`、`spring`、`impact`、`tick`、`confirm`、`sparkle`。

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
# 1. 校验 AI 生成的 JSON（自动检查组件名、时间连续性、帧数越界与防外链）
python scripts/validate_plan.py src/storyboard.json

# 2. 一键渲染 BT.709 成片（输出至 out/json_video.mp4）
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

## 🗺️ 持续迭代路线图（Roadmap）

本项目由作者自己在真实自媒体频道中高频实战驱动，**会持续长期迭代公开组件**：

- [x] **v1.0**：12 个零抖动核心整镜组件 + 4×8×4 正交主题引擎 + 8 个 CC0 音效 + 在线交互预览站（[jingkestudy.cn](https://jingkestudy.cn)）
- [x] **v1.1**：新增 5 套实战沉淀的竖屏高质感组件（`ViralSplitOpener`、`NotificationCascadeStack`、`LiveCodeToVideoSplit`、`UglyPPTCrashMockup`、`DirectorClapperboardFlip`），组件总数扩充至 **17 个**
- [x] **v1.2（当前版本）**：开源 **JSON 驱动全自动渲染引擎**（`JsonStoryboardRenderer` + `validate_plan.py`），零手写 CSS，让 DeepSeek / 豆包 / Cursor 填表即可稳定出片
- [ ] **v1.3**：新增原创 AI 垫底纯音乐（口播防抢词标准）试听包 + 公开组件扩充至 **22+ 个**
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
