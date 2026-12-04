#!/usr/bin/env python3
"""
Dual-Aspect Cover Generator (3:4 1080x1440 + 4:3 1440x1080) for JingkeCut v1.5.
Generates both Xiaohongshu/Douyin 3:4 and Bilibili/Landscape 4:3 covers in one command,
with built-in zero-URL / zero-off-platform-traffic validation.

Usage:
  python scripts/render_covers.py --portrait path/to/frame.jpg --line1 "一句话 AI 剪辑" --line2 "现场 3 连变特效！" --out-dir out/covers
"""
import argparse
import base64
import os
import re
import sys

URL_RE = re.compile(r"https?://|[a-z0-9\-]+\.(cn|com|io|org|net)/?", re.I)


def to_data_uri(path: str, mime: str) -> str:
    with open(path, "rb") as f:
        return f"data:{mime};base64," + base64.b64encode(f.read()).decode("ascii")


def build_html(width: int, height: int, portrait_uri: str, badge: str, line1: str, line2: str, tags: list[str], footer: str) -> str:
    is_vert = height > width
    tags_html = "".join(
        f'<span style="padding:10px 20px; border-radius:14px; background:rgba(16,185,129,0.2); '
        f'border:2px solid #34D399; color:#6EE7B7; font-size:24px; font-weight:900;">{t}</span>'
        for t in tags[:3]
    )
    if is_vert:
        body = f"""
        <div style="position:absolute; top:52px; left:48px; right:48px; z-index:20;">
          <div style="display:inline-block; padding:9px 22px; border-radius:999px; background:linear-gradient(135deg,#10B981,#0EA5E9); color:#040A12; font-size:25px; font-weight:900; margin-bottom:16px;">{badge}</div>
          <div style="font-size:96px; font-weight:900; line-height:1.08;">{line1}</div>
          <div style="font-size:82px; font-weight:900; line-height:1.12; color:#FDE047; margin-top:6px;">{line2}</div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:16px;">{tags_html}</div>
        </div>
        <div style="position:absolute; left:190px; top:480px; width:700px; height:720px; border-radius:30px; overflow:hidden; border:4px solid #10B981; box-shadow:0 26px 60px rgba(0,0,0,0.75);">
          <img src="{portrait_uri}" style="width:100%; height:100%; object-fit:cover; object-position:center 44%;" />
        </div>
        <div style="position:absolute; left:48px; right:48px; bottom:48px; padding:22px 30px; border-radius:22px; background:rgba(10,20,34,0.95); border:2px solid rgba(52,211,153,0.65); font-size:28px; font-weight:900; text-align:center;">{footer}</div>
        """
    else:
        body = f"""
        <div style="position:absolute; left:58px; top:84px; width:680px; z-index:20;">
          <div style="display:inline-block; padding:10px 24px; border-radius:999px; background:linear-gradient(135deg,#10B981,#0EA5E9); color:#040A12; font-size:26px; font-weight:900; margin-bottom:24px;">{badge}</div>
          <div style="font-size:96px; font-weight:900; line-height:1.08;">{line1}</div>
          <div style="font-size:74px; font-weight:900; line-height:1.14; color:#FDE047; margin-top:14px;">{line2}</div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:28px;">{tags_html}</div>
          <div style="margin-top:44px; padding:20px 24px; border-radius:20px; background:rgba(10,20,34,0.94); border:2px solid rgba(52,211,153,0.6); font-size:26px; font-weight:900;">{footer}</div>
        </div>
        <div style="position:absolute; right:58px; top:110px; width:560px; height:860px; border-radius:30px; overflow:hidden; border:4px solid #10B981; box-shadow:0 26px 60px rgba(0,0,0,0.75);">
          <img src="{portrait_uri}" style="width:100%; height:100%; object-fit:cover; object-position:center 44%;" />
        </div>
        """
    return f"""<!doctype html><html><head><meta charset="utf-8"/><style>
      * {{ box-sizing:border-box; margin:0; padding:0; }}
      body {{ width:{width}px; height:{height}px; overflow:hidden; position:relative;
        background:#040A12; color:#FFFFFF; font-family:'Microsoft YaHei','PingFang SC',sans-serif;
        background-image:linear-gradient(to right, rgba(16,185,129,0.11) 1px, transparent 1px),
                         linear-gradient(to bottom, rgba(56,189,248,0.11) 1px, transparent 1px);
        background-size:44px 44px; }}
    </style></head><body>{body}</body></html>"""


def main():
    parser = argparse.ArgumentParser(description="Generate matching 3:4 and 4:3 covers.")
    parser.add_argument("--portrait", required=True, help="Path to portrait JPG/PNG frame")
    parser.add_argument("--badge", default="⚡ AI 代码剪辑实拍 · Remotion")
    parser.add_argument("--line1", required=True)
    parser.add_argument("--line2", required=True)
    parser.add_argument("--tags", default="⚡ 暗黑赛博 HUD,👾 复古像素风,🌌 3D 环绕矩阵")
    parser.add_argument("--footer", default="传统 1~2 天 → Remotion + JSON 引擎几句话出片")
    parser.add_argument("--out-dir", default="out/covers")
    parser.add_argument("--channel", default="msedge", help="Playwright browser channel (msedge / chrome / empty)")
    args = parser.parse_args()

    joined = " ".join([args.badge, args.line1, args.line2, args.tags, args.footer])
    if URL_RE.search(joined):
        print("[FAIL] 封面文案禁止包含真实网址或域名，请清理后重试。")
        sys.exit(1)

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("[FAIL] 请先安装 playwright: pip install playwright")
        sys.exit(1)

    os.makedirs(args.out_dir, exist_ok=True)
    ext = os.path.splitext(args.portrait)[1].lower()
    mime = "image/png" if ext == ".png" else "image/jpeg"
    portrait_uri = to_data_uri(args.portrait, mime)
    tag_list = [t.strip() for t in args.tags.split(",") if t.strip()]

    specs = [
        ("cover-3x4.png", 1080, 1440),
        ("cover-4x3.png", 1440, 1080),
    ]
    with sync_playwright() as p:
        launch_kwargs = {"channel": args.channel} if args.channel else {}
        browser = p.chromium.launch(**launch_kwargs)
        for filename, w, h in specs:
            html = build_html(w, h, portrait_uri, args.badge, args.line1, args.line2, tag_list, args.footer)
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            page.set_content(html)
            page.wait_for_timeout(200)
            out_path = os.path.join(args.out_dir, filename)
            page.screenshot(path=out_path, type="png")
            page.close()
            print(f"[OK] Saved {out_path} ({w}x{h})")
        browser.close()


if __name__ == "__main__":
    main()
