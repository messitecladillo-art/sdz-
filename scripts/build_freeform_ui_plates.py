#!/usr/bin/env python3
"""
SDZGTA V3.3 — 2x-Supersampled True-Alpha Restrained Freeform UI Plate Studio
Synthesizes 6 non-rectangular, zero-card, zero-clutter RGBA WebP UI assets balancing:
  - Active 1P Combat HUD: low-glare, semi-translucent dark dusk-sepia ink-wash & smoked vellum
    feathers (NO bright white corner stickers, NO paperclips, NO masking tape, NO hemp ropes!)
  - Non-Combat Screens (Splash & Archival Dossiers): poised, level (0deg) Anthropic Claude
    warm cotton archival parchment with understated micro-deckle edges.

Outputs (all > 4.5 KB, strictly halo-free):
  1. public/assets/ui/ui_title_emblem.webp   (920x240)  — Poised Song calligraphy + subtle cinnabar seal
  2. public/assets/ui/ui_radar_polaroid.webp (400x400)  — Slim smoked-vellum & fine antique-gold compass bezel
  3. public/assets/ui/ui_vitals_sketch.webp  (520x220)  — Horizontal organic dusk-sepia ink-wash + faint 5mm grid
  4. public/assets/ui/ui_ammo_tag.webp       (500x190)  — Right-anchored organic charcoal ink-wash feather + terracotta accent
  5. public/assets/ui/ui_radio_ribbon.webp   (840x120)  — Cinema-grade tapered dark-sepia ink-wash subtitle feather
  6. public/assets/ui/ui_dossier_sheet.webp  (1280x860) — Clean level two-layer Claude warm archival cotton folio
"""
from __future__ import annotations

import math
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "assets" / "ui"
_BUNDLED_SERIF = ROOT / "public" / "assets" / "fonts" / "claude-serif-sc.ttf"
SERIF_FONT = _BUNDLED_SERIF if _BUNDLED_SERIF.exists() else Path(r"C:\Windows\Fonts\NotoSerifSC-VF.ttf")


def fbm2d(h: int, w: int, octaves: tuple[tuple[int, float], ...], seed: int = 13) -> np.ndarray:
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    wsum = 0.0
    for grid, amp in octaves:
        gh = max(2, grid)
        gw = max(2, int(round(grid * (w / max(1.0, float(h))))))
        noise = rng.random((gh, gw), dtype=np.float32)
        up = cv2.resize(noise, (w, h), interpolation=cv2.INTER_CUBIC)
        acc += up * amp
        wsum += amp
    acc /= max(1e-5, wsum)
    return np.clip(acc, 0.0, 1.0)


def fbm1d(n: int, octaves: tuple[tuple[int, float], ...], seed: int = 42, periodic: bool = True) -> np.ndarray:
    rng = np.random.default_rng(seed)
    t = np.linspace(0.0, 1.0, n, endpoint=False)
    out = np.zeros(n, dtype=np.float32)
    for freq, amp in octaves:
        ph = rng.uniform(0.0, 2.0 * math.pi)
        ph2 = rng.uniform(0.0, 2.0 * math.pi)
        if periodic:
            out += amp * (0.65 * np.sin(2.0 * math.pi * freq * t + ph) + 0.35 * np.cos(2.0 * math.pi * (freq + 1) * t + ph2))
        else:
            out += amp * np.sin(2.0 * math.pi * freq * t * 0.92 + ph)
    return out


def resample_organic_polygon(
    ctrl_pts: list[tuple[float, float]],
    step_px: float = 5.0,
    amp_macro: float = 4.0,
    amp_med: float = 1.8,
    amp_fine: float = 0.8,
    seed: int = 101,
) -> np.ndarray:
    """Subdivide polygon edges and apply restrained multi-octave organic displacement."""
    pts: list[tuple[float, float]] = []
    n = len(ctrl_pts)
    for i in range(n):
        x0, y0 = ctrl_pts[i]
        x1, y1 = ctrl_pts[(i + 1) % n]
        dist = math.hypot(x1 - x0, y1 - y0)
        segs = max(4, int(round(dist / step_px)))
        for s in range(segs):
            u = s / segs
            pts.append((x0 + (x1 - x0) * u, y0 + (y1 - y0) * u))
    arr = np.array(pts, dtype=np.float32)
    m = len(arr)
    disp = fbm1d(
        m,
        ((5, amp_macro), (13, amp_med), (31, amp_med * 0.5), (79, amp_fine), (151, amp_fine * 0.45)),
        seed=seed,
        periodic=True,
    )
    prev_p = np.roll(arr, 1, axis=0)
    next_p = np.roll(arr, -1, axis=0)
    tang = next_p - prev_p
    tlen = np.maximum(1e-4, np.linalg.norm(tang, axis=1, keepdims=True))
    tang /= tlen
    normals = np.stack([tang[:, 1], -tang[:, 0]], axis=1)
    return arr + normals * disp[:, None]


def alpha_composite(dst: np.ndarray, src: np.ndarray) -> np.ndarray:
    """Premultiplied-safe RGBA over compositing (both float32 0..255)."""
    sa = src[:, :, 3:4] / 255.0
    da = dst[:, :, 3:4] / 255.0
    out_a = sa + da * (1.0 - sa)
    safe_a = np.maximum(out_a, 1e-5)
    out_rgb = (src[:, :, :3] * sa + dst[:, :, :3] * da * (1.0 - sa)) / safe_a
    return np.concatenate([np.clip(out_rgb, 0.0, 255.0), np.clip(out_a * 255.0, 0.0, 255.0)], axis=2)


def make_paper_layer(
    h: int,
    w: int,
    mask_u8: np.ndarray,
    base_rgb: tuple[float, float, float],
    edge_rgb: tuple[float, float, float],
    seed: int = 11,
    rule_step: int = 0,
    shadow_offset: tuple[int, int] = (6, 10),
    shadow_blur: int = 21,
    shadow_alpha: float = 0.24,
) -> np.ndarray:
    """Calm, museum-grade cotton archival sheet with subtle micro-deckle edge and crisp alpha."""
    fibers = fbm2d(h, w, ((16, 0.45), (48, 0.35), (140, 0.20)), seed=seed)
    grain = fbm2d(h, w, ((96, 0.5), (220, 0.5)), seed=seed + 7)
    dist_in = cv2.distanceTransform((mask_u8 > 127).astype(np.uint8), cv2.DIST_L2, 5)
    dist_out = cv2.distanceTransform((mask_u8 <= 127).astype(np.uint8), cv2.DIST_L2, 5)
    signed_dist = dist_in - dist_out

    alpha = np.clip((signed_dist + (fibers - 0.5) * 1.6) / 1.8 + 0.5, 0.0, 1.0)
    alpha = np.where(dist_out > 3.0, 0.0, alpha)

    patina = np.exp(-dist_in / 34.0) * (0.45 + 0.40 * fibers)
    rgb = np.zeros((h, w, 3), dtype=np.float32)
    tex_mod = 0.975 + 0.040 * fibers + 0.020 * (grain - 0.5)
    for c in range(3):
        col = base_rgb[c] * (1.0 - patina * 0.34) + edge_rgb[c] * (patina * 0.34)
        col = col * tex_mod
        rgb[:, :, c] = np.clip(col, 0.0, 255.0)

    if rule_step > 0:
        gy = np.arange(h)[:, None]
        is_line = ((gy % rule_step) < 2) & (gy > int(h * 0.16)) & (gy < int(h * 0.88))
        inner_fade = np.clip((dist_in - 46.0) / 40.0, 0.0, 1.0)
        line_mix = is_line.astype(np.float32) * 0.08 * inner_fade
        rule_col = np.array([158.0, 140.0, 120.0], dtype=np.float32)
        for c in range(3):
            rgb[:, :, c] = rgb[:, :, c] * (1.0 - line_mix) + rule_col[c] * line_mix

    paper_rgba = np.dstack([rgb, np.clip(alpha * 255.0, 0.0, 255.0)])
    canvas = np.zeros((h, w, 4), dtype=np.float32)
    if shadow_alpha > 0.005:
        dx, dy = shadow_offset
        M = np.float32([[1, 0, dx], [0, 1, dy]])
        shifted = cv2.warpAffine((alpha * 255.0).astype(np.float32), M, (w, h))
        k = shadow_blur | 1
        blurred = cv2.GaussianBlur(shifted, (k, k), shadow_blur * 0.35)
        sh = np.zeros((h, w, 4), dtype=np.float32)
        sh[:, :, 0] = 24.0
        sh[:, :, 1] = 20.0
        sh[:, :, 2] = 16.0
        sh[:, :, 3] = np.clip(blurred * shadow_alpha, 0.0, 255.0)
        canvas = alpha_composite(canvas, sh)

    return alpha_composite(canvas, paper_rgba)


def make_ink_wash_layer(
    h: int,
    w: int,
    mask_u8: np.ndarray,
    base_rgb: tuple[float, float, float] = (23.0, 19.0, 16.0),
    warm_rgb: tuple[float, float, float] = (42.0, 33.0, 25.0),
    peak_alpha: float = 0.56,
    feather_px: float = 28.0,
    grad_x_map: np.ndarray | None = None,
    grid_step: int = 0,
    seed: int = 71,
) -> np.ndarray:
    """Create a restrained, semi-translucent dark dusk-sepia ink-wash feather with organic brush edges."""
    fibers = fbm2d(h, w, ((10, 0.42), (28, 0.34), (84, 0.24)), seed=seed)
    grain = fbm2d(h, w, ((90, 0.55), (210, 0.45)), seed=seed + 19)
    dist_in = cv2.distanceTransform((mask_u8 > 127).astype(np.uint8), cv2.DIST_L2, 5)
    dist_out = cv2.distanceTransform((mask_u8 <= 127).astype(np.uint8), cv2.DIST_L2, 5)

    # Organic feathered brushstroke alpha: smooth ramp inward, strict 0 outside!
    organic_dist = dist_in + (fibers - 0.5) * (feather_px * 0.72)
    edge_soft = np.clip(organic_dist / max(1.0, feather_px), 0.0, 1.0)
    # Smoothstep curve for painterly watercolor wash falloff
    edge_soft = edge_soft * edge_soft * (3.0 - 2.0 * edge_soft)
    edge_soft = np.where(dist_out > 6.0, 0.0, edge_soft)

    # Subtle internal wash density modulation (so it feels hand-brushed, never a flat CSS fill)
    wash_density = 0.84 + 0.20 * fibers + 0.07 * (grain - 0.5)
    alpha = np.clip(edge_soft * peak_alpha * wash_density, 0.0, 0.86)
    if grad_x_map is not None:
        alpha *= grad_x_map

    # Warm charcoal-sepia watercolor pigment variation
    rgb = np.zeros((h, w, 3), dtype=np.float32)
    tint = np.clip(0.25 + 0.55 * fibers + 0.20 * (grain - 0.5), 0.0, 1.0)
    for c in range(3):
        rgb[:, :, c] = np.clip(base_rgb[c] * (1.0 - tint * 0.45) + warm_rgb[c] * (tint * 0.45), 0.0, 255.0)

    # Optional whisper-faint architectural 5mm warm-ivory coordinate lines inside the wash
    if grid_step > 0:
        gy, gx = np.mgrid[0:h, 0:w]
        minor = ((gx % grid_step) == 0) | ((gy % grid_step) == 0)
        major = ((gx % (grid_step * 5)) == 0) | ((gy % (grid_step * 5)) == 0)
        inner_fade = np.clip((dist_in - feather_px * 0.55) / 22.0, 0.0, 1.0)
        g_mix = (minor.astype(np.float32) * 0.055 + major.astype(np.float32) * 0.055) * inner_fade
        if grad_x_map is not None:
            g_mix *= grad_x_map
        grid_col = np.array([232.0, 218.0, 194.0], dtype=np.float32)
        for c in range(3):
            rgb[:, :, c] = rgb[:, :, c] * (1.0 - g_mix) + grid_col[c] * g_mix

    return np.dstack([rgb, np.clip(alpha * 255.0, 0.0, 255.0)])


def draw_distressed_seal(
    text_lines: list[str],
    size: int = 124,
    color: tuple[int, int, int] = (196, 66, 42),
    seed: int = 515,
) -> np.ndarray:
    """Render an understated Chinese cinnabar archival seal chop."""
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    pad = int(size * 0.08)
    rad = int(size * 0.07)
    dr.rounded_rectangle([pad, pad, size - pad, size - pad], radius=rad, fill=(*color, 238))
    inner_pad = int(size * 0.145)
    dr.rounded_rectangle(
        [inner_pad, inner_pad, size - inner_pad, size - inner_pad],
        radius=rad // 2,
        outline=(252, 245, 236, 215),
        width=max(2, size // 44),
    )

    font = ImageFont.truetype(str(SERIF_FONT), int(size * (0.31 if len(text_lines) == 2 else 0.40)))
    try:
        font.set_variation_by_axes([760])
    except Exception:
        pass

    if len(text_lines) == 2:
        for ci, col_txt in enumerate(text_lines):
            cx = size * (0.66 if ci == 0 else 0.34)
            for ri, ch in enumerate(col_txt):
                cy = size * (0.32 + ri * 0.36) if len(col_txt) == 2 else size * 0.50
                bbox = dr.textbbox((0, 0), ch, font=font)
                tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
                dr.text((cx - tw * 0.5 - bbox[0], cy - th * 0.5 - bbox[1]), ch, font=font, fill=(250, 243, 232, 242))
    else:
        txt = text_lines[0]
        bbox = dr.textbbox((0, 0), txt, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        dr.text((size * 0.5 - tw * 0.5 - bbox[0], size * 0.5 - th * 0.5 - bbox[1]), txt, font=font, fill=(250, 243, 232, 242))

    arr = np.asarray(im, dtype=np.float32)
    chip = fbm2d(size, size, ((10, 0.35), (28, 0.35), (72, 0.30)), seed=seed)
    ink_mod = np.clip((chip - 0.16) / 0.36, 0.24, 1.0)
    arr[:, :, 3] *= ink_mod
    return arr


def save_supersampled_webp(rgba_2x: np.ndarray, out_w: int, out_h: int, out_path: Path) -> np.ndarray:
    """Premultiplied-alpha downsample from 2x studio render and save crisp WebP."""
    rgb = rgba_2x[:, :, :3]
    a = rgba_2x[:, :, 3:4] / 255.0
    premult = np.concatenate([rgb * a, rgba_2x[:, :, 3:4]], axis=2)
    down = cv2.resize(premult, (out_w, out_h), interpolation=cv2.INTER_AREA)
    da = np.clip(down[:, :, 3:4], 0.0, 255.0)
    safe = np.maximum(da / 255.0, 1e-5)
    unmult = np.where(da > 1.0, np.clip(down[:, :, :3] / safe, 0.0, 255.0), 0.0)
    final_u8 = np.concatenate([unmult, da], axis=2).astype(np.uint8)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(final_u8, mode="RGBA").save(out_path, format="WEBP", quality=94, method=6)
    kb = out_path.stat().st_size / 1024.0
    print(f"  [OK] {out_path.name:24s} | {out_w:4d}x{out_h:4d} | {kb:6.1f} KB")
    return final_u8


# =============================================================================
# 1. ui_title_emblem.webp — Poised Level Song Calligraphy + Tapered Terracotta Stroke + Seal
# =============================================================================
def build_title_emblem() -> np.ndarray:
    W, H = 1840, 480
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)

    f_cn = ImageFont.truetype(str(SERIF_FONT), 186)
    f_dot = ImageFont.truetype(str(SERIF_FONT), 132)
    f_num = ImageFont.truetype(str(SERIF_FONT), 160)
    f_sub = ImageFont.truetype(str(SERIF_FONT), 42)
    for f, wt in [(f_cn, 760), (f_dot, 480), (f_num, 620), (f_sub, 480)]:
        try:
            f.set_variation_by_axes([wt])
        except Exception:
            pass

    ink = (30, 26, 22, 255)
    terra = (201, 100, 66, 240)

    # Poised, level editorial baseline (ZERO bouncy jitter!)
    x = 185
    for ch in ["省", "丹", "中"]:
        dr.text((x, 86), ch, font=f_cn, fill=ink)
        x += 212

    dr.text((x + 14, 114), "·", font=f_dot, fill=terra)
    x += 106
    dr.text((x, 106), "16:40", font=f_num, fill=ink)

    # Clean tapered warm-terracotta brush rule beneath masthead
    for i in range(96):
        u0 = i / 96.0
        u1 = (i + 1) / 96.0
        x0 = 192 + u0 * 1360
        x1 = 192 + u1 * 1360
        y0 = 314 + math.sin(u0 * math.pi) * 4.0
        y1 = 314 + math.sin(u1 * math.pi) * 4.0
        th = max(2, int(round(8.0 * (math.sin(u0 * math.pi) ** 0.85))))
        opa = int(205 * (0.25 + 0.75 * math.sin(u0 * math.pi)))
        dr.line([(x0, y0), (x1, y1)], fill=(201, 100, 66, opa), width=th)

    # Editorial subtitle cleanly aligned underneath
    dr.text((196, 344), "江苏省丹阳高级中学 · 阈限梦核数字孪生演训档案", font=f_sub, fill=(88, 76, 62, 232))

    arr = np.asarray(im, dtype=np.float32)
    noise = fbm2d(H, W, ((24, 0.45), (72, 0.35), (180, 0.20)), seed=77)
    arr[:, :, 3] *= np.clip(0.90 + 0.16 * noise, 0.0, 1.0)

    # Clean upright small cinnabar archival seal "零一三"
    seal = draw_distressed_seal(["零一", "三"], size=136, color=(196, 66, 42), seed=903)
    M = cv2.getRotationMatrix2D((68, 68), 0.0, 1.0)
    M[0, 2] += 1538
    M[1, 2] += 116
    warped_seal = cv2.warpAffine(seal, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    arr = alpha_composite(arr, warped_seal)

    return save_supersampled_webp(arr, 920, 240, OUT_DIR / "ui_title_emblem.webp")


# =============================================================================
# 2. ui_radar_polaroid.webp — Slim Smoked-Vellum & Antique-Gold Hairline Compass Bezel
# =============================================================================
def build_radar_polaroid() -> np.ndarray:
    S = 800
    cx, cy = S * 0.5, S * 0.5
    n = 200
    angles = np.linspace(0, 2 * math.pi, n, endpoint=False)
    # Restrained organic contour wave (±7px at 2x = ±3.5px at 1x)
    r_out_var = fbm1d(n, ((3, 4.5), (9, 2.5), (23, 1.2)), seed=201)
    outer_pts = np.stack([cx + np.cos(angles) * (356.0 + r_out_var), cy + np.sin(angles) * (356.0 + r_out_var)], axis=1)
    inner_pts = np.stack([cx + np.cos(angles) * 292.0, cy + np.sin(angles) * 292.0], axis=1)

    mask = np.zeros((S, S), dtype=np.uint8)
    cv2.fillPoly(mask, [np.round(outer_pts).astype(np.int32)], 255)
    cv2.fillPoly(mask, [np.round(inner_pts).astype(np.int32)], 0)

    # Semi-translucent dark warm-charcoal smoked vellum ring (ZERO white glare, ZERO tape!)
    canvas = make_ink_wash_layer(
        S, S, mask,
        base_rgb=(24.0, 20.0, 17.0),
        warm_rgb=(44.0, 35.0, 27.0),
        peak_alpha=0.72,
        feather_px=12.0,
        seed=211,
    )

    # Fine antique-gold hairline bezel + crisp ivory/terracotta cardinal ticks
    tick_im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    td = ImageDraw.Draw(tick_im)
    f_card = ImageFont.truetype(str(SERIF_FONT), 28)
    try:
        f_card.set_variation_by_axes([700])
    except Exception:
        pass

    # Delicate inner antique-brass hairline ring
    r_rim = 294.0
    td.ellipse([cx - r_rim, cy - r_rim, cx + r_rim, cy + r_rim], outline=(212, 174, 114, 155), width=3)
    r_outer_line = 348.0
    td.ellipse([cx - r_outer_line, cy - r_outer_line, cx + r_outer_line, cy + r_outer_line], outline=(245, 236, 220, 48), width=2)

    for deg in range(0, 360, 15):
        rad = math.radians(deg - 90)
        is_card = deg % 90 == 0
        is_maj = deg % 45 == 0
        r0 = 294.0
        r1 = 310.0 if is_card else 305.0 if is_maj else 301.0
        col = (218, 108, 72, 235) if deg == 0 else (244, 234, 216, 200 if is_card else 130)
        td.line(
            [(cx + math.cos(rad) * r0, cy + math.sin(rad) * r0), (cx + math.cos(rad) * r1, cy + math.sin(rad) * r1)],
            fill=col,
            width=4 if is_card else 2,
        )
    for deg, lbl in [(0, "北"), (90, "东"), (180, "南"), (270, "西")]:
        rad = math.radians(deg - 90)
        lx = cx + math.cos(rad) * 326.0
        ly = cy + math.sin(rad) * 326.0
        bb = td.textbbox((0, 0), lbl, font=f_card)
        td.text(
            (lx - (bb[2] - bb[0]) * 0.5 - bb[0], ly - (bb[3] - bb[1]) * 0.5 - bb[1]),
            lbl,
            font=f_card,
            fill=(232, 118, 80, 245) if deg == 0 else (246, 238, 224, 215),
        )

    canvas = alpha_composite(canvas, np.asarray(tick_im, dtype=np.float32))
    return save_supersampled_webp(canvas, 400, 400, OUT_DIR / "ui_radar_polaroid.webp")


# =============================================================================
# 3. ui_vitals_sketch.webp — Understated Horizontal Dusk-Sepia Ink-Wash Feather + Faint 5mm Grid
# =============================================================================
def build_vitals_sketch() -> np.ndarray:
    W, H = 1040, 440
    # Softly organic brushstroke polygon (left-anchored body, gently tapered right)
    ctrl = [
        (36, 46),
        (340, 28),
        (740, 38),
        (986, 62),
        (1008, 210),
        (962, 376),
        (680, 408),
        (280, 398),
        (42, 384),
        (26, 212),
    ]
    poly = resample_organic_polygon(ctrl, step_px=6.0, amp_macro=7.0, amp_med=3.2, amp_fine=1.4, seed=307)
    mask = np.zeros((H, W), dtype=np.uint8)
    cv2.fillPoly(mask, [np.round(poly).astype(np.int32)], 255)

    # Gentle horizontal alpha taper toward the right edge (strongest behind body-doll & bars, fading calmly)
    xx = np.linspace(0.0, 1.0, W, dtype=np.float32)[None, :]
    grad_x = np.clip(1.06 - 0.34 * np.power(xx, 1.8), 0.62, 1.0)

    canvas = make_ink_wash_layer(
        H, W, mask,
        base_rgb=(22.0, 19.0, 16.0),
        warm_rgb=(42.0, 34.0, 26.0),
        peak_alpha=0.72,
        feather_px=34.0,
        grad_x_map=grad_x,
        grid_step=26,
        seed=313,
    )

    # Subtle 3px vertical muted-terracotta ink brush accent along left margin (zero clip/tape!)
    accent_im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ad = ImageDraw.Draw(accent_im)
    for i in range(44):
        u0 = i / 44.0
        u1 = (i + 1) / 44.0
        y0 = 78 + u0 * 284
        y1 = 78 + u1 * 284
        opa = int(175 * math.sin(u0 * math.pi))
        ad.line([(54, y0), (54, y1)], fill=(201, 100, 66, opa), width=5)
    canvas = alpha_composite(canvas, np.asarray(accent_im, dtype=np.float32))

    return save_supersampled_webp(canvas, 520, 220, OUT_DIR / "ui_vitals_sketch.webp")


# =============================================================================
# 4. ui_ammo_tag.webp — Sleek Right-Anchored Organic Charcoal Ink-Wash Feather
# =============================================================================
def build_ammo_tag() -> np.ndarray:
    W, H = 1000, 380
    # Sleek tapered organic wash (tapers softly toward left, grounded cleanly on right)
    ctrl = [
        (78, 66),
        (360, 36),
        (720, 30),
        (962, 46),
        (974, 192),
        (954, 336),
        (680, 348),
        (310, 334),
        (68, 300),
        (46, 184),
    ]
    poly = resample_organic_polygon(ctrl, step_px=6.0, amp_macro=6.5, amp_med=3.0, amp_fine=1.3, seed=409)
    mask = np.zeros((H, W), dtype=np.uint8)
    cv2.fillPoly(mask, [np.round(poly).astype(np.int32)], 255)

    # Organic fade from transparent-ish left into calm smoked ink behind the ammo numerals on right
    xx = np.linspace(0.0, 1.0, W, dtype=np.float32)[None, :]
    grad_x = np.clip(0.32 + 0.72 * np.power(xx, 0.85), 0.25, 1.0)

    canvas = make_ink_wash_layer(
        H, W, mask,
        base_rgb=(22.0, 19.0, 16.0),
        warm_rgb=(42.0, 34.0, 26.0),
        peak_alpha=0.72,
        feather_px=36.0,
        grad_x_map=grad_x,
        seed=419,
    )

    # Understated 2px dry-brush warm-terracotta underline accent near lower right
    accent_im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ad = ImageDraw.Draw(accent_im)
    for i in range(56):
        u0 = i / 56.0
        u1 = (i + 1) / 56.0
        x0 = 420 + u0 * 504
        x1 = 420 + u1 * 504
        y0 = 314 - u0 * 4.0 + math.sin(u0 * math.pi) * 2.0
        y1 = 314 - u1 * 4.0 + math.sin(u1 * math.pi) * 2.0
        opa = int(175 * (u0 ** 0.7) * math.sin(u0 * math.pi * 0.92 + 0.1))
        ad.line([(x0, y0), (x1, y1)], fill=(208, 108, 70, opa), width=4)
    canvas = alpha_composite(canvas, np.asarray(accent_im, dtype=np.float32))

    return save_supersampled_webp(canvas, 500, 190, OUT_DIR / "ui_ammo_tag.webp")


# =============================================================================
# 5. ui_radio_ribbon.webp — Cinema-Grade Tapered Dark-Sepia Ink-Wash Subtitle Feather
# =============================================================================
def build_radio_ribbon() -> np.ndarray:
    W, H = 1680, 240
    ctrl = [
        (46, 56),
        (380, 34),
        (840, 30),
        (1300, 34),
        (1634, 56),
        (1652, 120),
        (1630, 188),
        (1280, 208),
        (840, 210),
        (400, 206),
        (50, 186),
        (28, 120),
    ]
    poly = resample_organic_polygon(ctrl, step_px=6.5, amp_macro=5.5, amp_med=2.4, amp_fine=1.1, seed=503)
    mask = np.zeros((H, W), dtype=np.uint8)
    cv2.fillPoly(mask, [np.round(poly).astype(np.int32)], 255)

    # Cinema horizontal feather: peak opacity across text band, softly dissolving at both ends
    xx = np.linspace(-1.0, 1.0, W, dtype=np.float32)[None, :]
    grad_x = np.clip(1.0 - np.power(np.abs(xx), 3.2), 0.0, 1.0)

    canvas = make_ink_wash_layer(
        H, W, mask,
        base_rgb=(20.0, 17.0, 14.0),
        warm_rgb=(38.0, 30.0, 24.0),
        peak_alpha=0.72,
        feather_px=32.0,
        grad_x_map=grad_x,
        seed=521,
    )

    # Small understated vertical terracotta brush stroke on the inner left
    accent_im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ad = ImageDraw.Draw(accent_im)
    for i in range(28):
        u0 = i / 28.0
        u1 = (i + 1) / 28.0
        y0 = 66 + u0 * 108
        y1 = 66 + u1 * 108
        opa = int(190 * math.sin(u0 * math.pi))
        ad.line([(122, y0), (122, y1)], fill=(208, 108, 70, opa), width=5)
    canvas = alpha_composite(canvas, np.asarray(accent_im, dtype=np.float32))

    return save_supersampled_webp(canvas, 840, 120, OUT_DIR / "ui_radio_ribbon.webp")


# =============================================================================
# 6. ui_dossier_sheet.webp — Clean, Calm, Level (0deg) Anthropic Claude Cotton Archival Folio
# =============================================================================
def build_dossier_sheet() -> np.ndarray:
    W, H = 2560, 1720
    # Layer 1: Understated warm-sand archival backing folio with quiet stepped top-left tab
    folder_ctrl = [
        (92, 102),
        (132, 60),
        (650, 60),
        (706, 114),
        (2440, 114),
        (2462, 1628),
        (98, 1628),
        (92, 900),
    ]
    folder_poly = resample_organic_polygon(folder_ctrl, step_px=10.0, amp_macro=3.2, amp_med=1.4, amp_fine=0.7, seed=607)
    f_mask = np.zeros((H, W), dtype=np.uint8)
    cv2.fillPoly(f_mask, [np.round(folder_poly).astype(np.int32)], 255)
    canvas = make_paper_layer(
        H, W, f_mask,
        base_rgb=(220.0, 206.0, 182.0),
        edge_rgb=(188.0, 170.0, 142.0),
        seed=613,
        shadow_offset=(8, 14),
        shadow_blur=29,
        shadow_alpha=0.28,
    )

    # Layer 2: Poised, level warm-cream Anthropic Claude cotton ledger sheet (ZERO paperclip, ZERO tape, ZERO string!)
    sheet_ctrl = [
        (136, 148),
        (2416, 148),
        (2420, 1590),
        (136, 1590),
    ]
    sheet_poly = resample_organic_polygon(sheet_ctrl, step_px=10.0, amp_macro=3.2, amp_med=1.4, amp_fine=0.7, seed=631)
    s_mask = np.zeros((H, W), dtype=np.uint8)
    cv2.fillPoly(s_mask, [np.round(sheet_poly).astype(np.int32)], 255)
    sheet = make_paper_layer(
        H, W, s_mask,
        base_rgb=(246.0, 240.0, 230.0),
        edge_rgb=(224.0, 210.0, 188.0),
        seed=641,
        rule_step=96,
        shadow_offset=(6, 10),
        shadow_blur=21,
        shadow_alpha=0.18,
    )
    canvas = alpha_composite(canvas, sheet)

    return save_supersampled_webp(canvas, 1280, 860, OUT_DIR / "ui_dossier_sheet.webp")


# =============================================================================
# 7. ui_voice_wheel.webp — Freeform 8-Petal Sumi-e Ink-Wash & Antique-Brass Astrolabe Ring
# =============================================================================
def build_voice_wheel() -> np.ndarray:
    S = 1120
    cx, cy = S * 0.5, S * 0.5
    n = 280
    angles = np.linspace(0, 2 * math.pi, n, endpoint=False)
    # Subtle 8-lobe organic petal wave around outer contour + brushed edge irregularity
    petal_wave = 10.0 * np.cos(angles * 8.0) + fbm1d(n, ((5, 6.0), (17, 3.2), (43, 1.5)), seed=701)
    r_out = 496.0 + petal_wave
    r_in = 178.0 + fbm1d(n, ((6, 3.0), (19, 1.4)), seed=709)
    outer_pts = np.stack([cx + np.cos(angles) * r_out, cy + np.sin(angles) * r_out], axis=1)
    inner_pts = np.stack([cx + np.cos(angles) * r_in, cy + np.sin(angles) * r_in], axis=1)

    mask = np.zeros((S, S), dtype=np.uint8)
    cv2.fillPoly(mask, [np.round(outer_pts).astype(np.int32)], 255)
    cv2.fillPoly(mask, [np.round(inner_pts).astype(np.int32)], 0)

    canvas = make_ink_wash_layer(
        S, S, mask,
        base_rgb=(20.0, 17.0, 14.0),
        warm_rgb=(42.0, 33.0, 25.0),
        peak_alpha=0.78,
        feather_px=26.0,
        seed=719,
    )

    orn = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dr = ImageDraw.Draw(orn)

    # Fine concentric antique-brass astrolabe rings
    for r, col, w in [
        (182.0, (218, 180, 120, 175), 3),
        (206.0, (245, 236, 220, 56), 2),
        (468.0, (218, 180, 120, 130), 2),
        (482.0, (201, 100, 66, 84), 2),
    ]:
        dr.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col, width=w)

    # 8 sector divider hairlines (offset by 22.5deg so 0deg North is dead center of Sector 0)
    for k in range(8):
        ang = math.radians(k * 45.0 - 90.0 + 22.5)
        x0, y0 = cx + math.cos(ang) * 184.0, cy + math.sin(ang) * 184.0
        x1, y1 = cx + math.cos(ang) * 474.0, cy + math.sin(ang) * 474.0
        dr.line([(x0, y0), (x1, y1)], fill=(216, 176, 118, 125), width=2)
        # Tiny diamond stud along mid-ring
        xm, ym = cx + math.cos(ang) * 468.0, cy + math.sin(ang) * 468.0
        dr.polygon([(xm, ym - 6), (xm + 6, ym), (xm, ym + 6), (xm - 6, ym)], fill=(226, 188, 126, 210))

    # 72 micro-compass ticks along inner brass collar
    for deg in range(0, 360, 5):
        ang = math.radians(deg - 90.0)
        is_card = deg % 45 == 0
        r0 = 182.0
        r1 = 197.0 if is_card else 190.0
        col = (224, 112, 74, 225) if deg == 0 else (244, 234, 216, 155 if is_card else 78)
        dr.line(
            [(cx + math.cos(ang) * r0, cy + math.sin(ang) * r0), (cx + math.cos(ang) * r1, cy + math.sin(ang) * r1)],
            fill=col,
            width=3 if is_card else 2,
        )

    canvas = alpha_composite(canvas, np.asarray(orn, dtype=np.float32))
    return save_supersampled_webp(canvas, 560, 560, OUT_DIR / "ui_voice_wheel.webp")


# =============================================================================
# 8. ui_campus_crest.webp — Architectural Ink & Watercolor Vignette of Danyang High Gate + Ginkgo
# =============================================================================
def build_campus_crest() -> np.ndarray:
    W, H = 1040, 440
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)

    # Soft warm-amber & dusk-sepia watercolor halo behind the South Gate architecture
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dx = (xx - W * 0.50) / (W * 0.36)
    dy = (yy - H * 0.56) / (H * 0.36)
    r2 = dx * dx + dy * dy
    wash_noise = fbm2d(H, W, ((10, 0.50), (26, 0.32), (68, 0.18)), seed=811)
    wash_a = np.clip((1.0 - r2 * 0.92 + (wash_noise - 0.5) * 0.36) * 0.34, 0.0, 0.34)
    wash = np.zeros((H, W, 4), dtype=np.float32)
    wash[:, :, 0] = 224.0
    wash[:, :, 1] = 176.0
    wash[:, :, 2] = 122.0
    wash[:, :, 3] = wash_a * 255.0

    ink = (42, 34, 28, 220)
    ink_soft = (76, 62, 48, 155)
    stone_fill = (232, 220, 198, 185)
    stone_shade = (196, 178, 152, 165)
    terra = (198, 86, 56, 225)
    gold = (206, 154, 72, 220)
    sage = (74, 122, 92, 185)

    # Iconic Danyang High School South Gate: cantilevered flat canopy, left stone plaque wall, right clock tower
    # Left masonry guard-house & calligraphy plaque wall
    dr.rectangle([198, 224, 372, 346], fill=stone_fill, outline=ink, width=4)
    dr.rectangle([208, 234, 362, 336], outline=ink_soft, width=2)
    # Center twin columns supporting the wide gate beam
    dr.rectangle([386, 212, 412, 346], fill=stone_shade, outline=ink, width=3)
    dr.rectangle([626, 212, 654, 346], fill=stone_shade, outline=ink, width=3)
    # Right monumental travertine gate tower + circular emblem
    dr.rectangle([658, 92, 796, 346], fill=stone_fill, outline=ink, width=4)
    dr.rectangle([768, 92, 796, 346], fill=stone_shade, outline=ink, width=3)
    dr.ellipse([690, 122, 764, 196], fill=(242, 232, 212, 235), outline=gold, width=4)
    dr.ellipse([700, 132, 754, 186], fill=(54, 88, 96, 210), outline=ink_soft, width=2)
    dr.polygon([(706, 170), (727, 146), (748, 170)], fill=(236, 226, 206, 220))

    # Wide cantilevered horizontal roof canopy beam spanning left wall to right tower
    dr.polygon([(176, 186), (826, 186), (812, 224), (190, 224)], fill=(240, 230, 212, 235), outline=ink, width=4)
    dr.line([(186, 206), (816, 206)], fill=ink_soft, width=2)

    # Four hanging red festive lanterns under the South Gate beam
    for lx in (446, 496, 546, 596):
        dr.line([(lx, 224), (lx, 240)], fill=ink, width=2)
        dr.ellipse([lx - 12, 240, lx + 12, 260], fill=terra, outline=ink, width=2)
        dr.line([(lx, 260), (lx, 272)], fill=gold, width=2)

    # Small colorful rooftop ceremonial pennants along top of canopy
    pennant_cols = [terra, gold, sage, (186, 74, 52, 215), (72, 134, 118, 215), gold, terra]
    for idx, px in enumerate(range(270, 620, 52)):
        dr.line([(px, 160), (px, 186)], fill=ink_soft, width=2)
        dr.polygon([(px, 160), (px + 18, 166), (px, 174)], fill=pennant_cols[idx % len(pennant_cols)])

    # Graceful flanking ginkgo branches & fan leaves (left & right organic framing)
    def draw_ginkgo_leaf(cx0: float, cy0: float, size: float, angle_deg: float, col: tuple[int, int, int, int]) -> None:
        rad = math.radians(angle_deg)
        pts = [(cx0, cy0)]
        for t in np.linspace(-0.78, 0.78, 11):
            notch = 0.84 if abs(t) < 0.14 else 1.0
            a = rad + t
            pts.append((cx0 + math.cos(a) * size * notch, cy0 + math.sin(a) * size * notch))
        dr.polygon(pts, fill=col, outline=ink_soft)
        # Stem
        dr.line([(cx0, cy0), (cx0 - math.cos(rad) * size * 0.45, cy0 - math.sin(rad) * size * 0.45)], fill=ink_soft, width=2)

    dr.line([(126, 326), (178, 268), (168, 210)], fill=ink_soft, width=3)
    dr.line([(872, 330), (836, 266), (866, 206)], fill=ink_soft, width=3)
    for gx, gy, gs, ga, gc in [
        (146, 258, 34, -125, gold),
        (172, 204, 30, -82, (218, 172, 86, 215)),
        (132, 312, 26, -155, sage),
        (856, 250, 34, -48, gold),
        (874, 198, 28, -96, (218, 172, 86, 215)),
        (892, 298, 26, -24, sage),
        (254, 132, 22, -62, gold),
        (604, 126, 20, -110, gold),
    ]:
        draw_ginkgo_leaf(gx, gy, gs, ga, gc)

    # Tapered ink ground baseline dissolving at both ends
    for i in range(88):
        u0 = i / 88.0
        u1 = (i + 1) / 88.0
        x0 = 104 + u0 * 832
        x1 = 104 + u1 * 832
        opa = int(190 * (math.sin(u0 * math.pi) ** 0.7))
        dr.line([(x0, 348), (x1, 348)], fill=(48, 38, 30, opa), width=4)

    arr = alpha_composite(wash, np.asarray(im, dtype=np.float32))
    # Delicate printmaking grain
    grain = fbm2d(H, W, ((28, 0.45), (84, 0.35), (190, 0.20)), seed=827)
    arr[:, :, 3] *= np.clip(0.88 + 0.18 * grain, 0.0, 1.0)
    return save_supersampled_webp(arr, 520, 220, OUT_DIR / "ui_campus_crest.webp")


def render_preview(items: list[tuple[str, np.ndarray]], preview_path: Path) -> None:
    preview_path.parent.mkdir(parents=True, exist_ok=True)
    cols = 2
    rows = (len(items) + 1) // 2
    cw, ch = 640, 400
    out = Image.new("RGBA", (cols * cw, rows * ch), (28, 32, 38, 255))
    dr = ImageDraw.Draw(out)
    for idx, (name, rgba) in enumerate(items):
        r, c = divmod(idx, cols)
        x0, y0 = c * cw, r * ch
        # Left half dusk-slate, right half bright sunset concrete (verify contrast on both dark & bright 3D scenes!)
        dr.rectangle([x0 + 8, y0 + 8, x0 + cw // 2, y0 + ch - 8], fill=(38, 42, 48, 255))
        dr.rectangle([x0 + cw // 2, y0 + 8, x0 + cw - 8, y0 + ch - 8], fill=(214, 198, 174, 255))
        pil = Image.fromarray(rgba, mode="RGBA")
        pil.thumbnail((cw - 44, ch - 64), Image.Resampling.LANCZOS)
        px = x0 + (cw - pil.width) // 2
        py = y0 + 36 + (ch - 52 - pil.height) // 2
        out.alpha_composite(pil, (px, py))
        dr.text((x0 + 18, y0 + 14), f"{name} ({rgba.shape[1]}x{rgba.shape[0]})", fill=(246, 226, 186, 255))
    out.convert("RGB").save(preview_path)
    print(f"[ui-studio] Saved visual inspection preview -> {preview_path}")


def main() -> int:
    preview_path: Path | None = None
    if "--preview" in sys.argv:
        idx = sys.argv.index("--preview")
        if idx + 1 < len(sys.argv):
            preview_path = Path(sys.argv[idx + 1])

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print("[ui-studio] Synthesizing 8 restrained 2x-supersampled true-alpha freeform UI plates...")
    items = [
        ("ui_title_emblem.webp", build_title_emblem()),
        ("ui_radar_polaroid.webp", build_radar_polaroid()),
        ("ui_vitals_sketch.webp", build_vitals_sketch()),
        ("ui_ammo_tag.webp", build_ammo_tag()),
        ("ui_radio_ribbon.webp", build_radio_ribbon()),
        ("ui_dossier_sheet.webp", build_dossier_sheet()),
        ("ui_voice_wheel.webp", build_voice_wheel()),
        ("ui_campus_crest.webp", build_campus_crest()),
    ]
    if preview_path is not None:
        render_preview(items, preview_path)
    total_kb = sum((OUT_DIR / name).stat().st_size for name, _ in items) / 1024.0
    print(f"[ui-studio] DONE: 8 restrained freeform WebP art plates ({total_kb:.1f} KB total)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
