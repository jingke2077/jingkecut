#!/usr/bin/env python3
"""Import any .srt subtitle file (e.g. from CapCut/Jianying) directly into src/storyboard.json."""
import json
import os
import re
import sys

TIME_RE = re.compile(r"(\d{2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[,.](\d{3})")

def to_sec(h, m, s, ms):
    return round(int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0, 3)

def parse_srt(path):
    with open(path, "r", encoding="utf-8-sig") as f:
        blocks = re.split(r"\r?\n\s*\r?\n", f.read().strip())
    cues = []
    for b in blocks:
        lines = [ln.strip() for ln in b.splitlines() if ln.strip()]
        if len(lines) < 2:
            continue
        m = TIME_RE.search(lines[1] if len(lines) >= 2 else lines[0])
        if not m:
            continue
        st = to_sec(*m.groups()[:4])
        ed = to_sec(*m.groups()[4:])
        text = " ".join(lines[2:]).strip()
        if not text:
            continue
        # Merge lone closing punctuation into previous cue cleanly
        if text in {"”", "。", "！", "？", ".", ",", "，"} and cues:
            cues[-1]["text"] += text
            cues[-1]["endSec"] = max(cues[-1]["endSec"], ed)
            continue
        cues.append({"startSec": st, "endSec": ed, "text": text})
    return cues

def main():
    if len(sys.argv) < 2:
        print("用法: python scripts/import_srt.py <字幕文件.srt> [src/storyboard.json]")
        sys.exit(1)
    srt_path = sys.argv[1]
    json_path = sys.argv[2] if len(sys.argv) > 2 else "src/storyboard.json"
    cues = parse_srt(srt_path)
    if not cues:
        print(f"[FAIL] 未从 {srt_path} 解析出有效字幕。")
        sys.exit(1)
    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    data["subtitles"] = cues
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"[PASS] 已导入 {len(cues)} 条字幕（总时长 {cues[-1]['endSec']:.2f}s）到 {json_path}！")

if __name__ == "__main__":
    main()
