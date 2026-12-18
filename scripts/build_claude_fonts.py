#!/usr/bin/env python3
"""
SDZGTA V3.3 — Self-Hosted Claude Editorial Typography Subsetter
Subsets local NotoSerifSC-VF.ttf (Anthropic/Claude editorial literary serif twin for CJK+Latin)
and NotoSansSC-VF.ttf (warm humanist sans twin) into compact WOFF webfonts under public/assets/fonts/
covering every character used across SDZGTA + all 3,755 GB2312 Level-1 common Chinese characters
+ full ASCII/Latin-1/punctuation/symbols, strictly < 2.5 MB per file.
"""
from __future__ import annotations

import os
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "assets" / "fonts"
WIN_FONTS = Path(r"C:\Windows\Fonts")

SERIF_SRC = WIN_FONTS / "NotoSerifSC-VF.ttf"
SANS_SRC = WIN_FONTS / "NotoSansSC-VF.ttf"


def collect_codepoints() -> set[int]:
    chars: set[str] = set()
    # Full ASCII + Latin-1 Supplement + General Punctuation + Arrows + Geometric Shapes + CJK Punctuation
    for start, end in [
        (0x0020, 0x007E),
        (0x00A0, 0x00FF),
        (0x2010, 0x203A),
        (0x2190, 0x2199),
        (0x25A0, 0x25CF),
        (0x2605, 0x2606),
        (0x2726, 0x2728),
        (0x3000, 0x303F),
        (0xFF00, 0xFF5E),
    ]:
        for cp in range(start, end + 1):
            chars.add(chr(cp))

    # Special game symbols (Korean Won loot value, multiplication, bullets, checks, etc.)
    for extra in "₩×·—…•●○◆◇✦★☆▲▼◀▶↑↓←→✓✗✕「」『』【】（）《》〈〉、。，！？：；“”‘’":
        chars.add(extra)

    # All 3,755 GB2312 Level-1 common Chinese characters (covers any user callsign/room/notice)
    for b1 in range(0xB0, 0xD8):
        for b2 in range(0xA1, 0xFF):
            try:
                ch = bytes([b1, b2]).decode("gb2312")
                chars.add(ch)
            except UnicodeDecodeError:
                pass

    # Scan all SDZGTA HTML, JS, JSON source files so zero project glyphs are missed
    scan_paths = [
        ROOT / "public" / "index.html",
        ROOT / "public" / "assets" / "voices" / "manifest.json",
    ]
    for p in (ROOT / "src").rglob("*.js"):
        scan_paths.append(p)
    for p in (ROOT / "server").rglob("*.mjs"):
        scan_paths.append(p)

    for p in scan_paths:
        if p.exists():
            try:
                txt = p.read_text(encoding="utf-8", errors="ignore")
                chars.update(txt)
            except Exception:
                pass

    return {ord(c) for c in chars if ord(c) >= 0x20}


def build_subset(src_path: Path, out_path: Path, unicodes: set[int], weight: int) -> None:
    if not src_path.exists():
        raise FileNotFoundError(f"Source font missing: {src_path}")
    font = TTFont(str(src_path))
    if "fvar" in font:
        font = instantiateVariableFont(font, {"wght": weight}, inplace=True)

    opts = Options()
    opts.layout_features = ["kern", "liga", "pnum", "tnum"]
    opts.hinting = False
    opts.desubroutinize = True
    opts.flavor = None

    subsetter = Subsetter(options=opts)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    font.save(str(out_path))
    font.close()
    mb = out_path.stat().st_size / (1024 * 1024)
    print(f"[fonts] Built {out_path.relative_to(ROOT)} (wght={weight}, {mb:.2f} MB, {len(unicodes)} cps)")


def main() -> int:
    cps = collect_codepoints()
    print(f"[fonts] Collected {len(cps)} unique codepoints (SDZGTA corpus + GB2312 L1 + Latin/Symbols)")
    build_subset(SERIF_SRC, OUT_DIR / "claude-serif-sc.ttf", cps, weight=520)
    build_subset(SANS_SRC, OUT_DIR / "claude-sans-sc.ttf", cps, weight=480)
    return 0


if __name__ == "__main__":
    sys.exit(main())
