#!/usr/bin/env python3
"""
Instant validator for DeepSeek / AI-generated storyboard.json (v1.5).
- Dynamically loads registry/components.json as the single source of truth.
- Validates component IDs, aspect compatibility, pipModes, frame timing, and zero URLs.
- Flags short-video off-platform traffic-diversion triggers (GitHub / WeChat / free-pack) to prevent throttling.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REGISTRY_PATH = os.path.join(ROOT, "registry", "components.json")

URL_RE = re.compile(r"https?://|[a-z0-9\-]+\.(cn|com|io|org|net)/?", re.I)
TRAFFIC_RE = re.compile(
    r"(github|微信|加\s*V|公众号|官网|网盘|私信领|进群|粉粉群|开源免费|免费领|打包好|免费使用)",
    re.I,
)


def load_registry():
    with open(REGISTRY_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def main():
    args = sys.argv[1:]
    strict_social = "--strict-social" in args
    positional = [a for a in args if not a.startswith("--")]
    path = positional[0] if positional else os.path.join(ROOT, "src", "storyboard.json")

    reg = load_registry()
    valid_styles = set(reg["styles"])
    valid_palettes = set(reg["palettes"])
    valid_aspects = set(reg["aspects"])
    valid_pips = set(reg["pipModes"].keys())
    valid_backdrops = {"inherit", "solid", "aroll-bokeh", "aroll-clear"}
    valid_transitions = set(reg.get("transitions", {"cut": "", "bokeh-float": "", "slide-push": ""}).keys())
    comp_map = {c["id"]: c for c in reg["components"]}

    with open(path, "r", encoding="utf-8") as f:
        raw = f.read()

    errors = []
    warnings = []

    # 1. Hard Platform Compliance: Zero real URLs anywhere in JSON
    url_hits = URL_RE.findall(raw)
    if url_hits:
        errors.append(f"[URL_FORBIDDEN] 检测到真实网址/域名片段，请全部替换为安全中文产品名: {url_hits[:3]}")

    # 2. Short-video anti-throttling check (off-platform traffic triggers)
    traffic_hits = sorted(set(m.group(0) for m in TRAFFIC_RE.finditer(raw)))
    if traffic_hits:
        msg = f"[SOCIAL_RISK] 检测到易触发抖音/小红书限流的站外引流或营销词 {traffic_hits}，建议移除（站内最多引导“评论区回复关键词”）"
        if strict_social:
            errors.append(msg)
        else:
            warnings.append(msg)

    try:
        data = json.loads(raw)
    except Exception as e:
        print(f"[FAIL] JSON 语法错误: {e}")
        sys.exit(1)

    meta = data.get("meta", {})
    if meta.get("style") not in valid_styles:
        errors.append(f"[META] 无效 style: {meta.get('style')}，可选: {sorted(valid_styles)}")
    if meta.get("palette") not in valid_palettes:
        errors.append(f"[META] 无效 palette: {meta.get('palette')}，可选: {sorted(valid_palettes)}")
    aspect = meta.get("aspect")
    if aspect not in valid_aspects:
        errors.append(f"[META] 无效 aspect: {aspect}，可选: {sorted(valid_aspects)}")
    if meta.get("backdropMode") and meta["backdropMode"] not in ("solid", "aroll-bokeh"):
        errors.append(f"[META] 无效 backdropMode: {meta['backdropMode']}，可选: ['aroll-bokeh', 'solid']")
    if meta.get("defaultTransition") and meta["defaultTransition"] not in valid_transitions:
        errors.append(f"[META] 无效 defaultTransition: {meta['defaultTransition']}，可选: {sorted(valid_transitions)}")

    shots = data.get("shots", [])
    if not shots:
        errors.append("[SHOTS] shots 不能为空")

    fps = int(meta.get("fps", 30))
    prev_end = 0.0
    circle_streak = 0
    prev_pip_side = None
    side_flips = 0
    aroll_sec = 0.0
    for i, s in enumerate(shots):
        sid = s.get("id", f"shot_{i}")
        comp = s.get("component")
        if comp != "None" and comp not in comp_map:
            errors.append(f"[{sid}] 未知组件 '{comp}'，请从 registry/components.json 的 {len(comp_map)} 个分类组件中选择（或纯口播填 'None'）")
        elif comp in comp_map:
            supported = comp_map[comp].get("supportedAspects", [])
            if aspect in valid_aspects and supported and aspect not in supported:
                warnings.append(f"[{sid}] 组件 '{comp}' 推荐画幅为 {supported}，当前项目为 {aspect}")

        if s.get("backdrop") and s["backdrop"] not in valid_backdrops:
            errors.append(f"[{sid}] 无效 backdrop '{s['backdrop']}'，可选: {sorted(valid_backdrops)}")
        if s.get("transition") and s["transition"] not in valid_transitions:
            errors.append(f"[{sid}] 无效 transition '{s['transition']}'，可选: {sorted(valid_transitions)}")

        pip = s.get("pipMode")
        if pip not in valid_pips:
            errors.append(f"[{sid}] 无效 pipMode '{pip}'，可选: {sorted(valid_pips)}")
        else:
            if pip in ("circle-left", "circle-right"):
                circle_streak += 1
                if circle_streak >= 2:
                    warnings.append(f"[{sid}] 连续使用圆形小窗 ({pip}) 容易显得呆板，建议改用 director-cam-right / director-cam-top-right / full")
            else:
                circle_streak = 0
            cur_side = "right" if pip in ("director-cam-right", "director-cam-top-right", "circle-right") else ("left" if pip in ("director-cam-left", "circle-left") else None)
            if cur_side and prev_pip_side and cur_side != prev_pip_side:
                side_flips += 1
            if cur_side:
                prev_pip_side = cur_side

        st, ed = float(s.get("startSec", -1)), float(s.get("endSec", -1))
        if ed <= st:
            errors.append(f"[{sid}] endSec({ed}) 必须大于 startSec({st})")
        if i > 0 and abs(st - prev_end) > 0.25:
            errors.append(f"[{sid}] 与上一镜时间不连续: prevEnd={prev_end}, startSec={st}")

        role = s.get("role")
        if role == "a-roll" or (role is None and (pip == "full" or comp == "None")):
            aroll_sec += max(0.0, ed - st)

        shot_frames = max(1, int(round((ed - st) * fps)))
        props = s.get("props") or {}
        for k, v in props.items():
            if k.endswith("Frame") and isinstance(v, (int, float)) and v >= shot_frames:
                errors.append(f"[{sid}] props.{k}={v} 超过本镜总帧数 {shot_frames}（请填帧数而非毫秒，建议填 {max(10, shot_frames // 3)}）")
        prev_end = ed

    aroll_pct = (aroll_sec / prev_end * 100.0) if prev_end > 0 else 0.0
    avg_shot = (prev_end / len(shots)) if shots else 0.0
    pacing_cfg = meta.get("pacingTarget") or {}
    if "minArollPct" in pacing_cfg and aroll_pct < float(pacing_cfg["minArollPct"]):
        warnings.append(f"[PACING] 当前 A-Roll 占比 {aroll_pct:.1f}% 低于你设定的 minArollPct={pacing_cfg['minArollPct']}%")
    if "maxAvgShotSec" in pacing_cfg and avg_shot > float(pacing_cfg["maxAvgShotSec"]):
        warnings.append(f"[PACING] 平均每镜 {avg_shot:.1f}s 长于你设定的 maxAvgShotSec={pacing_cfg['maxAvgShotSec']}s")

    if side_flips >= 2:
        warnings.append(f"[PIP_PINGPONG] 检测到人物小窗左右来回跳动 {side_flips} 次！建议全片锁定单侧（如全程 director-cam-right / director-cam-top-right），仅在需要呼吸感时切回 full")
    for w in warnings:
        print("  [WARN]", w)

    if errors:
        print("[FAIL] storyboard.json 未通过校验，请修正以下问题后再渲染：")
        for err in errors:
            print("  -", err)
        sys.exit(1)

    print(
        f"[PASS] storyboard.json 校验通过！共 {len(shots)} 镜 ({prev_end:.2f}s，均镜 {avg_shot:.1f}s，A-Roll {aroll_pct:.0f}%)，"
        f"匹配 {len(comp_map)} 组件分类注册表，主题 {meta['style']} / {meta['palette']} / {aspect}，0 违禁链接。"
    )


if __name__ == "__main__":
    main()
