# 🤖 JingkeCut AI Agent 分镜与组件匹配指南（v1.5）

> 把这份指南连同 `registry/components.json` 一起喂给 **DeepSeek / Cursor / Claude / Trae**，即可让 AI 精准匹配全部 **33 个零抖动组件**、避免乱用圆形头像和触发平台限流。

---

## 一、AI 两步精准选组件路由（先选大类，再选组件）

拿到口播字幕 `SRT` 后，**严禁在 33 个组件里盲猜**，请严格按以下 **6 大语义分类**做两步路由：

| 大类 ID | 中文分类 | 适用口播意图 / 关键词 | 包含组件（详见 `registry/components.json`） |
|---|---|---|---|
| `hook_hero` | **01 · 开场钩子 & 视觉奇观** | 前 3 秒吸睛、痛点反转、暗黑赛博、像素游戏、真 3D 环绕 | `ViralSplitOpener` · `PainStrikeCard` · `UglyPPTCrashMockup` · `CyberHudOverlay` · `PixelAdventureStage` · `Orbit3DMatrix` |
| `compare_process` | **02 · 对比 PK & 流程拆解** | 以前 vs 现在、PK、工作流三步走、多步骤网格、四象限、演进史 | `CompareVersusCards` · `FlowchartPipeline` · `StepDeckGrid` · `MatrixQuadrant2x2` · `TimelineMilestone` · `DirectorClapperboardFlip` |
| `data_metrics` | **03 · 数据图表 & 核心指标** | 增长曲线、耗时柱状对比、KPI 大数字、环形占比、扩容、测评打分 | `AnimatedLineChart` · `BarRaceCompare` · `KpiCounterRoll` · `DonutShareChart` · `StorageProgressCard` · `ScorecardRating` |
| `editorial_story` | **04 · 观点金句 & 互动叙事** | 干货划重点、名人金句、AI 对话指令、评论刷屏、投票互动、像素对话框 | `ParagraphHighlightCard` · `QuoteSpotlightCard` · `ChatAIFlowCard` · `NotificationCascadeStack` · `PollQuestionCard` · `PixelRpgDialog` |
| `code_device` | **05 · 代码终端 & 真机演示** | 敲命令运行、Git Diff、代码实时变视频、Mac 桌面、iPhone 真机 | `TerminalRunCard` · `CodeDiffViewer` · `LiveCodeToVideoSplit` · `MacStudioFrame` · `PhoneMockupShowcase` |
| `summary_cta` | **06 · 架构汇总 & 结尾收口** | 便当盒总览、多轨时间轴、公式汇总 `A+B=C`、三步站内互动 | `BentoFocusGrid` · `NleTimelineCard` · `FormulaSynthesisBar` · `ActionChecklistCTA` |

> ✅ 完整 `whenToUse` 触发词、`supportedAspects` 适配画幅与 `exampleProps` 模板全部位于 **`registry/components.json`**（唯一真源）。

---

## 二、灵动人物出镜（`pipMode` 选配建议）

严禁全程只用 `circle-left` ⇄ `circle-right` 呆板横移！推荐按镜头情绪组合使用：
- **`full`**：前 3 秒钩子 / 强情绪金句全屏近景；
- **`center-stage`**：居中主舞台，完美配合 `CyberHudOverlay` / `PixelAdventureStage` / `Orbit3DMatrix`；
- **`director-cam-right` / `director-cam-left`（推荐默认）**：`236×310` 圆角竖窗导演监视器（带 `● CAM-01` 标识），完整保留肩部与手势；
- **`split-bottom` / `top-portrait`**：上下分屏共生；
- **`circle-right` / `circle-left`**：仅作克制点缀，单支视频最多出现 1 处。

---

## 三、工程防错与防限流 4 条铁律

1. **React Hook 安全**：自定义组件时，必须把 `useCurrentFrame()` / `useVideoConfig()` 写在任何 `if (...) return null` 之前，杜绝 React Hook Error #310。
2. **渲染前必跑校验器**：
   ```bash
   python scripts/validate_plan.py src/storyboard.json --strict-social
   ```
   自动核验组件名、画幅兼容性、帧数范围、**0 真实网址** 以及 **抖音/小红书防限流词检测**（严禁在正片与封面上出现域名、`GitHub`、`微信`、`加V`、`网盘`、`免费领`、`进群` 等站外导流词；结尾最多引导站内“评论区回复关键词”）。
3. **BT.709 锐利低内存稳态导出**（防 Windows 渲染 OOM & 防止白底发灰）：
   ```bash
   npx remotion render src/index.tsx JSON-VIDEO out/raw.mp4 --image-format=png --pixel-format=yuv420p --crf=15 --color-space=bt709 --concurrency=2 --offthreadvideo-cache-size-in-bytes=268435456
   ```
4. **一键生成 `3:4` + `4:3` 双封面**：
   ```bash
   python scripts/render_covers.py --portrait portrait.jpg --line1 "一句话 AI 剪辑" --line2 "现场 3 连变特效！"
   ```
