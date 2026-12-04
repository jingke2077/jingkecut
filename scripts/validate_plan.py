#!/usr/bin/env python3
"""Instant validator for DeepSeek / AI-generated storyboard.json."""
import json
import re
import sys

VALID_STYLES = {
    "25d-product", "flat-editorial", "cartoon-playful", "ai-cyber",
    "pixel-retro", "notion-paper", "apple-keynote", "glass-os",
}
VALID_PALETTES = {
    "indigo-coral", "crimson-gold", "klein-red", "emerald-amber",
    "mango-sky", "cyber-cyan", "amber-obsidian", "rose-violet",
}
VALID_ASPECTS = {"4:3", "16:9", "3:4", "9:16"}
VALID_PIPS = {"full", "split-bottom", "circle-right", "circle-left", "top-portrait", "hidden"}
VALID_COMPONENTS = {
    "ViralSplitOpener", "NotificationCascadeStack", "LiveCodeToVideoSplit",
    "UglyPPTCrashMockup", "DirectorClapperboardFlip", "PainStrikeCard",
    "CompareVersusCards", "FlowchartPipeline", "StepDeckGrid",
    "StorageProgressCard", "NleTimelineCard", "FormulaSynthesisBar",
    "ActionChecklistCTA", "TerminalRunCard", "BentoFocusGrid",
    "ParagraphHighlightCard", "ChatAIFlowCard",
    "AnimatedLineChart", "BarRaceCompare", "KpiCounterRoll", "DonutShareChart",
    "MacStudioFrame", "PhoneMockupShowcase",
    "MatrixQuadrant2x2", "TimelineMilestone", "QuoteSpotlightCard",
    "ScorecardRating", "PollQuestionCard", "CodeDiffViewer", "PixelRpgDialog",
}
URL_RE = re.compile(r"https?://|[a-z0-9\-]+\.(cn|com|io|org|net)/?", re.I)

def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "src/storyboard.json"
    with open(path, "r", encoding="utf-8") as f:
        raw = f.read()
    errors = []

    # 1. Hard Platform Compliance: No real URLs anywhere in JSON!
    url_hits = URL_RE.findall(raw)
    if url_hits:
        errors.append(f"[URL_FORBIDDEN] 检测到真实网址/域名片段，请全部替换为安全中文产品名: {url_hits[:3]}")

    try:
        data = json.loads(raw)
    except Exception as e:
        print(f"[FAIL] JSON 语法错误: {e}")
        sys.exit(1)

    meta = data.get("meta", {})
    if meta.get("style") not in VALID_STYLES:
        errors.append(f"[META] 无效 style: {meta.get('style')}，可选: {sorted(VALID_STYLES)}")
    if meta.get("palette") not in VALID_PALETTES:
        errors.append(f"[META] 无效 palette: {meta.get('palette')}，可选: {sorted(VALID_PALETTES)}")
    if meta.get("aspect") not in VALID_ASPECTS:
        errors.append(f"[META] 无效 aspect: {meta.get('aspect')}，可选: {sorted(VALID_ASPECTS)}")

    shots = data.get("shots", [])
    if not shots:
        errors.append("[SHOTS] shots 不能为空")

    fps = int(meta.get("fps", 30))
    prev_end = 0.0
    for i, s in enumerate(shots):
        sid = s.get("id", f"shot_{i}")
        comp = s.get("component")
        if comp not in VALID_COMPONENTS:
            errors.append(f"[{sid}] 未知组件 '{comp}'，必须从 17 个注册组件中选择")
        if s.get("pipMode") not in VALID_PIPS:
            errors.append(f"[{sid}] 无效 pipMode '{s.get('pipMode')}'")
        st, ed = float(s.get("startSec", -1)), float(s.get("endSec", -1))
        if ed <= st:
            errors.append(f"[{sid}] endSec({ed}) 必须大于 startSec({st})")
        if i > 0 and abs(st - prev_end) > 0.25:
            errors.append(f"[{sid}] 与上一镜时间不连续: prevEnd={prev_end}, startSec={st}")
        shot_frames = max(1, int(round((ed - st) * fps)))
        props = s.get("props") or {}
        for k, v in props.items():
            if k.endswith("Frame") and isinstance(v, (int, float)) and v >= shot_frames:
                errors.append(f"[{sid}] props.{k}={v} 超过本镜总帧数 {shot_frames}（请填帧数而非毫秒，建议填 {max(10, shot_frames // 3)}）")
        prev_end = ed

    if errors:
        print("[FAIL] storyboard.json 未通过校验，请修正以下问题后再渲染：")
        for err in errors:
            print("  -", err)
        sys.exit(1)
    print(f"[PASS] storyboard.json 校验通过！共 {len(shots)} 镜，总时长 {prev_end:.2f}s，主题 {meta['style']} / {meta['palette']} / {meta['aspect']}，0 违禁链接。")

if __name__ == "__main__":
    main()
