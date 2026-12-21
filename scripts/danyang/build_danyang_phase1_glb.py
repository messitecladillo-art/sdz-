"""
SDZGTA V8.5 — 丹阳全城 23.07 km² 十二座全颗粒化核心地标、五座跨河桥梁与大运河货船队量化 GLB 生成器
输出: public/assets/danyang_phase1_heroes.glb (< 10 MB 标准 glTF 2.0 二进制，全可攀登/可步入/双层水陆通航)

严格对齐 docs/danyang_city_gis_seed.json 实测世界坐标:
  1. 万善塔 & 万善公园（1661.59, 0, 77.62, H=46.7m）:
     青石须弥座 + 7层外八角内方形砖木楼阁古塔 + 1F四向敞开直入 + 1F->7F(+31.75m)折返木梯 + 戗脊风铎 + 铜香炉碑亭 + 望河六角亭 + 180m青石运河栏杆
  2. 万善大桥（1812.65, 0, -66.53）+ 四座市政跨河桥 + 三艘38m可登船苏南运河千吨货船
  3. 小东门历史水街 · 明万历开泰真圆弧石拱桥 · 老东街骑楼长廊（528.69, 0, 104..195）+ 乌篷船
  4. 丹阳市人民医院（878.0, 0, -177.42, H=58.0m）: 可步入1F急诊大厅 + 120救护车 + 15F竖挺幕墙 + 58m天台停机坪与冷却塔
  5. 中国丹阳国际眼镜城（1227.31, 0, -1075.63, H=32.0m）: 可步入1F+双扶梯斜坡直上2F(+5.6m)光学展贸回廊 + 广场巨型眼镜雕塑
  6. 丹阳站高铁综合枢纽（1076.26, 0, -1375.04, H=24.5m）: 分叉树柱波浪网架 + 候车厅闸机座椅大屏 + +6.6m过轨天桥直达1/2站台 + 接触网门架 + 6编组CRH380A动车组
  7. 丹凤公园九曲水榭（462.6, 0, -354.85）& 九曲河水利船闸（2058.11, 0, -554.45）
  8. 丹阳金鹰天地商业综合体（3021.08, 0, 776.23, H=96.0m）: 4F可步入1-2F中庭裙房 + 96m/80m双塔 + 68m可步行玻璃连廊 + 96m天台停机坪
  9. 丹阳市博物馆 & 南朝齐梁石刻文化广场（2888.90, 0, -399.20, H=19.5m）: 可步入展厅 + 精雕南朝有翼独角麒麟与双角天禄神兽 + 神道华表
 10. 练湖生态湿地观鹭洲 & 九曲木栈桥（-1480.0, 0, -880.0）: 岛心湿地台地 + 跨水九曲木栈桥 + 双层曲阿观鹭阁
"""
from __future__ import annotations

import hashlib
import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
OUT_GLB = ROOT / "public" / "assets" / "danyang_phase1_heroes.glb"
OUT_MANIFEST = ROOT / "public" / "assets" / "danyang_phase1_manifest.json"


def hex_rgb(hex_val: int) -> tuple[float, float, float]:
    def to_lin(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r = ((hex_val >> 16) & 255) / 255.0
    g = ((hex_val >> 8) & 255) / 255.0
    b = (hex_val & 255) / 255.0
    return (to_lin(r), to_lin(g), to_lin(b))


class MeshGroup:
    """Collects non-indexed triangles with per-vertex linear RGB color and flat normals."""
    def __init__(self, name: str, mat_idx: int = 0):
        self.name = name
        self.mat_idx = mat_idx
        self.pos: list[float] = []
        self.nrm: list[float] = []
        self.col: list[float] = []

    def add_tri(self, p0, p1, p2, rgb):
        e1x, e1y, e1z = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
        e2x, e2y, e2z = p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]
        nx = e1y * e2z - e1z * e2y
        ny = e1z * e2x - e1x * e2z
        nz = e1x * e2y - e1y * e2x
        ln = math.sqrt(nx * nx + ny * ny + nz * nz)
        if ln < 1e-8:
            return
        nx /= ln
        ny /= ln
        nz /= ln
        for p in (p0, p1, p2):
            self.pos.extend(p)
            self.nrm.extend((nx, ny, nz))
            self.col.extend(rgb)

    def add_quad(self, p0, p1, p2, p3, rgb, double_sided=False):
        self.add_tri(p0, p1, p2, rgb)
        self.add_tri(p0, p2, p3, rgb)
        if double_sided:
            self.add_tri(p0, p2, p1, rgb)
            self.add_tri(p0, p3, p2, rgb)

    def add_box(self, cx, cy, cz, sx, sy, sz, color_hex, yaw=0.0):
        rgb = hex_rgb(color_hex)
        hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
        c, s = math.cos(yaw), math.sin(yaw)

        def xf(x, y, z):
            return (cx + x * c - z * s, cy + y, cz + x * s + z * c)

        v = [
            xf(-hx, -hy, -hz), xf(hx, -hy, -hz), xf(hx, hy, -hz), xf(-hx, hy, -hz),
            xf(-hx, -hy, hz), xf(hx, -hy, hz), xf(hx, hy, hz), xf(-hx, hy, hz),
        ]
        self.add_quad(v[0], v[3], v[2], v[1], rgb)
        self.add_quad(v[4], v[5], v[6], v[7], rgb)
        self.add_quad(v[0], v[4], v[7], v[3], rgb)
        self.add_quad(v[1], v[2], v[6], v[5], rgb)
        self.add_quad(v[3], v[7], v[6], v[2], rgb)
        self.add_quad(v[0], v[1], v[5], v[4], rgb)

    def add_pitched_roof(self, cx, y0, cz, sx, sy, sz, color_hex, yaw=0.0):
        """Dual-slope pitched roof (ridge along local X)."""
        rgb = hex_rgb(color_hex)
        hx, hz = sx * 0.5, sz * 0.5
        c, s = math.cos(yaw), math.sin(yaw)

        def xf(x, y, z):
            return (cx + x * c - z * s, y0 + y, cz + x * s + z * c)

        fl, fr = xf(-hx, 0, hz), xf(hx, 0, hz)
        bl, br = xf(-hx, 0, -hz), xf(hx, 0, -hz)
        rl, rr = xf(-hx, sy, 0), xf(hx, sy, 0)
        self.add_quad(fl, fr, rr, rl, rgb)
        self.add_quad(br, bl, rl, rr, rgb)
        self.add_tri(bl, fl, rl, rgb)
        self.add_tri(fr, br, rr, rgb)

    def add_ramp(self, x0, y0, x1, y1, z0, z1, thick, color_hex, along_z=False):
        rgb = hex_rgb(color_hex)
        if not along_z:
            t00, t10, t11, t01 = (x0, y0, z0), (x1, y1, z0), (x1, y1, z1), (x0, y0, z1)
            b00, b10, b11, b01 = (x0, y0 - thick, z0), (x1, y1 - thick, z0), (x1, y1 - thick, z1), (x0, y0 - thick, z1)
        else:
            t00, t10, t11, t01 = (x0, y0, z0), (x1, y0, z0), (x1, y1, z1), (x0, y1, z1)
            b00, b10, b11, b01 = (x0, y0 - thick, z0), (x1, y0 - thick, z0), (x1, y1 - thick, z1), (x0, y1 - thick, z1)
        self.add_quad(t00, t01, t11, t10, rgb)
        self.add_quad(b00, b10, b11, b01, rgb)
        self.add_quad(b00, t00, t10, b10, rgb)
        self.add_quad(b11, t11, t01, b01, rgb)
        self.add_quad(b01, t01, t00, b00, rgb)
        self.add_quad(b10, t10, t11, b11, rgb)

    def add_prism(self, cx, y0, y1, cz, r_bot, r_top, sides, color_hex, phase=0.0, cap_top=True, cap_bot=True):
        rgb = hex_rgb(color_hex)
        bot, top = [], []
        for i in range(sides):
            ang = phase + (2.0 * math.pi * i) / sides
            ca, sa = math.cos(ang), math.sin(ang)
            bot.append((cx + ca * r_bot, y0, cz + sa * r_bot))
            top.append((cx + ca * r_top, y1, cz + sa * r_top))
        for i in range(sides):
            j = (i + 1) % sides
            self.add_quad(bot[i], top[i], top[j], bot[j], rgb)
        if cap_top and r_top > 1e-4:
            ct = (cx, y1, cz)
            for i in range(sides):
                self.add_tri(ct, top[(i + 1) % sides], top[i], rgb)
        if cap_bot and r_bot > 1e-4:
            cb = (cx, y0, cz)
            for i in range(sides):
                self.add_tri(cb, bot[i], bot[(i + 1) % sides], rgb)

    def add_oct_ring(self, cx, y0, y1, cz, r_in, r_out, sides, color_hex, phase=0.0):
        rgb = hex_rgb(color_hex)
        bi, bo, ti, to = [], [], [], []
        for i in range(sides):
            ang = phase + (2.0 * math.pi * i) / sides
            ca, sa = math.cos(ang), math.sin(ang)
            bi.append((cx + ca * r_in, y0, cz + sa * r_in))
            bo.append((cx + ca * r_out, y0, cz + sa * r_out))
            ti.append((cx + ca * r_in, y1, cz + sa * r_in))
            to.append((cx + ca * r_out, y1, cz + sa * r_out))
        for i in range(sides):
            j = (i + 1) % sides
            self.add_quad(ti[i], to[i], to[j], ti[j], rgb)
            self.add_quad(bi[i], bi[j], bo[j], bo[i], rgb)
            self.add_quad(bo[i], to[i], to[j], bo[j], rgb)
            self.add_quad(bi[j], ti[j], ti[i], bi[i], rgb)

    def add_eave_skirt(self, cx, y_top, y_bot, cz, r_in, r_out, sides, color_hex, upturn=0.45, phase=0.0):
        rgb = hex_rgb(color_hex)
        rgb_under = hex_rgb(0x4b3527)
        ti, to = [], []
        for i in range(sides):
            ang = phase + (2.0 * math.pi * i) / sides
            ca, sa = math.cos(ang), math.sin(ang)
            ti.append((cx + ca * r_in, y_top, cz + sa * r_in))
            to.append((cx + ca * r_out, y_bot + upturn, cz + sa * r_out))
        for i in range(sides):
            j = (i + 1) % sides
            mid_ang = phase + (2.0 * math.pi * (i + 0.5)) / sides
            mid_out = (cx + math.cos(mid_ang) * (r_out * 0.94), y_bot, cz + math.sin(mid_ang) * (r_out * 0.94))
            mid_in = ((ti[i][0] + ti[j][0]) * 0.5, y_top, (ti[i][2] + ti[j][2]) * 0.5)
            self.add_tri(ti[i], to[i], mid_out, rgb)
            self.add_tri(ti[i], mid_out, mid_in, rgb)
            self.add_tri(mid_in, mid_out, to[j], rgb)
            self.add_tri(mid_in, to[j], ti[j], rgb)
            self.add_tri(ti[i], mid_out, to[i], rgb_under)
            self.add_tri(mid_in, to[j], mid_out, rgb_under)


def build_wanshan_pagoda(groups: dict[str, MeshGroup]):
    """1. 万善塔（明崇祯十年 1637, 1661.59, 0, 77.62, H=46.7m）+ 万善公园望河六角亭 + 180m运河青石栏杆"""
    cx, cz = 1661.59, 77.62
    base_y = -0.78
    phase = math.pi / 8.0

    g_floor = groups["wanshan_pagoda_stair_walk"]
    g_wall = groups["wanshan_pagoda_brick_wall"]
    g_roof = groups["wanshan_pagoda_skipcol_eaves"]
    g_metal = groups["wanshan_pagoda_spire_metal"]

    # 2-tier carved Sumeru bluestone pedestal (须弥座) + broad stone forecourt plaza
    g_floor.add_box(cx, base_y + 0.08, cz, 44.0, 0.16, 44.0, 0x9b9d95)
    g_floor.add_prism(cx, base_y, base_y + 0.62, cz, 14.8, 14.4, 8, 0x858a87, phase=phase)
    g_floor.add_prism(cx, base_y + 0.62, 0.45, cz, 12.6, 12.2, 8, 0x979b95, phase=phase)
    # 4 cardinal entry stone ramps directly onto 1F threshold!
    g_floor.add_ramp(cx - 2.6, base_y, cx + 2.6, 0.45, cz - 17.5, cz - 11.4, 0.45, 0x9aa09a, along_z=True)
    g_floor.add_ramp(cx - 2.6, 0.45, cx + 2.6, base_y, cz + 11.4, cz + 17.5, 0.45, 0x9aa09a, along_z=True)
    g_floor.add_ramp(cx - 17.5, base_y, cx - 11.4, 0.45, cz - 2.6, cz + 2.6, 0.45, 0x9aa09a, along_z=False)
    g_floor.add_ramp(cx + 11.4, 0.45, cx + 17.5, base_y, cz - 2.6, cz + 2.6, 0.45, 0x9aa09a, along_z=False)

    # Bronze tripod incense burner (明代青铜大香炉) & stone memorial stele on north/south axis
    g_metal.add_prism(cx, base_y + 0.16, base_y + 1.05, cz - 23.0, 1.45, 1.32, 8, 0x7d807b)
    g_metal.add_prism(cx, base_y + 1.05, base_y + 2.35, cz - 23.0, 0.85, 1.05, 8, 0x4b4235)
    g_metal.add_prism(cx, base_y + 2.35, base_y + 2.95, cz - 23.0, 0.95, 0.25, 8, 0x5c4f3d)

    story_h = [5.8, 5.5, 5.3, 5.1, 4.9, 4.7, 4.5]
    radii = [8.6, 8.0, 7.45, 6.95, 6.45, 5.95, 5.45]
    y_cur = 0.45

    for idx in range(7):
        h = story_h[idx]
        r_wall = radii[idx]
        r_gal = r_wall + 1.85
        r_eave = r_gal + 1.60
        y_next = y_cur + h

        if idx == 0:
            g_floor.add_prism(cx, y_cur - 0.35, y_cur, cz, r_gal, r_gal, 8, 0x8f8a7d, phase=phase)
        else:
            g_floor.add_oct_ring(cx, y_cur - 0.28, y_cur, cz, 2.35, r_gal, 8, 0x8f8678, phase=phase)
            g_floor.add_box(cx, y_cur - 0.14, cz, 4.9, 0.28, 4.9, 0x7e6448)

        for s_i in range(8):
            ang = s_i * (math.pi / 4.0)
            wx = cx + math.cos(ang) * (r_wall - 0.32)
            wz = cz + math.sin(ang) * (r_wall - 0.32)
            seg_w = 2.0 * r_wall * math.tan(math.pi / 8.0)
            wall_yaw = -ang + math.pi / 2.0
            tx = -math.sin(ang)
            tz = math.cos(ang)

            if s_i % 2 == 0:
                # Wide arched cardinal doorway opening onto outer sniper gallery!
                pier_w = max(0.85, (seg_w - 2.45) * 0.5)
                off = (2.45 + pier_w) * 0.5
                g_wall.add_box(wx - tx * off, y_cur + h * 0.5, wz - tz * off, pier_w, h, 0.65, 0x7a7d79, yaw=wall_yaw)
                g_wall.add_box(wx + tx * off, y_cur + h * 0.5, wz + tz * off, pier_w, h, 0.65, 0x7a7d79, yaw=wall_yaw)
                lintel_h = max(0.8, h - 2.80)
                g_wall.add_box(wx, y_next - lintel_h * 0.5, wz, 2.55, lintel_h, 0.65, 0x6f726e, yaw=wall_yaw)
                # Carved brick arch hood frame over doorway
                g_wall.add_box(wx, y_cur + 2.85, wz, 2.75, 0.28, 0.78, 0x5c2b21, yaw=wall_yaw)
            else:
                g_wall.add_box(wx, y_cur + h * 0.5, wz, seg_w + 0.15, h, 0.65, 0x787b77, yaw=wall_yaw)
                # Recessed Ming decorative arched niche relief on solid diagonal faces
                nx_n = cx + math.cos(ang) * (r_wall + 0.04)
                nz_n = cz + math.sin(ang) * (r_wall + 0.04)
                g_wall.add_box(nx_n, y_cur + 1.85, nz_n, 1.45, 2.35, 0.14, 0x4c4842, yaw=wall_yaw)

            # Vermilion corner column
            vang = phase + s_i * (math.pi / 4.0)
            px = cx + math.cos(vang) * (r_wall + 0.12)
            pz = cz + math.sin(vang) * (r_wall + 0.12)
            g_wall.add_prism(px, y_cur, y_next, pz, 0.24, 0.22, 6, 0x8b2e23)

            # Outer balcony carved timber balustrade — on 1F cardinal sides (idx==0, s_i%2==0) leave wide 2.8m gap so players walk STRAIGHT in off the ramps!
            gx = cx + math.cos(ang) * (r_gal - 0.14)
            gz = cz + math.sin(ang) * (r_gal - 0.14)
            rail_w = 2.0 * r_gal * math.tan(math.pi / 8.0) - 0.25
            if idx == 0 and s_i % 2 == 0:
                seg_r = max(0.9, (rail_w - 3.1) * 0.5)
                r_off = (3.1 + seg_r) * 0.5
                g_wall.add_box(gx - tx * r_off, y_cur + 0.48, gz - tz * r_off, seg_r, 0.96, 0.18, 0x733224, yaw=wall_yaw)
                g_wall.add_box(gx + tx * r_off, y_cur + 0.48, gz + tz * r_off, seg_r, 0.96, 0.18, 0x733224, yaw=wall_yaw)
            else:
                g_wall.add_box(gx, y_cur + 0.48, gz, rail_w, 0.96, 0.18, 0x733224, yaw=wall_yaw)

            # Corner bronze wind-bell (风铎) hanging beneath every upturned flying eave tip!
            bx_b = cx + math.cos(vang) * (r_eave - 0.18)
            bz_b = cz + math.sin(vang) * (r_eave - 0.18)
            g_roof.add_prism(bx_b, y_next - 0.85, y_next - 0.35, bz_b, 0.12, 0.06, 6, 0xb88b44)

        # Carved timber Dougong corbel frieze + sweeping Ming upturned flying eaves
        g_wall.add_prism(cx, y_next - 0.95, y_next - 0.42, cz, r_wall + 0.55, r_wall + 0.98, 8, 0x5c2b21, phase=phase)
        g_roof.add_eave_skirt(cx, y_next + 0.25, y_next - 0.85, cz, r_wall - 0.15, r_eave, 8, 0x454d54, upturn=0.62, phase=phase)

        # Interior walkable switchback timber staircases F1 -> F7
        if idx < 6:
            y_mid = y_cur + h * 0.5
            sign = 1.0 if (idx % 2 == 0) else -1.0
            st_r = min(4.0, r_wall - 2.3)
            g_floor.add_ramp(
                cx - st_r * 0.85, y_cur, cx + st_r * 0.85, y_mid,
                cz + sign * (st_r - 0.92), cz + sign * (st_r + 0.92),
                0.22, 0x8f6743, along_z=False
            )
            g_floor.add_box(cx + st_r * 0.85 + 0.95, y_mid - 0.11, cz, 2.0, 0.22, st_r * 2.1, 0x7f5b3a)
            g_floor.add_ramp(
                cx - st_r * 0.85, y_next, cx + st_r * 0.85, y_mid,
                cz - sign * (st_r + 0.92), cz - sign * (st_r - 0.92),
                0.22, 0x8f6743, along_z=False
            )
            g_floor.add_box(cx - st_r * 0.85 - 0.95, y_next - 0.11, cz, 2.0, 0.22, st_r * 2.1, 0x7f5b3a)

        y_cur = y_next

    # 7F Octagonal Pyramid Roof + Cast-Iron Bronze Finial Spire (铁塔刹)
    g_roof.add_prism(cx, y_cur - 0.2, y_cur + 2.85, cz, radii[-1] + 2.2, 0.55, 8, 0x3f474e, phase=phase)
    g_metal.add_prism(cx, y_cur + 2.7, y_cur + 3.4, cz, 0.95, 0.42, 8, 0x4b4238)
    g_metal.add_prism(cx, y_cur + 3.4, y_cur + 6.45, cz, 0.20, 0.08, 8, 0x3b3530)
    for ring_k in range(5):
        ry = y_cur + 3.75 + ring_k * 0.42
        rr = 0.62 - ring_k * 0.08
        g_metal.add_prism(cx, ry, ry + 0.14, cz, rr, rr * 0.85, 8, 0xb88b44)
    g_metal.add_prism(cx, y_cur + 6.25, y_cur + 6.85, cz, 0.32, 0.06, 8, 0xd9a846)

    # 万善公园古牌坊 (North entrance ceremonial stone-and-timber archway at wz = 36.0)
    arch_z = 36.0
    for px in (-6.2, -2.4, 2.4, 6.2):
        g_wall.add_box(cx + px, base_y + 3.4, arch_z, 0.68, 6.8, 0.68, 0xa8a498)
        g_wall.add_box(cx + px, base_y + 0.45, arch_z, 1.15, 0.9, 1.15, 0x878b85)
    g_wall.add_box(cx, base_y + 6.4, arch_z, 14.2, 0.95, 1.15, 0x7c2d23)
    g_roof.add_box(cx, base_y + 7.25, arch_z, 15.6, 0.72, 2.15, 0x454d54)

    # 万善公园望河六角亭 (Hexagonal riverside Ming pavilion overlooking Grand Canal & barges at 1762, 128!)
    px_h, pz_h = 1762.0, 128.0
    g_floor.add_prism(px_h, base_y, base_y + 0.72, pz_h, 7.2, 6.9, 6, 0x999b93)
    for i in range(6):
        a = i * math.pi / 3.0
        g_wall.add_prism(px_h + math.cos(a) * 5.2, base_y + 0.72, base_y + 4.4, pz_h + math.sin(a) * 5.2, 0.22, 0.20, 6, 0x8a2e22)
    g_roof.add_eave_skirt(px_h, base_y + 5.6, base_y + 4.2, pz_h, 4.2, 7.6, 6, 0x3e464d, upturn=0.42)
    g_roof.add_prism(px_h, base_y + 5.5, base_y + 8.0, pz_h, 4.3, 0.35, 6, 0x3a4148)

    # 180m Carved Bluestone Canal Balustrade along West Grand Canal Promenade (wz = -10 .. +170, leaving dock gap at 52..66!)
    for z_seg in range(-10, 170, 12):
        if 48 <= z_seg <= 72:
            continue  # Open wide hydrophilic boat dock stairs!
        t_c = (z_seg - (-66.53)) / (620.0 - (-66.53))
        cx_c = 1812.65 + t_c * (1985.0 - 1812.65)
        bx_w = cx_c - 30.8
        g_wall.add_box(bx_w, -0.10, z_seg + 6.0, 0.38, 1.02, 11.4, 0x9fa29a, yaw=0.24)
        g_wall.add_box(bx_w, 0.12, z_seg, 0.56, 1.45, 0.56, 0xb2b4ac)

    # Grand Canal hydrophilic stone dock steps descending cleanly into canal at wz=58!
    dock_z = 58.0
    t_d = (dock_z - (-66.53)) / (620.0 - (-66.53))
    dock_x0 = 1812.65 + t_d * (1985.0 - 1812.65) - 34.0
    for step_i in range(6):
        g_floor.add_box(dock_x0 + step_i * 1.25, -0.68 - step_i * 0.12 - 0.35, dock_z, 1.35, 0.70, 16.0, 0x8e928b)
    g_floor.add_box(dock_x0 - 6.0, -0.95, dock_z, 12.0, 0.54, 22.0, 0x979a92)


def build_wanshan_bridge_and_canal_barges(groups: dict[str, MeshGroup]):
    """2. 万善大桥（1812.65, -66.53）+ 4 座市政跨河桥梁 + 3 艘 38m 可登船苏南运河千吨货船"""
    cx, cz = 1812.65, -66.53
    g_deck = groups["wanshan_bridge_deck_walk"]
    g_arch = groups["wanshan_bridge_arch_steel"]
    g_barge_walk = groups["canal_barge_deck_walk"]
    g_barge_hull = groups["canal_barge_hull_steel"]

    deck_y = 6.60
    road_y = -0.60
    half_w = 13.0

    # Wanshan Bridge approaches & 74m clear navigable center span
    g_deck.add_ramp(1718.0, road_y, 1776.0, deck_y, cz - half_w, cz + half_w, 0.85, 0x42474e, along_z=False)
    g_deck.add_box(cx, deck_y - 0.42, cz, 74.0, 0.85, half_w * 2.0, 0x42474e)
    g_deck.add_ramp(1850.0, deck_y, 1908.0, road_y, cz - half_w, cz + half_w, 0.85, 0x42474e, along_z=False)
    g_deck.add_box(cx, deck_y + 0.03, cz, 74.0, 0.05, 0.45, 0xd8ad3d)

    for side in (-1.0, 1.0):
        sz = cz + side * (half_w - 1.35)
        g_deck.add_box(cx, deck_y + 0.14, sz, 74.0, 0.28, 2.7, 0xb5b1a6)
        gz = cz + side * (half_w - 0.22)
        g_arch.add_box(cx, deck_y + 0.72, gz, 74.0, 1.15, 0.36, 0x9fa39c)
        g_arch.add_ramp(1718.0, road_y + 1.12, 1776.0, deck_y + 1.12, gz - 0.18, gz + 0.18, 1.12, 0x9fa39c, along_z=False)
        g_arch.add_ramp(1850.0, deck_y + 1.12, 1908.0, road_y + 1.12, gz - 0.18, gz + 0.18, 1.12, 0x9fa39c, along_z=False)
        # Bridge deck streetlamps
        for lx in (1755.0, 1785.0, 1812.65, 1840.0, 1870.0):
            ly = deck_y if 1776.0 <= lx <= 1850.0 else (road_y + (deck_y - road_y) * 0.62)
            g_arch.add_box(lx, ly + 3.2, gz - side * 0.35, 0.16, 6.2, 0.16, 0xb8c0c8)
            g_arch.add_box(lx, ly + 6.25, gz - side * 1.05, 0.32, 0.14, 1.45, 0xffd584)

        # Tied bowstring steel arch ribs + vertical suspension hangers + overhead X-bracing
        segs = 14
        for si in range(segs):
            t0, t1 = si / segs, (si + 1) / segs
            x0, x1 = 1776.0 + t0 * 74.0, 1776.0 + t1 * 74.0
            y0, y1 = deck_y + 10.4 * 4.0 * t0 * (1.0 - t0), deck_y + 10.4 * 4.0 * t1 * (1.0 - t1)
            g_arch.add_ramp(x0, y0 + 0.55, x1, y1 + 0.55, gz - 0.42, gz + 0.42, 0.95, 0xd9d4c8, along_z=False)
            if 1 <= si < segs and y0 > deck_y + 1.2:
                g_arch.add_box(x0, (deck_y + y0) * 0.5, gz, 0.16, y0 - deck_y, 0.16, 0x5c6670)
                if side < 0 and 3 <= si <= segs - 3 and si % 2 == 0:
                    g_arch.add_box(x0, y0 - 0.25, cz, 0.45, 0.45, half_w * 2.0 - 0.4, 0xd0cbbd)

    for ax in (1774.0, 1852.0):
        g_arch.add_box(ax, 1.8, cz, 6.2, 8.8, half_w * 2.0 + 1.2, 0x868a86)

    # 4 Secondary Arterial River Bridges (seamless 4-6 lane crossings with boat clearance underneath!)
    secondary_ns_bridges = [
        # (cx, cz_mid, width_x, span_z, approach_z, crest_y)
        (378.0, 141.0, 24.0, 28.0, 24.0, 2.45),      # 云阳路跨简渎河大桥
        (1140.0, 321.0, 20.0, 28.0, 24.0, 2.45),     # 丹桂路跨简渎河桥
        (1965.0, -546.0, 24.0, 44.0, 38.0, 5.45),    # 东岸开发大道跨九曲河大桥
        (1965.0, 368.0, 24.0, 28.0, 24.0, 2.65),     # 东岸开发大道跨简渎河桥
        (2850.0, -960.0, 32.0, 44.0, 42.0, 5.65),    # 东方路六车道跨九曲河大桥
    ]
    for bx, bz, bw, span, app, cy_top in secondary_ns_bridges:
        hw = bw * 0.5
        hs = span * 0.5
        g_deck.add_ramp(bx - hw, road_y, bx + hw, cy_top, bz - hs - app, bz - hs, 0.65, 0x454a50, along_z=True)
        g_deck.add_box(bx, cy_top - 0.32, bz, bw, 0.65, span, 0x454a50)
        g_deck.add_ramp(bx - hw, cy_top, bx + hw, road_y, bz + hs, bz + hs + app, 0.65, 0x454a50, along_z=True)
        for s_dir in (-1.0, 1.0):
            rx = bx + s_dir * (hw - 0.25)
            g_arch.add_box(rx, cy_top + 0.58, bz, 0.36, 1.15, span, 0xa8aba3)
            g_arch.add_ramp(rx - 0.18, road_y + 1.05, rx + 0.18, cy_top + 1.05, bz - hs - app, bz - hs, 1.05, 0xa8aba3, along_z=True)
            g_arch.add_ramp(rx - 0.18, cy_top + 1.05, rx + 0.18, road_y + 1.05, bz + hs, bz + hs + app, 1.05, 0xa8aba3, along_z=True)
            # Bridge abutments strictly outside water span
            g_arch.add_box(bx, 0.8, bz + s_dir * (hs + 2.5), bw + 0.8, 6.2, 4.5, 0x858984)

    # 3 Detailed 38m Walkable Grand Canal Cargo Barges (苏南千吨级运河货船 — boardable tactical platforms!)
    barges = [
        (1848.0, 108.0, 0.24, 0x3b4956, True),   # Hero moored barge right off Wanshan Park with gangplank!
        (1778.0, -210.0, 0.31, 0x5c372c, False), # North of Wanshan Bridge cruising barge
        (1888.0, 310.0, 0.24, 0x2f4d44, False),  # South Grand Canal barge
    ]
    water_y = -1.194
    for bx, bz, byaw, hull_col, has_gangplank in barges:
        c, s = math.cos(byaw), math.sin(byaw)

        def bxf(lx, ly, lz):
            return (bx + lx * c - lz * s, water_y + ly, bz + lx * s + lz * c)

        # Steel flat hull + walkable main deck at y = water_y + 1.80m (~ +0.60m!)
        g_barge_walk.add_box(bx, water_y + 1.15, bz, 9.2, 1.35, 36.0, hull_col, yaw=byaw)
        g_barge_walk.add_box(bx, water_y + 1.85, bz, 8.8, 0.14, 34.8, 0x626a70, yaw=byaw)
        # Tapered bow forecastle deck
        bow_x, bow_y, bow_z = bxf(0, 1.65, -19.2)
        g_barge_hull.add_box(bow_x, bow_y, bow_z, 6.4, 1.75, 4.2, 0x9b362b, yaw=byaw)
        # Raised cargo hold coaming walls + sand/aggregate tactical cover mound inside hold!
        for sx in (-4.1, 4.1):
            wx, wy, wz = bxf(sx, 2.55, -2.5)
            g_barge_hull.add_box(wx, wy, wz, 0.42, 1.35, 22.0, 0x455059, yaw=byaw)
        cargo_x, cargo_y, cargo_z = bxf(0, 2.35, -2.5)
        g_barge_walk.add_box(cargo_x, cargo_y, cargo_z, 7.6, 1.15, 20.5, 0xa89b7e, yaw=byaw)
        # Aft 2-story white Sunan river wheelhouse cabin with blue accent band & radar mast!
        cab_x, cab_y, cab_z = bxf(0, 3.65, 13.0)
        g_barge_hull.add_box(cab_x, cab_y, cab_z, 7.2, 3.6, 6.8, 0xe8e6de, yaw=byaw)
        g_barge_hull.add_box(cab_x, cab_y + 0.55, cab_z, 7.35, 0.85, 6.95, 0x264866, yaw=byaw)
        g_barge_walk.add_box(cab_x, cab_y + 1.85, cab_z, 7.4, 0.16, 7.0, 0x6e757a, yaw=byaw)
        # Walkable timber boarding ramp from west canal bank onto Hero Barge!
        if has_gangplank:
            g_barge_walk.add_ramp(1816.0, -0.52, 1844.5, water_y + 1.88, 106.0, 110.0, 0.24, 0x7d5c3b, along_z=False)


def build_xiaodongmen_and_kaitai(groups: dict[str, MeshGroup]):
    """3. 小东门历史水街 · 明万历开泰真圆弧石拱桥 · 老东街骑楼长廊 & 乌篷船"""
    cx, bz = 528.69, 152.0
    base_y = -0.62
    g_walk = groups["xiaodongmen_bridge_walk"]
    g_wall = groups["xiaodongmen_historic_wall"]
    g_roof = groups["xiaodongmen_skipcol_roofs"]

    # 开泰古石拱桥 — TRUE OPEN SEMICIRCULAR STONE ARCH VAULT (clear water archway underneath for boats & swimmers!)
    bw = 6.2
    g_walk.add_ramp(cx - bw, base_y, cx + bw, 3.15, 128.0, 143.0, 0.55, 0x9b998e, along_z=True)
    g_walk.add_box(cx, 3.15 - 0.28, bz, bw * 2.0, 0.56, 18.0, 0x9b998e)
    g_walk.add_ramp(cx - bw, 3.15, cx + bw, base_y, 161.0, 176.0, 0.55, 0x9b998e, along_z=True)

    # Sculpted stone voussoir semicircular arch ribs + keystone + dragon-head waterspouts (吸水兽) along east/west bridge faces!
    arch_r = 7.4
    arch_cy = -1.15
    for si in range(10):
        a0 = math.pi * (0.12 + 0.76 * si / 10.0)
        a1 = math.pi * (0.12 + 0.76 * (si + 1) / 10.0)
        am = (a0 + a1) * 0.5
        vz = bz - math.cos(am) * arch_r
        vy = arch_cy + math.sin(am) * 4.05
        for side in (-1.0, 1.0):
            g_wall.add_box(cx + side * (bw - 0.45), vy, vz, 0.92, 0.65, 2.05, 0x868982)
            # Spandrel masonry infill strictly between arch rib and top deck (keeps arch center 100% hollow!)
            sp_h = max(0.25, (3.15 - 0.35) - (vy + 0.25))
            if sp_h > 0.25:
                g_wall.add_box(cx + side * (bw - 0.45), vy + 0.25 + sp_h * 0.5, vz, 0.78, sp_h, 1.95, 0x96958b)
    # Carved bluestone arch crown keystones & projecting Ming dragon-head waterspouts (镇桥吸水兽)
    for side in (-1.0, 1.0):
        g_wall.add_box(cx + side * (bw - 0.10), 2.86, bz, 0.48, 0.86, 1.12, 0xa8a69b)
        for wz_s in (bz - 5.2, bz + 5.2):
            g_wall.add_box(cx + side * (bw + 0.36), 2.74, wz_s, 0.95, 0.34, 0.44, 0x94968e)
            g_wall.add_box(cx + side * (bw + 0.78), 2.80, wz_s, 0.34, 0.44, 0.36, 0xa5a399)

    # Carved bluestone bridge balustrades + stone lotus pillar posts
    for side in (-1.0, 1.0):
        rx = cx + side * (bw - 0.25)
        g_wall.add_box(rx, 3.15 + 0.52, bz, 0.36, 1.04, 18.0, 0x8d8e86)
        g_wall.add_ramp(rx - 0.18, base_y + 1.02, rx + 0.18, 3.15 + 1.02, 128.0, 143.0, 1.02, 0x8d8e86, along_z=True)
        g_wall.add_ramp(rx - 0.18, 3.15 + 1.02, rx + 0.18, base_y + 1.02, 161.0, 176.0, 1.02, 0x8d8e86, along_z=True)
        for pz in (135.0, 143.0, 152.0, 161.0, 169.0):
            py = 3.15 if 143.0 <= pz <= 161.0 else (base_y + (3.15 - base_y) * 0.5)
            g_wall.add_box(rx, py + 0.72, pz, 0.52, 1.44, 0.52, 0xa8a69b)

    # 普宁寺遗址重檐碑亭 (North plaza at wx=528.69, wz=104.0)
    pz_t = 104.0
    g_walk.add_box(cx, base_y + 0.35, pz_t, 12.0, 0.70, 12.0, 0x9a978c)
    for ox in (-3.6, 3.6):
        for oz in (-3.6, 3.6):
            g_wall.add_prism(cx + ox, base_y + 0.70, base_y + 5.2, pz_t + oz, 0.24, 0.22, 8, 0x862c22)
    g_wall.add_box(cx, base_y + 2.35, pz_t, 1.65, 3.2, 0.42, 0x3b3e3d)
    g_wall.add_box(cx, base_y + 0.95, pz_t, 2.35, 0.65, 1.25, 0x777974)
    g_roof.add_eave_skirt(cx, base_y + 6.4, base_y + 4.9, pz_t, 3.6, 6.4, 4, 0x3e454b, upturn=0.45, phase=math.pi / 4.0)
    g_roof.add_prism(cx, base_y + 6.3, base_y + 8.6, pz_t, 4.4, 0.45, 4, 0x3b4248, phase=math.pi / 4.0)

    # 老东街江南粉墙黛瓦可步入骑楼长廊 (10 Waterfront Arcades — 4 Signature 2-Story Hollow Walkable Jiangnan Pavilions + 6 Covered Colonnades!)
    walkable_pavilions = {
        (498.0, 112.0),  # 老东街听雨临水茶楼 (北岸西)
        (556.0, 112.0),  # 曲阿封缸老酒非遗坊 (北岸东)
        (500.0, 190.0),  # 延陵古玩字画斋 (南岸西)
        (558.0, 190.0),  # 开泰锅盖面百年老铺 (南岸东)
    }
    arcades = [
        # (ax, az, aw, ad, ah, face_south)
        (472.0, 112.0, 22.0, 13.0, 9.4, True),
        (498.0, 112.0, 22.0, 13.0, 10.8, True),
        (556.0, 112.0, 22.0, 13.0, 10.6, True),
        (582.0, 112.0, 22.0, 13.0, 9.6, True),
        (608.0, 112.0, 20.0, 13.0, 9.0, True),
        (474.0, 190.0, 22.0, 13.0, 9.8, False),
        (500.0, 190.0, 22.0, 13.0, 10.4, False),
        (558.0, 190.0, 22.0, 13.0, 10.2, False),
        (584.0, 190.0, 22.0, 13.0, 9.4, False),
        (608.0, 190.0, 20.0, 13.0, 9.2, False),
    ]
    for ax, az, aw, ad, ah, face_south in arcades:
        col_dir = 1.0 if face_south else -1.0
        col_z = az + col_dir * (ad * 0.5 + 1.4)
        # Walkable bluestone covered colonnade floor (2.8m deep front arcade!)
        g_walk.add_box(ax, base_y + 0.08, col_z, aw, 0.16, 3.0, 0x8e918a)
        is_walkable_pav = (ax, az) in walkable_pavilions
        if is_walkable_pav:
            # V8.8 True 2-Story Hollow Walkable Jiangnan Waterfront Pavilion (1F Teahouse/Curio Hall -> Interior Wood Stair -> 2F River-View Gallery!)
            y1_top = base_y + 0.16  # -0.46m flush with colonnade
            y2_top = base_y + 3.97  # +3.35m 2F Waterfront River-View Gallery (美人靠凭栏!)
            front_z = az + col_dir * (ad * 0.5)
            rear_z = az - col_dir * (ad * 0.5)
            outer_z = az + col_dir * (ad * 0.5 + 2.8)
            # 1F Bluestone interior floor
            g_walk.add_box(ax, base_y + 0.08, az, aw, 0.16, ad, 0x9b968a)
            # 2F Timber floor slabs leaving right-side stair slot (x ∈ [ax+6.3..ax+9.6], z ∈ [az-3.0..az+3.4] or mirrored)
            # 2F Main West Hall + Cantilevered Waterfront Gallery (x: ax-11.0..ax+6.3, full depth rear_z..outer_z!)
            west_cx = ax - 2.35
            west_w = 17.3
            full_cz = (rear_z + outer_z) * 0.5
            full_d = abs(outer_z - rear_z)
            g_walk.add_box(west_cx, y2_top - 0.11, full_cz, west_w, 0.22, full_d, 0x7d5838)
            # 2F East Rear Landing + East Front Riverfront Balcony (flanking stair slot!)
            st_bot_z = az + col_dir * 3.2
            st_top_z = az - col_dir * 3.0
            rear_land_cz = (rear_z + st_top_z) * 0.5
            rear_land_d = abs(st_top_z - rear_z)
            front_bal_cz = (st_bot_z + outer_z) * 0.5
            front_bal_d = abs(outer_z - st_bot_z)
            g_walk.add_box(ax + 8.65, y2_top - 0.11, rear_land_cz, 4.7, 0.22, rear_land_d, 0x7d5838)
            g_walk.add_box(ax + 8.65, y2_top - 0.11, front_bal_cz, 4.7, 0.22, front_bal_d, 0x7d5838)
            # Interior Walkable Wooden Staircase (3.0m wide, +Y upward normal guaranteed!)
            if face_south:
                g_walk.add_ramp(ax + 6.4, y2_top, ax + 9.4, y1_top, st_top_z, st_bot_z, 0.26, 0x6e472b, along_z=True)
            else:
                g_walk.add_ramp(ax + 6.4, y1_top, ax + 9.4, y2_top, st_bot_z, st_top_z, 0.26, 0x6e472b, along_z=True)
            # 2F Stairwell safety guardrail + 1.10m Carved Mahogany Waterfront Gallery Balustrade (probeCoverBrace!)
            g_wall.add_box(ax + 6.22, y2_top + 0.54, (st_top_z + st_bot_z) * 0.5, 0.18, 1.08, 6.2, 0x5c3622)
            g_wall.add_box(ax, y2_top + 0.55, outer_z - col_dir * 0.16, aw, 1.10, 0.26, 0x58311e)
            # Hollow 1F+2F Perimeter Walls (Back, Left, Right) + Open 5.2m 1F Central Timber Doorway!
            g_wall.add_box(ax, base_y + ah * 0.5, rear_z + col_dir * 0.25, aw, ah, 0.50, 0xede7db)
            g_wall.add_box(ax - aw * 0.5 + 0.25, base_y + ah * 0.5, full_cz, 0.50, ah, full_d, 0xede7db)
            g_wall.add_box(ax + aw * 0.5 - 0.25, base_y + ah * 0.5, full_cz, 0.50, ah, full_d, 0xede7db)
            # 1F Front wall flanking 5.2m wide open timber doorway (x ∈ [ax-2.6..ax+2.6])
            g_wall.add_box(ax - 6.8, base_y + 1.98, front_z - col_dir * 0.22, 8.4, 3.96, 0.44, 0x563928)
            g_wall.add_box(ax + 6.8, base_y + 1.98, front_z - col_dir * 0.22, 8.4, 3.96, 0.44, 0x563928)
            g_wall.add_box(ax, y1_top + 3.40, front_z - col_dir * 0.22, 5.2, 0.85, 0.44, 0x563928)
            # Upper attic fascia above open 2F River-View Loggia (starts at y2_top + 3.45m so 2F overlooks Kaitai Bridge unobstructed!)
            upper_h = max(1.4, (base_y + ah) - (y2_top + 3.45))
            g_wall.add_box(ax, y2_top + 3.45 + upper_h * 0.5, full_cz, aw, upper_h, full_d, 0xefe9de)
            # 1F & 2F Interior Jiangnan Teahouse / Wine-Vat Furnishings (mahogany Eight-Immortals tables + terracotta sealed jars!)
            for tx_t in (-6.8, -3.2):
                g_wall.add_box(ax + tx_t, y1_top + 0.40, az, 1.35, 0.80, 1.35, 0x5a3420)
                g_wall.add_box(ax + tx_t, y2_top + 0.40, az, 1.35, 0.80, 1.35, 0x5a3420)
            for j_i in range(4):
                g_wall.add_box(ax - 9.4, y1_top + 0.36, az - 2.4 + j_i * 1.4, 0.56, 0.72, 0.56, 0x7c3e26)
                g_wall.add_box(ax - 9.4, y1_top + 0.78, az - 2.4 + j_i * 1.4, 0.34, 0.14, 0.34, 0xb82e24)
        else:
            # Main white plaster 2-3F body recessed behind colonnade
            g_wall.add_box(ax, base_y + ah * 0.5, az, aw, ah, ad, 0xede7db)
            # Upper 2F cantilevered overhang covering the walkable colonnade (starts at y = +3.6m so players walk right underneath!)
            g_wall.add_box(ax, base_y + 3.6 + (ah - 3.6) * 0.5, col_z, aw, ah - 3.6, 2.8, 0xefe9de)
            # Ground plinth & timber shopfront + upper carved wood window bands
            g_wall.add_box(ax, base_y + 0.65, az, aw + 0.18, 1.3, ad + 0.18, 0x5c605e)
            g_wall.add_box(ax, base_y + 2.25, az, aw + 0.22, 2.1, ad + 0.22, 0x563928)
            g_wall.add_box(ax, base_y + ah * 0.70, col_z, aw + 0.16, 1.55, 2.95, 0x3f4e59)
        # Timber colonnade columns, overhanging dark-tile 1F eave skirt, carved wood shop plaque (匾额) & festive red lanterns!
        for col_i in range(3):
            px_c = ax - aw * 0.42 + col_i * (aw * 0.42)
            pz_c = az + col_dir * (ad * 0.5 + 2.55)
            g_wall.add_box(px_c, base_y + 1.85, pz_c, 0.34, 3.7, 0.34, 0x6b2c20)
            g_roof.add_prism(px_c, base_y + 2.85, base_y + 3.35, pz_c + col_dir * 0.35, 0.24, 0.24, 6, 0xc83226)
        # 1F Colonnade dark-tile overhanging eave skirt (骑楼挑檐) + carved lacquered signboard plaque
        eave_z = az + col_dir * (ad * 0.5 + 3.05)
        g_roof.add_box(ax, base_y + 3.68, eave_z, aw + 0.4, 0.28, 1.18, 0x3b4248)
        g_wall.add_box(ax, base_y + 3.32, eave_z - col_dir * 0.15, 4.4, 0.82, 0.22, 0x382018)
        g_wall.add_box(ax, base_y + 3.32, eave_z - col_dir * 0.04, 3.8, 0.58, 0.08, 0xc9a04e)
        # Stepped 3-tier Horse-Head Fire Gables (五岳朝天马头墙) + Dual-slope Dark-Tile Roof!
        for ex in (-aw * 0.5, aw * 0.5):
            g_wall.add_box(ax + ex, base_y + ah + 0.9, az + col_dir * 0.6, 0.52, 1.8, ad + 3.2, 0xf2ede3)
            g_wall.add_box(ax + ex, base_y + ah + 2.0, az + col_dir * 0.6, 0.52, 1.2, ad * 0.66, 0xf2ede3)
            g_wall.add_box(ax + ex, base_y + ah + 2.9, az + col_dir * 0.6, 0.52, 0.9, ad * 0.32, 0xf2ede3)
            g_roof.add_box(ax + ex, base_y + ah + 3.45, az + col_dir * 0.6, 0.82, 0.22, ad * 0.38, 0x3b4248)
        g_roof.add_pitched_roof(ax, base_y + ah - 0.1, az + col_dir * 0.6, aw + 0.4, 2.4, ad + 3.4, 0x3d444b)

    # River hydrophilic stone steps on BOTH north (550, 136) & south (548, 166) banks for boarding Wupeng boats!
    for si in range(6):
        g_walk.add_box(550.0, -0.65 - si * 0.14 - 0.3, 136.0 + si * 1.15, 10.0, 0.6, 1.25, 0x8e928b)
        g_walk.add_box(548.0, -0.65 - si * 0.14 - 0.3, 168.0 - si * 1.15, 10.0, 0.6, 1.25, 0x8e928b)
    for bx, bz_b in ((482.0, 142.5), (586.0, 162.5)):
        g_roof.add_box(bx, -1.05, bz_b, 6.2, 0.42, 1.65, 0x5c3e26)
        g_roof.add_prism(bx, -0.84, 0.18, bz_b, 1.65, 1.05, 6, 0x2b2e31)


def build_danyang_hospital(groups: dict[str, MeshGroup]):
    """4. 丹阳市人民医院（878.0, 0, -177.42, H=58.0m, 15F + 急诊大厅 + 120救护车 + 58m停机坪）"""
    cx, cz = 878.0, -177.42
    base_y = -0.62
    g_walk = groups["hospital_walk_helipad"]
    g_wall = groups["hospital_tower_wall"]
    g_glass = groups["hospital_glass_curtain"]

    # Walk-in Emergency Plaza & Open Drive-Through Portico
    g_walk.add_box(cx, base_y + 0.18, cz + 36.0, 74.0, 0.36, 28.0, 0xb8b5ab)
    g_wall.add_box(cx, base_y + 6.4, cz + 30.0, 32.0, 1.1, 14.0, 0xded9ce)
    g_wall.add_box(cx, base_y + 7.2, cz + 37.0, 3.6, 1.1, 0.35, 0xc83c2d)
    g_wall.add_box(cx, base_y + 7.2, cz + 37.0, 1.1, 3.2, 0.35, 0xc83c2d)
    for px in (-13.0, -4.5, 4.5, 13.0):
        g_wall.add_box(cx + px, base_y + 3.2, cz + 35.5, 1.1, 6.4, 1.1, 0xcbc7bc)

    # Parked 1:1 120 Emergency Ambulance under Portico!
    amb_x, amb_z = cx - 8.2, cz + 31.2
    g_wall.add_box(amb_x, base_y + 1.15, amb_z, 5.4, 1.85, 2.15, 0xf2f4f7)
    g_wall.add_box(amb_x, base_y + 1.05, amb_z, 5.48, 0.32, 2.22, 0xc83228)
    g_glass.add_box(amb_x + 1.85, base_y + 1.45, amb_z, 1.25, 0.72, 2.02, 0x2a4558)
    g_wall.add_box(amb_x + 0.85, base_y + 2.20, amb_z, 0.65, 0.22, 1.25, 0x2674d9)

    # 4-Story Outpatient Podium with Granular Walk-In 1F Emergency Hall (Triage Desk, Benches, Elevator Portal!)
    g_wall.add_box(cx - 21.0, base_y + 8.25, cz + 4.0, 28.0, 16.5, 42.0, 0xd8d2c6)
    g_wall.add_box(cx + 21.0, base_y + 8.25, cz + 4.0, 28.0, 16.5, 42.0, 0xd8d2c6)
    g_wall.add_box(cx, base_y + 11.4, cz + 4.0, 18.0, 10.2, 42.0, 0xd8d2c6)
    g_wall.add_box(cx, base_y + 8.25, cz - 14.0, 18.0, 16.5, 6.0, 0xc8c3b8)
    g_walk.add_box(cx, base_y + 0.16, cz + 4.0, 18.0, 0.32, 36.0, 0xd5d0c4)
    # 1F Open Framed Automatic Glass Vestibule Portal (4.8m wide central entrance clear to plaza!) + Curved Triage Station + 24H Pharmacy + Emergency Gurneys!
    g_glass.add_box(cx - 5.7, base_y + 2.2, cz + 22.0, 6.6, 4.4, 0.24, 0x72a8be)
    g_glass.add_box(cx + 5.7, base_y + 2.2, cz + 22.0, 6.6, 4.4, 0.24, 0x72a8be)
    g_wall.add_box(cx, base_y + 4.6, cz + 22.0, 18.0, 0.65, 0.42, 0xd4d0c6)
    g_wall.add_box(cx + 5.6, base_y + 0.85, cz + 14.5, 4.4, 1.08, 1.45, 0xeae6dc)  # Nurse triage desk (east of 6.4m central aisle!)
    g_glass.add_box(cx + 5.6, base_y + 1.95, cz + 14.0, 2.8, 0.72, 0.14, 0x4ca6c9) # Digital triage monitor screen
    # East-wall 24H Emergency Pharmacy Counter & Stocked Medicine Shelves (急诊药房)
    g_wall.add_box(cx + 6.8, base_y + 0.88, cz + 6.8, 1.55, 1.12, 6.8, 0xf0f4f2)
    g_wall.add_box(cx + 6.8, base_y + 1.38, cz + 6.8, 1.62, 0.18, 6.85, 0x1e7d4e)
    g_glass.add_box(cx + 6.1, base_y + 2.15, cz + 6.8, 0.12, 1.35, 6.4, 0x8cc2d4)
    g_wall.add_box(cx + 8.35, base_y + 1.45, cz + 6.8, 0.62, 2.35, 6.6, 0xe4eae7)
    # West-wall Emergency Treatment Bays with 2 Rolling Hospital Gurneys/Stretchers & Privacy Partitions
    for gz_b in (3.5, 8.5):
        g_wall.add_box(cx - 6.6, base_y + 0.78, cz + gz_b, 2.25, 0.18, 0.92, 0xe6ecf0)
        g_wall.add_box(cx - 6.6, base_y + 0.96, cz + gz_b, 2.05, 0.16, 0.82, 0x3b86a8)
        g_wall.add_box(cx - 7.5, base_y + 0.42, cz + gz_b, 0.14, 0.68, 0.78, 0x8b959e)
        g_wall.add_box(cx - 5.7, base_y + 0.42, cz + gz_b, 0.14, 0.68, 0.78, 0x8b959e)
        g_wall.add_box(cx - 6.6, base_y + 1.45, cz + gz_b + 2.1, 3.8, 2.1, 0.12, 0xc9dce3)
    for bx in (-6.2, 6.2):
        g_wall.add_box(cx + bx, base_y + 0.56, cz + 18.8, 3.2, 0.48, 0.65, 0x3b6782)
    g_wall.add_box(cx, base_y + 2.0, cz - 10.8, 3.8, 3.6, 0.42, 0x627380)  # Elevator stainless doors
    g_glass.add_box(cx, base_y + 11.2, cz + 25.1, 66.0, 8.4, 0.4, 0x456e85)

    # 15-Story Inpatient Medical Tower sitting cleanly atop the 4-story podium (base_y + 16.5..58.0m) so 1F Emergency Hall (z=-155..-188) stays 100% open!
    tower_base = base_y + 16.5
    tower_h = 58.0 - tower_base
    g_wall.add_box(cx, tower_base + tower_h * 0.5, cz - 2.0, 44.0, tower_h, 26.0, 0xded9cd)
    for fl in range(4, 15):
        fy = base_y + fl * 3.85 + 2.0
        g_glass.add_box(cx, fy, cz - 2.0, 44.4, 2.15, 26.4, 0x3b667d)
    for fin_x in (-18.0, -12.0, -6.0, 0.0, 6.0, 12.0, 18.0):
        g_wall.add_box(cx + fin_x, tower_base + tower_h * 0.5, cz - 2.0, 1.15, tower_h + 0.4, 26.8, 0xe8e3d8)

    # Rooftop Walkable Tactical Helipad at y = +58.0m + Elevator Access Penthouse & HVAC Chillers!
    g_walk.add_box(cx, 57.82, cz - 2.0, 45.0, 0.36, 27.0, 0x595f66)
    g_walk.add_prism(cx, 58.00, 58.06, cz - 2.0, 10.5, 10.5, 24, 0xe5b942)
    g_walk.add_prism(cx, 58.02, 58.09, cz - 2.0, 9.2, 9.2, 24, 0x454c54)
    g_walk.add_box(cx - 3.2, 58.11, cz - 2.0, 1.2, 0.04, 8.8, 0xf2f0e8)
    g_walk.add_box(cx + 3.2, 58.11, cz - 2.0, 1.2, 0.04, 8.8, 0xf2f0e8)
    g_walk.add_box(cx, 58.11, cz - 2.0, 7.0, 0.04, 1.2, 0xf2f0e8)
    # Elevator rooftop bulkhead & twin HVAC cooling towers positioned cleanly at east/west edges clear of helipad!
    g_wall.add_box(cx - 17.5, 59.9, cz - 2.0, 6.2, 3.8, 7.2, 0xcac6bc)
    g_wall.add_box(cx + 17.2, 59.4, cz - 7.0, 4.4, 2.8, 4.4, 0x899199)
    g_wall.add_box(cx + 17.2, 59.4, cz + 3.5, 4.4, 2.8, 4.4, 0x899199)
    for side in (-1.0, 1.0):
        g_wall.add_box(cx, 58.42, cz - 2.0 + side * 13.2, 45.0, 0.85, 0.45, 0xcac6bc)
        g_wall.add_box(cx + side * 22.2, 58.42, cz - 2.0, 0.45, 0.85, 27.0, 0xcac6bc)


def build_glasses_city(groups: dict[str, MeshGroup]):
    """5. 中国丹阳国际眼镜城（1227.31, 0, -1075.63, H=32.0m — 1F+双扶梯直上2F光学回廊 + 巨型眼镜雕塑）"""
    cx, cz = 1227.31, -1075.63
    base_y = -0.62
    g_walk = groups["glasses_city_atrium_walk"]
    g_wall = groups["glasses_city_aluminum_wall"]
    g_glass = groups["glasses_city_glass_curtain"]

    # Broad Commercial Plaza & 1F Walkable Optical Atrium Floor (y = -0.33m)
    g_walk.add_box(cx, base_y + 0.14, cz + 14.0, 96.0, 0.28, 86.0, 0xc9c4b8)
    g_walk.add_box(cx, -0.45, cz, 66.0, 0.24, 52.0, 0xddd8ce)

    # 2F Walkable Mezzanine Optical Gallery Ring (+5.60m!) + Twin Indoor Escalator Ramps (-0.33m -> +5.60m)!
    y2 = 5.60
    g_walk.add_box(cx, y2 - 0.18, cz - 14.0, 48.0, 0.36, 12.0, 0xd8d3c8)  # North 2F gallery
    g_walk.add_box(cx - 19.0, y2 - 0.18, cz + 2.0, 10.0, 0.36, 22.0, 0xd8d3c8)  # West 2F gallery
    g_walk.add_box(cx + 19.0, y2 - 0.18, cz + 2.0, 10.0, 0.36, 22.0, 0xd8d3c8)  # East 2F gallery
    # Twin Escalator Ramps ascending North cleanly from 1F Atrium onto 2F North Gallery!
    g_walk.add_ramp(cx - 9.0, -0.33, cx - 5.0, y2, cz + 6.0, cz - 8.5, 0.35, 0x626c75, along_z=True)
    g_walk.add_ramp(cx + 5.0, -0.33, cx + 9.0, y2, cz + 6.0, cz - 8.5, 0.35, 0x626c75, along_z=True)
    # 2F Complete U-Shaped Mezzanine Glass Safety Balustrades (North + East & West inner edges, leaving escalator mouths open!)
    g_glass.add_box(cx, y2 + 0.55, cz - 8.1, 9.6, 1.1, 0.18, 0x7eb8cc)           # Center north rail between twin escalators
    g_glass.add_box(cx - 11.6, y2 + 0.55, cz - 8.1, 4.8, 1.1, 0.18, 0x7eb8cc)    # West north cheek
    g_glass.add_box(cx + 11.6, y2 + 0.55, cz - 8.1, 4.8, 1.1, 0.18, 0x7eb8cc)    # East north cheek
    g_glass.add_box(cx - 14.0, y2 + 0.55, cz + 2.4, 0.18, 1.1, 21.0, 0x7eb8cc)   # West 2F gallery inner guardrail
    g_glass.add_box(cx + 14.0, y2 + 0.55, cz + 2.4, 0.18, 1.1, 21.0, 0x7eb8cc)   # East 2F gallery inner guardrail
    # V8.7 Central Octagonal Illuminated Optical Exhibition Pavilion (1F Atrium Centerpiece!) + 4 Optometry Booths under 2F E/W Galleries!
    g_wall.add_prism(cx, -0.33, 0.78, cz + 2.0, 3.6, 3.4, 8, 0xeae6dc)
    g_glass.add_prism(cx, 0.78, 1.56, cz + 2.0, 3.1, 3.1, 8, 0x76bdd6)
    g_wall.add_prism(cx, 1.56, 3.65, cz + 2.0, 0.55, 0.48, 8, 0xc9a568)
    g_wall.add_prism(cx, 3.65, 4.15, cz + 2.0, 3.8, 3.6, 8, 0x164a6e)
    for side_x in (-19.2, 19.2):
        for bz_o in (-3.5, 6.5):
            g_wall.add_box(cx + side_x, -0.33 + 1.55, cz + bz_o, 4.2, 3.1, 0.22, 0xdcd7cc)
            g_wall.add_box(cx + side_x, -0.33 + 0.58, cz + bz_o + 1.8, 3.2, 1.16, 0.85, 0xeef3f7)
            g_glass.add_box(cx + side_x, -0.33 + 1.85, cz + bz_o + 0.18, 1.4, 1.25, 0.08, 0xf2f8fc)  # Optometry E-chart panel
    # Overhead Radial Steel Atrium Skylight Ribs (y = 30.8m)
    for rib_i in range(6):
        r_ang = (rib_i * math.pi) / 6.0
        g_wall.add_box(cx, base_y + 30.8, cz, 52.0, 0.55, 0.48, 0xcab48a, yaw=r_ang)

    # Sweeping Curved 6-Story Crescent Curtain-Wall Shell
    segs = 12
    r_out, r_in, h_tot = 40.0, 27.0, 32.0
    for i in range(segs):
        a0 = -0.25 * math.pi + (1.50 * math.pi * i) / segs
        a1 = -0.25 * math.pi + (1.50 * math.pi * (i + 1)) / segs
        am = (a0 + a1) * 0.5
        seg_len = r_out * (a1 - a0) + 0.6
        mid_r = (r_out + r_in) * 0.5
        bx, bz = cx + math.cos(am) * mid_r, cz + math.sin(am) * mid_r
        yaw = -am + math.pi * 0.5
        if 4 <= i <= 7:
            g_wall.add_box(bx, base_y + 8.5 + (h_tot - 8.5) * 0.5, bz, seg_len, h_tot - 8.5, r_out - r_in, 0xc7c2b6, yaw=yaw)
            g_glass.add_box(cx + math.cos(am) * (r_out + 0.25), base_y + 8.5 + (h_tot - 8.5) * 0.5, cz + math.sin(am) * (r_out + 0.25), seg_len, h_tot - 9.4, 0.45, 0x3b6482, yaw=yaw)
        else:
            g_wall.add_box(bx, base_y + h_tot * 0.5, bz, seg_len, h_tot, r_out - r_in, 0xc7c2b6, yaw=yaw)
            g_glass.add_box(cx + math.cos(am) * (r_out + 0.25), base_y + h_tot * 0.5, cz + math.sin(am) * (r_out + 0.25), seg_len, h_tot - 1.6, 0.45, 0x3b6482, yaw=yaw)
        # Champagne aluminum vertical louver fin
        g_wall.add_box(cx + math.cos(a0) * (r_out + 0.65), base_y + h_tot * 0.5, cz + math.sin(a0) * (r_out + 0.65), 0.72, h_tot + 0.8, 0.95, 0xd4b98d, yaw=-a0 + math.pi * 0.5)

    # Roof & Stylized Rooftop Crown + South Plaza Giant Eyeglasses Monument Sculpture!
    g_wall.add_prism(cx, base_y + h_tot - 0.8, base_y + h_tot + 0.6, cz, 42.0, 41.0, 16, 0xd6cfc2)
    g_walk.add_prism(cx, base_y + h_tot + 0.55, base_y + h_tot + 0.72, cz, 40.5, 40.5, 16, 0x8b9094)
    g_wall.add_prism(cx - 12.0, base_y + h_tot + 0.7, base_y + h_tot + 4.8, cz + 26.0, 5.2, 5.2, 12, 0xc8462d)
    g_wall.add_prism(cx + 12.0, base_y + h_tot + 0.7, base_y + h_tot + 4.8, cz + 26.0, 5.2, 5.2, 12, 0xc8462d)
    g_wall.add_box(cx, base_y + h_tot + 3.2, cz + 26.0, 16.0, 1.2, 1.2, 0xd4b98d)

    # South Forecourt Monumental Eyeglasses Sculpture (plaza visual signature at cz + 44!)
    g_wall.add_box(cx, base_y + 0.6, cz + 44.0, 14.0, 1.2, 4.2, 0x9b9992)
    for sx in (-3.4, 3.4):
        g_wall.add_prism(cx + sx, base_y + 1.2, base_y + 5.4, cz + 44.0, 2.3, 2.3, 12, 0xc9a568)
        g_glass.add_prism(cx + sx, base_y + 1.8, base_y + 4.8, cz + 44.0, 1.7, 1.7, 12, 0x4585a8)
    g_wall.add_box(cx, base_y + 4.2, cz + 44.0, 3.2, 0.55, 0.55, 0xc9a568)

    # Interior 1F & 2F Optical Display Counters
    for ox in (-14.0, 0.0, 14.0):
        g_wall.add_box(cx + ox, -0.33 + 0.62, cz + 12.0, 5.2, 1.24, 1.8, 0xeae5db)
        g_glass.add_box(cx + ox, -0.33 + 1.48, cz + 12.0, 5.0, 0.48, 1.6, 0x7eb8cc)
        g_wall.add_box(cx + ox, y2 + 0.62, cz - 14.0, 5.0, 1.24, 1.6, 0xeae5db)


def build_danyang_station(groups: dict[str, MeshGroup]):
    """6. 丹阳站高铁综合枢纽（1076.26, -1375.04 — 候车厅闸机座椅 + 过轨天桥直达1/2站台 + 接触网 + CRH380A）"""
    cx, cz = 1076.26, -1375.04
    base_y = -0.62
    g_walk = groups["station_concourse_walk"]
    g_steel = groups["station_steel_canopy"]
    g_glass = groups["station_glass_curtain"]
    g_train = groups["station_crh_train"]

    # Grand South Plaza & Walk-in 1F Concourse
    g_walk.add_box(cx, base_y + 0.16, cz + 18.0, 132.0, 0.32, 82.0, 0xbab6ac)
    g_walk.add_box(cx, -0.32, cz, 114.0, 0.28, 44.0, 0xd8d3c8)

    # Sweeping Curved Space-Truss Wave Canopy Roof
    canopy_segs = 10
    for i in range(canopy_segs):
        t = (i + 0.5) / canopy_segs
        sx = cx - 60.0 + t * 120.0
        arch_h = 19.5 + 4.8 * math.sin(t * math.pi)
        g_steel.add_box(sx, arch_h, cz, 12.6, 1.35, 56.0, 0xdde1e5)
        g_steel.add_box(sx, arch_h - 1.0, cz, 0.75, 1.2, 54.0, 0x67727d)

    # Bifurcated V-Tree Structural Columns + Waiting Hall Ticket/Security Gates + Passenger Benches + LED Board!
    for px in range(-52, 56, 18):
        for pz in (-18.0, 18.0):
            g_steel.add_box(cx + px, 8.0, cz + pz, 1.25, 16.8, 1.25, 0x89939c)
            # Upper V-branch struts under canopy
            g_steel.add_box(cx + px - 1.4, 17.5, cz + pz, 0.55, 3.8, 0.55, 0x77828c, yaw=0.0)
            g_steel.add_box(cx + px + 1.4, 17.5, cz + pz, 0.55, 3.8, 0.55, 0x77828c, yaw=0.0)
        if abs(px) <= 36:
            # Waiting benches & ticket turnstiles (wide navigable aisles!)
            g_steel.add_box(cx + px, 0.35, cz + 6.0, 4.6, 0.95, 1.4, 0x3b4856)
            g_steel.add_box(cx + px, 0.52, cz - 8.0, 3.4, 1.15, 0.65, 0x264663)
    # Overhead Departure LED Schedule Board inside Concourse
    g_steel.add_box(cx, 6.2, cz - 14.0, 16.0, 3.2, 0.42, 0x1a2026)
    g_steel.add_box(cx, 6.2, cz - 13.7, 14.4, 2.4, 0.12, 0xd98a2b)

    # Curtain-Wall Low-E Glass with Crisp Silver Aluminum Mullions & Entry Vestibule Portico
    # South curtain wall continuous; North curtain wall cleanly framed around the +6.60m Overpass Skybridge portal (x ∈ [cx-24.4..cx-17.6], y ∈ [6.6..10.4])!
    g_glass.add_box(cx, 12.4, cz + 21.3, 110.0, 13.5, 0.38, 0x2c4a5e)
    g_glass.add_box(cx - 39.7, 12.4, cz - 21.3, 30.6, 13.5, 0.38, 0x2c4a5e)  # North glass west of overpass
    g_glass.add_box(cx + 18.7, 12.4, cz - 21.3, 72.6, 13.5, 0.38, 0x2c4a5e)  # North glass east of overpass
    g_glass.add_box(cx - 21.0, 14.8, cz - 21.3, 6.8, 8.7, 0.38, 0x2c4a5e)    # North glass header above overpass (>10.45m!)
    for fz_side in (21.55, -21.55):
        for mx in range(-54, 56, 6):
            if fz_side < 0 and -24 <= mx <= -18:
                continue  # Keep overpass skybridge portal 100% unobstructed!
            g_steel.add_box(cx + mx, 12.4, cz + fz_side, 0.24, 13.8, 0.32, 0xcbd2d8)
        for my in (5.8, 9.2, 12.6, 16.0, 19.1):
            if fz_side < 0 and my < 10.4:
                g_steel.add_box(cx - 39.7, my, cz + fz_side, 30.6, 0.28, 0.36, 0xc3cbd2)
                g_steel.add_box(cx + 18.7, my, cz + fz_side, 72.6, 0.28, 0.36, 0xc3cbd2)
            else:
                g_steel.add_box(cx, my, cz + fz_side, 110.4, 0.28, 0.36, 0xc3cbd2)
    g_steel.add_box(cx, 5.65, cz + 26.2, 34.0, 0.42, 9.6, 0xd4dae0)
    for vx in (-15.0, -5.0, 5.0, 15.0):
        g_steel.add_box(cx + vx, 2.55, cz + 30.2, 0.48, 6.2, 0.48, 0x7c8791)
    g_steel.add_box(cx, 25.4, cz + 23.0, 26.0, 3.8, 0.65, 0xc83e2b)
    g_steel.add_box(cx, 27.45, cz + 23.0, 27.2, 0.35, 0.85, 0xd8dce0)
    for b_off in (-8.0, 0.0, 8.0):
        g_steel.add_box(cx + b_off, 25.4, cz + 23.45, 4.4, 2.4, 0.25, 0xf7efe0)

    # V8.8 Granular 1F Concourse: 8 Blue 12306 Ticket Kiosks, 2 X-Ray Security Scanners (5.4m clear central lanes!) & East Convenience Kiosk
    for kx in (-42.0, -39.5, -37.0, -34.5, 34.5, 37.0, 39.5, 42.0):
        g_steel.add_box(cx + kx, 0.88, cz + 17.6, 0.92, 1.92, 0.72, 0x1b589c)
        g_glass.add_box(cx + kx, 1.22, cz + 17.2, 0.68, 0.56, 0.08, 0x8ee2ff)
    for sx_sec in (-10.5, 10.5):
        # X-ray luggage conveyor belt & lead-curtain scanner tunnel (flanking wide 5.4m central walk lane!)
        g_steel.add_box(cx + sx_sec, 0.58, cz + 14.5, 1.45, 0.85, 4.4, 0x3e4954)
        g_steel.add_box(cx + sx_sec, 1.15, cz + 14.5, 1.55, 1.15, 1.65, 0xd8dee4)
        # Walk-through metal detector archway beside scanner
        for ax_p in (-1.65, -0.85):
            g_steel.add_box(cx + sx_sec + ax_p, 1.12, cz + 14.5, 0.14, 2.35, 0.65, 0xcbd2d8)
        g_steel.add_box(cx + sx_sec - 1.25, 2.28, cz + 14.5, 0.95, 0.18, 0.65, 0x2278a8)
    # East Concourse High-Speed Rail Convenience Kiosk (高铁便民驿站)
    g_steel.add_box(cx + 44.0, 1.55, cz - 2.0, 5.4, 3.2, 8.2, 0xe8e4da)
    g_steel.add_box(cx + 41.2, 2.85, cz - 2.0, 0.25, 0.65, 7.8, 0x1c669e)

    # Walkable Passenger Overpass Bridge (+6.6m) & Twin Stair-Ramps connecting Concourse -> BOTH Platform 1 & Platform 2!
    plat_z = cz - 36.0
    ov_y = 6.60
    # Ramp up from Concourse (z = cz-18 -> cz-2, z0 < z1 for +Y normal!)
    g_walk.add_ramp(cx - 24.0, ov_y, cx - 18.0, -0.18, cz - 18.0, cz - 2.0, 0.36, 0xbab6ac, along_z=True)
    # Overpass skybridge spanning north over tracks (z = cz-18 -> plat_z - 16.5 = cz - 52.5!)
    g_walk.add_box(cx - 21.0, ov_y - 0.22, cz - 35.5, 6.4, 0.44, 37.0, 0xc9c6bd)
    # West glass wall (continuous) + East glass wall segmented cleanly around Platform 1 & Platform 2 open ramp mouths!
    g_glass.add_box(cx - 24.1, ov_y + 1.35, cz - 35.5, 0.22, 2.7, 36.5, 0x628ea6)
    g_glass.add_box(cx - 17.9, ov_y + 1.35, cz - 20.5, 0.22, 2.7, 5.2, 0x628ea6)   # South of P1 ramp
    g_glass.add_box(cx - 17.9, ov_y + 1.35, cz - 38.0, 0.22, 2.7, 17.4, 0x628ea6)  # Between P1 & P2 ramps
    g_glass.add_box(cx - 21.0, ov_y + 1.35, cz - 53.8, 6.4, 2.7, 0.22, 0x628ea6)   # North overpass end cap
    # Descent ramp directly down onto Platform 1 (+1.35m) along X!
    g_walk.add_ramp(cx - 18.0, ov_y, cx - 2.0, 1.35, plat_z + 7.5, plat_z + 12.5, 0.36, 0x9ea09b, along_z=False)
    # V8.8 Descent ramp directly down onto Platform 2 (+1.35m, Track-2 CRH380A boarding platform!) along X!
    g_walk.add_ramp(cx - 18.0, ov_y, cx - 2.0, 1.35, plat_z - 16.5, plat_z - 11.5, 0.36, 0x9ea09b, along_z=False)

    # Dual High-Speed Rail Platforms + Yellow Tactile Safety Strips + Ballast Trackbed + 4 Steel Rails + 10 Catenary Portals!
    g_walk.add_box(cx, 0.45, plat_z + 10.0, 260.0, 1.8, 10.0, 0x9c9e9a)  # Platform 1 (top y = +1.35m)
    g_walk.add_box(cx, 0.45, plat_z - 14.0, 260.0, 1.8, 10.0, 0x9c9e9a)  # Platform 2 (top y = +1.35m)
    g_walk.add_box(cx, 1.36, plat_z + 5.7, 256.0, 0.02, 0.42, 0xe5b82e)  # Platform 1 yellow tactile safety warning line
    g_walk.add_box(cx, 1.36, plat_z - 9.7, 256.0, 0.02, 0.42, 0xe5b82e)  # Platform 2 yellow tactile safety warning line
    g_walk.add_box(cx, -0.55, plat_z - 2.0, 460.0, 0.45, 16.0, 0x5c5b56)
    for rz_off in (-6.2, -4.6, 0.6, 2.2):
        g_steel.add_box(cx, -0.25, plat_z + rz_off, 460.0, 0.18, 0.18, 0x40464d)
    for pz_c in (plat_z + 10.0, plat_z - 14.0):
        # V8.8: Canopy raised to y=9.6m (2.77m clear headroom over +6.60m overpass & P1/P2 descent ramps!)
        g_steel.add_box(cx, 9.6, pz_c, 220.0, 0.45, 8.8, 0xd4d9de)
        for px_c in range(-96, 104, 24):
            if -24 <= px_c <= 0:
                continue  # Keep overpass corridor & P1/P2 ramp landings 100% column-free!
            g_steel.add_box(cx + px_c, 5.4, pz_c, 0.55, 8.4, 0.55, 0x6e7882)
    # Overhead Electrified Railway Catenary Gantry Portals (接触网门架 clearing 9.6m canopies!)
    for gx_c in range(-200, 220, 44):
        g_steel.add_box(cx + gx_c, 5.1, plat_z + 16.0, 0.42, 11.0, 0.42, 0x7e8891)
        g_steel.add_box(cx + gx_c, 5.1, plat_z - 20.0, 0.42, 11.0, 0.42, 0x7e8891)
        g_steel.add_box(cx + gx_c, 10.4, plat_z - 2.0, 0.36, 0.42, 36.4, 0x7e8891)

    # 6-Car Streamlined CRH380A High-Speed EMU Train with Pantograph & Multi-Segment Bullet Nose!
    tr_z = plat_z + 1.4
    for ci in range(-2, 4):
        tx = cx + (ci - 0.5) * 24.5
        g_train.add_box(tx, 1.95, tr_z, 23.6, 3.45, 3.35, 0xf0f3f7)
        g_train.add_box(tx, 1.15, tr_z, 23.7, 0.48, 3.42, 0x1c569e)
        g_train.add_box(tx, 2.25, tr_z, 22.0, 0.92, 3.42, 0x1d2936)
        if ci in (-1, 2):  # Roof electrical pantograph (受电弓)
            g_train.add_box(tx, 4.15, tr_z, 2.2, 0.85, 1.4, 0x4b535c)
            g_train.add_box(tx, 4.65, tr_z, 0.25, 0.14, 1.85, 0xd4a438)
        for bx in (-7.5, 7.5):
            g_train.add_box(tx + bx, 0.18, tr_z, 3.2, 0.62, 2.6, 0x2c3035)
    for side in (-1.0, 1.0):
        nx = cx + side * 76.5
        g_train.add_box(nx, 1.55, tr_z, 7.8, 2.35, 3.15, 0xf0f3f7)
        g_train.add_box(nx + side * 4.8, 1.10, tr_z, 4.6, 1.45, 2.45, 0xf0f3f7)
        g_train.add_box(nx + side * 7.6, 0.85, tr_z, 2.2, 0.85, 1.75, 0xe8ecf0)
        g_train.add_box(nx + side * 1.5, 2.25, tr_z, 4.2, 0.65, 2.6, 0x1a232d)


def build_danfeng_and_jiuqu(groups: dict[str, MeshGroup]):
    """7. 丹凤公园九曲水榭（462.6, -354.85）& 九曲河交汇钢混节制船闸（2058.11, -554.45）"""
    px, pz = 462.6, -354.85
    base_y = -0.62
    g_walk = groups["danfeng_park_walk"]
    g_wall = groups["danfeng_park_wall"]
    g_roof = groups["danfeng_park_skipcol_roof"]

    g_walk.add_prism(px, base_y, base_y + 0.85, pz, 9.5, 9.2, 6, 0x9c9a90)
    for i in range(6):
        ang = (i * math.pi) / 3.0
        g_wall.add_prism(px + math.cos(ang) * 6.8, base_y + 0.85, base_y + 5.2, pz + math.sin(ang) * 6.8, 0.24, 0.22, 6, 0x8a2e22)
    g_roof.add_eave_skirt(px, base_y + 6.4, base_y + 4.8, pz, 5.2, 9.8, 6, 0x3f474e, upturn=0.45)
    g_roof.add_prism(px, base_y + 6.2, base_y + 9.2, pz, 5.4, 0.45, 6, 0x3b4248)
    # Zigzag stone garden promenade & benches
    g_walk.add_box(px, base_y + 0.25, pz + 24.0, 8.0, 0.5, 34.0, 0xa8a59b)
    g_walk.add_box(px + 18.0, base_y + 0.22, pz + 12.0, 28.0, 0.44, 5.0, 0xa5a298)
    for bz_b in (14.0, 26.0, 36.0):
        g_wall.add_box(px - 6.2, base_y + 0.55, pz + bz_b, 1.8, 0.55, 0.72, 0x7d5a3b)

    # 九曲河—京杭大运河交汇钢混节制船闸 + Control Building + Walkable Overhead Catwalk!
    sx, sz = 2058.11, -554.45
    g_sluice = groups["jiuqu_sluice_steel"]
    for side in (-1.0, 1.0):
        g_sluice.add_box(sx, 2.6, sz + side * 19.5, 22.0, 8.2, 4.2, 0x868a87)
        g_sluice.add_box(sx, 8.4, sz + side * 19.5, 4.2, 4.2, 3.8, 0x9a9d98)
    g_sluice.add_box(sx, 10.2, sz, 4.6, 1.4, 43.0, 0x3c5268)
    g_sluice.add_box(sx, 11.4, sz, 3.2, 1.8, 12.0, 0xd4d1c7)
    # 2-Story Hydraulic Control House on South Bank of Sluice
    g_sluice.add_box(sx + 8.0, 3.2, sz + 26.0, 12.0, 7.6, 8.5, 0xd8d4ca)
    g_sluice.add_box(sx + 8.0, 5.2, sz + 21.6, 8.2, 2.0, 0.35, 0x355870)


def build_golden_eagle_cbd(groups: dict[str, MeshGroup]):
    """8. 丹阳金鹰天地商业综合体（3021.08, 0, 776.23, H=96.0m — 4F可步入双层中庭 + 96m/80m双塔 + 68m云端玻璃连廊 + 96m停机坪）"""
    cx, cz = 3021.08, 776.23
    base_y = -0.62
    g_walk = groups["golden_eagle_walk_pad"]
    g_wall = groups["golden_eagle_tower_wall"]
    g_glass = groups["golden_eagle_curtain_glass"]

    # Grand Commercial Plaza + Walk-In 1F Luxury Atrium Floor (y = -0.35m)
    g_walk.add_box(cx, base_y + 0.16, cz - 14.0, 134.0, 0.32, 112.0, 0xc3beb2)
    g_walk.add_box(cx, -0.46, cz, 106.0, 0.24, 72.0, 0xe3ded3)

    # 4-Story Luxury Mall Podium (108m x 74m x 18m) with wide open north & west atrium entries + walkable 2F Gallery (+5.60m)!
    g_wall.add_box(cx - 38.0, base_y + 9.0, cz, 32.0, 18.0, 72.0, 0xd8cfc0)
    g_wall.add_box(cx + 38.0, base_y + 9.0, cz, 32.0, 18.0, 72.0, 0xd8cfc0)
    g_wall.add_box(cx, base_y + 9.0, cz + 28.0, 44.0, 18.0, 16.0, 0xd8cfc0)  # South back anchor
    g_wall.add_box(cx, base_y + 13.5, cz - 6.0, 44.0, 9.0, 52.0, 0xd8cfc0)  # Upper 3F-4F canopy over open 1-2F atrium!
    # Walkable 2F Luxury Mall Balcony (+5.60m) + Twin Escalator Ramps ascending South from 1F Atrium!
    y2 = 5.60
    g_walk.add_box(cx, y2 - 0.18, cz + 14.0, 44.0, 0.36, 12.0, 0xddd7cb)
    g_walk.add_ramp(cx - 10.0, -0.34, cx - 6.0, y2, cz - 6.0, cz + 8.5, 0.35, 0x727880, along_z=True)
    g_walk.add_ramp(cx + 6.0, -0.34, cx + 10.0, y2, cz - 6.0, cz + 8.5, 0.35, 0x727880, along_z=True)
    # 2F Mezzanine Glass Balustrades (leaving escalator mouths open!) + V8.7 1F Luxury Atrium Marble Fountain & Display Vitrines!
    g_glass.add_box(cx, y2 + 0.55, cz + 8.1, 11.6, 1.1, 0.18, 0x78b2c9)
    g_glass.add_box(cx - 16.0, y2 + 0.55, cz + 8.1, 11.6, 1.1, 0.18, 0x78b2c9)
    g_glass.add_box(cx + 16.0, y2 + 0.55, cz + 8.1, 11.6, 1.1, 0.18, 0x78b2c9)
    # Central Stepped Marble Art Fountain & Gold Spire Sculpture in Open North 1F Atrium (cz - 16.0, wide aisles all around!)
    g_wall.add_prism(cx, -0.34, 0.42, cz - 16.0, 5.2, 4.9, 12, 0xd6cfc2)
    g_glass.add_prism(cx, 0.42, 0.76, cz - 16.0, 4.2, 4.2, 12, 0x4ba8c4)
    g_wall.add_prism(cx, 0.76, 3.85, cz - 16.0, 0.92, 0.36, 8, 0xd4a84e)
    for vx_l in (-14.5, 14.5):
        for vz_l in (-16.0, -3.5):
            g_wall.add_box(cx + vx_l, -0.34 + 0.58, cz + vz_l, 4.4, 1.16, 1.65, 0xeae5da)
            g_glass.add_box(cx + vx_l, -0.34 + 1.48, cz + vz_l, 4.1, 0.62, 1.45, 0x8cc8dc)
    # Champagne gold facade bands & entrance marquee
    g_wall.add_box(cx, base_y + 18.2, cz - 36.2, 108.0, 1.4, 1.2, 0xc9a86a)
    g_wall.add_box(cx, base_y + 19.6, cz - 36.2, 24.0, 2.2, 0.85, 0xd4a438)  # Golden Eagle rooftop emblem fascia
    g_glass.add_box(cx - 38.0, base_y + 10.0, cz - 36.2, 28.0, 11.5, 0.38, 0x355870)
    g_glass.add_box(cx + 38.0, base_y + 10.0, cz - 36.2, 28.0, 11.5, 0.38, 0x355870)

    # Twin 24F (96.0m) & 20F (80.0m) Skyscraper Towers!
    towers = [
        (cx - 22.0, cz + 4.0, 32.0, 30.0, 96.0),  # Tower A (West, 96.0m highest point in Danyang!)
        (cx + 22.0, cz + 4.0, 30.0, 28.0, 80.0),  # Tower B (East, 80.0m)
    ]
    for tx, tz, tw, td, th in towers:
        core_h = th - 17.4
        g_wall.add_box(tx, 17.4 + core_h * 0.5, tz, tw, core_h, td, 0x2c4254)
        # Articulated champagne-gold aluminum corner & vertical sunshade fins
        for fx in (-tw * 0.48, -tw * 0.24, 0.0, tw * 0.24, tw * 0.48):
            g_wall.add_box(tx + fx, 17.4 + core_h * 0.5, tz, 0.95, core_h + 1.2, td + 0.9, 0xcab082)
        for fz in (-td * 0.48, 0.0, td * 0.48):
            g_wall.add_box(tx, 17.4 + core_h * 0.5, tz + fz, tw + 0.9, core_h + 1.2, 0.95, 0xcab082)
        # Horizontal floor spandrel bands every 8m
        for fy in range(22, int(th), 8):
            g_glass.add_box(tx, fy, tz, tw + 0.35, 3.8, td + 0.35, 0x3c6480)
        # Tower top crown cornice
        g_wall.add_box(tx, th + 0.65, tz, tw + 1.2, 1.3, td + 1.2, 0xd4ba8c)

    # 68.0m Walkable Cloud Glass Skybridge connecting Tower A & Tower B (云端玻璃连廊!)
    sky_y = 68.0
    g_walk.add_box(cx, sky_y - 0.22, cz + 4.0, 20.0, 0.44, 10.5, 0xb8bec2)
    g_glass.add_box(cx, sky_y + 1.8, cz + 4.0 - 5.1, 18.0, 3.6, 0.24, 0x62a8c4)
    g_glass.add_box(cx, sky_y + 1.8, cz + 4.0 + 5.1, 18.0, 3.6, 0.24, 0x62a8c4)
    g_wall.add_box(cx, sky_y + 3.8, cz + 4.0, 20.0, 0.45, 10.8, 0xcab082)

    # 96.0m Walkable CBD Rooftop Helipad on Tower A (3000, 96.0, 780) + Tower B Observation Deck (80.0m)!
    ta_x, ta_z = cx - 22.0, cz + 4.0
    g_walk.add_box(ta_x, 95.82, ta_z, 32.0, 0.36, 30.0, 0x4e555c)
    g_walk.add_prism(ta_x, 96.00, 96.06, ta_z, 11.0, 11.0, 24, 0xe5b942)
    g_walk.add_prism(ta_x, 96.02, 96.09, ta_z, 9.6, 9.6, 24, 0x3e454c)
    g_walk.add_box(ta_x - 3.3, 96.11, ta_z, 1.25, 0.04, 9.2, 0xf2f0e8)
    g_walk.add_box(ta_x + 3.3, 96.11, ta_z, 1.25, 0.04, 9.2, 0xf2f0e8)
    g_walk.add_box(ta_x, 96.11, ta_z, 7.2, 0.04, 1.25, 0xf2f0e8)
    g_walk.add_box(cx + 22.0, 79.82, cz + 4.0, 30.0, 0.36, 28.0, 0x565c62)


def build_qiliang_museum_and_beasts(groups: dict[str, MeshGroup]):
    """9. 丹阳市博物馆 & 南朝齐梁石刻文化广场（2888.90, -399.20 — 可步入展厅 + 精雕南朝独角麒麟与双角天禄神兽）"""
    cx, cz = 2888.90, -399.20
    base_y = -0.62
    g_walk = groups["qiliang_museum_walk"]
    g_wall = groups["qiliang_museum_granite"]
    g_bronze = groups["qiliang_museum_bronze"]

    # Grand Ceremonial Bluestone Plaza (124m x 92m) & Stepped Museum Stylobate
    g_walk.add_box(cx, base_y + 0.16, cz + 18.0, 124.0, 0.32, 96.0, 0x9f9c92)
    g_walk.add_box(cx, base_y + 0.72, cz - 14.0, 82.0, 1.12, 46.0, 0x87847c)
    g_walk.add_ramp(cx - 14.0, base_y + 0.32, cx + 14.0, base_y + 1.28, cz + 18.0, cz + 8.5, 0.45, 0xa8a498, along_z=True)

    # Monumental Dark-Granite & Bronze-Frieze Museum Hall with Travertine Portal Pilasters & Walk-In 1F Cultural Exhibition Atrium!
    y_hall = base_y + 1.28
    g_wall.add_box(cx - 28.0, y_hall + 8.0, cz - 16.0, 24.0, 16.0, 38.0, 0x4b4a47)
    g_wall.add_box(cx + 28.0, y_hall + 8.0, cz - 16.0, 24.0, 16.0, 38.0, 0x4b4a47)
    g_wall.add_box(cx, y_hall + 8.0, cz - 32.0, 34.0, 16.0, 6.0, 0x464542)
    g_wall.add_box(cx, y_hall + 12.2, cz - 14.0, 36.0, 7.6, 36.0, 0x52504c)  # Upper cantilevered exhibition wing
    # Warm travertine monumental entrance pilasters + coffered atrium ceiling ribs + bronze nameplate fascia
    for px_m in (-15.2, -10.8, 10.8, 15.2):
        g_wall.add_box(cx + px_m, y_hall + 4.3, cz + 3.4, 1.35, 8.6, 1.55, 0xa89f8d)
    for cx_rib in (-12.0, -4.0, 4.0, 12.0):
        g_bronze.add_box(cx + cx_rib, y_hall + 8.32, cz - 8.0, 0.45, 0.32, 22.0, 0x7a6343)
    g_bronze.add_box(cx, y_hall + 9.45, cz + 4.25, 19.6, 1.95, 0.42, 0x59442b)
    g_bronze.add_box(cx, y_hall + 9.45, cz + 4.52, 16.8, 1.18, 0.14, 0xd4ae62)
    # Dramatic Cantilevered Dark-Bronze Heritage Roof Overhang + Inscribed Qi-Liang Relief Frieze!
    g_bronze.add_box(cx, y_hall + 17.2, cz - 14.0, 88.0, 1.85, 48.0, 0x6b563c)
    g_bronze.add_box(cx, y_hall + 16.0, cz + 5.2, 54.0, 1.15, 0.45, 0xb89452)
    # Interior Museum Display Steles + V8.7 Southern Dynasties "竹林七贤与荣启期" Brick-Relief Mural Frieze & 4 Heritage Vitrines!
    for ox in (-9.0, 0.0, 9.0):
        g_wall.add_box(cx + ox, y_hall + 0.45, cz - 16.0, 2.4, 0.9, 1.4, 0x6a6862)
        g_bronze.add_box(cx + ox, y_hall + 2.15, cz - 16.0, 1.45, 2.6, 0.36, 0x3b3d3c)
    # Sculpted Seven Sages of the Bamboo Grove brick-relief mural frieze along inner rear exhibition wall (cz - 28.6)
    g_wall.add_box(cx, y_hall + 3.25, cz - 28.65, 24.0, 3.6, 0.38, 0x7d776c)
    g_bronze.add_box(cx, y_hall + 5.15, cz - 28.55, 24.4, 0.24, 0.48, 0xb89452)
    g_bronze.add_box(cx, y_hall + 1.35, cz - 28.55, 24.4, 0.24, 0.48, 0xb89452)
    for fig_i in range(7):
        fx_m = cx - 9.6 + fig_i * 3.2
        g_wall.add_box(fx_m, y_hall + 2.95, cz - 28.40, 1.25, 2.15, 0.16, 0xa8a192)
        g_bronze.add_box(fx_m + 1.6, y_hall + 3.25, cz - 28.42, 0.14, 2.75, 0.12, 0x635847)
    for ox_v in (-11.5, -4.5, 4.5, 11.5):
        g_wall.add_box(cx + ox_v, y_hall + 0.52, cz - 23.0, 2.8, 1.04, 1.35, 0x52504b)
        g_bronze.add_box(cx + ox_v, y_hall + 1.48, cz - 23.0, 2.5, 0.86, 1.12, 0x8dbcc9)

    # Sculpted Southern Dynasties Winged Stone Beasts (独角麒麟 & 双角天禄) flanking Sacred Way (神道) + Twin Huabiao Columns!
    def build_stone_beast(bx, bz, yaw, two_horns: bool):
        c, s = math.cos(yaw), math.sin(yaw)

        def xf(lx, ly, lz):
            return (bx + lx * c - lz * s, base_y + 0.32 + ly, bz + lx * s + lz * c)

        # Carved 3-tier lotus-molded bluestone Sumeru pedestal (须弥座莲瓣束腰)
        g_wall.add_box(bx, base_y + 0.85, bz, 3.85, 1.08, 6.7, 0x87857d, yaw=yaw)
        g_wall.add_box(bx, base_y + 1.54, bz, 3.25, 0.34, 6.0, 0x76746c, yaw=yaw)
        g_wall.add_box(bx, base_y + 1.94, bz, 3.05, 0.48, 5.8, 0xa4a196, yaw=yaw)
        # Sculpted limestone beast body (S-curved feline torso, proud fluted chest mane, muscular striding paws,
        # 3-tier layered swept cloud-feather wings, carved dorsal spine ridge, roaring open jaw & horn!)
        parts = [
            # (lx, ly, lz, sx, sy, sz, hex)
            (0.0, 3.45, -0.10, 1.48, 1.46, 3.55, 0xb2aca0),   # Powerful muscular S-torso
            (0.0, 4.18, 1.25, 1.62, 1.72, 1.52, 0xb9b3a6),    # Proud arched chest & fluted mane
            (0.0, 4.32, 0.05, 0.34, 0.42, 2.85, 0xc9c3b6),    # Carved dorsal S-spine ridge
            (0.0, 4.65, 1.32, 0.92, 0.72, 0.96, 0xc6c0b2),    # Sculpted mane ruff collar
            (0.0, 5.32, 1.68, 1.06, 1.18, 1.18, 0xbeb8ab),    # Raised arched neck
            (0.0, 5.88, 2.18, 1.22, 0.72, 1.48, 0xc4beb2),    # Upper brow, nose & fangs
            (0.0, 5.26, 2.34, 0.92, 0.34, 1.15, 0xb5afa2),    # Roaring lower open jaw
            (0.0, 5.56, 2.10, 0.66, 0.34, 0.62, 0x5c5850),    # Recessed roaring mouth cavity
            # 4 Sturdy striding legs + carved lion paws
            (-0.56, 2.48, 1.28, 0.50, 1.68, 0.58, 0xa8a397),
            (0.56, 2.48, 1.28, 0.50, 1.68, 0.58, 0xa8a397),
            (-0.56, 1.76, 1.46, 0.58, 0.32, 0.78, 0xb7b1a4),
            (0.56, 1.76, 1.46, 0.58, 0.32, 0.78, 0xb7b1a4),
            (-0.56, 2.42, -1.28, 0.54, 1.58, 0.64, 0xa8a397),
            (0.56, 2.42, -1.28, 0.54, 1.58, 0.64, 0xa8a397),
            (-0.56, 1.76, -1.16, 0.60, 0.32, 0.80, 0xb7b1a4),
            (0.56, 1.76, -1.16, 0.60, 0.32, 0.80, 0xb7b1a4),
            # 3-Tier Layered Swept Cloud-Feather Wings on BOTH flanks (南朝神兽三叠云翼!)
            (-0.92, 3.92, 0.36, 0.30, 1.18, 2.25, 0xc8c2b5),
            (0.92, 3.92, 0.36, 0.30, 1.18, 2.25, 0xc8c2b5),
            (-1.12, 4.38, -0.08, 0.24, 0.82, 1.88, 0xd1cbbd),
            (1.12, 4.38, -0.08, 0.24, 0.82, 1.88, 0xd1cbbd),
            (-1.26, 4.78, -0.56, 0.18, 0.48, 1.32, 0xd9d3c6),
            (1.26, 4.78, -0.56, 0.18, 0.48, 1.32, 0xd9d3c6),
            # Arched sweeping tail & curl onto pedestal
            (0.0, 3.22, -2.08, 0.42, 1.38, 0.96, 0xa8a397),
            (0.0, 2.15, -2.35, 0.52, 0.46, 0.62, 0xb9b3a5),
        ]
        if two_horns:
            # 双角天禄 (Two-horned Tianlu)
            parts.append((-0.34, 6.55, 1.98, 0.18, 0.78, 0.24, 0xcfc9bc))
            parts.append((0.34, 6.55, 1.98, 0.18, 0.78, 0.24, 0xcfc9bc))
        else:
            # 独角麒麟 (Danyang iconic Unicorn Qilin!)
            parts.append((0.0, 6.65, 2.08, 0.22, 0.96, 0.28, 0xcfc9bc))
        for lx, ly, lz, sx, sy, sz, col in parts:
            px, py, pz = xf(lx, ly, lz)
            g_wall.add_box(px, py, pz, sx, sy, sz, col, yaw=yaw)

    # West side: 独角麒麟 (facing east across Sacred Way); East side: 双角天禄 (facing west!)
    build_stone_beast(cx - 18.0, cz + 36.0, math.pi * 0.5, two_horns=False)
    build_stone_beast(cx + 18.0, cz + 36.0, -math.pi * 0.5, two_horns=True)
    # Twin Southern Dynasties Fluted Stone Huabiao Columns (南朝神道石柱)
    for side in (-1.0, 1.0):
        hx, hz = cx + side * 18.0, cz + 54.0
        g_wall.add_box(hx, base_y + 0.85, hz, 2.6, 1.2, 2.6, 0x8d8b82)
        g_wall.add_prism(hx, base_y + 1.45, base_y + 7.6, hz, 0.55, 0.46, 12, 0xb0aaa0)
        g_wall.add_box(hx, base_y + 7.85, hz, 1.85, 0.36, 1.85, 0xa49f94)
        g_bronze.add_prism(hx, base_y + 8.05, base_y + 9.2, hz, 0.42, 0.18, 8, 0x8f754c)


def build_lianhu_heron_island(groups: dict[str, MeshGroup]):
    """10. 练湖生态湿地观鹭洲 & 九曲亲水木栈桥（-1480.0, 0, -880.0 — 跨水九曲木栈桥 + 双层曲阿观鹭阁）"""
    cx, cz = -1480.0, -880.0
    g_walk = groups["lianhu_island_boardwalk_walk"]
    g_wood = groups["lianhu_island_pavilion_wood"]
    g_roof = groups["lianhu_island_skipcol_roof"]

    # Nine-Turn Timber Boardwalk Bridge (九曲木栈桥, y = +0.42m, 4.4m wide) from Lakeside Rd (-1245) to Heron Island (-1410)!
    # Zigzag segments over navigable Lian Lake water!
    segs = [
        (-1245.0, -880.0, -1298.0, -880.0),
        (-1298.0, -880.0, -1298.0, -854.0),
        (-1298.0, -854.0, -1356.0, -854.0),
        (-1356.0, -854.0, -1356.0, -898.0),
        (-1356.0, -898.0, -1412.0, -898.0),
        (-1412.0, -898.0, -1412.0, -880.0),
    ]
    bw_y = 0.42
    for x0, z0, x1, z1 in segs:
        mx, mz = (x0 + x1) * 0.5, (z0 + z1) * 0.5
        dx, dz = abs(x1 - x0), abs(z1 - z0)
        w = max(4.4, dx + 4.4)
        d = max(4.4, dz + 4.4)
        g_walk.add_box(mx, bw_y - 0.16, mz, w, 0.32, d, 0x866140)
        # Timber pilings down into lakebed
        steps = max(2, int(max(dx, dz) / 14.0))
        for k in range(steps + 1):
            t = k / steps
            px, pz = x0 + (x1 - x0) * t, z0 + (z1 - z0) * t
            g_wood.add_prism(px, -3.2, bw_y - 0.1, pz, 0.22, 0.22, 6, 0x4f3926)
    # Gentle entry ramps at east road (-1245) & island terrace (-1412)
    g_walk.add_ramp(-1245.0, -0.58, -1253.0, bw_y, -882.2, -877.8, 0.28, 0x866140, along_z=False)
    g_walk.add_ramp(-1420.0, -0.34, -1412.0, bw_y, -882.2, -877.8, 0.28, 0x866140, along_z=False)

    # 2-Story Octagonal Timber "曲阿观鹭阁" Heron Observation Pavilion (1F + Walkable 2F Deck at +4.60m!)
    y_base = -0.36
    g_walk.add_prism(cx, y_base, y_base + 0.65, cz, 11.5, 11.0, 8, 0x92948b, phase=math.pi / 8.0)
    y1 = y_base + 0.65
    y2 = y1 + 4.30
    g_walk.add_prism(cx, y2 - 0.26, y2, cz, 9.6, 9.6, 8, 0x825d3c, phase=math.pi / 8.0)
    # Walkable exterior timber ramp ascending from 1F terrace to 2F observation deck!
    g_walk.add_ramp(cx + 8.5, y1, cx + 8.5 + 10.0, y2, cz - 1.8, cz + 1.8, 0.26, 0x7a5636, along_z=False)
    g_walk.add_box(cx + 8.5 + 9.6, y2 - 0.14, cz, 3.2, 0.28, 4.2, 0x7a5636)
    for i in range(8):
        ang = math.pi / 8.0 + i * math.pi / 4.0
        px_p, pz_p = cx + math.cos(ang) * 7.8, cz + math.sin(ang) * 7.8
        g_wood.add_prism(px_p, y1, y2 + 4.2, pz_p, 0.24, 0.22, 6, 0x802b20)
    g_roof.add_eave_skirt(cx, y2 + 0.6, y2 - 0.4, cz, 8.2, 11.2, 8, 0x3f474e, upturn=0.42, phase=math.pi / 8.0)
    g_roof.add_eave_skirt(cx, y2 + 5.2, y2 + 3.9, cz, 5.2, 9.8, 8, 0x3f474e, upturn=0.48, phase=math.pi / 8.0)
    g_roof.add_prism(cx, y2 + 5.1, y2 + 7.8, cz, 5.4, 0.35, 8, 0x3b4248, phase=math.pi / 8.0)
    # Boat mooring jetty on south side of Heron Island
    g_walk.add_box(cx, -0.68, cz + 66.0, 8.5, 0.32, 26.0, 0x7e5a3a)


def build_danyang_night_lights(groups: dict[str, MeshGroup]):
    """11. V8.6 全城地标 21:30 夜景泛光照明（金鹰双塔/万善塔七层挑檐灯笼/丹阳站波浪屋盖/眼镜城冠顶/老东街红灯笼 — 1 DC skipcol!）"""
    g_lit = groups["danyang_night_skipcol_lights"]

    # 1) 金鹰天地 96m/80m 双塔四角竖向暖金泛光灯带 + 68m 云端玻璃连廊暖光腰线 + 裙楼铭牌背光
    ge_x, ge_z = 3021.08, 776.23
    for tx, tz, tw, td, th in ((ge_x - 22.0, ge_z + 4.0, 32.0, 30.0, 96.0), (ge_x + 22.0, ge_z + 4.0, 30.0, 28.0, 80.0)):
        core_h = th - 18.0
        for sx in (-1.0, 1.0):
            for sz in (-1.0, 1.0):
                g_lit.add_box(tx + sx * (tw * 0.5 + 0.55), 18.0 + core_h * 0.5, tz + sz * (td * 0.5 + 0.55), 0.36, core_h, 0.36, 0xffe09a)
        # Crown warm beacon ring
        g_lit.add_box(tx, th + 1.45, tz - td * 0.5 - 0.5, tw + 1.0, 0.42, 0.32, 0xffd176)
        g_lit.add_box(tx, th + 1.45, tz + td * 0.5 + 0.5, tw + 1.0, 0.42, 0.32, 0xffd176)
        g_lit.add_box(tx - tw * 0.5 - 0.5, th + 1.45, tz, 0.32, 0.42, td + 1.0, 0xffd176)
        g_lit.add_box(tx + tw * 0.5 + 0.5, th + 1.45, tz, 0.32, 0.42, td + 1.0, 0xffd176)
    g_lit.add_box(ge_x, 67.65, ge_z + 4.0 - 5.3, 19.6, 0.36, 0.28, 0x92e5ff)
    g_lit.add_box(ge_x, 67.65, ge_z + 4.0 + 5.3, 19.6, 0.36, 0.28, 0x92e5ff)
    g_lit.add_box(ge_x, 19.0, ge_z - 36.75, 24.4, 2.0, 0.22, 0xffcc5c)

    # 2) 万善塔 7 层八角飞檐暖琥珀角灯（明塔夜景倒映京杭大运河！）
    wp_x, wp_z = 1661.59, 77.62
    story_h = [5.8, 5.5, 5.3, 5.1, 4.9, 4.7, 4.5]
    radii = [8.6, 8.0, 7.45, 6.95, 6.45, 5.95, 5.45]
    y_cur = 0.45
    phase = math.pi / 8.0
    for idx in range(7):
        y_next = y_cur + story_h[idx]
        r_eave = radii[idx] + 3.25
        for s_i in range(8):
            vang = phase + s_i * (math.pi / 4.0)
            lx = wp_x + math.cos(vang) * r_eave
            lz = wp_z + math.sin(vang) * r_eave
            g_lit.add_box(lx, y_next - 0.58, lz, 0.34, 0.48, 0.34, 0xffc864)
        y_cur = y_next
    # Pagoda finial spire warm spotlight crown
    g_lit.add_box(wp_x, y_cur + 6.45, wp_z, 0.55, 0.65, 0.55, 0xffe49e)

    # 3) 丹阳站波浪钢屋盖檐下洗墙灯带 & 红色站名牌夜景泛光
    st_x, st_z = 1076.26, -1375.04
    g_lit.add_box(st_x, 18.7, st_z + 21.8, 108.0, 0.38, 0.32, 0xfff0cc)
    g_lit.add_box(st_x, 25.4, st_z + 23.62, 24.8, 3.2, 0.14, 0xff6b52)

    # 4) 中国丹阳国际眼镜城屋顶双镜框灯带、中庭旗舰展岛灯环 & 丹阳市博物馆铭牌/壁画洗墙灯
    gl_x, gl_z = 1227.31, -1075.63
    g_lit.add_box(gl_x, 32.6, gl_z + 26.8, 28.0, 0.45, 0.38, 0xffd27a)
    g_lit.add_box(gl_x, 4.22, gl_z + 2.0, 6.2, 0.18, 6.2, 0x8ce8ff)
    mu_x, mu_z = 2888.90, -399.20
    g_lit.add_box(mu_x, 10.6, mu_z + 4.7, 17.4, 0.24, 0.22, 0xffd788)
    g_lit.add_box(mu_x, 6.02, mu_z - 28.1, 22.8, 0.18, 0.24, 0xffe4a8)

    # 5) 丹阳市人民医院 58m 天台停机坪航标灯 & 红十字背光
    ho_x, ho_z = 878.0, -177.42
    g_lit.add_box(ho_x, 6.58, ho_z + 37.26, 3.6, 1.05, 0.12, 0xff5a48)
    g_lit.add_box(ho_x, 6.58, ho_z + 37.26, 1.05, 3.15, 0.12, 0xff5a48)
    for ox in (-21.5, 21.5):
        for oz in (-12.5, 12.5):
            g_lit.add_box(ho_x + ox, 58.95, ho_z - 2.0 + oz, 0.42, 0.42, 0.42, 0x5ef0a8)


def export_glb(groups: dict[str, MeshGroup]):
    materials = [
        {"name": "danyang_masonry_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.05, "roughnessFactor": 0.84}},
        {"name": "danyang_metal_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.62, "roughnessFactor": 0.34}},
        {"name": "danyang_glass_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.24, "roughnessFactor": 0.14}},
        {"name": "danyang_tile_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.08, "roughnessFactor": 0.68}},
    ]

    bin_chunks = bytearray()
    buffer_views = []
    accessors = []
    meshes = []
    nodes = []
    total_tris = 0

    def append_buffer(raw_bytes: bytes, target: int) -> int:
        while len(bin_chunks) % 4 != 0:
            bin_chunks.append(0)
        offset = len(bin_chunks)
        bin_chunks.extend(raw_bytes)
        idx = len(buffer_views)
        buffer_views.append({"buffer": 0, "byteOffset": offset, "byteLength": len(raw_bytes), "target": target})
        return idx

    for g in groups.values():
        v_count = len(g.pos) // 3
        if v_count == 0:
            continue
        total_tris += v_count // 3
        min_p = [min(g.pos[k::3]) for k in range(3)]
        max_p = [max(g.pos[k::3]) for k in range(3)]

        bv_pos = append_buffer(struct.pack(f"<{len(g.pos)}f", *g.pos), 34962)
        bv_nrm = append_buffer(struct.pack(f"<{len(g.nrm)}f", *g.nrm), 34962)
        bv_col = append_buffer(struct.pack(f"<{len(g.col)}f", *g.col), 34962)

        acc_pos = len(accessors)
        accessors.append({
            "bufferView": bv_pos, "componentType": 5126, "count": v_count, "type": "VEC3",
            "min": [round(x, 5) for x in min_p], "max": [round(x, 5) for x in max_p],
        })
        acc_nrm = len(accessors)
        accessors.append({"bufferView": bv_nrm, "componentType": 5126, "count": v_count, "type": "VEC3"})
        acc_col = len(accessors)
        accessors.append({"bufferView": bv_col, "componentType": 5126, "count": v_count, "type": "VEC3"})

        mesh_idx = len(meshes)
        meshes.append({
            "name": g.name,
            "primitives": [{
                "attributes": {"POSITION": acc_pos, "NORMAL": acc_nrm, "COLOR_0": acc_col},
                "material": g.mat_idx,
                "mode": 4,
            }],
        })
        nodes.append({"name": g.name, "mesh": mesh_idx})

    while len(bin_chunks) % 4 != 0:
        bin_chunks.append(0)

    gltf_json = {
        "asset": {"version": "2.0", "generator": "SDZGTA V8.7 Granular 12-Landmark Interior Danyang City Builder"},
        "scene": 0,
        "scenes": [{"name": "DanyangCityAll12Heroes", "nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "materials": materials,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(bin_chunks)}],
    }
    json_bytes = json.dumps(gltf_json, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "

    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_chunks)
    OUT_GLB.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT_GLB, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, total_len))
        f.write(struct.pack("<II", len(json_bytes), 0x4E4F534A))
        f.write(json_bytes)
        f.write(struct.pack("<II", len(bin_chunks), 0x004E4942))
        f.write(bin_chunks)

    raw = OUT_GLB.read_bytes()
    sha256 = hashlib.sha256(raw).hexdigest()
    manifest = {
        "version": "8.8.0",
        "file": OUT_GLB.name,
        "bytes": len(raw),
        "sha256": sha256,
        "meshCount": len(meshes),
        "totalTris": total_tris,
        "landmarks": [
            "万善塔(46.7m 7F可登顶 + 望河亭 + 180m运河栏杆 + 夜景飞檐灯)",
            "万善大桥(水陆双层 + 5座市政跨河桥 + 3艘38m可登船大运河货船)",
            "小东门历史水街 · 明万历开泰真圆弧石拱桥 · 4座真双层可登楼江南临水茶楼/酒坊/古玩斋 & 乌篷船码头",
            "丹阳市人民医院(15F + 1F自动感应玻璃门/急诊分诊/24H药房/急救推床 + 120救护车 + 58m停机坪)",
            "中国丹阳国际眼镜城(6F弧幕 + 1F八角光学中庭展岛/4验光室 + 2F全围护扶梯回廊 + 采光穹顶钢构)",
            "丹阳站高铁综合枢纽(12306售票机/安检仪 + 过轨天桥直达1/2双站台坡道 + 安全警戒线 + 双股道CRH380A)",
            "丹凤公园九曲水榭 & 九曲河水利船闸控制楼",
            "丹阳金鹰天地商业综合体(96m/80m双塔夜景灯带 + 1F叠水雕塑中庭/2F连廊 + 68m云端连廊 + 96m停机坪)",
            "丹阳市博物馆(竹林七贤砖印壁画展厅/4文物展柜/青铜铭牌柱廊) & 南朝齐梁三叠云翼麒麟/天禄石刻广场",
            "练湖生态湿地观鹭洲 & 九曲木栈桥 + 双层曲阿观鹭阁",
        ],
    }
    OUT_MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[SDZGTA V8.8] Built {OUT_GLB.name}: {len(raw)/1024:.1f} KB, {len(meshes)} hero meshes, {total_tris:,} tris, sha256={sha256[:12]}...")


def main():
    groups = {
        "wanshan_pagoda_stair_walk": MeshGroup("wanshan_pagoda_stair_walk", 0),
        "wanshan_pagoda_brick_wall": MeshGroup("wanshan_pagoda_brick_wall", 0),
        "wanshan_pagoda_skipcol_eaves": MeshGroup("wanshan_pagoda_skipcol_eaves", 3),
        "wanshan_pagoda_spire_metal": MeshGroup("wanshan_pagoda_spire_metal", 1),
        "wanshan_bridge_deck_walk": MeshGroup("wanshan_bridge_deck_walk", 0),
        "wanshan_bridge_arch_steel": MeshGroup("wanshan_bridge_arch_steel", 1),
        "canal_barge_deck_walk": MeshGroup("canal_barge_deck_walk", 1),
        "canal_barge_hull_steel": MeshGroup("canal_barge_hull_steel", 1),
        "xiaodongmen_bridge_walk": MeshGroup("xiaodongmen_bridge_walk", 0),
        "xiaodongmen_historic_wall": MeshGroup("xiaodongmen_historic_wall", 0),
        "xiaodongmen_skipcol_roofs": MeshGroup("xiaodongmen_skipcol_roofs", 3),
        "hospital_walk_helipad": MeshGroup("hospital_walk_helipad", 0),
        "hospital_tower_wall": MeshGroup("hospital_tower_wall", 0),
        "hospital_glass_curtain": MeshGroup("hospital_glass_curtain", 2),
        "glasses_city_atrium_walk": MeshGroup("glasses_city_atrium_walk", 0),
        "glasses_city_aluminum_wall": MeshGroup("glasses_city_aluminum_wall", 0),
        "glasses_city_glass_curtain": MeshGroup("glasses_city_glass_curtain", 2),
        "station_concourse_walk": MeshGroup("station_concourse_walk", 0),
        "station_steel_canopy": MeshGroup("station_steel_canopy", 1),
        "station_glass_curtain": MeshGroup("station_glass_curtain", 2),
        "station_crh_train": MeshGroup("station_crh_train", 1),
        "danfeng_park_walk": MeshGroup("danfeng_park_walk", 0),
        "danfeng_park_wall": MeshGroup("danfeng_park_wall", 0),
        "danfeng_park_skipcol_roof": MeshGroup("danfeng_park_skipcol_roof", 3),
        "jiuqu_sluice_steel": MeshGroup("jiuqu_sluice_steel", 1),
        "golden_eagle_walk_pad": MeshGroup("golden_eagle_walk_pad", 0),
        "golden_eagle_tower_wall": MeshGroup("golden_eagle_tower_wall", 0),
        "golden_eagle_curtain_glass": MeshGroup("golden_eagle_curtain_glass", 2),
        "qiliang_museum_walk": MeshGroup("qiliang_museum_walk", 0),
        "qiliang_museum_granite": MeshGroup("qiliang_museum_granite", 0),
        "qiliang_museum_bronze": MeshGroup("qiliang_museum_bronze", 1),
        "lianhu_island_boardwalk_walk": MeshGroup("lianhu_island_boardwalk_walk", 0),
        "lianhu_island_pavilion_wood": MeshGroup("lianhu_island_pavilion_wood", 0),
        "lianhu_island_skipcol_roof": MeshGroup("lianhu_island_skipcol_roof", 3),
        "danyang_night_skipcol_lights": MeshGroup("danyang_night_skipcol_lights", 0),
    }

    build_wanshan_pagoda(groups)
    build_wanshan_bridge_and_canal_barges(groups)
    build_xiaodongmen_and_kaitai(groups)
    build_danyang_hospital(groups)
    build_glasses_city(groups)
    build_danyang_station(groups)
    build_danfeng_and_jiuqu(groups)
    build_golden_eagle_cbd(groups)
    build_qiliang_museum_and_beasts(groups)
    build_lianhu_heron_island(groups)
    build_danyang_night_lights(groups)
    export_glb(groups)


if __name__ == "__main__":
    main()
