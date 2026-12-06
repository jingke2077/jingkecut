# 🤖 JingkeCut AI Agent 分镜与组件匹配指南（v2.0）

> 把这份指南连同 `registry/components.json` 一起喂给 **DeepSeek / Cursor / Claude / Trae**，即可让 AI 精准匹配全部 **37 个零抖动组件**、杜绝头像左右乱跳、消除 40 秒惨白单调感，稳定产出 **85 分** 高清晰口播视频。

---

## 一、AI 两步精准选组件路由（先选大类，再选组件）

拿到口播字幕 `SRT` 后，**严禁在 33 个组件里盲猜**，请严格按以下 **6 大语义分类**做两步路由：

| 大类 ID | 中文分类 | 适用口播意图 / 关键词 | 包含组件（详见 `registry/components.json`） |
|---|---|---|---|
| `hook_hero` | **01 · 开场钩子 & 视觉奇观** | 前 3 秒吸睛、痛点反转、发光拉尺对比、暗黑赛博、像素游戏、真 3D 环绕 | `ViralSplitOpener` · `PainStrikeCard` · `UglyPPTCrashMockup` · `CyberHudOverlay` · `PixelAdventureStage` · `Orbit3DMatrix` · **`FullBleedRulerWipe`（v2.0）** |
| `compare_process` | **02 · 对比 PK & 流程拆解** | 以前 vs 现在、逐条巨型特写、文件抛落蜕变、双废片打回、工作流拆解 | `CompareVersusCards` · `FlowchartPipeline` · `StepDeckGrid` · `MatrixQuadrant2x2` · `TimelineMilestone` · `DirectorClapperboardFlip` · **`SculpturalHeroRelay`（v2.0）** · **`BezierDropShockwave`（v2.0）** · **`DualUncroppedDraftCritique`（v2.0）** |
| `data_metrics` | **03 · 数据图表 & 核心指标** | 增长曲线、耗时柱状对比、KPI 大数字、环形占比、扩容、测评打分 | `AnimatedLineChart` · `BarRaceCompare` · `KpiCounterRoll` · `DonutShareChart` · `StorageProgressCard` · `ScorecardRating` |
| `editorial_story` | **04 · 观点金句 & 互动叙事** | 干货划重点、名人金句、AI 对话指令、评论刷屏、投票互动、像素对话框 | `ParagraphHighlightCard` · `QuoteSpotlightCard` · `ChatAIFlowCard` · `NotificationCascadeStack` · `PollQuestionCard` · `PixelRpgDialog` |
| `code_device` | **05 · 代码终端 & 真机演示** | 敲命令运行、Git Diff、代码实时变视频、Mac 桌面、iPhone 真机 | `TerminalRunCard` · `CodeDiffViewer` · `LiveCodeToVideoSplit` · `MacStudioFrame` · `PhoneMockupShowcase` |
| `summary_cta` | **06 · 架构汇总 & 结尾收口** | 便当盒总览、多轨时间轴、公式汇总 `A+B=C`、三步站内互动 | `BentoFocusGrid` · `NleTimelineCard` · `FormulaSynthesisBar` · `ActionChecklistCTA` |

> ✅ 完整 `whenToUse` 触发词、`supportedAspects` 适配画幅与 `exampleProps` 模板全部位于 **`registry/components.json`**（唯一真源）。

---

## 二、v2.0 质感拉升 5 条默认铁律（告别 60 分“PPT 感”）

1. **单侧锚定防头像乱跳（最重要！）**：
   - 全片人物小窗**默认锁定在同一侧（强烈推荐 `director-cam-right` 与 `director-cam-top-right` 上下平滑切换）**，**严禁 `director-cam-left` ⇄ `director-cam-right` 左右乒乓来回跳**！
   - 每隔 `20~25 秒`（或核心金句/转折处）果断插 1 镜 `pipMode: "full"` + `component: "None"` 全屏口播呼吸镜，打破单调。
2. **前 3 秒必须有强视觉钩子**：开场前 3 秒不要干讲，配合 `ViralSplitOpener` / `PainStrikeCard` 或顶部 `eyebrow + heading` 直接抛痛点与悬念。
3. **善用 `tone: "dark"` 光暗节奏交替**：不要 50 秒从头到尾全是苍白浅底！核心痛点、数据高光或转折镜加上 `tone: "dark"` 切入深炭黑底（`#0D0E12`），或全局开启 `backdropMode: "aroll-bokeh"`（实拍景深融底）。
4. **产品/网页演示禁止整页蚂蚁字**：使用 `MacStudioFrame` 展示网页或软件截图时，务必传入 `mediaSrc` + `zoom: 1.45~1.75` + `focusX/focusY` 对准当前讲解的局部区域，让手机观众一眼看清内容。
5. **给关键字幕加 `emphasis` 重点词高亮**：在 `subtitles[]` 中为每条核心句填上 `"emphasis": "关键词"`（可选 `"tone": "accent" | "gold" | "emerald"`），引擎会自动放大弹出 2.5D 重点胶囊。

---

## 三、全参数化 A/B Roll 景深融底与镜间衔接（按口播内容自由调参）

所有底图与镜间衔接均可在 `meta`（全局默认）或单镜 `shots[i]`（单镜覆写）中用参数自由组合，**绝不写死**：

- **底幕模式（`meta.backdropMode` / `shot.backdrop`）**：
  - `aroll-bokeh`（推荐默认）：底层真人实拍不断流，切进 B-roll 时自动按 `bokehBlurPx`（默认 `24`）平滑虚化，切回 A-roll 时丝滑回焦清晰，彻底消灭 PPT 切页感；
  - `solid`：纯主题色/网格画布（配合 `shot.tone: "dark" | "light"` 做亮暗交替，适合赛博 HUD、像素游戏、3D 空间等强风格镜）；
  - `aroll-clear`：单镜保持 0px 清晰实拍，配合 `component: "None"` 给观众口播呼吸感。
- **镜间衔接（`meta.defaultTransition` / `shot.transition`）**：
  - `bokeh-float`（景深浮出交叠，最配口播 ⇄ 悬浮卡片）
  - `slide-push`（双镜物理推拉交叠）
  - `cut`（干脆硬切）
- **浮动章节锚点（`shot.chapterPill`）**：如 `"01 节奏"`，只在切大章节时配置即可。

---

## 四、灵动人物出镜（`pipMode` 选配建议）

**核心原则：单侧稳态锚定 + 全屏景别呼吸，严禁左右乒乓乱跳！**
- **`full`**：前 3 秒钩子 / 每 20~25 秒观点转折与金句全屏近景；
- **`director-cam-right`（推荐默认）**：右下角 `236×310` 2.5D 圆角竖窗导演监视器，完整保留肩部与手势；
- **`director-cam-top-right`（v2.0 新增）**：右上角导演监视器，与右下角同侧平滑上下换位，绝不跨屏乱跳；
- **`center-stage`**：居中主舞台，完美配合 `CyberHudOverlay` / `PixelAdventureStage` / `Orbit3DMatrix`；
- **`split-bottom` / `top-portrait`**：上下分屏共生（作短节拍点缀，不建议连续 > 15 秒锁死）；
- **`circle-right` / `circle-left`**：仅作克制点缀，单支视频最多出现 1 处。

---

## 五、工程防错与防限流 4 条铁律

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
