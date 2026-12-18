#!/usr/bin/env python3
"""
SDZGTA V3.4 — Deterministic Halo-Free Alpha Matting Pipeline for Nano Banana Freeform UI Art
Converts raw Nano Banana #FFFFFF-background illustrations under docs/ui_sources/ into crisp,
zero-halo, premultiplied-alpha WebP UI art plates under public/assets/ui/:
  1. docs/ui_sources/nanobanana_campus_crest.jpg -> public/assets/ui/ui_campus_crest.webp (600x240)
     Uses true white-paper pigment unmixing so pure white paper becomes 100% transparent glass
     while preserving every architectural ink stroke, lantern red, and soft watercolor wash.
  2. docs/ui_sources/nanobanana_voice_wheel.jpg  -> public/assets/ui/ui_voice_wheel.webp  (560x560)
     Flood-fills & color-decontaminates pure white outside and inside the astrolabe ring (zero
     white fringe!), keeping the dark-glass sectors calm and translucent (~0.88 alpha) and the
     ornate antique-brass filigree 100% opaque.
  3. docs/ui_sources/nanobanana_radar_bezel.jpg  -> public/assets/ui/ui_radar_polaroid.webp (400x400)
     (If present; otherwise keeps or matches the ornate antique-brass bezel cleanly)
     Centers & scales so inner circular aperture is exact r = 146px (73% diameter) matching CSS
     .radar-viewport, decontaminates outer white halo, and stamps crisp Claude Serif 北/东/南/西.
"""
from __future__ import annotations

import math
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "docs" / "ui_sources"
OUT_DIR = ROOT / "public" / "assets" / "ui"
_BUNDLED_SERIF = ROOT / "public" / "assets" / "fonts" / "claude-serif-sc.ttf"
SERIF_FONT = _BUNDLED_SERIF if _BUNDLED_SERIF.exists() else Path(r"C:\Windows\Fonts\NotoSerifSC-VF.ttf")


def save_premult_webp(rgba: np.ndarray, out_w: int, out_h: int, out_path: Path) -> np.ndarray:
    """Premultiplied-alpha LANCZOS/AREA resize + crisp WebP export."""
    f = rgba.astype(np.float32)
    a = f[:, :, 3:4] / 255.0
    premult = np.concatenate([f[:, :, :3] * a, f[:, :, 3:4]], axis=2)
    interp = cv2.INTER_AREA if (out_w < rgba.shape[1] or out_h < rgba.shape[0]) else cv2.INTER_CUBIC
    down = cv2.resize(premult, (out_w, out_h), interpolation=interp)
    da = np.clip(down[:, :, 3:4], 0.0, 255.0)
    safe = np.maximum(da / 255.0, 1e-5)
    unmult = np.where(da > 1.0, np.clip(down[:, :, :3] / safe, 0.0, 255.0), 0.0)
    final_u8 = np.concatenate([unmult, da], axis=2).astype(np.uint8)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(final_u8, mode="RGBA").save(out_path, format="WEBP", quality=94, method=6)
    kb = out_path.stat().st_size / 1024.0
    print(f"  [OK] {out_path.name:24s} | {out_w:4d}x{out_h:4d} | {kb:6.1f} KB")
    return final_u8


def process_campus_crest(src_path: Path) -> np.ndarray:
    bgr = cv2.imread(str(src_path), cv2.IMREAD_COLOR)
    if bgr is None:
        raise FileNotFoundError(src_path)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)
    # Estimate true white paper tone from corners
    bg = np.median(
        np.concatenate([rgb[:24, :24].reshape(-1, 3), rgb[:24, -24:].reshape(-1, 3), rgb[-24:, :24].reshape(-1, 3)], axis=0),
        axis=0,
    )

    # Tight content crop with gentle breathing padding
    diff_max = np.max(np.clip(bg[None, None, :] - rgb, 0.0, 255.0), axis=2)
    ys, xs = np.where(diff_max > 14.0)
    pad = 22
    x0 = max(0, int(xs.min()) - pad)
    y0 = max(0, int(ys.min()) - pad)
    x1 = min(rgb.shape[1], int(xs.max()) + pad)
    y1 = min(rgb.shape[0], int(ys.max()) + pad)
    crop = rgb[y0:y1, x0:x1]

    # True white-paper pigment unmixing (color-to-alpha against pure white paper):
    # Every pure-white pixel becomes alpha=0; watercolor washes become smoothly translucent;
    # dark ink strokes & warm stone tones recover their pure un-diluted pigment color!
    d_max = np.max(np.clip(bg[None, None, :] - crop, 0.0, 255.0), axis=2) / 255.0
    # Smooth noise floor cut (<0.032 -> 0) and gentle pigment opacity curve for rich legibility on warm parchment
    a_pigment = np.clip((d_max - 0.028) / 0.24, 0.0, 1.0)
    a_pigment = np.power(a_pigment, 0.88)

    # Preserve solid warm stone/roof interior opacity so the gate structure reads solidly over parchment
    ch, cw = crop.shape[:2]
    is_bg = (d_max < 0.032).astype(np.uint8)
    # Connected exterior white region via flood fill from all 4 corners
    flood = is_bg.copy()
    ff_mask = np.zeros((ch + 2, cw + 2), dtype=np.uint8)
    for sx, sy in [(0, 0), (cw - 1, 0), (0, ch - 1), (cw - 1, ch - 1)]:
        if flood[sy, sx] == 1:
            cv2.floodFill(flood, ff_mask, (sx, sy), 2)
    exterior = (flood == 2)
    interior_fill = (~exterior).astype(np.float32)
    interior_soft = cv2.GaussianBlur(interior_fill, (0, 0), sigmaX=1.6)

    # Blend interior fill slightly (0.48 floor inside closed masonry walls) + pigment alpha everywhere
    alpha = np.where(exterior, a_pigment, np.maximum(a_pigment, interior_soft * 0.72))
    # Soft vignette fade on outer 10px edge so zero seam ever shows
    yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
    edge_d = np.minimum(np.minimum(xx, cw - 1 - xx), np.minimum(yy, ch - 1 - yy))
    alpha *= np.clip(edge_d / 12.0, 0.0, 1.0)

    # Unmix white paper contribution: C_raw = a * C_fg + (1 - a) * bg  =>  C_fg = (C_raw - (1 - a)*bg) / a
    a3 = np.maximum(alpha[:, :, None], 1e-3)
    fg = np.clip((crop - bg[None, None, :] * (1.0 - alpha[:, :, None])) / a3, 0.0, 255.0)
    # Gently deepen warm ink contrast by 6% so architectural pen strokes pop on cream parchment
    fg = np.clip(fg * 0.96, 0.0, 255.0)

    rgba = np.concatenate([fg, (alpha * 255.0)[:, :, None]], axis=2).astype(np.uint8)
    # Fit cleanly inside 620x250 preserving exact natural aspect ratio
    scale = min(620.0 / cw, 250.0 / ch)
    tw, th = max(16, int(round(cw * scale))), max(16, int(round(ch * scale)))
    return save_premult_webp(rgba, tw, th, OUT_DIR / "ui_campus_crest.webp")


def process_ring_plate(
    src_path: Path,
    out_path: Path,
    out_size: int,
    target_inner_frac: float | None = None,
    target_outer_frac: float = 0.94,
    dark_glass_alpha: float = 0.88,
    stamp_cardinals: bool = False,
) -> np.ndarray:
    bgr = cv2.imread(str(src_path), cv2.IMREAD_COLOR)
    if bgr is None:
        raise FileNotFoundError(src_path)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)
    h, w = rgb.shape[:2]
    bg = np.median(
        np.concatenate([rgb[:20, :20].reshape(-1, 3), rgb[:20, -20:].reshape(-1, 3)], axis=0),
        axis=0,
    )

    # Locate exact ring center and radii via non-white pixel mask
    diff = np.max(np.clip(bg[None, None, :] - rgb, 0.0, 255.0), axis=2)
    fg_mask = (diff > 22.0).astype(np.uint8)
    ys, xs = np.where(fg_mask > 0)
    cx = 0.5 * (float(xs.min()) + float(xs.max()))
    cy = 0.5 * (float(ys.min()) + float(ys.max()))
    outer_r = 0.25 * ((xs.max() - xs.min()) + (ys.max() - ys.min()))

    # Measure inner circular hole radius along 8 rays from (cx, cy)
    inner_rs = []
    for deg in range(0, 360, 45):
        rad = math.radians(deg)
        for r in range(8, int(outer_r * 0.92)):
            px = int(round(cx + math.cos(rad) * r))
            py = int(round(cy + math.sin(rad) * r))
            if 0 <= px < w and 0 <= py < h and diff[py, px] > 28.0:
                inner_rs.append(float(r))
                break
    inner_r = float(np.median(inner_rs)) if inner_rs else outer_r * 0.31

    # Flood-fill pure white background from BOTH corners AND center hole (cx, cy)
    white_mask = (diff < 26.0).astype(np.uint8)
    ff = white_mask.copy()
    mask_pad = np.zeros((h + 2, w + 2), dtype=np.uint8)
    seeds = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (int(round(cx)), int(round(cy)))]
    for sx, sy in seeds:
        if 0 <= sx < w and 0 <= sy < h and ff[sy, sx] == 1:
            cv2.floodFill(ff, mask_pad, (sx, sy), 2)
    bg_region = (ff == 2)

    # Signed-distance smooth anti-aliased edge + hard halo decontamination!
    fg_bin = (~bg_region).astype(np.uint8)
    dist_in = cv2.distanceTransform(fg_bin, cv2.DIST_L2, 5)
    dist_out = cv2.distanceTransform((1 - fg_bin).astype(np.uint8), cv2.DIST_L2, 5)
    # Tight 2px AA transition biased 0.8px inward to cleanly strip JPG white halo fringe
    alpha = np.clip((dist_in - 0.65) / 1.85, 0.0, 1.0)

    # Color-decontaminate boundary ring (dist_in < 5px) against white bg so ZERO light fringe shows on dark scenes
    edge_band = (dist_in > 0.0) & (dist_in < 5.0)
    rgb_clean = rgb.copy()
    if np.any(edge_band):
        # Pull edge RGB toward nearby interior solid pixel color using mild morphological erosion
        eroded = cv2.erode(rgb.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))).astype(np.float32)
        t_edge = np.clip((4.5 - dist_in) / 4.5, 0.0, 1.0)[:, :, None]
        # Only darken edge pixels that are brighter than their inward neighbor (white halo pixels)
        brighter = (rgb > eroded + 6.0).astype(np.float32)
        rgb_clean = rgb * (1.0 - t_edge * brighter) + eroded * (t_edge * brighter)

    # Give dark smoked-obsidian glass sectors gentle translucency while keeping antique-brass 100% opaque
    sat = (np.max(rgb_clean, axis=2) - np.min(rgb_clean, axis=2)) / np.maximum(np.max(rgb_clean, axis=2), 1.0)
    lum = np.mean(rgb_clean, axis=2)
    is_dark_glass = (lum < 78.0) & (sat < 0.24) & (dist_in > 6.0)
    alpha = np.where(is_dark_glass, alpha * dark_glass_alpha, alpha)

    rgba_full = np.concatenate([np.clip(rgb_clean, 0, 255), np.clip(alpha * 255.0, 0, 255)[:, :, None]], axis=2).astype(np.uint8)

    # Scale & center cleanly into a square studio canvas (2x output size)
    S = out_size * 2
    if target_inner_frac is not None:
        scale = (S * 0.5 * target_inner_frac) / max(1.0, inner_r)
    else:
        scale = (S * 0.5 * target_outer_frac) / max(1.0, outer_r)

    M = np.array(
        [
            [scale, 0.0, S * 0.5 - cx * scale],
            [0.0, scale, S * 0.5 - cy * scale],
        ],
        dtype=np.float32,
    )
    warped = cv2.warpAffine(rgba_full, M, (S, S), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))

    # For radar bezel: enforce exact crisp circular aperture at target_inner_frac so CSS .radar-viewport aligns 100%
    if target_inner_frac is not None:
        yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
        rr = np.hypot(xx - S * 0.5, yy - S * 0.5)
        hole_r = S * 0.5 * target_inner_frac
        hole_fade = np.clip((rr - (hole_r - 1.5)) / 2.5, 0.0, 1.0)
        warped[:, :, 3] = np.round(warped[:, :, 3].astype(np.float32) * hole_fade).astype(np.uint8)

    if stamp_cardinals:
        pil = Image.fromarray(warped, mode="RGBA")
        dr = ImageDraw.Draw(pil)
        f_card = ImageFont.truetype(str(SERIF_FONT), int(S * 0.036))
        try:
            f_card.set_variation_by_axes([750])
        except Exception:
            pass
        mid_r = S * 0.5 * ((target_inner_frac or 0.73) + 0.94) * 0.5
        for deg, lbl in [(0, "北"), (90, "东"), (180, "南"), (270, "西")]:
            rad = math.radians(deg - 90.0)
            lx = S * 0.5 + math.cos(rad) * mid_r
            ly = S * 0.5 + math.sin(rad) * mid_r
            # Subtle dark shadow backing dot for crisp readability over brass detail
            dr.ellipse([lx - 20, ly - 20, lx + 20, ly + 20], fill=(18, 15, 12, 200))
            bb = dr.textbbox((0, 0), lbl, font=f_card)
            col = (234, 114, 74, 255) if deg == 0 else (248, 240, 224, 248)
            dr.text((lx - (bb[2] - bb[0]) * 0.5 - bb[0], ly - (bb[3] - bb[1]) * 0.5 - bb[1]), lbl, font=f_card, fill=col)
        warped = np.asarray(pil, dtype=np.uint8)

    return save_premult_webp(warped, out_size, out_size, out_path)


def render_preview(items: list[tuple[str, np.ndarray]], preview_path: Path) -> None:
    preview_path.parent.mkdir(parents=True, exist_ok=True)
    n = len(items)
    cw, ch = 640, 420
    out = Image.new("RGBA", (cw * n, ch), (28, 32, 38, 255))
    dr = ImageDraw.Draw(out)
    for idx, (name, rgba) in enumerate(items):
        x0 = idx * cw
        # Left half dark dusk-slate, right half warm Claude parchment (#efe6d6)
        dr.rectangle([x0 + 8, 8, x0 + cw // 2, ch - 8], fill=(32, 36, 42, 255))
        dr.rectangle([x0 + cw // 2, 8, x0 + cw - 8, ch - 8], fill=(239, 230, 214, 255))
        pil = Image.fromarray(rgba, mode="RGBA")
        pil.thumbnail((cw - 44, ch - 64), Image.Resampling.LANCZOS)
        px = x0 + (cw - pil.width) // 2
        py = 36 + (ch - 52 - pil.height) // 2
        out.alpha_composite(pil, (px, py))
        dr.text((x0 + 18, 12), f"Nano Banana: {name} ({rgba.shape[1]}x{rgba.shape[0]})", fill=(246, 226, 186, 255))
    out.convert("RGB").save(preview_path)
    print(f"[nanobanana-v34] Preview saved -> {preview_path}")


def main() -> int:
    preview_path: Path | None = None
    if "--preview" in sys.argv:
        idx = sys.argv.index("--preview")
        if idx + 1 < len(sys.argv):
            preview_path = Path(sys.argv[idx + 1])

    items: list[tuple[str, np.ndarray]] = []
    crest_src = SRC_DIR / "nanobanana_campus_crest.jpg"
    if crest_src.exists():
        items.append(("ui_campus_crest.webp", process_campus_crest(crest_src)))

    wheel_src = SRC_DIR / "nanobanana_voice_wheel.jpg"
    if wheel_src.exists():
        items.append((
            "ui_voice_wheel.webp",
            process_ring_plate(wheel_src, OUT_DIR / "ui_voice_wheel.webp", 560, target_inner_frac=None, target_outer_frac=0.95, dark_glass_alpha=0.88),
        ))

    radar_src = SRC_DIR / "nanobanana_radar_bezel.jpg"
    if radar_src.exists():
        items.append((
            "ui_radar_polaroid.webp",
            process_ring_plate(radar_src, OUT_DIR / "ui_radar_polaroid.webp", 400, target_inner_frac=0.73, dark_glass_alpha=0.92, stamp_cardinals=True),
        ))

    if preview_path is not None and items:
        render_preview(items, preview_path)
    print(f"[nanobanana-v34] Processed {len(items)} Nano Banana freeform WebP plates cleanly!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
