"""
SDZGTA V3.1 原生 Blender 4.3.2 「小姨子」双形态（人形态 + 奶蛙形态）44 骨骼高精度角色生成管线 (V2 精修定版)
- 1. public/assets/sdz_xiaoyizi_human.glb (小姨子 · 人形态：真人脸拉正无重影高清投影 + 精确下巴颈部解剖 + 3D细黑大框眼镜 + 蓬松偏分短发 + 深墨绿抽绳连帽卫衣 + 白T内搭领 + 44 骨 + 6 NLA)
- 2. public/assets/sdz_xiaoyizi_frog.glb  (小姨子 · 奶蛙形态：鲜亮金黄-暖橘流线粗脖奶蛙头 + 圆鼓鼓翠绿大眼珠大黑瞳孔 + 清晰立体憨萌露白牙笑嘴 + 细黑大框眼镜 + 蓬松偏分微卷黑发 + 深墨绿抽绳连帽卫衣 + 奶蛙金黄五指手 + 44 骨 + 6 NLA)
"""
import math
import sys
from pathlib import Path
import numpy as np
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import build_blender_student as stu

ROOT = SCRIPT_DIR.parent
OUT_HUMAN_GLB = ROOT / "public" / "assets" / "sdz_xiaoyizi_human.glb"
OUT_FROG_GLB = ROOT / "public" / "assets" / "sdz_xiaoyizi_frog.glb"
SHEET_DIR = ROOT / "docs" / "character_sheets"
SHEET_DIR.mkdir(parents=True, exist_ok=True)

REF_HUMAN_PHOTO = Path(
    r"C:\Users\zyy20\.gemini\antigravity\brain\c3fafc92-bdea-4c78-a60e-d9763f3babec\.user_uploaded\media_1797621167049_fae4d3e5.jpg"
)
TMP_DIR = ROOT / ".tmp_xiaoyizi_tex"


def _save_and_pack(name, rgba_float32, non_color=False):
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    h, w, _ = rgba_float32.shape
    img = bpy.data.images.new(name, width=w, height=h, alpha=True, float_buffer=False)
    img.pixels.foreach_set(np.clip(rgba_float32, 0.0, 1.0).ravel())
    img.update()
    png_path = TMP_DIR / f"{name}.png"
    img.filepath_raw = str(png_path)
    img.file_format = "PNG"
    img.save()
    img.reload()
    img.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    img.pack()
    return img


def _load_xiaoyizi_real_face_uv(sz=512):
    """
    精准校准真人脸 UV 投影：
    - 旋转 -8.8 度拉正自然歪头
    - 眼睛严格对齐 3D 头颅眼窝 (v=0.525)、鼻尖 (v=0.435)、嘴唇 (v=0.355)、下巴完整落在 (v=0.22..0.28)
    - 3D 细黑眼镜框直接精准覆合在照片原镜框轮廓上，零重影！
    """
    if not REF_HUMAN_PHOTO.exists():
        skin = np.array([0.82, 0.65, 0.53], dtype=np.float32)
        out = np.ones((sz, sz, 4), dtype=np.float32)
        for c in range(3):
            out[..., c] = skin[c]
        return out, skin

    ref_img = bpy.data.images.load(str(REF_HUMAN_PHOTO), check_existing=False)
    rw, rh = ref_img.size[0], ref_img.size[1]
    pix = np.empty(rw * rh * 4, dtype=np.float32)
    ref_img.pixels.foreach_get(pix)
    arr = pix.reshape((rh, rw, 4))[::-1, :, :3].copy()
    bpy.data.images.remove(ref_img)

    # Calibrated anchor in 1280x960 photo:
    # Eyes mid=(616, 382), nose tip=(610, 462), lips=(605, 535), chin=(606, 610), face half-width=148px
    # Shift vertical anchor slightly UP on UV so full rounded chin sits cleanly above the neck!
    cx_p = rw * (613.0 / 1280.0)
    cy_p = rh * (435.0 / 960.0)
    half_w = rw * (152.0 / 1280.0)
    half_h = rh * (188.0 / 960.0)
    ang = math.radians(8.8)
    ca, sa = math.cos(ang), math.sin(ang)

    # Sample warm cheek skin tone
    sx0, sx1 = int(rw * 490 / 1280), int(rw * 555 / 1280)
    sy0, sy1 = int(rh * 455 / 960), int(rh * 515 / 960)
    skin_sample = arr[sy0:sy1, sx0:sx1, :].mean(axis=(0, 1))
    skin_sample = np.clip(skin_sample * np.array([1.02, 1.01, 0.99], dtype=np.float32), 0.0, 1.0)

    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    u = xx / sz
    v = yy / sz  # 0=bottom of skull (z=1.501), 1=crown top (z=1.729)

    out = np.zeros((sz, sz, 4), dtype=np.float32)
    out[..., 3] = 1.0
    fnoise = stu._fbm_2d(sz, sz, (8, 22, 52), seed=417)
    for c in range(3):
        out[..., c] = skin_sample[c] * (0.94 + 0.09 * fnoise)

    # Map normalized face coords onto UV:
    # Center of face (cy_p=435, nose bridge/mid-cheek) sits at v=0.475;
    # Span half_h=188px -> dv = 0.285 so:
    #   eyes (y=382, fy=-0.28) -> v = 0.475 + 0.28*0.285 = 0.555!
    #   nose (y=462, fy=+0.14) -> v = 0.435!
    #   lips (y=535, fy=+0.53) -> v = 0.324!
    #   chin (y=610, fy=+0.93) -> v = 0.210 (well above skull bottom v=0.05!)
    fx = (u - 0.5) / 0.178
    fy = (0.475 - v) / 0.285

    px = cx_p + (fx * half_w) * ca - (fy * half_h) * sa
    py = cy_p + (fx * half_w) * sa + (fy * half_h) * ca

    px_c = np.clip(px, 0.0, rw - 1.001)
    py_c = np.clip(py, 0.0, rh - 1.001)
    xi = px_c.astype(np.int32)
    yi = py_c.astype(np.int32)
    tx = (px_c - xi)[..., None]
    ty = (py_c - yi)[..., None]
    sampled = (
        (arr[yi, xi] * (1.0 - tx) + arr[yi, xi + 1] * tx) * (1.0 - ty)
        + (arr[yi + 1, xi] * (1.0 - tx) + arr[yi + 1, xi + 1] * tx) * ty
    )

    dx = fx / 0.90
    dy = (fy + 0.02) / 0.94
    rad = np.sqrt(dx * dx + dy * dy)
    alpha = np.clip(1.0 - np.clip((rad - 0.62) / 0.34, 0.0, 1.0), 0.0, 1.0)
    alpha = alpha * alpha * (3.0 - 2.0 * alpha)

    # Mask out any green hoodie collar pixels or background bokeh at edges
    is_green = (sampled[..., 1] > sampled[..., 0] * 1.06) & (sampled[..., 1] > sampled[..., 2] * 1.04) & (fy > 0.55)
    alpha = np.where(is_green, 0.0, alpha)

    out[..., :3] = out[..., :3] * (1.0 - alpha[..., None]) + sampled * alpha[..., None]
    return out, skin_sample


def build_hoodie_textures(is_frog=False):
    """生成深沉饱满墨绿连帽卫衣、休闲灰裤、复古帆布鞋、真人脸 / 浓金黄奶蛙肤色与翠绿大眼珠 PBR 贴图。"""
    tex = {}
    sz = 512
    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    u = xx / sz
    v = yy / sz
    noise = stu._fbm_2d(sz, sz, (5, 13, 31, 68), seed=711)
    fleece = 0.5 + 0.5 * np.sin((xx * 1.3 + yy * 0.9)) * np.cos((xx * 0.6 - yy * 1.4))

    # --- 1. Rich Deep Forest-Green Cotton Fleece Hoodie (#134733 matching both user photos!) ---
    hcol = np.zeros((sz, sz, 4), dtype=np.float32)
    hcol[..., 3] = 1.0
    base_green = np.array([0.055, 0.235, 0.155], dtype=np.float32)
    rib_green = np.array([0.044, 0.195, 0.128], dtype=np.float32)
    is_hem = v < 0.095
    p_top = (np.abs(v - 0.34) < 0.0045) & (np.abs(u - 0.5) < 0.135)
    p_side = (np.abs(np.abs(u - 0.5) - (0.135 + (0.34 - v) * 0.18)) < 0.0055) & (v > 0.11) & (v < 0.34)
    p_seam = p_top | p_side
    rib_lines = np.where(is_hem, 0.90 + 0.12 * np.sin(xx * 2.2), 1.0)
    grain = (0.90 + 0.16 * noise + 0.025 * fleece) * rib_lines
    for c in range(3):
        layer = np.where(is_hem, rib_green[c], base_green[c]) * grain
        layer = np.where(p_seam, layer * 0.64, layer)
        hcol[..., c] = layer
    tex["hoodie_col"] = _save_and_pack("XYZ_Hoodie_Albedo", hcol, non_color=False)

    rough = np.zeros((sz, sz, 4), dtype=np.float32)
    rval = 0.90 + 0.07 * noise - 0.02 * fleece
    rough[..., 0] = rval
    rough[..., 1] = rval
    rough[..., 2] = rval
    rough[..., 3] = 1.0
    tex["hoodie_rough"] = _save_and_pack("XYZ_Hoodie_Rough", rough, non_color=True)

    scol = np.zeros((sz, sz, 4), dtype=np.float32)
    scol[..., 3] = 1.0
    is_cuff = v < 0.11
    cuff_rib = np.where(is_cuff, 0.90 + 0.12 * np.sin(xx * 2.2), 1.0)
    for c in range(3):
        scol[..., c] = np.where(is_cuff, rib_green[c], base_green[c]) * (0.90 + 0.16 * noise + 0.02 * fleece) * cuff_rib
    tex["sleeve_col"] = _save_and_pack("XYZ_Sleeve_Albedo", scol, non_color=False)

    # --- 2. Casual Charcoal Joggers ---
    pcol = np.zeros((sz, sz, 4), dtype=np.float32)
    pcol[..., 3] = 1.0
    pants_col = np.array([0.115, 0.128, 0.150], dtype=np.float32)
    knee_wear = np.exp(-((v - 0.48) / 0.15) ** 2) * 0.030
    outer_seam = np.abs(u - 0.5) < 0.005
    for c in range(3):
        layer = (pants_col[c] + knee_wear) * (0.90 + 0.15 * noise + 0.02 * fleece)
        pcol[..., c] = np.where(outer_seam, layer * 0.78, layer)
    tex["pants_col"] = _save_and_pack("XYZ_Pants_Albedo", pcol, non_color=False)

    # --- 3. Deep Rich Dark-Espresso / Black Hair ---
    hsz = 256
    hy, hx = np.mgrid[0:hsz, 0:hsz].astype(np.float32)
    hnoise = stu._fbm_2d(hsz, hsz, (12, 36), seed=521)
    strands = 0.5 + 0.5 * np.sin(hx * 1.15 + hnoise * 6.5)
    hair_arr = np.zeros((hsz, hsz, 4), dtype=np.float32)
    hair_arr[..., 3] = 1.0
    base_hair = [0.042, 0.030, 0.024] if is_frog else [0.028, 0.028, 0.032]
    for c, bv in enumerate(base_hair):
        hair_arr[..., c] = bv + strands * 0.026 + hnoise * 0.012
    tex["hair_col"] = _save_and_pack("XYZ_Hair_Albedo", hair_arr, non_color=False)

    # --- 4. Retro Off-White / Forest-Accent Sneakers ---
    snoise = stu._fbm_2d(hsz, hsz, (8, 24, 52), seed=613)
    kcol = np.zeros((hsz, hsz, 4), dtype=np.float32)
    kcol[..., 3] = 1.0
    vv = hy / hsz
    foxing = np.abs(vv - 0.24) < 0.025
    sole_band = vv < 0.23
    scuff = (1.0 - snoise) * np.where(vv < 0.30, 0.12, 0.04)
    for c, (bv, fv) in enumerate(zip([0.85, 0.84, 0.80], [0.06, 0.24, 0.15])):
        layer = np.where(sole_band, bv * 0.92, bv) - scuff
        layer = np.where(foxing, fv, layer)
        kcol[..., c] = layer
    tex["shoe_col"] = _save_and_pack("XYZ_Shoe_Albedo", kcol, non_color=False)

    if not is_frog:
        fcol, skin_sample = _load_xiaoyizi_real_face_uv(sz)
        tex["face_col"] = _save_and_pack("XYZ_HumanFace_Albedo", fcol, non_color=False)
        s_plain = np.zeros((256, 256, 4), dtype=np.float32)
        s_plain[..., 3] = 1.0
        pn = stu._fbm_2d(256, 256, (8, 22, 46), seed=219)
        for c in range(3):
            s_plain[..., c] = skin_sample[c] * (0.94 + 0.08 * pn)
        tex["skin_plain_col"] = _save_and_pack("XYZ_HumanSkin_Albedo", s_plain, non_color=False)
    else:
        # Vivid Saturated Warm-Orange-to-Butter-Yellow Nailong/Frog Skin (compensated for Blender AgX & Three.js ACES!)
        fcol = np.zeros((sz, sz, 4), dtype=np.float32)
        fcol[..., 3] = 1.0
        pn = stu._fbm_2d(sz, sz, (6, 18, 42), seed=808)
        # Note: sRGB float saved to PNG -> vivid golden-amber neck to vibrant sunny lemon-yellow face!
        bot_rgb = np.array([0.96, 0.44, 0.015], dtype=np.float32)
        mid_rgb = np.array([1.00, 0.72, 0.030], dtype=np.float32)
        top_rgb = np.array([1.00, 0.82, 0.075], dtype=np.float32)
        t1 = np.clip(v * 2.1, 0.0, 1.0)
        t2 = np.clip((v - 0.48) * 2.0, 0.0, 1.0)
        # Subtle warm lip/snout shadow line right around mouth v ~ 0.45
        mouth_ao = np.exp(-((u - 0.5) / 0.078) ** 2 - ((v - 0.445) / 0.022) ** 2) * 0.24
        for c in range(3):
            grad = bot_rgb[c] * (1.0 - t1) + mid_rgb[c] * t1
            grad = grad * (1.0 - t2) + top_rgb[c] * t2
            grad = grad * (0.96 + 0.06 * pn) * (1.0 - mouth_ao)
            fcol[..., c] = np.clip(grad, 0.0, 1.0)
        tex["frog_skin_col"] = _save_and_pack("XYZ_FrogSkin_Albedo", fcol, non_color=False)

        shand = np.zeros((256, 256, 4), dtype=np.float32)
        shand[..., 3] = 1.0
        hp = stu._fbm_2d(256, 256, (8, 20), seed=809)
        for c, bv in enumerate([0.99, 0.70, 0.04]):
            shand[..., c] = bv * (0.95 + 0.07 * hp)
        tex["skin_plain_col"] = _save_and_pack("XYZ_FrogHand_Albedo", shand, non_color=False)

        # Vivid Emerald-Green Frog Eyeball + BIG Glossy Jet-Black Pupil + Crisp Specular Glint!
        esz = 256
        ey, ex = np.mgrid[0:esz, 0:esz].astype(np.float32)
        du = (ex / esz - 0.5) * 2.0 * math.pi
        dv = (ey / esz - 0.5) * math.pi
        ang_r = np.sqrt(du * du + dv * dv)
        ecol = np.zeros((esz, esz, 4), dtype=np.float32)
        ecol[..., 3] = 1.0
        # Bright vibrant grass/emerald iris ring + LARGE crisp jet-black pupil (ang_r < 0.62!)
        iris_ring = np.clip(1.0 - (ang_r / 1.35) ** 2, 0.0, 1.0)
        pupil_mask = np.clip((ang_r - 0.56) / 0.08, 0.0, 1.0)
        glint = np.exp(-(((ex / esz - 0.465) / 0.026) ** 2 + ((ey / esz - 0.565) / 0.026) ** 2))
        glint2 = np.exp(-(((ex / esz - 0.545) / 0.013) ** 2 + ((ey / esz - 0.455) / 0.013) ** 2)) * 0.65
        for c, (ir_lo, ir_hi) in enumerate(zip([0.04, 0.34, 0.05], [0.22, 0.80, 0.16])):
            iris = ir_lo + (ir_hi - ir_lo) * iris_ring
            col_c = iris * pupil_mask + 0.008 * (1.0 - pupil_mask)
            col_c = np.clip(col_c + glint * 0.96 + glint2 * 0.75, 0.0, 1.0)
            ecol[..., c] = col_c
        tex["frog_eye_col"] = _save_and_pack("XYZ_FrogEye_Albedo", ecol, non_color=False)

    return tex


def build_glasses_and_fluffy_hair(hair_mat, metal_mat, lens_mat, is_frog=False):
    """构建图0/图1高度还原的「蓬松中偏分层次卷短发」+「细黑大圆角方框眼镜」。"""
    objs = []
    if is_frog:
        # Full fluffy parted hair crown perched naturally over top/back/sides of frog head!
        hair_cap = stu.create_loft_object(
            "XYZ_FrogHairCap",
            [
                (1.620, 0.090, 0.094, 0.0, 0.032),
                (1.672, 0.112, 0.112, 0.0, 0.018),
                (1.724, 0.118, 0.118, 0.0, 0.006),
                (1.768, 0.098, 0.104, 0.0, 0.002),
                (1.798, 0.054, 0.060, 0.0, 0.000),
            ],
            hair_mat,
            radial=28,
            subsurf=1,
            wrinkle_amp=0.048,
            wrinkle_freq=10.0,
            tag="head_rigid",
        )
        # Open inverted-V forehead window so golden forehead & parted bangs shine!
        for v in hair_cap.data.vertices:
            if v.co.y < -0.005 and v.co.z < 1.758:
                arch = 1.732 - (v.co.x / 0.102) ** 2 * 0.088
                if v.co.z < arch:
                    push = min(0.11, (arch - v.co.z) * 1.35)
                    v.co.y = min(0.025, v.co.y + push)
        hair_cap.data.update()
        objs.append(hair_cap)

        # Sweeping layered off-center parted bangs (wide flat silky locks curving cleanly without dangling spikes!)
        bang_specs = [
            ((-0.014, -0.044, 1.784), (-0.058, -0.092, 1.744), (-0.094, -0.064, 1.682), 0.032),
            ((-0.030, -0.030, 1.778), (-0.088, -0.074, 1.730), (-0.110, -0.036, 1.656), 0.030),
            ((0.004, -0.052, 1.784), (0.036, -0.098, 1.742), (0.058, -0.090, 1.686), 0.030),
            ((0.024, -0.046, 1.780), (0.074, -0.086, 1.732), (0.104, -0.054, 1.662), 0.031),
            ((0.048, -0.026, 1.766), (0.102, -0.050, 1.708), (0.110, -0.016, 1.638), 0.028),
            ((-0.050, -0.020, 1.762), (-0.102, -0.044, 1.704), (-0.108, -0.012, 1.636), 0.026),
        ]
        gz = 1.632
        gy = -0.107
        rim_rx, rim_rz = 0.0275, 0.0225
        cx_off = 0.0335
        temple_x = 0.084
    else:
        # Human form fluffy college parted haircut (slightly fuller & off-center parted matching real photo!)
        hair_cap = stu.create_loft_object(
            "XYZ_HumanHairCap",
            [
                (1.548, 0.088, 0.098, 0.0, 0.026),
                (1.606, 0.098, 0.110, 0.0, 0.016),
                (1.668, 0.106, 0.116, 0.0, 0.006),
                (1.720, 0.096, 0.108, 0.0, 0.002),
                (1.756, 0.058, 0.068, 0.0, 0.000),
            ],
            hair_mat,
            radial=26,
            subsurf=1,
            wrinkle_amp=0.038,
            wrinkle_freq=9.5,
            tag="head_rigid",
        )
        for v in hair_cap.data.vertices:
            if v.co.y < -0.010 and v.co.z < 1.725:
                arch = 1.708 - (v.co.x / 0.096) ** 2 * 0.082
                if v.co.z < arch:
                    push = min(0.095, (arch - v.co.z) * 1.25)
                    v.co.y = min(0.018, v.co.y + push)
        hair_cap.data.update()
        objs.append(hair_cap)

        bang_specs = [
            ((-0.022, -0.046, 1.744), (-0.058, -0.088, 1.708), (-0.082, -0.068, 1.658), 0.026),
            ((0.006, -0.052, 1.746), (0.034, -0.092, 1.704), (0.052, -0.086, 1.664), 0.026),
            ((0.032, -0.042, 1.738), (0.072, -0.078, 1.696), (0.092, -0.048, 1.640), 0.026),
            ((0.060, -0.020, 1.720), (0.092, -0.040, 1.672), (0.094, -0.020, 1.610), 0.022),
            ((-0.060, -0.020, 1.720), (-0.092, -0.040, 1.672), (-0.094, -0.020, 1.610), 0.022),
        ]
        # Exact alignment with photo's oversized thin wire-frame glasses (pushed cleanly forward off nose bridge!)
        gz = 1.622
        gy = -0.106
        rim_rx, rim_rz = 0.0270, 0.0225
        cx_off = 0.0315
        temple_x = 0.082

    for idx, (p0, p1, p2, r0) in enumerate(bang_specs):
        lock = stu.create_tube_along_points(
            f"XYZ_Bang_{idx}",
            [p0, p1, p2],
            [(r0, r0 * 0.34), (r0 * 0.96, r0 * 0.30), (r0 * 0.55, 0.004)],
            hair_mat,
            radial=10,
            subsurf=1,
            tag="head_rigid",
        )
        objs.append(lock)

    # Signature Oversized Thin Black Wire-Frame Rounded-Square Glasses
    for sx in (-1.0, 1.0):
        bm = bmesh.new()
        n_seg = 32
        tube_r = 0.0016
        cx = sx * cx_off
        ring_loops = []
        for i in range(n_seg):
            a = (i / n_seg) * 2.0 * math.pi
            ca, sa = math.cos(a), math.sin(a)
            px = cx + math.copysign(abs(ca) ** 0.78, ca) * rim_rx
            pz = gz + math.copysign(abs(sa) ** 0.78, sa) * rim_rz
            py = gy + abs(px - cx) * 0.14
            center = Vector((px, py, pz))
            rad_dir = Vector((ca, 0.0, sa)).normalized()
            fwd_dir = Vector((0.0, -1.0, 0.0))
            sub_ring = []
            for k in range(8):
                b = (k / 8) * 2.0 * math.pi
                pt = center + rad_dir * (math.cos(b) * tube_r) + fwd_dir * (math.sin(b) * tube_r)
                sub_ring.append(bm.verts.new(pt))
            ring_loops.append(sub_ring)
        for i in range(n_seg):
            inext = (i + 1) % n_seg
            for k in range(8):
                kn = (k + 1) % 8
                f = bm.faces.new((ring_loops[i][k], ring_loops[inext][k], ring_loops[inext][kn], ring_loops[i][kn]))
                f.smooth = True
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        rm = bpy.data.meshes.new(f"XYZ_GlassRim_{'L' if sx > 0 else 'R'}")
        bm.to_mesh(rm)
        bm.free()
        ro = bpy.data.objects.new(rm.name, rm)
        bpy.context.collection.objects.link(ro)
        ro.data.materials.append(metal_mat)
        ro["sdz_part"] = "head_rigid"
        objs.append(ro)

        bpy.ops.mesh.primitive_circle_add(vertices=28, radius=1.0, fill_type="NGON", location=(cx, gy + 0.001, gz))
        lo = bpy.context.active_object
        lo.name = f"XYZ_GlassLens_{'L' if sx > 0 else 'R'}"
        lo.rotation_euler = (math.pi * 0.5, 0.0, sx * -0.06)
        lo.scale = (rim_rx * 0.96, rim_rz * 0.96, 1.0)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        lo.data.materials.append(lens_mat)
        lo["sdz_part"] = "head_rigid"
        objs.append(lo)

        temple = stu.create_tube_along_points(
            f"XYZ_GlassTemple_{'L' if sx > 0 else 'R'}",
            [
                (sx * (cx_off + rim_rx - 0.001), gy + 0.005, gz + 0.004),
                (sx * (temple_x - 0.002), -0.036, gz + 0.005),
                (sx * temple_x, 0.012, gz + 0.002),
                (sx * (temple_x - 0.004), 0.028, gz - 0.022),
            ],
            [0.0016, 0.0014, 0.0014, 0.0012],
            metal_mat,
            radial=6,
            subsurf=0,
            tag="head_rigid",
        )
        objs.append(temple)

    bridge = stu.create_tube_along_points(
        "XYZ_GlassBridge",
        [(-(cx_off - rim_rx), gy + 0.001, gz + 0.004), (0.0, gy - 0.002, gz + 0.007), ((cx_off - rim_rx), gy + 0.001, gz + 0.004)],
        [0.0016, 0.0016, 0.0016],
        metal_mat,
        radial=6,
        subsurf=0,
        tag="head_rigid",
    )
    objs.append(bridge)
    return objs


def build_human_head(face_mat, skin_plain_mat, hair_mat, metal_mat, lens_mat):
    """小姨子 · 人形态：自然完整下颌与后移颈部解剖 + 拉正高清真人脸投影 + 零重影细黑大框眼镜。"""
    objs = []
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    n_lat, n_lon = 24, 34
    head_cz = 1.622
    verts_grid = []

    for i in range(n_lat + 1):
        vf = i / n_lat
        theta = (vf - 0.5) * math.pi
        cos_t, sin_t = math.cos(theta), math.sin(theta)
        row = []
        for j in range(n_lon):
            uf = j / n_lon
            phi = (uf - 0.5) * 2.0 * math.pi - math.pi * 0.5
            x = math.cos(phi) * cos_t * 0.083
            y = math.sin(phi) * cos_t * 0.095
            z = head_cz + sin_t * 0.114

            if vf < 0.44:
                taper = 1.0 - (0.44 - vf) * 0.50
                x *= max(0.56, taper)
                if y < 0:
                    y *= 0.96 + 0.08 * math.exp(-((vf - 0.16) / 0.10) ** 2)

            cheek = math.exp(-((abs(uf - 0.5) - 0.088) / 0.050) ** 2 - ((vf - 0.44) / 0.08) ** 2)
            if y < 0:
                y -= cheek * 0.0055
                x *= 1.0 + cheek * 0.042

            if y < -0.02:
                brow = math.exp(-((uf - 0.5) / 0.13) ** 2 - ((vf - 0.60) / 0.032) ** 2)
                y -= brow * 0.0048
                sock_l = math.exp(-((uf - 0.442) / 0.026) ** 2 - ((vf - 0.535) / 0.024) ** 2)
                sock_r = math.exp(-((uf - 0.558) / 0.026) ** 2 - ((vf - 0.535) / 0.024) ** 2)
                y += (sock_l + sock_r) * 0.0040

                nose_bridge = math.exp(-((uf - 0.5) / 0.017) ** 2) * math.exp(-((vf - 0.49) / 0.058) ** 2)
                nose_tip = math.exp(-((uf - 0.5) / 0.022) ** 2 - ((vf - 0.435) / 0.024) ** 2)
                nose_wings = (
                    math.exp(-((uf - 0.474) / 0.011) ** 2 - ((vf - 0.428) / 0.014) ** 2)
                    + math.exp(-((uf - 0.526) / 0.011) ** 2 - ((vf - 0.428) / 0.014) ** 2)
                )
                y -= nose_bridge * 0.009 + nose_tip * 0.010 + nose_wings * 0.0045

                mouth_u = math.exp(-((uf - 0.5) / 0.035) ** 2 - ((vf - 0.345) / 0.013) ** 2)
                mouth_l = math.exp(-((uf - 0.5) / 0.031) ** 2 - ((vf - 0.322) / 0.014) ** 2)
                mouth_crease = math.exp(-((uf - 0.5) / 0.032) ** 2 - ((vf - 0.334) / 0.005) ** 2)
                y -= mouth_u * 0.0065 + mouth_l * 0.0080 - mouth_crease * 0.0038

            if y > 0 and vf > 0.35:
                y *= 1.08

            row.append(bm.verts.new((x, y, z)))
        verts_grid.append(row)

    for i in range(n_lat):
        v0, v1 = i / n_lat, (i + 1) / n_lat
        for j in range(n_lon):
            jn = (j + 1) % n_lon
            f = bm.faces.new((verts_grid[i][j], verts_grid[i][jn], verts_grid[i + 1][jn], verts_grid[i + 1][j]))
            f.smooth = True
            u0, u1 = j / n_lon, (j + 1) / n_lon
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    head_mesh = bpy.data.meshes.new("XYZ_HumanHead")
    bm.to_mesh(head_mesh)
    bm.free()
    head_obj = bpy.data.objects.new("XYZ_HumanHead", head_mesh)
    bpy.context.collection.objects.link(head_obj)
    head_obj.data.materials.append(face_mat)
    head_obj["sdz_part"] = "head_rigid"
    objs.append(head_obj)

    for sx in (-1.0, 1.0):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.0185, location=(sx * 0.082, 0.008, 1.612))
        ear = bpy.context.active_object
        ear.name = f"XYZ_Ear_{'L' if sx > 0 else 'R'}"
        ear.scale = (0.42, 0.72, 1.38)
        ear.rotation_euler = (0.08, 0.0, sx * -0.18)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        for p in ear.data.polygons:
            p.use_smooth = True
        ear.data.materials.append(skin_plain_mat)
        ear["sdz_part"] = "head_rigid"
        objs.append(ear)

    # Anatomically recessed human neck (sits cleanly BEHIND chin at oy=+0.014, ZERO lip/chin clipping!)
    neck_obj = stu.create_loft_object(
        "XYZ_HumanNeck",
        [
            (1.432, 0.072, 0.064, 0.0, 0.016),
            (1.474, 0.056, 0.054, 0.0, 0.015),
            (1.512, 0.051, 0.050, 0.0, 0.014),
            (1.546, 0.050, 0.049, 0.0, 0.014),
        ],
        skin_plain_mat,
        radial=20,
        subsurf=1,
        tag="neck",
    )
    objs.append(neck_obj)
    objs.extend(build_glasses_and_fluffy_hair(hair_mat, metal_mat, lens_mat, is_frog=False))
    return objs


def build_frog_head(frog_skin_mat, frog_lower_lip_mat, frog_eye_mat, mouth_in_mat, tongue_mat, teeth_mat, hair_mat, metal_mat, lens_mat):
    """
    小姨子 · 奶蛙形态 (V2 灵魂精修定版)：
    - 鲜亮金黄-暖橘渐变一体式无下巴圆锥粗脖奶蛙头
    - 圆鼓鼓外凸翠绿大眼珠 + 超大黑亮瞳孔 + 高光点
    - 极其清晰醒目的微翘憨萌笑嘴（立体上吻唇弧 + 清晰深红口腔开口 + 洁白上牙排 + 小粉舌 + 圆润下唇线！）
    - 蓬松中偏分层次卷短发 + 细黑大框眼镜
    """
    objs = []

    # 1. Iconic Seamless Golden-Yellow Conical Frog Neck+Head (z = 1.415 .. 1.756)
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    profile = [
        (1.415, 0.104, 0.094, 0.008),
        (1.452, 0.095, 0.088, 0.006),
        (1.488, 0.086, 0.082, 0.004),
        (1.524, 0.081, 0.079, 0.000),
        (1.548, 0.080, 0.080, -0.003),
        (1.568, 0.080, 0.082, -0.006),  # lower lip
        (1.584, 0.080, 0.084, -0.008),  # mouth / goofy duck-frog snout ridge!
        (1.602, 0.079, 0.081, -0.004),
        (1.632, 0.077, 0.079, 0.000),   # eye row
        (1.666, 0.074, 0.076, 0.004),
        (1.700, 0.066, 0.070, 0.006),
        (1.730, 0.052, 0.056, 0.006),
        (1.750, 0.030, 0.034, 0.006),
        (1.762, 0.006, 0.006, 0.006),
    ]
    n_rings = len(profile)
    n_lon = 36
    rings_v = []

    for ri, (z, rx, ry, oy) in enumerate(profile):
        row = []
        for j in range(n_lon):
            uf = j / n_lon
            phi = (uf - 0.5) * 2.0 * math.pi - math.pi * 0.5
            x = math.cos(phi) * rx
            y = oy + math.sin(phi) * ry
            if y < -0.01:
                # Iconic soft forward-protruding goofy upper snout right above the smiling mouth!
                snout = math.exp(-((uf - 0.5) / 0.145) ** 2 - ((z - 1.592) / 0.025) ** 2)
                y -= snout * 0.020
                lower_lip = math.exp(-((uf - 0.5) / 0.125) ** 2 - ((z - 1.556) / 0.020) ** 2)
                y -= lower_lip * 0.010
            row.append(bm.verts.new((x, y, z)))
        rings_v.append(row)

    for i in range(n_rings - 1):
        v0, v1 = i / (n_rings - 1), (i + 1) / (n_rings - 1)
        for j in range(n_lon):
            jn = (j + 1) % n_lon
            f = bm.faces.new((rings_v[i][j], rings_v[i][jn], rings_v[i + 1][jn], rings_v[i + 1][j]))
            f.smooth = True
            u0, u1 = j / n_lon, (j + 1) / n_lon
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv
    bm.faces.new(rings_v[0][::-1])
    bm.faces.new(rings_v[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    frog_mesh = bpy.data.meshes.new("XYZ_FrogHeadNeck")
    bm.to_mesh(frog_mesh)
    bm.free()
    frog_obj = bpy.data.objects.new("XYZ_FrogHeadNeck", frog_mesh)
    bpy.context.collection.objects.link(frog_obj)
    frog_obj.data.materials.append(frog_skin_mat)
    frog_obj["sdz_part"] = "neck"
    objs.append(frog_obj)

    # 2. Big Protruding Vivid Emerald-Green Frog Eyeballs with Huge Jet-Black Pupils!
    for sx in (-1.0, 1.0):
        ebm = bmesh.new()
        euv = ebm.loops.layers.uv.new("UVMap")
        elats, elons = 18, 26
        er = 0.0210
        ec = Vector((sx * 0.0330, -0.0790, 1.632))
        egrid = []
        for i in range(elats + 1):
            vf = i / elats
            th = (vf - 0.5) * math.pi
            ct, st = math.cos(th), math.sin(th)
            erow = []
            for j in range(elons):
                uf = j / elons
                ph = (uf - 0.5) * 2.0 * math.pi - math.pi * 0.5
                ex = ec.x + math.cos(ph) * ct * er
                ey = ec.y + math.sin(ph) * ct * (er * 0.90)
                ez = ec.z + st * er
                erow.append(ebm.verts.new((ex, ey, ez)))
            egrid.append(erow)
        for i in range(elats):
            v0, v1 = i / elats, (i + 1) / elats
            for j in range(elons):
                jn = (j + 1) % elons
                f = ebm.faces.new((egrid[i][j], egrid[i][jn], egrid[i + 1][jn], egrid[i + 1][j]))
                f.smooth = True
                u0, u1 = j / elons, (j + 1) / elons
                for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                    loop[euv].uv = uv
        bmesh.ops.recalc_face_normals(ebm, faces=ebm.faces)
        emesh = bpy.data.meshes.new(f"XYZ_FrogEye_{'L' if sx > 0 else 'R'}")
        ebm.to_mesh(emesh)
        ebm.free()
        eobj = bpy.data.objects.new(emesh.name, emesh)
        bpy.context.collection.objects.link(eobj)
        eobj.data.materials.append(frog_eye_mat)
        eobj["sdz_part"] = "head_rigid"
        objs.append(eobj)

    # 3. Crystal-Clear Goofy Smiling Frog Mouth sitting cleanly ON the front snout surface (ZERO clipping!)
    # Curved smiling dark-crimson mouth aperture + clean white upper teeth strip + pink tongue + sculpted yellow lip rims!
    mouth_back = stu.create_tube_along_points(
        "XYZ_FrogMouthCavity",
        [
            (-0.036, -0.088, 1.576),
            (-0.020, -0.099, 1.572),
            (0.000, -0.104, 1.571),
            (0.020, -0.099, 1.572),
            (0.036, -0.088, 1.576),
        ],
        [(0.0022, 0.0028), (0.0045, 0.0072), (0.0052, 0.0085), (0.0045, 0.0072), (0.0022, 0.0028)],
        mouth_in_mat,
        radial=12,
        subsurf=1,
        tag="head_rigid",
    )
    objs.append(mouth_back)

    # Bright clean white upper teeth smiling right under the upper snout rim!
    teeth = stu.create_tube_along_points(
        "XYZ_FrogTeeth",
        [
            (-0.026, -0.096, 1.576),
            (-0.013, -0.104, 1.575),
            (0.000, -0.107, 1.575),
            (0.013, -0.104, 1.575),
            (0.026, -0.096, 1.576),
        ],
        [(0.0022, 0.0025), (0.0032, 0.0035), (0.0034, 0.0038), (0.0032, 0.0035), (0.0022, 0.0025)],
        teeth_mat,
        radial=10,
        subsurf=1,
        tag="head_rigid",
    )
    objs.append(teeth)

    # Soft pink tongue peeking along lower mouth rim
    tongue = stu.create_tube_along_points(
        "XYZ_FrogTongue",
        [
            (-0.018, -0.099, 1.568),
            (0.000, -0.106, 1.567),
            (0.018, -0.099, 1.568),
        ],
        [(0.0026, 0.0024), (0.0034, 0.0030), (0.0026, 0.0024)],
        tongue_mat,
        radial=8,
        subsurf=1,
        tag="head_rigid",
    )
    objs.append(tongue)

    # Sculpted golden upper snout lip overhanging teeth cleanly + lower smile lip cushion!
    upper_lip = stu.create_tube_along_points(
        "XYZ_FrogUpperLip",
        [
            (-0.040, -0.086, 1.580),
            (-0.022, -0.101, 1.581),
            (0.000, -0.109, 1.582),
            (0.022, -0.101, 1.581),
            (0.040, -0.086, 1.580),
        ],
        [(0.005, 0.004), (0.0085, 0.0062), (0.0095, 0.0068), (0.0085, 0.0062), (0.005, 0.004)],
        frog_skin_mat,
        radial=10,
        subsurf=1,
        tag="head_rigid",
    )
    objs.append(upper_lip)

    lower_lip = stu.create_tube_along_points(
        "XYZ_FrogLowerLip",
        [
            (-0.036, -0.087, 1.572),
            (-0.018, -0.099, 1.563),
            (0.000, -0.105, 1.561),
            (0.018, -0.099, 1.563),
            (0.036, -0.087, 1.572),
        ],
        [(0.0045, 0.0035), (0.0068, 0.0048), (0.0072, 0.0052), (0.0068, 0.0048), (0.0045, 0.0035)],
        frog_lower_lip_mat,
        radial=10,
        subsurf=1,
        tag="head_rigid",
    )
    objs.append(lower_lip)

    objs.extend(build_glasses_and_fluffy_hair(hair_mat, metal_mat, lens_mat, is_frog=True))
    return objs


def build_hoodie_body_and_limbs(hoodie_mat, sleeve_mat, pants_mat, tee_mat, skin_plain_mat, shoe_mat, cord_mat):
    """44 骨墨绿色抽绳纯棉连帽卫衣 + 休闲长裤 + 复古帆布鞋 + 20 骨五指手。"""
    objs = []

    hoodie = stu.create_loft_object(
        "XYZ_HoodieTorso",
        [
            (0.845, 0.174, 0.122, 0.0, 0.008),
            (0.905, 0.194, 0.136, 0.0, 0.005),
            (1.020, 0.184, 0.128, 0.0, -0.004),
            (1.150, 0.196, 0.136, 0.0, 0.002),
            (1.275, 0.210, 0.140, 0.0, 0.006),
            (1.385, 0.226, 0.130, 0.0, 0.005),
            (1.440, 0.155, 0.106, 0.0, 0.006),
            (1.472, 0.106, 0.098, 0.0, 0.004),
        ],
        hoodie_mat,
        radial=32,
        subsurf=1,
        wrinkle_amp=0.032,
        wrinkle_freq=13.0,
        uv_front_axis="-Y",
        tag="torso",
    )
    objs.append(hoodie)

    collar_pts = []
    for k in range(19):
        a = (k / 18.0) * 2.0 * math.pi
        cx = math.cos(a) * 0.106
        cy = 0.012 + math.sin(a) * 0.098
        cz = 1.464 + (0.018 if math.sin(a) > 0 else -0.014 * (-math.sin(a)))
        collar_pts.append((cx, cy, cz))
    hood_collar = stu.create_tube_along_points(
        "XYZ_HoodCollarRoll",
        collar_pts,
        [0.025 + 0.006 * math.sin(k * 1.1) for k in range(len(collar_pts))],
        hoodie_mat,
        radial=10,
        subsurf=1,
        tag="torso",
    )
    objs.append(hood_collar)

    rear_hood = stu.create_loft_object(
        "XYZ_HoodDrapedBack",
        [
            (1.315, 0.095, 0.036, 0.0, 0.142),
            (1.365, 0.132, 0.056, 0.0, 0.145),
            (1.425, 0.140, 0.068, 0.0, 0.126),
            (1.472, 0.118, 0.054, 0.0, 0.088),
        ],
        hoodie_mat,
        radial=20,
        subsurf=1,
        wrinkle_amp=0.05,
        wrinkle_freq=10.0,
        tag="torso",
    )
    objs.append(rear_hood)

    # Matching deep forest-green braided cotton hoodie drawstrings!
    for sx in (-1.0, 1.0):
        cord = stu.create_tube_along_points(
            f"XYZ_Drawstring_{'L' if sx > 0 else 'R'}",
            [
                (sx * 0.044, -0.088, 1.454),
                (sx * 0.052, -0.134, 1.385),
                (sx * 0.048, -0.146, 1.305),
                (sx * 0.054, -0.145, 1.225),
            ],
            [0.0044, 0.0046, 0.0046, 0.0042],
            cord_mat,
            radial=8,
            subsurf=0,
            tag="torso",
        )
        objs.append(cord)

    # Crisp White Crew-Neck Undershirt Collar peeking above the dark green hoodie neckline!
    tee = stu.create_loft_object(
        "XYZ_WhiteTeePeek",
        [
            (1.402, 0.092, 0.086, 0.0, -0.006),
            (1.454, 0.088, 0.086, 0.0, -0.002),
            (1.484, 0.080, 0.078, 0.0, 0.002),
        ],
        tee_mat,
        radial=20,
        subsurf=1,
        tag="torso",
    )
    objs.append(tee)

    body_std, finger_rig_data = stu.build_weathered_uniform_and_body(
        hoodie_mat, sleeve_mat, pants_mat, pants_mat, tee_mat, skin_plain_mat, shoe_mat
    )
    for o in body_std:
        if o.name in ("JacketTorso", "WhiteUndershirt"):
            bpy.data.objects.remove(o, do_unlink=True)
        else:
            objs.append(o)

    return objs, finger_rig_data


def add_facial_shape_keys(mesh_obj, is_frog=False):
    """
    为小姨子（人形态 / 奶蛙形态）注入原生 glTF Morph Targets:
    - Basis: 原始绑定形态
    - Blink: 自然眨眼（奶蛙翠绿大眼垂直闭合 / 人形态上眼睑自然下压）
    - Talk:  实时嘴型联动（奶蛙下唇+小粉舌+深红口腔下延+金下颌跟随 / 人形态下唇与下颌开合）
    必须在 build_armature_and_skin 合并网面并应用 Subsurf 之后调用。
    """
    mesh = mesh_obj.data
    mat_names = [m.name if m else "" for m in mesh.materials]
    vert_mats = [set() for _ in range(len(mesh.vertices))]
    for poly in mesh.polygons:
        mname = mat_names[poly.material_index] if poly.material_index < len(mat_names) else ""
        for vi in poly.vertices:
            vert_mats[vi].add(mname)

    mesh_obj.shape_key_add(name="Basis", from_mix=False)
    sk_blink = mesh_obj.shape_key_add(name="Blink", from_mix=False)
    sk_talk = mesh_obj.shape_key_add(name="Talk", from_mix=False)
    sk_blink.value = 0.0
    sk_talk.value = 0.0

    blink_moved = 0
    talk_moved = 0

    for i, v in enumerate(mesh.vertices):
        x, y, z = v.co.x, v.co.y, v.co.z
        mats = vert_mats[i]

        if is_frog:
            # --- Frog Blink: squash both protruding emerald eyes smoothly into a cheerful squint ---
            if "Mat_XYZ_FrogEye" in mats:
                new_z = 1.632 + (z - 1.632) * 0.12
                sk_blink.data[i].co = (x, y + 0.0025, new_z)
                blink_moved += 1

            # --- Frog Talk: lower lip + tongue + lower mouth cavity + seamless golden jaw stretch ---
            if "Mat_XYZ_FrogLowerLip" in mats:
                wx = math.cos(min(1.0, abs(x) / 0.044) * math.pi * 0.5)
                sk_talk.data[i].co = (x, y + 0.0032 * wx, z - 0.0185 * wx)
                talk_moved += 1
            elif "Mat_XYZ_FrogTongue" in mats:
                wx = math.cos(min(1.0, abs(x) / 0.036) * math.pi * 0.5)
                sk_talk.data[i].co = (x, y + 0.0025 * wx, z - 0.0155 * wx)
                talk_moved += 1
            elif "Mat_XYZ_FrogMouth" in mats and z < 1.5735:
                wx = math.cos(min(1.0, abs(x) / 0.042) * math.pi * 0.5)
                depth = min(1.0, max(0.0, (1.5735 - z) / 0.0085))
                sk_talk.data[i].co = (x, y + 0.0020 * wx, z - 0.0170 * wx * (0.40 + 0.60 * depth))
                talk_moved += 1
            elif "Mat_XYZ_FrogSkin" in mats and 1.520 < z < 1.573 and y < -0.052 and abs(x) < 0.052:
                wx = math.cos(min(1.0, abs(x) / 0.052) * math.pi * 0.5)
                if z <= 1.556:
                    wz = math.sin(max(0.0, (z - 1.520) / 0.036) * math.pi * 0.5)
                else:
                    wz = math.cos(min(1.0, (z - 1.556) / 0.017) * math.pi * 0.5)
                w = wx * wz
                if w > 0.01:
                    sk_talk.data[i].co = (x, y + 0.0025 * w, z - 0.0145 * w)
                    talk_moved += 1
        else:
            # --- Human Blink: upper eyelids over both photo eyes (z ~ 1.630..1.654) ---
            if "Mat_XYZ_HumanFace" in mats and 1.626 < z < 1.654 and y < -0.064 and 0.009 < abs(x) < 0.056:
                ex_dist = abs(abs(x) - 0.0315) / 0.024
                if ex_dist < 1.0:
                    wx = math.cos(ex_dist * math.pi * 0.5)
                    wz = math.sin(max(0.0, min(1.0, (z - 1.626) / 0.028)) * math.pi)
                    w = wx * wz
                    if w > 0.01:
                        sk_blink.data[i].co = (x, y - 0.0018 * w, z - 0.0092 * w)
                        blink_moved += 1

            # --- Human Talk: lower lip + chin/jaw articulation (z ~ 1.508..1.566) ---
            if "Mat_XYZ_HumanFace" in mats and 1.508 < z < 1.566 and y < -0.022 and abs(x) < 0.058:
                wx = math.cos(min(1.0, abs(x) / 0.058) * math.pi * 0.5)
                if z <= 1.552:
                    wz = math.sin(max(0.0, (z - 1.508) / 0.044) * math.pi * 0.5)
                else:
                    wz = math.cos(min(1.0, (z - 1.552) / 0.014) * math.pi * 0.5)
                w = wx * wz
                if w > 0.01:
                    sk_talk.data[i].co = (x, y + 0.0036 * w, z - 0.0135 * w)
                    talk_moved += 1

    mesh.update()
    print(f"  [ShapeKeys] {'frog' if is_frog else 'human'}: Blink={blink_moved} verts, Talk={talk_moved} verts")
    return sk_blink, sk_talk


def _build_and_export_variant(variant):
    is_frog = variant == "frog"
    out_glb = OUT_FROG_GLB if is_frog else OUT_HUMAN_GLB
    out_prev = SHEET_DIR / (f"blender_xiaoyizi_{variant}_preview.png")
    out_face = SHEET_DIR / (f"blender_xiaoyizi_{variant}_face.png")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = 30

    tex = build_hoodie_textures(is_frog=is_frog)
    hoodie_mat = stu.make_pbr_mat("Mat_XYZ_Hoodie", tex_col=tex["hoodie_col"], tex_rough=tex["hoodie_rough"], roughness=0.90)
    sleeve_mat = stu.make_pbr_mat("Mat_XYZ_Sleeve", tex_col=tex["sleeve_col"], tex_rough=tex["hoodie_rough"], roughness=0.90)
    cord_mat = stu.make_pbr_mat("Mat_XYZ_Cord", base_color=(0.014, 0.078, 0.042), roughness=0.92)
    pants_mat = stu.make_pbr_mat("Mat_XYZ_Pants", tex_col=tex["pants_col"], tex_rough=tex["hoodie_rough"], roughness=0.88)
    tee_mat = stu.make_pbr_mat("Mat_XYZ_WhiteTee", base_color=(0.93, 0.92, 0.89), roughness=0.88)
    skin_plain_mat = stu.make_pbr_mat("Mat_XYZ_SkinPlain", tex_col=tex["skin_plain_col"], roughness=0.46 if is_frog else 0.58)
    hair_mat = stu.make_pbr_mat("Mat_XYZ_Hair", tex_col=tex["hair_col"], roughness=0.64)
    metal_mat = stu.make_pbr_mat("Mat_XYZ_GlassesBlack", base_color=(0.025, 0.028, 0.032), roughness=0.20, metallic=0.85)
    lens_mat = stu.make_pbr_mat("Mat_XYZ_GlassesLens", base_color=(0.90, 0.98, 1.00), roughness=0.04, metallic=0.08, alpha=0.06)
    shoe_mat = stu.make_pbr_mat("Mat_XYZ_Sneaker", tex_col=tex["shoe_col"], roughness=0.80)

    if is_frog:
        frog_skin_mat = stu.make_pbr_mat("Mat_XYZ_FrogSkin", tex_col=tex["frog_skin_col"], roughness=0.44)
        frog_lower_lip_mat = stu.make_pbr_mat("Mat_XYZ_FrogLowerLip", tex_col=tex["frog_skin_col"], roughness=0.44)
        frog_eye_mat = stu.make_pbr_mat("Mat_XYZ_FrogEye", tex_col=tex["frog_eye_col"], roughness=0.10, metallic=0.04)
        mouth_in_mat = stu.make_pbr_mat("Mat_XYZ_FrogMouth", base_color=(0.24, 0.03, 0.04), roughness=0.38)
        tongue_mat = stu.make_pbr_mat("Mat_XYZ_FrogTongue", base_color=(0.76, 0.24, 0.25), roughness=0.42)
        teeth_mat = stu.make_pbr_mat("Mat_XYZ_FrogTeeth", base_color=(0.98, 0.97, 0.95), roughness=0.18)
        head_objs = build_frog_head(frog_skin_mat, frog_lower_lip_mat, frog_eye_mat, mouth_in_mat, tongue_mat, teeth_mat, hair_mat, metal_mat, lens_mat)
    else:
        face_mat = stu.make_pbr_mat("Mat_XYZ_HumanFace", tex_col=tex["face_col"], roughness=0.58)
        head_objs = build_human_head(face_mat, skin_plain_mat, hair_mat, metal_mat, lens_mat)

    body_objs, finger_rig_data = build_hoodie_body_and_limbs(
        hoodie_mat, sleeve_mat, pants_mat, tee_mat, skin_plain_mat, shoe_mat, cord_mat
    )
    arm_obj, mesh_obj = stu.build_armature_and_skin(head_objs + body_objs, finger_rig_data)

    # Rigid head weight above z=1.545 for seamless frog head-neck + smooth neck bend at z=1.445..1.545
    if is_frog:
        vgroups = mesh_obj.vertex_groups
        all_vgs = [vg for vg in vgroups]
        vg_head = vgroups.get("Head")
        vg_neck = vgroups.get("Neck")
        if vg_head and vg_neck:
            for v in mesh_obj.data.vertices:
                z = v.co.z
                if z > 1.545 and abs(v.co.x) < 0.145:
                    for vg in all_vgs:
                        vg.remove([v.index])
                    vg_head.add([v.index], 1.0, "REPLACE")
                elif 1.445 <= z <= 1.545 and abs(v.co.x) < 0.115 and abs(v.co.y) < 0.115:
                    t = (z - 1.445) / 0.100
                    for vg in all_vgs:
                        vg.remove([v.index])
                    vg_neck.add([v.index], max(0.05, 1.0 - t), "REPLACE")
                    vg_head.add([v.index], max(0.05, t), "REPLACE")

    add_facial_shape_keys(mesh_obj, is_frog=is_frog)

    created = stu.build_nla_animations(arm_obj)
    actions_map = {name: act for name, act, _ in created}

    bpy.ops.object.select_all(action="DESELECT")
    arm_obj.select_set(True)
    mesh_obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(out_glb),
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=False,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_skins=True,
        export_morph=True,
        export_morph_normal=False,
        export_morph_tangent=False,
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_nla_strips=True,
        export_bake_animation=True,
        export_optimize_animation_size=True,
    )
    tri_count = sum(len(p.vertices) - 2 for p in mesh_obj.data.polygons)
    size_mb = out_glb.stat().st_size / (1024 * 1024)
    sk_names = [k.name for k in mesh_obj.data.shape_keys.key_blocks] if mesh_obj.data.shape_keys else []
    print(f"[SDZGTA Xiaoyizi-{variant}] Exported {out_glb.name}: {size_mb:.2f} MB | {tri_count} tris | {len(arm_obj.data.bones)} bones | {len(created)} NLA clips | shapeKeys={sk_names}")

    # Render 3-pose full body + tight bust close-up
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.film_transparent = False
    if scene.world is None:
        scene.world = bpy.data.worlds.new("StudioWorld")
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.76, 0.72, 0.75, 1.0)
        bg.inputs[1].default_value = 0.85

    for lname, energy, loc, rot in [
        ("KeyL", 280, (-2.2, -3.2, 2.8), (0.95, 0.0, -0.62)),
        ("FillL", 130, (2.6, -2.4, 1.8), (1.15, 0.0, 0.78)),
        ("RimL", 190, (0.4, 2.8, 2.6), (-1.05, 0.0, 0.12)),
    ]:
        ldata = bpy.data.lights.new(lname, type="AREA")
        ldata.energy = energy
        ldata.size = 2.2
        lobj = bpy.data.objects.new(lname, ldata)
        lobj.location = loc
        lobj.rotation_euler = rot
        bpy.context.collection.objects.link(lobj)

    arm_obj.location = (-0.75, 0.0, 0.0)
    arm_obj.animation_data.use_nla = False
    arm_obj.animation_data.action = actions_map["Idle"]

    arm2 = arm_obj.copy()
    arm2.data = arm_obj.data.copy()
    mesh2 = mesh_obj.copy()
    mesh2.data = mesh_obj.data.copy()
    mesh2.parent = arm2
    mesh2.modifiers["Armature"].object = arm2
    bpy.context.collection.objects.link(arm2)
    bpy.context.collection.objects.link(mesh2)
    arm2.location = (0.0, 0.0, 0.0)
    arm2.rotation_euler = (0.0, 0.0, -0.52)
    arm2.animation_data.use_nla = False
    arm2.animation_data.action = actions_map["Walk"]

    arm3 = arm_obj.copy()
    arm3.data = arm_obj.data.copy()
    mesh3 = mesh_obj.copy()
    mesh3.data = mesh_obj.data.copy()
    mesh3.parent = arm3
    mesh3.modifiers["Armature"].object = arm3
    bpy.context.collection.objects.link(arm3)
    bpy.context.collection.objects.link(mesh3)
    arm3.location = (0.78, 0.0, 0.0)
    arm3.rotation_euler = (0.0, 0.0, math.pi * 0.88)
    arm3.animation_data.use_nla = False
    arm3.animation_data.action = actions_map["CrouchIdle"]

    scene.frame_set(9)
    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = 45
    cam_obj = bpy.data.objects.new("PreviewCam", cam_data)
    cam_obj.location = (0.0, -4.65, 0.94)
    cam_obj.rotation_euler = (math.pi * 0.495, 0.0, 0.0)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    scene.render.filepath = str(out_prev)
    bpy.ops.render.render(write_still=True)

    cam_obj.location = (-0.54, -1.08, 1.56)
    cam_data.lens = 74
    cam_obj.rotation_euler = (math.pi * 0.49, 0.0, 0.20)
    scene.render.resolution_x = 720
    scene.render.resolution_y = 720
    scene.render.filepath = str(out_face)
    bpy.ops.render.render(write_still=True)

    if TMP_DIR.exists():
        for p in TMP_DIR.glob("*.png"):
            try:
                p.unlink()
            except Exception:
                pass
        try:
            TMP_DIR.rmdir()
        except Exception:
            pass


def main():
    _build_and_export_variant("human")
    _build_and_export_variant("frog")


if __name__ == "__main__":
    main()
