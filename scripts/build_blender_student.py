"""
SDZGTA V2.2 原生 Blender 4.3.2 高精度写实校服男学生角色建模、PBR 贴图、23 骨骼绑定与 6 套 NLA 动画导出管线
完全基于已验收的六视图 (docs/character_sheets/sdz_student_6view.jpg)：
- 18 岁俊秀中国男高中生（正常修长身材 1.77m，立体五官、眉眼唇耳、真实眼球、层次黑短发、细银边眼镜）
- 做旧蓝白校服拉链运动外套（褪色天青蓝 + 深蓝 V 字肩胸拼接 + 臂部双白条纹 + 白色圆领棉 T 内搭 + 3D 织物褶皱）
- 做旧深蓝校裤（外侧双白条纹 + 脚踝自然堆褶）+ 做旧白灰复古帆布鞋（鞋头胶包、黑滚边、鞋带、鞋底精确 Z=0.000m）
- 23 根标准人形骨骼 Armature + 解析 Hermite 平滑蒙皮权重（零热求解失败、眼镜/眼球零形变）
- 6 套生物力学循环 NLA 骨骼动画：Idle / Walk / Run / CrouchIdle / CrouchWalk / Jump
- 导出：public/assets/sdz_student.glb + 离线三视角质感预览图 docs/character_sheets/blender_student_preview.png
"""
import math
import os
from pathlib import Path
import numpy as np
import bpy
import bmesh
from mathutils import Vector, Euler, Matrix

ROOT = Path(__file__).resolve().parent.parent
OUT_GLB = ROOT / "public" / "assets" / "sdz_student.glb"
OUT_PREVIEW = ROOT / "docs" / "character_sheets" / "blender_student_preview.png"
OUT_GLB.parent.mkdir(parents=True, exist_ok=True)
OUT_PREVIEW.parent.mkdir(parents=True, exist_ok=True)


TMP_TEX_DIR = ROOT / ".tmp_blender_tex"
TMP_TEX_DIR.mkdir(parents=True, exist_ok=True)


# =============================================================================
# 1. Procedural High-Resolution NumPy PBR Texture Generators (Saved PNG -> Packed into GLB)
# =============================================================================
def _make_blender_image(name, rgba_float32, non_color=False):
    h, w, _ = rgba_float32.shape
    img = bpy.data.images.new(name, width=w, height=h, alpha=True, float_buffer=False)
    img.pixels.foreach_set(np.clip(rgba_float32, 0.0, 1.0).ravel())
    img.update()
    png_path = TMP_TEX_DIR / f"{name}.png"
    img.filepath_raw = str(png_path)
    img.file_format = "PNG"
    img.save()
    img.reload()
    img.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    img.pack()
    return img


def _fbm_2d(h, w, freqs=(4, 9, 21, 47), seed=42):
    """Isotropic non-grid organic multi-angle fBM noise (zero checkerboard/diamond pattern!)."""
    rng = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    u = xx / w * 2.0 * np.pi
    v = yy / h * 2.0 * np.pi
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 0.55
    for f in freqs:
        for _ in range(5):
            ang = rng.uniform(0, 2.0 * np.pi)
            kx = round(math.cos(ang) * f)
            ky = round(math.sin(ang) * f)
            if kx == 0 and ky == 0:
                kx = f
            ph = rng.uniform(0, 6.28)
            acc += (amp * 0.25) * np.sin(u * kx + v * ky + ph)
        amp *= 0.56
    acc = (acc - acc.min()) / max(1e-5, acc.max() - acc.min())
    return acc


def _load_ref_face_patch(sz=512):
    """Load exact photorealistic Front face patch from docs/character_sheets/sdz_student_6view.jpg via Blender."""
    ref_path = ROOT / "docs" / "character_sheets" / "sdz_student_6view.jpg"
    if not ref_path.exists():
        return None
    ref_img = bpy.data.images.load(str(ref_path), check_existing=True)
    rw, rh = ref_img.size[0], ref_img.size[1]
    pix = np.empty(rw * rh * 4, dtype=np.float32)
    ref_img.pixels.foreach_get(pix)
    # Blender image pixels are bottom-up (row 0 = bottom); flip to top-down for easy pixel coords
    arr = pix.reshape((rh, rw, 4))[::-1, :, :3].copy()
    bpy.data.images.remove(ref_img)

    # Exact Front face region in 1344x756 sheet: cx=182, face width x=[148..216], hair-brow-chin y=[116..198]
    x0, x1 = int(rw * 147 / 1344), int(rw * 217 / 1344)
    y0, y1 = int(rh * 116 / 756), int(rh * 198 / 756)
    crop = arr[y0:y1, x0:x1, :]  # (ch, cw, 3), top-down

    # Bilinear resample to target face canvas & blend seamlessly onto cylindrical face UV!
    # Sample cheek average skin color from the real photo for 100% consistent skin tone
    ch, cw, _ = crop.shape
    skin_sample = crop[int(ch * 0.54):int(ch * 0.68), int(cw * 0.25):int(cw * 0.38), :].mean(axis=(0, 1))

    # Build 512x512 cylindrical HeadMesh UV texture (bottom-up for Blender):
    # u=0.5 is front center (-Y), front face occupies u in [0.33, 0.67], v in [0.16, 0.86]
    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    u = xx / sz
    v = yy / sz  # 0=chin bottom, 1=crown top

    out = np.zeros((sz, sz, 4), dtype=np.float32)
    out[..., 3] = 1.0
    fnoise = _fbm_2d(sz, sz, (8, 20, 48), seed=202)
    for c in range(3):
        out[..., c] = skin_sample[c] * (0.94 + 0.08 * fnoise)

    # Map cylindrical front patch u in [0.315..0.685], v in [0.16..0.88] -> natural exact handsome aspect ratio!
    fx = (u - 0.315) / (0.685 - 0.315)
    fy = 1.0 - (v - 0.15) / (0.87 - 0.15)

    # Smooth oval alpha feather so face blends invisibly into surrounding skin tone!
    dx = (fx - 0.5) / 0.45
    dy = (fy - 0.50) / 0.46
    rad = np.sqrt(dx * dx + dy * dy)
    alpha = np.clip(1.0 - np.clip((rad - 0.68) / 0.32, 0.0, 1.0), 0.0, 1.0)
    alpha = alpha * alpha * (3.0 - 2.0 * alpha)

    sx = np.clip(fx * (cw - 1), 0, cw - 1.001)
    sy = np.clip(fy * (ch - 1), 0, ch - 1.001)
    x_i = sx.astype(np.int32)
    y_i = sy.astype(np.int32)
    tx = (sx - x_i)[..., None]
    ty = (sy - y_i)[..., None]
    c00 = crop[y_i, x_i]
    c10 = crop[y_i, x_i + 1]
    c01 = crop[y_i + 1, x_i]
    c11 = crop[y_i + 1, x_i + 1]
    sampled = (c00 * (1 - tx) + c10 * tx) * (1 - ty) + (c01 * (1 - tx) + c11 * tx) * ty

    out[..., :3] = out[..., :3] * (1.0 - alpha[..., None]) + sampled * alpha[..., None]
    return out, skin_sample


def build_pbr_textures():
    """Generate high-detail weathered tracksuit jacket, pants, skin, hair, sneaker PBR maps."""
    textures = {}

    # --- A. Weathered Vintage Jacket Fabric (512x512) ---
    # UV layout: u in [0,1] wraps around torso/sleeve (front center = 0.5 for torso, outer top = 0.5 for sleeve), v in [0,1] bottom->top
    sz = 512
    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    u = xx / sz
    v = yy / sz  # 0=bottom hem, 1=collar
    noise = _fbm_2d(sz, sz, (4, 11, 29, 64), seed=101)
    twill = 0.5 + 0.5 * np.sin((xx + yy) * 1.45) * np.cos((xx - yy) * 0.45)

    # Sun-faded slate-sky-blue body (#5d81a4) + dark-navy V-chevron chest/back yoke (#202d45)
    # Front is around u=0.25 (or u=0.5 depending on cylinder seam); we map u=0.5 as front center (-Y) and u=0/1 as back center (+Y)!
    front_dist = np.abs(u - 0.5)  # 0 at front center, 0.5 at back center
    # V-chevron dips at front center (v=0.60 -> 0.73), high horizontal navy yoke across back (v=0.67) matching 6-view!
    yoke_line = np.where(front_dist < 0.26, 0.58 + (front_dist / 0.26) * 0.13, 0.67)
    is_yoke = v > yoke_line
    is_hem = (v < 0.085)
    is_collar = (v > 0.945)
    # Subtle fine brushed-metal front zipper (3mm width)
    is_zip = (np.abs(u - 0.50) < 0.0045) & (v > 0.03) & (v < 0.94)
    # Slanted welt pockets on front lower left/right
    pock_l = (u > 0.34) & (u < 0.44) & (np.abs((v - 0.24) - (u - 0.39) * 0.55) < 0.009)
    pock_r = (u > 0.56) & (u < 0.66) & (np.abs((v - 0.24) + (u - 0.61) * 0.55) < 0.009)
    is_pocket_seam = pock_l | pock_r

    col = np.zeros((sz, sz, 4), dtype=np.float32)
    col[..., 3] = 1.0
    # Authentic sun-washed vintage sky-blue & deep-navy matching sdz_student_6view.jpg
    base_blue = np.array([0.36, 0.49, 0.63], dtype=np.float32)
    navy_yoke = np.array([0.11, 0.15, 0.25], dtype=np.float32)
    rib_blue = np.array([0.30, 0.42, 0.55], dtype=np.float32)
    fade = 0.89 + 0.18 * noise + 0.025 * twill
    for c in range(3):
        layer = np.where(is_yoke, navy_yoke[c], np.where(is_hem, rib_blue[c], base_blue[c]))
        layer = layer * fade + (0.03 * (noise - 0.5))
        layer = np.where(is_collar, base_blue[c] * 0.95 * fade, layer)
        layer = np.where(is_pocket_seam, layer * 0.72, layer)
        layer = np.where(is_zip, 0.24 + 0.12 * twill, layer)
        col[..., c] = layer
    yoke_seam = np.abs(v - yoke_line) < 0.004
    col[yoke_seam, :3] *= 0.74
    textures["jacket_col"] = _make_blender_image("SDZ_Jacket_Albedo", col, non_color=False)

    rough = np.zeros((sz, sz, 4), dtype=np.float32)
    rval = np.where(is_zip, 0.34, 0.82 + 0.10 * noise - 0.03 * twill)
    rough[..., 0] = rval
    rough[..., 1] = rval
    rough[..., 2] = rval
    rough[..., 3] = 1.0
    textures["jacket_rough"] = _make_blender_image("SDZ_Jacket_Rough", rough, non_color=True)

    # --- B. Sleeve Texture with Full Upper Navy Shoulder Cap + Twin Off-White Athletic Stripes (512x512) ---
    scol = np.zeros((sz, sz, 4), dtype=np.float32)
    scol[..., 3] = 1.0
    is_cuff = v < 0.10
    # Wrap dark-navy all around the upper shoulder cap (v > 0.72) so torso-sleeve shoulder transition is 100% seamless!
    is_sh_yoke = v > 0.72
    stripe1 = (np.abs(u - 0.466) < 0.017) & (v > 0.10)
    stripe2 = (np.abs(u - 0.534) < 0.017) & (v > 0.10)
    is_stripe = stripe1 | stripe2
    off_white = np.array([0.87, 0.85, 0.79], dtype=np.float32)
    for c in range(3):
        layer = np.where(is_sh_yoke, navy_yoke[c], np.where(is_cuff, rib_blue[c], base_blue[c]))
        layer = layer * (0.89 + 0.18 * noise + 0.025 * twill)
        layer = np.where(is_stripe, off_white[c] * (0.93 + 0.08 * noise), layer)
        scol[..., c] = layer
    textures["sleeve_col"] = _make_blender_image("SDZ_Sleeve_Albedo", scol, non_color=False)

    # --- C. Weathered Dark-Navy Track Pants (Solid Pelvis + Twin Off-White Outer-Leg Stripes) ---
    pcol = np.zeros((sz, sz, 4), dtype=np.float32)
    pcol[..., 3] = 1.0
    pcol_solid = np.zeros((sz, sz, 4), dtype=np.float32)
    pcol_solid[..., 3] = 1.0
    pants_navy = np.array([0.105, 0.145, 0.235], dtype=np.float32)
    knee_wear = np.exp(-((v - 0.48) / 0.14) ** 2) * 0.045
    p_stripe = ((np.abs(u - 0.468) < 0.016) | (np.abs(u - 0.532) < 0.016)) & (v > 0.02) & (v < 0.98)
    for c in range(3):
        base_p = (pants_navy[c] + knee_wear) * (0.89 + 0.16 * noise + 0.025 * twill)
        pcol_solid[..., c] = pants_navy[c] * (0.89 + 0.16 * noise + 0.025 * twill)
        pcol[..., c] = np.where(p_stripe, off_white[c] * (0.93 + 0.08 * noise), base_p)
    textures["pants_col"] = _make_blender_image("SDZ_Pants_Albedo", pcol, non_color=False)
    textures["pants_solid_col"] = _make_blender_image("SDZ_PantsSolid_Albedo", pcol_solid, non_color=False)

    # --- D. Photorealistic Face Albedo (Projected directly from approved sdz_student_6view.jpg!) + Plain Skin Map ---
    ref_res = _load_ref_face_patch(sz)
    if ref_res is not None:
        fcol, skin_sample = ref_res
    else:
        skin_sample = np.array([0.84, 0.67, 0.55], dtype=np.float32)
        fcol = np.ones((sz, sz, 4), dtype=np.float32)
        for c in range(3):
            fcol[..., c] = skin_sample[c]
    textures["face_col"] = _make_blender_image("SDZ_Face_Albedo", fcol, non_color=False)

    # Plain unblemished warm skin map for Neck, Ears, and 5-Finger Hands (ZERO eyebrows on neck!)
    s_plain = np.zeros((256, 256, 4), dtype=np.float32)
    s_plain[..., 3] = 1.0
    pn = _fbm_2d(256, 256, (8, 22, 46), seed=219)
    for c in range(3):
        s_plain[..., c] = skin_sample[c] * (0.94 + 0.08 * pn)
    textures["skin_plain_col"] = _make_blender_image("SDZ_SkinPlain_Albedo", s_plain, non_color=False)

    # --- E. Natural Layered Black Hair Strand Map (256x256) ---
    hsz = 256
    hy, hx = np.mgrid[0:hsz, 0:hsz].astype(np.float32)
    hnoise = _fbm_2d(hsz, hsz, (12, 32), seed=303)
    strands = 0.5 + 0.5 * np.sin(hx * 0.95 + hnoise * 6.0)
    hcol = np.zeros((hsz, hsz, 4), dtype=np.float32)
    hcol[..., 3] = 1.0
    for c, base_v in enumerate([0.055, 0.058, 0.068]):
        hcol[..., c] = base_v + strands * 0.032 + hnoise * 0.015
    textures["hair_col"] = _make_blender_image("SDZ_Hair_Albedo", hcol, non_color=False)

    # --- F. Worn Off-White Canvas Sneaker Texture (256x256) ---
    snoise = _fbm_2d(hsz, hsz, (8, 22, 54), seed=404)
    kcol = np.zeros((hsz, hsz, 4), dtype=np.float32)
    kcol[..., 3] = 1.0
    vv = hy / hsz
    foxing = np.abs(vv - 0.24) < 0.022
    sole_band = vv < 0.23
    scuff = np.where(vv < 0.30, (1.0 - snoise) * 0.14, (1.0 - snoise) * 0.05)
    for c, bv in enumerate([0.84, 0.82, 0.77]):
        layer = np.where(sole_band, bv * 0.92, bv) - scuff
        layer = np.where(foxing, 0.14, layer)
        kcol[..., c] = layer
    textures["shoe_col"] = _make_blender_image("SDZ_Shoe_Albedo", kcol, non_color=False)

    return textures


def make_pbr_mat(name, base_color=None, tex_col=None, tex_rough=None, roughness=0.72, metallic=0.0, alpha=1.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if base_color is not None:
        bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    if tex_col is not None:
        tn = nt.nodes.new("ShaderNodeTexImage")
        tn.image = tex_col
        nt.links.new(tn.outputs["Color"], bsdf.inputs["Base Color"])
    if tex_rough is not None:
        rn = nt.nodes.new("ShaderNodeTexImage")
        rn.image = tex_rough
        nt.links.new(rn.outputs["Color"], bsdf.inputs["Roughness"])
    if alpha < 0.99:
        bsdf.inputs["Alpha"].default_value = alpha
        if hasattr(mat, "blend_method"):
            mat.blend_method = "BLEND"
        if hasattr(mat, "surface_render_method"):
            mat.surface_render_method = "BLENDED"
    return mat


# =============================================================================
# 2. Quad-Lofting & Subdivided Mesh Builders (Blender +Z Up, -Y Front)
# =============================================================================
def create_loft_object(name, rings, mat, radial=20, cap_bot=True, cap_top=True,
                       subsurf=1, wrinkle_amp=0.0, wrinkle_freq=18.0,
                       uv_front_axis="-Y", tag="body"):
    """
    rings: list of (z, rx, ry, ox, oy) where -Y is front!
    uv_front_axis: '-Y' maps angle=-pi/2 -> u=0.5 (front center for torso/face/jacket)
                   '+X' maps angle=0 -> u=0.5 (outer seam for +X left sleeve/leg)
                   '-X' maps angle=pi -> u=0.5 (outer seam for -X right sleeve/leg)
    """
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    ring_verts = []
    n_rings = len(rings)

    for r_idx, (z, rx, ry, ox, oy) in enumerate(rings):
        vf = r_idx / max(1, n_rings - 1)
        row = []
        for s in range(radial):
            a = (s / radial) * 2.0 * math.pi
            # Optional organic 3D cloth fold displacement (zero at ends so seams join cleanly)
            w_env = math.sin(vf * math.pi)
            disp = 1.0
            if wrinkle_amp > 0.0 and w_env > 0.05:
                disp += wrinkle_amp * w_env * (
                    math.sin(vf * wrinkle_freq + math.sin(a * 3.0) * 1.4) * 0.65
                    + math.cos(a * 5.0 - vf * wrinkle_freq * 0.6) * 0.35
                )
            x = ox + math.cos(a) * rx * disp
            y = oy + math.sin(a) * ry * disp
            row.append(bm.verts.new((x, y, z)))
        ring_verts.append(row)

    def angle_to_u(a):
        if uv_front_axis == "-Y":
            # Map a = -pi/2 (-Y front) -> 0.5, a = +pi/2 (+Y back) -> 0.0/1.0
            d = (a + math.pi * 0.5) % (2.0 * math.pi)
            return ((d / (2.0 * math.pi)) + 0.5) % 1.0
        elif uv_front_axis == "+X":
            d = a % (2.0 * math.pi)
            return ((d / (2.0 * math.pi)) + 0.5) % 1.0
        else:  # '-X'
            d = (a - math.pi) % (2.0 * math.pi)
            return ((d / (2.0 * math.pi)) + 0.5) % 1.0

    z_min = rings[0][0]
    z_span = max(1e-4, rings[-1][0] - z_min)
    for r in range(n_rings - 1):
        v0 = (rings[r][0] - z_min) / z_span
        v1 = (rings[r + 1][0] - z_min) / z_span
        for s in range(radial):
            sn = (s + 1) % radial
            f = bm.faces.new((ring_verts[r][s], ring_verts[r][sn], ring_verts[r + 1][sn], ring_verts[r + 1][s]))
            f.smooth = True
            u0 = angle_to_u((s / radial) * 2.0 * math.pi)
            u1 = angle_to_u(((s + 1) / radial) * 2.0 * math.pi)
            if abs(u1 - u0) > 0.5:
                u1 = u1 + 1.0 if u1 < u0 else u1 - 1.0
            uvs = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
            for loop, uv in zip(f.loops, uvs):
                loop[uv_layer].uv = uv

    if cap_bot:
        z0, _, _, ox0, oy0 = rings[0]
        c0 = bm.verts.new((ox0, oy0, z0))
        for s in range(radial):
            sn = (s + 1) % radial
            f = bm.faces.new((c0, ring_verts[0][sn], ring_verts[0][s]))
            f.smooth = True
            for loop in f.loops:
                loop[uv_layer].uv = (0.5, 0.01)
    if cap_top:
        zt, _, _, oxt, oyt = rings[-1]
        ct = bm.verts.new((oxt, oyt, zt))
        for s in range(radial):
            sn = (s + 1) % radial
            f = bm.faces.new((ct, ring_verts[-1][s], ring_verts[-1][sn]))
            f.smooth = True
            for loop in f.loops:
                loop[uv_layer].uv = (0.5, 0.99)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    obj["sdz_part"] = tag

    if subsurf > 0:
        mod = obj.modifiers.new("Subsurf", "SUBSURF")
        mod.levels = subsurf
        mod.render_levels = subsurf
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.modifier_apply(modifier=mod.name)
        obj.select_set(False)
    return obj


def create_tube_along_points(name, pts, radii, mat, radial=16, subsurf=1,
                             wrinkle_amp=0.0, stripe_up_vec=Vector((0, 0, 1)), tag="arm"):
    """Build a subdivided anatomical sleeve/limb tube along a 3D centerline with U=0.5 aligned along stripe_up_vec."""
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    n = len(pts)
    ring_verts = []

    for i in range(n):
        p = Vector(pts[i])
        if i == 0:
            tan = (Vector(pts[1]) - p).normalized()
        elif i == n - 1:
            tan = (p - Vector(pts[i - 1])).normalized()
        else:
            tan = (Vector(pts[i + 1]) - Vector(pts[i - 1])).normalized()
        # Orthonormal frame where axis_u points toward stripe_up_vec (top of sleeve -> u=0.5!)
        axis_v = tan.cross(stripe_up_vec)
        if axis_v.length < 1e-4:
            axis_v = tan.cross(Vector((0, 1, 0)))
        axis_v.normalize()
        axis_u = axis_v.cross(tan).normalized()
        if axis_u.dot(stripe_up_vec) < 0:
            axis_u = -axis_u
            axis_v = -axis_v

        rx, ry = radii[i] if isinstance(radii[i], (tuple, list)) else (radii[i], radii[i])
        vf = i / max(1, n - 1)
        row = []
        for s in range(radial):
            # s = radial/2 -> a = 0 -> along +axis_u (stripe line!)
            a = ((s / radial) - 0.5) * 2.0 * math.pi
            w_env = math.sin(vf * math.pi)
            disp = 1.0
            if wrinkle_amp > 0.0 and w_env > 0.05:
                disp += wrinkle_amp * w_env * (math.sin(vf * 20.0 + math.cos(a * 2.0) * 1.6) * 0.7)
            pos = p + axis_u * (math.cos(a) * rx * disp) + axis_v * (math.sin(a) * ry * disp)
            row.append(bm.verts.new(pos))
        ring_verts.append(row)

    for r in range(n - 1):
        v0 = r / max(1, n - 1)
        v1 = (r + 1) / max(1, n - 1)
        for s in range(radial):
            sn = (s + 1) % radial
            f = bm.faces.new((ring_verts[r][s], ring_verts[r][sn], ring_verts[r + 1][sn], ring_verts[r + 1][s]))
            f.smooth = True
            u0 = s / radial
            u1 = (s + 1) / radial
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv

    # Caps
    c0 = bm.verts.new(Vector(pts[0]))
    for s in range(radial):
        sn = (s + 1) % radial
        f = bm.faces.new((c0, ring_verts[0][sn], ring_verts[0][s]))
        f.smooth = True
        for loop in f.loops:
            loop[uv_layer].uv = (0.5, 0.0)
    ct = bm.verts.new(Vector(pts[-1]))
    for s in range(radial):
        sn = (s + 1) % radial
        f = bm.faces.new((ct, ring_verts[-1][s], ring_verts[-1][sn]))
        f.smooth = True
        for loop in f.loops:
            loop[uv_layer].uv = (0.5, 1.0)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    obj["sdz_part"] = tag

    if subsurf > 0:
        mod = obj.modifiers.new("Subsurf", "SUBSURF")
        mod.levels = subsurf
        mod.render_levels = subsurf
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.modifier_apply(modifier=mod.name)
        obj.select_set(False)
    return obj


# =============================================================================
# 3. Sculpted Character Parts (Head, Face, Hair, Wire-Frame Glasses, Uniform, Hands, Sneakers)
# =============================================================================
def build_sculpted_head_and_face(face_mat, skin_plain_mat, hair_mat, metal_mat, lens_mat):
    objs = []

    # 3.1 Parametric Sculpted East-Asian Male Head (Natural 7.7-head proportion: Z = 1.503 .. 1.727, facing -Y)
    # Photorealistic eyes/brows/lips/skin projected smoothly onto sculpted brow/nose/cheek/lip/jaw geometry (ZERO googly-eye spheres!)
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    n_lat = 28
    n_lon = 36
    head_cz = 1.615
    verts_grid = []

    for i in range(n_lat + 1):
        vf = i / n_lat  # 0=chin bottom, 1=crown top
        theta = (vf - 0.5) * math.pi  # -pi/2 .. +pi/2
        cos_t = math.cos(theta)
        sin_t = math.sin(theta)
        row = []
        for j in range(n_lon):
            uf = j / n_lon
            phi = (uf - 0.5) * 2.0 * math.pi - math.pi * 0.5
            x = math.cos(phi) * cos_t * 0.079
            y = math.sin(phi) * cos_t * 0.094
            z = head_cz + sin_t * 0.112

            # Refined jawline & tapered chin
            if vf < 0.44:
                taper = 1.0 - (0.44 - vf) * 0.66
                x *= max(0.46, taper)
                if y < 0:
                    y *= 0.94 + 0.07 * math.exp(-((vf - 0.14) / 0.09) ** 2)

            # Subtle zygomatic arch
            cheek = math.exp(-((abs(uf - 0.5) - 0.085) / 0.045) ** 2 - ((vf - 0.45) / 0.07) ** 2)
            if y < 0:
                y -= cheek * 0.0045
                x *= 1.0 + cheek * 0.035

            # Brow, orbital concavity, straight refined nose bridge & sculpted lips
            if y < -0.02:
                brow = math.exp(-((uf - 0.5) / 0.13) ** 2 - ((vf - 0.59) / 0.032) ** 2)
                y -= brow * 0.0055
                sock_l = math.exp(-((uf - 0.442) / 0.026) ** 2 - ((vf - 0.525) / 0.024) ** 2)
                sock_r = math.exp(-((uf - 0.558) / 0.026) ** 2 - ((vf - 0.525) / 0.024) ** 2)
                y += (sock_l + sock_r) * 0.0055

                nose_bridge = math.exp(-((uf - 0.5) / 0.015) ** 2) * math.exp(-((vf - 0.49) / 0.060) ** 2)
                nose_tip = math.exp(-((uf - 0.5) / 0.019) ** 2 - ((vf - 0.435) / 0.022) ** 2)
                nose_wings = (
                    math.exp(-((uf - 0.478) / 0.009) ** 2 - ((vf - 0.428) / 0.013) ** 2)
                    + math.exp(-((uf - 0.522) / 0.009) ** 2 - ((vf - 0.428) / 0.013) ** 2)
                )
                y -= nose_bridge * 0.012 + nose_tip * 0.010 + nose_wings * 0.0045

                mouth_u = math.exp(-((uf - 0.5) / 0.032) ** 2 - ((vf - 0.358) / 0.011) ** 2)
                mouth_l = math.exp(-((uf - 0.5) / 0.028) ** 2 - ((vf - 0.336) / 0.011) ** 2)
                mouth_crease = math.exp(-((uf - 0.5) / 0.030) ** 2 - ((vf - 0.347) / 0.005) ** 2)
                chin_cleft = math.exp(-((uf - 0.5) / 0.032) ** 2 - ((vf - 0.285) / 0.018) ** 2)
                y -= mouth_u * 0.0065 + mouth_l * 0.007 - mouth_crease * 0.004 - chin_cleft * 0.0035

            if y > 0 and vf > 0.35:
                y *= 1.08

            row.append(bm.verts.new((x, y, z)))
        verts_grid.append(row)

    for i in range(n_lat):
        v0 = i / n_lat
        v1 = (i + 1) / n_lat
        for j in range(n_lon):
            jn = (j + 1) % n_lon
            f = bm.faces.new((verts_grid[i][j], verts_grid[i][jn], verts_grid[i + 1][jn], verts_grid[i + 1][j]))
            f.smooth = True
            u0 = j / n_lon
            u1 = (j + 1) / n_lon
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    head_mesh = bpy.data.meshes.new("HeadMesh")
    bm.to_mesh(head_mesh)
    bm.free()
    head_obj = bpy.data.objects.new("HeadMesh", head_mesh)
    bpy.context.collection.objects.link(head_obj)
    head_obj.data.materials.append(face_mat)
    head_obj["sdz_part"] = "head_rigid"
    objs.append(head_obj)

    # 3.2 Sculpted Ears (using plain skin material, matched to head_cz = 1.615!)
    for sx in (-1.0, 1.0):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.018, location=(sx * 0.078, 0.006, 1.607))
        ear = bpy.context.active_object
        ear.name = f"Ear_{'L' if sx > 0 else 'R'}"
        ear.scale = (0.40, 0.70, 1.36)
        ear.rotation_euler = (0.08, 0.0, sx * -0.18)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        for p in ear.data.polygons:
            p.use_smooth = True
        ear.data.materials.append(skin_plain_mat)
        ear["sdz_part"] = "head_rigid"
        objs.append(ear)

    # 3.4 Clean Anatomical Neck (Sternocleidomastoid & Trapezius Base Flare — natural 4.2cm visible neck above collar!)
    neck_obj = create_loft_object(
        "Neck",
        [
            (1.438, 0.080, 0.070, 0.0, 0.008),
            (1.478, 0.062, 0.058, 0.0, 0.003),
            (1.515, 0.055, 0.055, 0.0, -0.004),
            (1.552, 0.056, 0.058, 0.0, -0.004),
        ],
        skin_plain_mat,
        radial=20,
        subsurf=1,
        tag="neck",
    )
    objs.append(neck_obj)

    # 3.5 Soft Natural Layered Black Student Hair Volume (matched to head_cz = 1.615!)
    hair_cap = create_loft_object(
        "HairCap",
        [
            (1.541, 0.084, 0.098, 0.0, 0.022),
            (1.598, 0.092, 0.106, 0.0, 0.014),
            (1.658, 0.096, 0.110, 0.0, 0.006),
            (1.708, 0.088, 0.102, 0.0, 0.002),
            (1.743, 0.052, 0.064, 0.0, 0.002),
        ],
        hair_mat,
        radial=24,
        subsurf=1,
        wrinkle_amp=0.022,
        wrinkle_freq=8.0,
        tag="head_rigid",
    )
    # Smooth natural oval hairline framing forehead (zero square notch!)
    for v in hair_cap.data.vertices:
        if v.co.y < -0.015 and v.co.z < 1.708:
            arch = 1.687 - (v.co.x / 0.088) ** 2 * 0.072
            if v.co.z < arch:
                push = min(0.085, (arch - v.co.z) * 1.15)
                v.co.y = min(0.01, v.co.y + push)
    hair_cap.data.update()
    objs.append(hair_cap)

    # Soft natural layered bangs sweeping gently across upper forehead & temples
    bang_specs = [
        ((-0.018, -0.055, 1.721), (-0.036, -0.090, 1.697), (-0.052, -0.086, 1.661), 0.016),
        ((0.022, -0.055, 1.721), (0.040, -0.090, 1.697), (0.056, -0.084, 1.661), 0.016),
        ((-0.002, -0.060, 1.721), (-0.010, -0.092, 1.699), (-0.022, -0.093, 1.671), 0.013),
        ((0.054, -0.034, 1.709), (0.076, -0.058, 1.673), (0.084, -0.044, 1.615), 0.017),
        ((-0.054, -0.034, 1.709), (-0.076, -0.058, 1.673), (-0.084, -0.044, 1.615), 0.017),
    ]
    for idx, (p0, p1, p2, r0) in enumerate(bang_specs):
        lock = create_tube_along_points(
            f"HairRibbon_{idx}",
            [p0, p1, p2],
            [(r0, r0 * 0.34), (r0 * 0.92, r0 * 0.30), (r0 * 0.35, 0.003)],
            hair_mat,
            radial=10,
            subsurf=1,
            tag="head_rigid",
        )
        objs.append(lock)

    # 3.6 Thin Dark-Silver Wire-Frame Eyeglasses (Matching 6-View Reference & head_cz = 1.615!)
    gz = 1.623
    gy = -0.097
    for sx in (-1.0, 1.0):
        bm = bmesh.new()
        n_seg = 28
        tube_r = 0.0014
        rim_rx, rim_rz = 0.0215, 0.0165
        cx = sx * 0.0295
        ring_loops = []
        for i in range(n_seg):
            a = (i / n_seg) * 2.0 * math.pi
            ca, sa = math.cos(a), math.sin(a)
            px = cx + math.copysign(abs(ca) ** 0.88, ca) * rim_rx
            pz = gz + math.copysign(abs(sa) ** 0.88, sa) * rim_rz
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
        rm = bpy.data.meshes.new(f"GlassRim_{'L' if sx > 0 else 'R'}")
        bm.to_mesh(rm)
        bm.free()
        ro = bpy.data.objects.new(rm.name, rm)
        bpy.context.collection.objects.link(ro)
        ro.data.materials.append(metal_mat)
        ro["sdz_part"] = "head_rigid"
        objs.append(ro)

        # Ultra-clear AR glass lens disc
        bpy.ops.mesh.primitive_circle_add(vertices=24, radius=1.0, fill_type="NGON", location=(cx, gy + 0.001, gz))
        lo = bpy.context.active_object
        lo.name = f"GlassLens_{'L' if sx > 0 else 'R'}"
        lo.rotation_euler = (math.pi * 0.5, 0.0, sx * -0.06)
        lo.scale = (rim_rx * 0.96, rim_rz * 0.96, 1.0)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        lo.data.materials.append(lens_mat)
        lo["sdz_part"] = "head_rigid"
        objs.append(lo)

        temple = create_tube_along_points(
            f"GlassTemple_{'L' if sx > 0 else 'R'}",
            [
                (sx * 0.0505, gy + 0.005, gz + 0.003),
                (sx * 0.074, -0.035, gz + 0.004),
                (sx * 0.077, 0.012, gz + 0.002),
                (sx * 0.074, 0.028, gz - 0.022),
            ],
            [0.0014, 0.0013, 0.0013, 0.0011],
            metal_mat,
            radial=6,
            subsurf=0,
            tag="head_rigid",
        )
        objs.append(temple)

    bridge = create_tube_along_points(
        "GlassBridge",
        [(-0.009, gy + 0.001, gz + 0.004), (0.0, gy - 0.002, gz + 0.007), (0.009, gy + 0.001, gz + 0.004)],
        [0.0014, 0.0014, 0.0014],
        metal_mat,
        radial=6,
        subsurf=0,
        tag="head_rigid",
    )
    objs.append(bridge)
    return objs


def build_weathered_uniform_and_body(jacket_mat, sleeve_mat, pants_mat, pants_solid_mat, tee_mat, skin_plain_mat, shoe_mat):
    objs = []

    # 3.7 Weathered Chinese High-School Zip-Up Track Jacket Torso (Anatomical Spinal S-Curve & Trapezius Slope!)
    jacket = create_loft_object(
        "JacketTorso",
        [
            (0.855, 0.168, 0.118, 0.0, 0.008),  # ribbed waistband over gluteal/hip curve
            (0.910, 0.182, 0.128, 0.0, 0.006),  # natural bloused jacket drape above hem
            (1.020, 0.168, 0.116, 0.0, -0.005), # lumbar lordosis waist taper!
            (1.145, 0.184, 0.126, 0.0, 0.002),  # lower ribcage
            (1.270, 0.202, 0.134, 0.0, 0.006),  # thoracic kyphosis & chest V-yoke
            (1.385, 0.220, 0.125, 0.0, 0.004),  # broad acromion/deltoid shoulder shelf
            (1.442, 0.146, 0.096, 0.0, 0.006),  # natural sloped trapezius
            (1.466, 0.088, 0.082, 0.0, 0.005),  # collar base
            (1.494, 0.092, 0.084, 0.0, 0.004),  # standing folded track collar top (4.2cm neck exposed!)
        ],
        jacket_mat,
        radial=32,
        subsurf=1,
        wrinkle_amp=0.024,
        wrinkle_freq=14.0,
        uv_front_axis="-Y",
        tag="torso",
    )
    objs.append(jacket)

    # Half-zipped off-white cotton crew-neck undershirt visible at V-neck collar opening
    tee = create_loft_object(
        "WhiteUndershirt",
        [
            (1.368, 0.082, 0.072, 0.0, -0.018),
            (1.428, 0.078, 0.076, 0.0, -0.012),
            (1.468, 0.068, 0.066, 0.0, 0.002),
        ],
        tee_mat,
        radial=16,
        subsurf=1,
        tag="torso",
    )
    objs.append(tee)

    # 3.8 Sleeves in Clean 30-Degree A-Pose + 5-Finger Articulated Hands (recording exact joint coordinates for 20 finger bones!)
    finger_rig_data = {"L": {}, "R": {}}
    for side, sx in (("L", 1.0), ("R", -1.0)):
        p_sh_in = Vector((sx * 0.140, 0.004, 1.348))
        p_sh = Vector((sx * 0.198, 0.004, 1.352))
        p_mid_u = Vector((sx * 0.270, 0.009, 1.258))
        p_el = Vector((sx * 0.338, 0.014, 1.158))
        p_mid_f = Vector((sx * 0.416, 0.000, 1.050))
        p_wr = Vector((sx * 0.486, -0.012, 0.956))
        p_cuff = Vector((sx * 0.494, -0.014, 0.946))

        sleeve = create_tube_along_points(
            f"Sleeve_{side}",
            [p_cuff, p_wr, p_mid_f, p_el, p_mid_u, p_sh, p_sh_in],
            [
                (0.036, 0.036),  # ribbed cuff
                (0.047, 0.047),  # bloused cuff puff
                (0.055, 0.053),  # forearm cloth
                (0.062, 0.059),  # elbow folds
                (0.069, 0.067),  # upper sleeve
                (0.074, 0.074),  # smooth shoulder slope flush with navy yoke
                (0.068, 0.070),  # embedded cleanly inside torso shoulder!
            ],
            sleeve_mat,
            radial=22,
            subsurf=1,
            wrinkle_amp=0.036,
            stripe_up_vec=Vector((sx * 0.35, 0.0, 0.94)).normalized(),
            tag=f"arm_{side}",
        )
        objs.append(sleeve)

        # Sculpted 5-Finger Realistic Skin Hand extending along forearm axis
        arm_dir = (p_cuff - p_el).normalized()
        palm_fwd = Vector((0.0, -1.0, 0.0))
        palm_in = arm_dir.cross(palm_fwd).normalized()
        if palm_in.x * sx > 0:
            palm_in = -palm_in
        palm_fwd = palm_in.cross(arm_dir).normalized()
        if palm_fwd.y > 0:
            palm_fwd = -palm_fwd
        finger_rig_data[side]["palm_in"] = palm_in.copy()
        finger_rig_data[side]["palm_fwd"] = palm_fwd.copy()
        finger_rig_data[side]["arm_dir"] = arm_dir.copy()

        palm = create_tube_along_points(
            f"Palm_{side}",
            [p_cuff - arm_dir * 0.012, p_cuff + arm_dir * 0.035, p_cuff + arm_dir * 0.082],
            [(0.025, 0.021), (0.034, 0.017), (0.035, 0.013)],
            skin_plain_mat,
            radial=14,
            subsurf=1,
            stripe_up_vec=palm_fwd,
            tag=f"hand_{side}",
        )
        objs.append(palm)

        # 4 Individual Articulated Fingers (Index, Middle, Ring, Pinky — 4 longitudinal rings for smooth phalangeal bending!)
        finger_specs = [
            ("Index",  -0.025, 0.070, 0.0076),
            ("Middle", -0.008, 0.078, 0.0078),
            ("Ring",    0.009, 0.072, 0.0074),
            ("Pinky",   0.025, 0.056, 0.0064),
        ]
        for fname, fwd_off, flen, fr in finger_specs:
            f0 = p_cuff + arm_dir * 0.078 - palm_fwd * fwd_off
            f1 = f0 + arm_dir * (flen * 0.48) + palm_in * 0.006
            f2 = f1 + arm_dir * (flen * 0.52) + palm_in * 0.012
            finger_rig_data[side][fname] = (f0.copy(), f1.copy(), f2.copy())
            f_mid0 = f0.lerp(f1, 0.5)
            f_mid1 = f1.lerp(f2, 0.5)
            fobj = create_tube_along_points(
                f"Finger_{side}_{fname}",
                [f0, f_mid0, f1, f_mid1, f2],
                [fr, fr * 0.94, fr * 0.88, fr * 0.78, fr * 0.62],
                skin_plain_mat,
                radial=8,
                subsurf=0,
                stripe_up_vec=palm_fwd,
                tag=f"finger_{side}_{fname}",
            )
            objs.append(fobj)

        # Opposable 2-Phalanx Thumb
        t0 = p_cuff + arm_dir * 0.028 + palm_fwd * 0.028
        t1 = t0 + arm_dir * 0.028 + palm_fwd * 0.024 + palm_in * 0.008
        t2 = t1 + arm_dir * 0.026 + palm_fwd * 0.014 + palm_in * 0.014
        finger_rig_data[side]["Thumb"] = (t0.copy(), t1.copy(), t2.copy())
        thumb = create_tube_along_points(
            f"Thumb_{side}",
            [t0, t0.lerp(t1, 0.5), t1, t1.lerp(t2, 0.5), t2],
            [0.010, 0.0094, 0.0088, 0.0079, 0.0068],
            skin_plain_mat,
            radial=8,
            subsurf=0,
            stripe_up_vec=palm_fwd,
            tag=f"finger_{side}_Thumb",
        )
        objs.append(thumb)

    # 3.9 Pelvis (Solid Unstriped Navy with subtle gluteal volume!) + Relaxed Track Pants
    pelvis = create_loft_object(
        "PantsPelvis",
        [
            (0.745, 0.162, 0.114, 0.0, 0.008),
            (0.835, 0.174, 0.124, 0.0, 0.011),
            (0.925, 0.164, 0.114, 0.0, 0.006),
        ],
        pants_solid_mat,
        radial=26,
        subsurf=1,
        wrinkle_amp=0.018,
        uv_front_axis="-Y",
        tag="pelvis",
    )
    objs.append(pelvis)

    for side, sx in (("L", 1.0), ("R", -1.0)):
        leg = create_loft_object(
            f"PantsLeg_{side}",
            [
                (0.078, 0.072, 0.076, sx * 0.102, 0.002),  # stacked ankle hem draping cleanly over sneaker
                (0.145, 0.076, 0.080, sx * 0.102, 0.005),  # lower shin drape
                (0.320, 0.080, 0.084, sx * 0.101, 0.008),  # calf drape
                (0.495, 0.084, 0.088, sx * 0.100, 0.002),  # knee cloth fold
                (0.680, 0.098, 0.100, sx * 0.096, 0.002),  # mid thigh
                (0.840, 0.110, 0.112, sx * 0.084, 0.005),  # blends seamlessly into hip pelvis!
                (0.905, 0.100, 0.104, sx * 0.072, 0.005),  # tucked cleanly inside jacket hem!
            ],
            pants_mat,
            radial=22,
            subsurf=1,
            wrinkle_amp=0.032,
            wrinkle_freq=18.0,
            uv_front_axis="+X" if sx > 0 else "-X",
            tag=f"leg_{side}",
        )
        objs.append(leg)

        # 3.10 Worn Off-White Retro Canvas Sneaker (flat sole precisely at Z = 0.000m!)
        # Sculpted shoe body: lofted horizontal shoe profile along Y (-0.165 toe .. +0.065 heel)
        shoe_pts = [
            (sx * 0.104, 0.062, 0.044),   # heel back
            (sx * 0.104, 0.015, 0.042),   # ankle/arch
            (sx * 0.104, -0.058, 0.036),  # laced vamp
            (sx * 0.104, -0.128, 0.028),  # rubber toe cap
            (sx * 0.104, -0.164, 0.020),  # rounded toe tip
        ]
        shoe = create_tube_along_points(
            f"Sneaker_{side}",
            shoe_pts,
            [
                (0.044, 0.045),
                (0.042, 0.048),
                (0.036, 0.048),
                (0.028, 0.044),
                (0.016, 0.028),
            ],
            shoe_mat,
            radial=16,
            subsurf=1,
            stripe_up_vec=Vector((0, 0, 1)),
            tag=f"foot_{side}",
        )
        # Flatten bottom of sneaker cleanly at Z = 0.000m so soles rest flush on ground!
        for v in shoe.data.vertices:
            if v.co.z < 0.006:
                v.co.z = 0.0
        shoe.data.update()
        objs.append(shoe)

    return objs, finger_rig_data


# =============================================================================
# 4. Join Parts into Unified Multi-Material Mesh + 44-Bone Anatomical Rig & Smooth Skinning
# =============================================================================
def build_armature_and_skin(part_objs, finger_rig_data):
    # Create 44-Bone Dot-Free Human Anatomical Armature (1:1 glTF/Three.js bone naming!)
    arm_data = bpy.data.armatures.new("SDZ_Student_Rig")
    arm_obj = bpy.data.objects.new("SDZ_Student_Armature", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm_data.edit_bones

    def add_bone(name, head, tail, parent_name=None, connect=False, roll_vec=None):
        b = eb.new(name)
        b.head = Vector(head)
        b.tail = Vector(tail)
        if parent_name:
            b.parent = eb[parent_name]
            b.use_connect = connect
        if roll_vec is not None:
            b.align_roll(Vector(roll_vec))
        return b

    # 1. Axial Vertebral Column (6 bones: Pelvis COM -> Lumbar Spine1 -> Lower Thoracic Spine2 -> Ribcage Chest -> Cervical Neck -> Skull Head)
    add_bone("Pelvis", (0.0, 0.008, 0.900), (0.0, 0.004, 0.990), roll_vec=(0, -1, 0))
    add_bone("Spine1", (0.0, 0.004, 0.990), (0.0, -0.004, 1.110), "Pelvis", True, roll_vec=(0, -1, 0))
    add_bone("Spine2", (0.0, -0.004, 1.110), (0.0, 0.006, 1.250), "Spine1", True, roll_vec=(0, -1, 0))
    add_bone("Chest",  (0.0, 0.006, 1.250), (0.0, 0.006, 1.420), "Spine2", True, roll_vec=(0, -1, 0))
    add_bone("Neck",   (0.0, 0.006, 1.420), (0.0, -0.002, 1.522), "Chest", True, roll_vec=(0, -1, 0))
    add_bone("Head",   (0.0, -0.002, 1.522), (0.0, -0.004, 1.730), "Neck", True, roll_vec=(0, -1, 0))

    # 2. Pectoral Girdle, Upper Limb, Radius/Ulna ForearmTwist & 20 Articulated Finger Phalanges (30 bones)
    for side, sx in (("L", 1.0), ("R", -1.0)):
        add_bone(f"Clavicle_{side}",     (sx * 0.032, -0.014, 1.388), (sx * 0.184,  0.004, 1.376), "Chest", False, roll_vec=(0, 0, 1))
        add_bone(f"UpperArm_{side}",     (sx * 0.184,  0.004, 1.376), (sx * 0.338,  0.014, 1.158), f"Clavicle_{side}", True, roll_vec=(0, -1, 0))
        add_bone(f"ForeArm_{side}",      (sx * 0.338,  0.014, 1.158), (sx * 0.416,  0.000, 1.050), f"UpperArm_{side}", True, roll_vec=(0, -1, 0))
        add_bone(f"ForeArmTwist_{side}", (sx * 0.416,  0.000, 1.050), (sx * 0.492, -0.014, 0.948), f"ForeArm_{side}", True, roll_vec=(0, -1, 0))
        add_bone(f"Hand_{side}",         (sx * 0.492, -0.014, 0.948), (sx * 0.542, -0.022, 0.878), f"ForeArmTwist_{side}", True, roll_vec=finger_rig_data[side]["palm_in"])

        # 5 Fingers x 2 Phalanges = 10 bones per hand; roll aligned with palm_in so local +X curls EVERY finger cleanly inward!
        palm_in = finger_rig_data[side]["palm_in"]
        for fname in ("Thumb", "Index", "Middle", "Ring", "Pinky"):
            p0, p1, p2 = finger_rig_data[side][fname]
            curl_roll = palm_in if fname != "Thumb" else (palm_in + Vector((0, 0.45, 0))).normalized()
            add_bone(f"{fname}1_{side}", p0, p1, f"Hand_{side}", False, roll_vec=curl_roll)
            add_bone(f"{fname}2_{side}", p1, p2, f"{fname}1_{side}", True, roll_vec=curl_roll)

    # 3. Pelvic Acetabulum & Lower Limb (8 bones)
    for side, sx in (("L", 1.0), ("R", -1.0)):
        add_bone(f"Thigh_{side}", (sx * 0.094,  0.004, 0.895), (sx * 0.099, -0.005, 0.492), "Pelvis", False, roll_vec=(0, -1, 0))
        add_bone(f"Shin_{side}",  (sx * 0.099, -0.005, 0.492), (sx * 0.103,  0.006, 0.084), f"Thigh_{side}", True, roll_vec=(0, -1, 0))
        add_bone(f"Foot_{side}",  (sx * 0.103,  0.006, 0.084), (sx * 0.103, -0.098, 0.024), f"Shin_{side}", True, roll_vec=(0, 0, 1))
        add_bone(f"Toe_{side}",   (sx * 0.103, -0.098, 0.024), (sx * 0.103, -0.164, 0.014), f"Foot_{side}", True, roll_vec=(0, 0, 1))

    # Cache bone segments before leaving edit mode
    bone_segs = {b.name: (b.head.copy(), b.tail.copy()) for b in eb}
    bpy.ops.object.mode_set(mode="OBJECT")

    # Join all sculpted parts into 1 unified SkinnedMesh object (keeps all material slots & smooth normals!)
    for o in part_objs:
        tag = o.get("sdz_part", "body")
        vg = o.vertex_groups.new(name=f"__tag_{tag}")
        vg.add(list(range(len(o.data.vertices))), 1.0, "REPLACE")

    bpy.ops.object.select_all(action="DESELECT")
    for o in part_objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = part_objs[0]
    bpy.ops.object.join()
    body_obj = bpy.context.active_object
    body_obj.name = "SDZ_Student_Mesh"

    # Read tag membership for every vertex before deleting tag groups
    tag_idx_to_name = {vg.index: vg.name[6:] for vg in body_obj.vertex_groups if vg.name.startswith("__tag_")}
    v_tags = ["body"] * len(body_obj.data.vertices)
    for v in body_obj.data.vertices:
        for g in v.groups:
            if g.group in tag_idx_to_name and g.weight > 0.5:
                v_tags[v.index] = tag_idx_to_name[g.group]
                break
    for vg in list(body_obj.vertex_groups):
        body_obj.vertex_groups.remove(vg)

    # Create bone vertex groups
    vgroups = {bname: body_obj.vertex_groups.new(name=bname) for bname in bone_segs}

    def smoothstep(e0, e1, x):
        t = max(0.0, min(1.0, (x - e0) / max(1e-5, e1 - e0)))
        return t * t * (3.0 - 2.0 * t)

    def proj_t(p, a, b):
        ab = b - a
        l2 = ab.length_squared
        if l2 < 1e-6:
            return 0.0
        return (p - a).dot(ab) / l2

    # Assign 100% deterministic, smooth anatomical multi-bone skin weights
    for v in body_obj.data.vertices:
        p = v.co
        tag = v_tags[v.index]
        weights = {}

        if tag == "head_rigid":
            weights["Head"] = 1.0
        elif tag == "neck":
            t = smoothstep(1.445, 1.525, p.z)
            weights["Chest"] = (1.0 - t) * 0.50
            weights["Neck"] = 0.50 + (1.0 - abs(t - 0.5) * 2.0) * 0.25
            weights["Head"] = t * 0.50
        elif tag == "torso":
            z = p.z
            if z < 0.99:
                t = smoothstep(0.87, 0.99, z)
                weights["Pelvis"] = 1.0 - t * 0.72
                weights["Spine1"] = t * 0.72
            elif z < 1.12:
                t = smoothstep(0.99, 1.12, z)
                weights["Spine1"] = 1.0 - t
                weights["Spine2"] = t
            elif z < 1.26:
                t = smoothstep(1.12, 1.26, z)
                weights["Spine2"] = 1.0 - t
                weights["Chest"] = t
            elif z < 1.44:
                weights["Chest"] = 1.0
                if abs(p.x) > 0.135 and z > 1.29:
                    st = smoothstep(0.135, 0.210, abs(p.x)) * 0.45
                    side = "L" if p.x > 0 else "R"
                    weights["Chest"] = 1.0 - st
                    weights[f"Clavicle_{side}"] = st * 0.65
                    weights[f"UpperArm_{side}"] = st * 0.35
            else:
                t = smoothstep(1.43, 1.49, z)
                weights["Chest"] = 1.0 - t * 0.55
                weights["Neck"] = t * 0.55
        elif tag.startswith("arm_"):
            side = tag[-1]
            ua_a, ua_b = bone_segs[f"UpperArm_{side}"]
            fa_a, fa_b = bone_segs[f"ForeArm_{side}"]
            ft_a, ft_b = bone_segs[f"ForeArmTwist_{side}"]
            tu = proj_t(p, ua_a, ua_b)
            tf = proj_t(p, fa_a, ft_b)  # 0 at elbow .. 1 at wrist!
            if tu < 0.16:
                s = smoothstep(-0.12, 0.16, tu)
                weights["Chest"] = (1.0 - s) * 0.40
                weights[f"Clavicle_{side}"] = (1.0 - s) * 0.60
                weights[f"UpperArm_{side}"] = s
            elif tu < 0.82:
                weights[f"UpperArm_{side}"] = 1.0
            elif tf < 0.18:
                s = smoothstep(0.82, 1.16, tu)
                weights[f"UpperArm_{side}"] = 1.0 - s
                weights[f"ForeArm_{side}"] = s
            elif tf < 0.88:
                # Smooth Radius/Ulna pronation-supination split across ForeArm & ForeArmTwist!
                tw = smoothstep(0.28, 0.84, tf)
                weights[f"ForeArm_{side}"] = 1.0 - tw
                weights[f"ForeArmTwist_{side}"] = tw
            else:
                s = smoothstep(0.88, 1.04, tf)
                weights[f"ForeArmTwist_{side}"] = 1.0 - s * 0.68
                weights[f"Hand_{side}"] = s * 0.68
        elif tag.startswith("hand_"):
            side = tag[-1]
            weights[f"Hand_{side}"] = 1.0
        elif tag.startswith("finger_"):
            # tag = "finger_L_Index" or "finger_R_Thumb"
            _, side, fname = tag.split("_")
            b1_a, b1_b = bone_segs[f"{fname}1_{side}"]
            b2_a, b2_b = bone_segs[f"{fname}2_{side}"]
            t1 = proj_t(p, b1_a, b1_b)
            t2 = proj_t(p, b2_a, b2_b)
            if t1 < 0.15:
                s = smoothstep(-0.08, 0.15, t1)
                weights[f"Hand_{side}"] = 1.0 - s
                weights[f"{fname}1_{side}"] = s
            elif t1 < 0.88:
                weights[f"{fname}1_{side}"] = 1.0
            else:
                s = smoothstep(-0.12, 0.25, t2)
                weights[f"{fname}1_{side}"] = 1.0 - s
                weights[f"{fname}2_{side}"] = s
        elif tag == "pelvis":
            z = p.z
            if z < 0.85 and abs(p.x) > 0.025:
                side = "L" if p.x > 0 else "R"
                lt = smoothstep(0.85, 0.76, z) * smoothstep(0.02, 0.08, abs(p.x))
                weights["Pelvis"] = 1.0 - lt * 0.65
                weights[f"Thigh_{side}"] = lt * 0.65
            else:
                weights["Pelvis"] = 1.0
        elif tag.startswith("leg_"):
            side = tag[-1]
            z = p.z
            if z > 0.81:
                t = smoothstep(0.81, 0.89, z)
                weights[f"Thigh_{side}"] = 1.0 - t * 0.55
                weights["Pelvis"] = t * 0.55
            elif z > 0.54:
                weights[f"Thigh_{side}"] = 1.0
            elif z > 0.44:
                t = smoothstep(0.54, 0.44, z)
                weights[f"Thigh_{side}"] = 1.0 - t
                weights[f"Shin_{side}"] = t
            elif z > 0.12:
                weights[f"Shin_{side}"] = 1.0
            else:
                t = smoothstep(0.12, 0.075, z)
                weights[f"Shin_{side}"] = 1.0 - t * 0.35
                weights[f"Foot_{side}"] = t * 0.35
        elif tag.startswith("foot_"):
            side = tag[-1]
            if p.y < -0.105:
                t = smoothstep(-0.095, -0.132, p.y)
                weights[f"Foot_{side}"] = 1.0 - t * 0.72
                weights[f"Toe_{side}"] = t * 0.72
            else:
                weights[f"Foot_{side}"] = 1.0
        else:
            weights["Pelvis"] = 1.0

        total = sum(weights.values()) or 1.0
        for bname, w in weights.items():
            if w > 1e-4:
                vgroups[bname].add([v.index], w / total, "REPLACE")

    body_obj.parent = arm_obj
    mod = body_obj.modifiers.new("Armature", "ARMATURE")
    mod.object = arm_obj
    return arm_obj, body_obj


# =============================================================================
# 5. Author 6 Grounded Biomechanical Cyclic NLA Skeletal Animations (30 FPS, 44 Bones)
# =============================================================================
def build_nla_animations(arm_obj):
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="POSE")
    pbones = arm_obj.pose.bones
    for pb in pbones:
        pb.rotation_mode = "XYZ"

    def reset_pose():
        for pb in pbones:
            pb.location = (0.0, 0.0, 0.0)
            pb.rotation_euler = (0.0, 0.0, 0.0)

    def apply_relaxed_fingers(curl_scale=1.0):
        # Natural anatomical human resting finger arcade (Index least curled -> Pinky most curled!)
        arc = (("Thumb", 0.14, 0.16), ("Index", 0.18, 0.22), ("Middle", 0.25, 0.28), ("Ring", 0.32, 0.35), ("Pinky", 0.38, 0.42))
        for side in ("L", "R"):
            for fname, c1, c2 in arc:
                pbones[f"{fname}1_{side}"].rotation_euler = (c1 * curl_scale, 0.0, 0.0)
                pbones[f"{fname}2_{side}"].rotation_euler = (c2 * curl_scale, 0.0, 0.0)

    def key_all(frame):
        for pb in pbones:
            pb.keyframe_insert(data_path="rotation_euler", frame=frame)
            if pb.name == "Pelvis":
                pb.keyframe_insert(data_path="location", frame=frame)

    # IMPORTANT: Pelvis EditBone points vertically +Z (head->tail), so pb.location.y moves VERTICALLY (+Z world)!
    clips = [
        ("Idle", 60),
        ("Walk", 32),
        ("Run", 22),
        ("CrouchIdle", 40),
        ("CrouchWalk", 30),
        ("Jump", 24),
    ]

    arm_obj.animation_data_create()
    created_actions = []

    for clip_name, n_frames in clips:
        action = bpy.data.actions.new(name=clip_name)
        arm_obj.animation_data.action = action
        samples = 9
        for si in range(samples):
            t = si / (samples - 1)
            frame = 1 + round(t * (n_frames - 1))
            ang = t * 2.0 * math.pi
            reset_pose()
            apply_relaxed_fingers(1.0)

            if clip_name == "Idle":
                br = math.sin(ang)
                shift = math.sin(ang * 0.5)
                pbones["Pelvis"].location = (shift * 0.008, br * 0.004, 0.0)
                pbones["Pelvis"].rotation_euler = (0.0, -0.05, 0.012 * shift)
                pbones["Spine1"].rotation_euler = (0.01 + br * 0.008, 0.015, 0.0)
                pbones["Spine2"].rotation_euler = (0.01 + br * 0.010, 0.015, 0.0)
                pbones["Chest"].rotation_euler = (0.015 + br * 0.016, 0.02, 0.0)
                pbones["Head"].rotation_euler = (-0.02 - br * 0.010, math.sin(ang) * 0.04, 0.0)
                pbones["UpperArm_L"].rotation_euler = (0.05, 0.0, -0.52)
                pbones["ForeArm_L"].rotation_euler = (0.14, 0.0, -0.05)
                pbones["UpperArm_R"].rotation_euler = (0.05, 0.0, 0.52)
                pbones["ForeArm_R"].rotation_euler = (0.14, 0.0, 0.05)
                pbones["Thigh_L"].rotation_euler = (0.05, 0.0, 0.0)
                pbones["Shin_L"].rotation_euler = (-0.09, 0.0, 0.0)
                pbones["Foot_L"].rotation_euler = (0.04, 0.0, 0.0)
                pbones["Thigh_R"].rotation_euler = (-0.04, 0.0, 0.0)
                pbones["Shin_R"].rotation_euler = (-0.06, 0.0, 0.0)
                pbones["Foot_R"].rotation_euler = (0.10, 0.0, 0.0)

            elif clip_name == "Walk":
                sL = math.sin(ang)
                sR = math.sin(ang + math.pi)
                cL = math.cos(ang - 0.35)
                cR = math.cos(ang + math.pi - 0.35)
                pbones["Pelvis"].location = (math.cos(ang) * 0.018, -0.018 + math.cos(ang * 2.0) * 0.022, 0.0)
                pbones["Pelvis"].rotation_euler = (0.0, sL * 0.09, math.cos(ang) * 0.032)
                pbones["Spine1"].rotation_euler = (0.025, -sL * 0.03, -math.cos(ang) * 0.012)
                pbones["Spine2"].rotation_euler = (0.025, -sL * 0.03, -math.cos(ang) * 0.010)
                pbones["Chest"].rotation_euler = (0.035, -sL * 0.05, 0.0)
                pbones["Head"].rotation_euler = (-0.05, sL * 0.03, 0.0)
                pbones["Thigh_L"].rotation_euler = (sL * 0.46 if sL > 0 else sL * 0.36, 0.0, 0.0)
                pbones["Shin_L"].rotation_euler = (-(max(0.0, cL) * 0.78 + 0.06), 0.0, 0.0)
                pbones["Foot_L"].rotation_euler = (0.18 * sL + max(0.0, cL) * 0.16, 0.0, 0.0)
                pbones["Thigh_R"].rotation_euler = (sR * 0.46 if sR > 0 else sR * 0.36, 0.0, 0.0)
                pbones["Shin_R"].rotation_euler = (-(max(0.0, cR) * 0.78 + 0.06), 0.0, 0.0)
                pbones["Foot_R"].rotation_euler = (0.18 * sR + max(0.0, cR) * 0.16, 0.0, 0.0)
                pbones["UpperArm_L"].rotation_euler = (0.06 - sL * 0.38, 0.0, -0.46)
                pbones["ForeArm_L"].rotation_euler = (0.24 + max(0.0, -sL) * 0.25, 0.0, -0.05)
                pbones["UpperArm_R"].rotation_euler = (0.06 - sR * 0.38, 0.0, 0.46)
                pbones["ForeArm_R"].rotation_euler = (0.24 + max(0.0, -sR) * 0.25, 0.0, 0.05)

            elif clip_name == "Run":
                sL = math.sin(ang)
                sR = math.sin(ang + math.pi)
                cL = math.cos(ang - 0.38)
                cR = math.cos(ang + math.pi - 0.38)
                apply_relaxed_fingers(1.5)
                pbones["Pelvis"].location = (math.cos(ang) * 0.022, -0.042 + math.cos(ang * 2.0) * 0.042, 0.0)
                pbones["Pelvis"].rotation_euler = (0.05, sL * 0.14, math.cos(ang) * 0.045)
                pbones["Spine1"].rotation_euler = (0.06, -sL * 0.05, -math.cos(ang) * 0.015)
                pbones["Spine2"].rotation_euler = (0.06, -sL * 0.05, -math.cos(ang) * 0.015)
                pbones["Chest"].rotation_euler = (0.09, -sL * 0.08, 0.0)
                pbones["Head"].rotation_euler = (-0.16, sL * 0.04, 0.0)
                pbones["Thigh_L"].rotation_euler = (sL * 0.82 if sL > 0 else sL * 0.58, 0.0, 0.0)
                pbones["Shin_L"].rotation_euler = (-(max(0.0, cL) * 1.28 + 0.10), 0.0, 0.0)
                pbones["Foot_L"].rotation_euler = (0.24 * sL + max(0.0, cL) * 0.22, 0.0, 0.0)
                pbones["Thigh_R"].rotation_euler = (sR * 0.82 if sR > 0 else sR * 0.58, 0.0, 0.0)
                pbones["Shin_R"].rotation_euler = (-(max(0.0, cR) * 1.28 + 0.10), 0.0, 0.0)
                pbones["Foot_R"].rotation_euler = (0.24 * sR + max(0.0, cR) * 0.22, 0.0, 0.0)
                pbones["UpperArm_L"].rotation_euler = (0.12 - sL * 0.72, 0.0, -0.42)
                pbones["ForeArm_L"].rotation_euler = (0.95 + max(0.0, -sL) * 0.25, 0.0, -0.08)
                pbones["UpperArm_R"].rotation_euler = (0.12 - sR * 0.72, 0.0, 0.42)
                pbones["ForeArm_R"].rotation_euler = (0.95 + max(0.0, -sR) * 0.25, 0.0, 0.08)

            elif clip_name == "CrouchIdle":
                br = math.sin(ang) * 0.012
                # Exact grounded crouch: Pelvis.location.y drops -0.255m vertically -> soles flush on Z=0.000m!
                pbones["Pelvis"].location = (0.0, -0.255 + br * 0.25, 0.0)
                pbones["Spine1"].rotation_euler = (0.08 + br * 0.5, 0.0, 0.0)
                pbones["Spine2"].rotation_euler = (0.08 + br * 0.5, 0.0, 0.0)
                pbones["Chest"].rotation_euler = (0.10 + br, 0.0, 0.0)
                pbones["Head"].rotation_euler = (-0.24, 0.0, 0.0)
                pbones["Thigh_L"].rotation_euler = (1.00, 0.0, 0.0)
                pbones["Shin_L"].rotation_euler = (-1.60, 0.0, 0.0)
                pbones["Foot_L"].rotation_euler = (0.60, 0.0, 0.0)
                pbones["Thigh_R"].rotation_euler = (0.94, 0.0, 0.0)
                pbones["Shin_R"].rotation_euler = (-1.54, 0.0, 0.0)
                pbones["Foot_R"].rotation_euler = (0.60, 0.0, 0.0)
                pbones["UpperArm_L"].rotation_euler = (0.28, 0.0, -0.52)
                pbones["ForeArm_L"].rotation_euler = (0.55, 0.0, -0.08)
                pbones["UpperArm_R"].rotation_euler = (0.28, 0.0, 0.52)
                pbones["ForeArm_R"].rotation_euler = (0.55, 0.0, 0.08)

            elif clip_name == "CrouchWalk":
                cw = math.sin(ang) * 0.34
                pbones["Pelvis"].location = (math.cos(ang) * 0.015, -0.250 + abs(math.cos(ang)) * 0.022, 0.0)
                pbones["Pelvis"].rotation_euler = (0.0, cw * 0.22, 0.0)
                pbones["Spine1"].rotation_euler = (0.09, -cw * 0.07, 0.0)
                pbones["Spine2"].rotation_euler = (0.09, -cw * 0.07, 0.0)
                pbones["Chest"].rotation_euler = (0.10, -cw * 0.08, 0.0)
                pbones["Head"].rotation_euler = (-0.26, 0.0, 0.0)
                lT = 0.98 + cw
                lK = -1.58 - max(0.0, cw) * 0.35
                rT = 0.98 - cw
                rK = -1.58 - max(0.0, -cw) * 0.35
                pbones["Thigh_L"].rotation_euler = (lT, 0.0, 0.0)
                pbones["Shin_L"].rotation_euler = (lK, 0.0, 0.0)
                pbones["Foot_L"].rotation_euler = (-(lT + lK), 0.0, 0.0)
                pbones["Thigh_R"].rotation_euler = (rT, 0.0, 0.0)
                pbones["Shin_R"].rotation_euler = (rK, 0.0, 0.0)
                pbones["Foot_R"].rotation_euler = (-(rT + rK), 0.0, 0.0)
                pbones["UpperArm_L"].rotation_euler = (0.34 - cw * 0.3, 0.0, -0.44)
                pbones["ForeArm_L"].rotation_euler = (0.62, 0.0, -0.10)
                pbones["UpperArm_R"].rotation_euler = (0.34 + cw * 0.3, 0.0, 0.44)
                pbones["ForeArm_R"].rotation_euler = (0.62, 0.0, 0.10)

            elif clip_name == "Jump":
                k = math.sin(t * math.pi)
                pbones["Pelvis"].location = (0.0, -0.05 * (1.0 - k), 0.0)
                pbones["Spine1"].rotation_euler = (0.06 * k, 0.0, 0.0)
                pbones["Spine2"].rotation_euler = (0.06 * k, 0.0, 0.0)
                pbones["Thigh_L"].rotation_euler = (0.58 * k + 0.18, 0.0, 0.0)
                pbones["Shin_L"].rotation_euler = (-(0.98 * k + 0.22), 0.0, 0.0)
                pbones["Foot_L"].rotation_euler = (-0.18 * k, 0.0, 0.0)
                pbones["Thigh_R"].rotation_euler = (0.32 * k + 0.10, 0.0, 0.0)
                pbones["Shin_R"].rotation_euler = (-(0.68 * k + 0.18), 0.0, 0.0)
                pbones["Foot_R"].rotation_euler = (-0.15 * k, 0.0, 0.0)
                pbones["UpperArm_L"].rotation_euler = (0.30, 0.0, -0.32)
                pbones["ForeArm_L"].rotation_euler = (0.55, 0.0, -0.05)
                pbones["UpperArm_R"].rotation_euler = (0.30, 0.0, 0.32)
                pbones["ForeArm_R"].rotation_euler = (0.55, 0.0, 0.05)

            key_all(frame)

        created_actions.append((clip_name, action, n_frames))

    # Push all 6 actions into individual NLA tracks for clean glTF 2.0 multi-clip export!
    arm_obj.animation_data.action = None
    for clip_name, action, n_frames in created_actions:
        track = arm_obj.animation_data.nla_tracks.new()
        track.name = clip_name
        strip = track.strips.new(clip_name, 1, action)
        strip.action_frame_start = 1
        strip.action_frame_end = n_frames

    bpy.ops.object.mode_set(mode="OBJECT")
    return created_actions


# =============================================================================
# 6. Offline 3-Angle Blender Studio Preview Render (Verification Before Game)
# =============================================================================
def render_studio_preview(arm_obj, body_obj, actions_map):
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
        bg.inputs[0].default_value = (0.72, 0.74, 0.77, 1.0)
        bg.inputs[1].default_value = 0.85

    # 3-Point Studio Lighting
    for lname, energy, loc, rot in [
        ("KeyLight", 260, (-2.2, -3.2, 2.8), (0.95, 0.0, -0.62)),
        ("FillLight", 110, (2.6, -2.4, 1.8), (1.15, 0.0, 0.78)),
        ("RimLight", 180, (0.4, 2.8, 2.6), (-1.05, 0.0, 0.12)),
    ]:
        ldata = bpy.data.lights.new(lname, type="AREA")
        ldata.energy = energy
        ldata.size = 2.2
        lobj = bpy.data.objects.new(lname, ldata)
        lobj.location = loc
        lobj.rotation_euler = rot
        bpy.context.collection.objects.link(lobj)

    # Create 3 posed instances side by side: Left=Front Idle, Center=3/4 Mid-Walk, Right=Back View!
    # We'll duplicate arm+mesh temporarily for the preview render only
    preview_objs = []
    # 1. Center-Left: Front A-Pose/Idle (frame 15 of Idle)
    arm_obj.location = (-0.75, 0.0, 0.0)
    arm_obj.rotation_euler = (0.0, 0.0, 0.0)
    arm_obj.animation_data.use_nla = False
    arm_obj.animation_data.action = actions_map["Idle"]
    scene.frame_set(15)

    # 2. Center: 3/4 Mid-Run Pose
    arm2 = arm_obj.copy()
    arm2.data = arm_obj.data.copy()
    mesh2 = body_obj.copy()
    mesh2.data = body_obj.data.copy()
    mesh2.parent = arm2
    mesh2.modifiers["Armature"].object = arm2
    bpy.context.collection.objects.link(arm2)
    bpy.context.collection.objects.link(mesh2)
    arm2.location = (0.0, 0.0, 0.0)
    arm2.rotation_euler = (0.0, 0.0, -0.52)
    arm2.animation_data.use_nla = False
    arm2.animation_data.action = actions_map["Walk"]
    preview_objs.extend([arm2, mesh2])

    # 3. Right: Back/3-4 Rear View showing navy back yoke & twin sleeve/pant stripes
    arm3 = arm_obj.copy()
    arm3.data = arm_obj.data.copy()
    mesh3 = body_obj.copy()
    mesh3.data = body_obj.data.copy()
    mesh3.parent = arm3
    mesh3.modifiers["Armature"].object = arm3
    bpy.context.collection.objects.link(arm3)
    bpy.context.collection.objects.link(mesh3)
    arm3.location = (0.78, 0.0, 0.0)
    arm3.rotation_euler = (0.0, 0.0, math.pi * 0.88)
    arm3.animation_data.use_nla = False
    arm3.animation_data.action = actions_map["CrouchIdle"]
    preview_objs.extend([arm3, mesh3])

    scene.frame_set(9)

    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = 45
    cam_obj = bpy.data.objects.new("PreviewCam", cam_data)
    cam_obj.location = (0.0, -4.65, 0.94)
    cam_obj.rotation_euler = (math.pi * 0.495, 0.0, 0.0)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    scene.render.filepath = str(OUT_PREVIEW)
    bpy.ops.render.render(write_still=True)

    # Also render a dedicated tight bust close-up of the face, glasses, hair & collar!
    cam_obj.location = (-0.75, -1.12, 1.53)
    cam_data.lens = 72
    cam_obj.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
    scene.render.resolution_x = 720
    scene.render.resolution_y = 720
    scene.render.filepath = str(OUT_PREVIEW.parent / "blender_student_face_preview.png")
    bpy.ops.render.render(write_still=True)

    # Cleanup temp PNGs after packing into GLB
    for p in TMP_TEX_DIR.glob("*.png"):
        try:
            p.unlink()
        except Exception:
            pass
    try:
        TMP_TEX_DIR.rmdir()
    except Exception:
        pass

    # Cleanup preview-only objects & restore original arm_obj
    for o in preview_objs:
        bpy.data.objects.remove(o, do_unlink=True)
    arm_obj.location = (0.0, 0.0, 0.0)
    arm_obj.rotation_euler = (0.0, 0.0, 0.0)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = 30

    tex = build_pbr_textures()
    jacket_mat = make_pbr_mat("Mat_Jacket", tex_col=tex["jacket_col"], tex_rough=tex["jacket_rough"], roughness=0.84)
    sleeve_mat = make_pbr_mat("Mat_Sleeve", tex_col=tex["sleeve_col"], tex_rough=tex["jacket_rough"], roughness=0.84)
    pants_mat = make_pbr_mat("Mat_Pants", tex_col=tex["pants_col"], tex_rough=tex["jacket_rough"], roughness=0.86)
    pants_solid_mat = make_pbr_mat("Mat_PantsSolid", tex_col=tex["pants_solid_col"], tex_rough=tex["jacket_rough"], roughness=0.86)
    tee_mat = make_pbr_mat("Mat_WhiteTee", base_color=(0.89, 0.87, 0.82), roughness=0.88)
    face_mat = make_pbr_mat("Mat_Face", tex_col=tex["face_col"], roughness=0.62)
    skin_plain_mat = make_pbr_mat("Mat_SkinPlain", tex_col=tex["skin_plain_col"], roughness=0.62)
    hair_mat = make_pbr_mat("Mat_Hair", tex_col=tex["hair_col"], roughness=0.76)
    metal_mat = make_pbr_mat("Mat_GlassesMetal", base_color=(0.28, 0.31, 0.35), roughness=0.22, metallic=0.86)
    lens_mat = make_pbr_mat("Mat_GlassesLens", base_color=(0.82, 0.94, 0.98), roughness=0.06, metallic=0.10, alpha=0.16)
    shoe_mat = make_pbr_mat("Mat_Sneaker", tex_col=tex["shoe_col"], roughness=0.80)

    head_objs = build_sculpted_head_and_face(face_mat, skin_plain_mat, hair_mat, metal_mat, lens_mat)
    body_objs, finger_rig_data = build_weathered_uniform_and_body(jacket_mat, sleeve_mat, pants_mat, pants_solid_mat, tee_mat, skin_plain_mat, shoe_mat)
    arm_obj, mesh_obj = build_armature_and_skin(head_objs + body_objs, finger_rig_data)
    created = build_nla_animations(arm_obj)
    actions_map = {name: act for name, act, _ in created}

    # Export clean glTF 2.0 SkinnedMesh + 6 NLA Animations first (before preview lighting/duplicates)
    bpy.ops.object.select_all(action="DESELECT")
    arm_obj.select_set(True)
    mesh_obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUT_GLB),
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=False,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_skins=True,
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_nla_strips=True,
        export_bake_animation=True,
        export_optimize_animation_size=True,
    )

    tri_count = sum(len(p.vertices) - 2 for p in mesh_obj.data.polygons)
    size_mb = OUT_GLB.stat().st_size / (1024 * 1024)
    print(f"[SDZGTA Blender Student] Exported {OUT_GLB.name}: {size_mb:.2f} MB | {tri_count} tris | {len(arm_obj.data.bones)} bones | {len(created)} NLA clips")

    # Render 3-pose verification studio preview
    render_studio_preview(arm_obj, mesh_obj, actions_map)
    print(f"[SDZGTA Blender Student] Rendered studio preview -> {OUT_PREVIEW}")


if __name__ == "__main__":
    main()
