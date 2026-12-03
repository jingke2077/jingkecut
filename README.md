# JingkeCut (`jingke2077/jingkecut`)

> 零抖动、可热换肤的 Remotion 动效组件库 —— **4 套视觉风格 × 8 套热插拔主色组 × 4 种标准画幅 × 12 个即插即用整镜组件**。
>
> 🌐 **在线组件预览与调参台**：[https://jingkestudy.cn](https://jingkestudy.cn) ｜ 📘 **句趣英语系统**：[https://english.jingkestudy.cn](https://english.jingkestudy.cn)

[![License: MIT](https://img.shields.io/badge/License-MIT-indigo.svg)](LICENSE)

## ✨ 核心特性

- **三维正交主题引擎（`src/lib/themes.ts`）**：一行 `composeTheme(styleId, paletteId, aspectId)` 自由组合：
  - **4 套视觉骨架**：`25d-product`（2.5D 物理厚边）、`flat-editorial`（极简扁平瑞士网格）、`cartoon-playful`（轻卡通粗描边硬投影）、`ai-cyber`（AI 科技极夜玻璃）
  - **8 套热插拔主色组**：`indigo-coral`、`crimson-gold`（中国红+琥珀金）、`klein-red`、`emerald-amber`、`mango-sky`、`cyber-cyan`、`amber-obsidian`、`rose-violet`
  - **4 种画幅安全区**：`4:3 (1440×1080)`、`16:9 (1920×1080)`、`3:4 (1080×1440)`、`9:16 (1080×1920)`
- **彻底零抖动渲染**：所有 `spring()` 动效在落位后自动锁死整数坐标并清除多余 `transform`，杜绝 Chromium 字体子像素抖动。
- **12 个高频整镜组件（`src/components/`）**：
  1. `PainStrikeCard` — 痛点反转卡（内置 4 种 `variant`：`strike` / `flip3d` / `stamp` / `slide-curtain`）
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
- **可视化在线预览与调参台（`docs/index.html`）**：支持直接部署到 GitHub Pages / Vercel，在线预览 12 个实时循环 GIF 与试玩 4 种反转参数。

---

## 🚀 30 秒本地启动

```bash
git clone https://github.com/jingke2077/jingkecut.git
cd jingkecut
npm install
npm run studio
```

导出 BT.709 锐利演示视频：
```bash
npm run render:demo
```

### 一行切换风格与主色示例

```tsx
import { composeTheme } from './lib/themes';
import { PainStrikeCard } from './components';

// 例：使用 2.5D 风格 + 中国红主色 + 9:16 竖屏安全区
const theme = composeTheme('25d-product', 'crimson-gold', '9:16');

export const MyScene = () => (
  <PainStrikeCard
    variant="flip3d"
    painTitle="手动剪辑太耗时"
    painSub="改一次需求就要重拉关键帧"
    solutionText="组件化 + 主题引擎一键出片"
    theme={theme}
  />
);
```

---

## 🌐 部署在线预览页

仓库 `docs/` 目录即为纯静态预览站，在 GitHub 仓库设置中开启 **Settings → Pages → Deploy from branch (`main` / `/docs`)** 即可免费拥有在线组件预览与调参官网。

---

## 🎓 关于作者 · 课程 / 专属会员 / 代剪辑

我是 **荆轲2077（微信：荆轲与喵）**，独立开发者、「句趣 JUKU」英语学习系统作者、AI 全自动视频剪辑工作流创作者。

本仓库以 MIT 协议**永久免费开源** 12 个 Remotion 组件、4×8×4 主题引擎、8 个 CC0 交互音效及在线调参预览站。
如果你需要 **jingke2077 每期自用的整条 AI 全自动出片生产线**（含私有审美导演 Skill、75 首 BGM + 200+ 音效母带库、自动质检门禁、高清滑屏录屏、双封面生成、每期真实工程源码，以及视频课 / 专属会员 / 高客单代剪辑服务），欢迎扫码添加微信（备注：**开源交流 / 课程 / 专属会员 / 代剪辑**）：

<p align="left">
  <img src="docs/assets/wechat_qr.jpg" width="220" alt="微信二维码：荆轲与喵" />
</p>

## 📄 License

[MIT](LICENSE) © jingke2077
