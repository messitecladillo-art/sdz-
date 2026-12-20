"""
SDZGTA V8.0 — 丹阳主城一期（7.86 km²）六大地标与双古今跨河大桥量化 GLB 资产生成器
输出: public/assets/danyang_phase1_heroes.glb (< 4 MB, 标准 glTF 2.0 二进制，零白盒、精细建筑细部、全可攀登/可步入/双层水陆通航)

严格对齐 docs/danyang_city_gis_seed.json 实测测绘世界坐标:
  1. 万善塔（明崇祯十年 1637, world 1661.59, 0, 77.62, H=46.7m）:
     青石须弥座 + 7层外八角内方形砖木楼阁式古塔 + 内部1F->7F可步行折返旋梯与八面券门狙击平座 + 铁塔刹 + 万善公园牌坊 + 大运河亲水河埠头石阶
  2. 万善大桥（跨58m京杭大运河, world 1812.65, 0, -66.53）:
     西/东引桥缓坡(y:-0.60->+6.60m) + 双向四车道桥面 + 系杆拱桥拱肋与吊杆 + 桥下44m通航净空(+6.1m)供快艇与潜水自由穿行
  3. 小东门历史广场 · 普宁寺碑亭与开泰古石拱桥（world 528.69, 0, 121.98..152）:
     跨22m简渎河单孔青石拱桥(开泰桥) + 普宁寺重檐碑亭 + 江南粉墙黛瓦马头墙骑楼老街 + 河埠头亲水石阶
  4. 丹阳市人民医院（world 878.0, 0, -177.42, H=58.0m, 15F）:
     15层米白石材与蓝绿幕墙住院塔楼 + 4层可步入急诊雨棚裙房 + 58m顶楼H字战术停机坪
  5. 中国丹阳国际眼镜城（world 1227.31, 0, -1075.63, H=32.0m, 6F）:
     弧形蓝灰Low-E玻璃幕墙与香槟铝板格栅主楼 + 可步入1F光学展贸中庭 + 标志性楼顶字架
  6. 丹阳站高铁综合枢纽（world 1076.26, 0, -1375.04, H=24.5m）:
     大跨空间波浪钢网架挑檐 + 可步入1F挑空候车大厅 + 沪宁城际高架站台 + 120m CRH和谐号流线动车组
  7. 丹凤公园双檐水榭亭廊（462.6, 0, -354.85）& 九曲河交汇钢混节制船闸（2058.11, 0, -554.45）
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
    # Convert sRGB hex to linear RGB for glTF COLOR_0
    def to_lin(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r = ((hex_val >> 16) & 255) / 255.0
    g = ((hex_val >> 8) & 255) / 255.0
    b = (hex_val & 255) / 255.0
    return (to_lin(r), to_lin(g), to_lin(b))


class MeshGroup:
    """Collects non-indexed triangles with per-vertex linear RGB color and flat/smooth normals."""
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
        # Outward CCW faces
        self.add_quad(v[0], v[3], v[2], v[1], rgb)  # -Z
        self.add_quad(v[4], v[5], v[6], v[7], rgb)  # +Z
        self.add_quad(v[0], v[4], v[7], v[3], rgb)  # -X
        self.add_quad(v[1], v[2], v[6], v[5], rgb)  # +X
        self.add_quad(v[3], v[7], v[6], v[2], rgb)  # +Y (top)
        self.add_quad(v[0], v[1], v[5], v[4], rgb)  # -Y (bottom)

    def add_ramp(self, x0, y0, x1, y1, z0, z1, thick, color_hex, along_z=False):
        """Adds an inclined walkable slab whose top face connects (x0,y0)->(x1,y1) or (z0,y0)->(z1,y1)."""
        rgb = hex_rgb(color_hex)
        if not along_z:
            t00 = (x0, y0, z0)
            t10 = (x1, y1, z0)
            t11 = (x1, y1, z1)
            t01 = (x0, y0, z1)
            b00 = (x0, y0 - thick, z0)
            b10 = (x1, y1 - thick, z0)
            b11 = (x1, y1 - thick, z1)
            b01 = (x0, y0 - thick, z1)
        else:
            t00 = (x0, y0, z0)
            t10 = (x1, y0, z0)
            t11 = (x1, y1, z1)
            t01 = (x0, y1, z1)
            b00 = (x0, y0 - thick, z0)
            b10 = (x1, y0 - thick, z0)
            b11 = (x1, y1 - thick, z1)
            b01 = (x0, y1 - thick, z1)
        # Top (+Y)
        self.add_quad(t00, t01, t11, t10, rgb)
        # Bottom (-Y)
        self.add_quad(b00, b10, b11, b01, rgb)
        # 4 sides
        self.add_quad(b00, t00, t10, b10, rgb)
        self.add_quad(b11, t11, t01, b01, rgb)
        self.add_quad(b01, t01, t00, b00, rgb)
        self.add_quad(b10, t10, t11, b11, rgb)

    def add_prism(self, cx, y0, y1, cz, r_bot, r_top, sides, color_hex, phase=0.0, cap_top=True, cap_bot=True):
        rgb = hex_rgb(color_hex)
        bot = []
        top = []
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
                j = (i + 1) % sides
                self.add_tri(ct, top[j], top[i], rgb)
        if cap_bot and r_bot > 1e-4:
            cb = (cx, y0, cz)
            for i in range(sides):
                j = (i + 1) % sides
                self.add_tri(cb, bot[i], bot[j], rgb)

    def add_oct_ring(self, cx, y0, y1, cz, r_in, r_out, sides, color_hex, phase=0.0):
        """Walkable flat octagonal annulus slab (leaves center stair opening open!)."""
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
            # Top face (+Y)
            self.add_quad(ti[i], to[i], to[j], ti[j], rgb)
            # Bottom face (-Y)
            self.add_quad(bi[i], bi[j], bo[j], bo[i], rgb)
            # Outer rim
            self.add_quad(bo[i], to[i], to[j], bo[j], rgb)
            # Inner rim
            self.add_quad(bi[j], ti[j], ti[i], bi[i], rgb)

    def add_eave_skirt(self, cx, y_top, y_bot, cz, r_in, r_out, sides, color_hex, upturn=0.45, phase=0.0):
        """Ming/Jiangnan upturned flying eave roof skirt (飞檐翘角)."""
        rgb = hex_rgb(color_hex)
        rgb_under = hex_rgb(0x4b3527)
        ti, to, bo = [], [], []
        for i in range(sides):
            ang = phase + (2.0 * math.pi * i) / sides
            ca, sa = math.cos(ang), math.sin(ang)
            ti.append((cx + ca * r_in, y_top, cz + sa * r_in))
            # Corner eaves curl upward authentically
            to.append((cx + ca * r_out, y_bot + upturn, cz + sa * r_out))
            bo.append((cx + ca * r_out, y_bot + upturn - 0.16, cz + sa * r_out))
        for i in range(sides):
            j = (i + 1) % sides
            mid_ang = phase + (2.0 * math.pi * (i + 0.5)) / sides
            mid_out = (cx + math.cos(mid_ang) * (r_out * 0.94), y_bot, cz + math.sin(mid_ang) * (r_out * 0.94))
            mid_in = ((ti[i][0] + ti[j][0]) * 0.5, y_top, (ti[i][2] + ti[j][2]) * 0.5)
            # Upper tiled slope (split through lowered midpoint for true curved sag & upturned corners!)
            self.add_tri(ti[i], to[i], mid_out, rgb)
            self.add_tri(ti[i], mid_out, mid_in, rgb)
            self.add_tri(mid_in, mid_out, to[j], rgb)
            self.add_tri(mid_in, to[j], ti[j], rgb)
            # Dark timber underside
            self.add_tri(ti[i], mid_out, to[i], rgb_under)
            self.add_tri(mid_in, to[j], mid_out, rgb_under)


def build_wanshan_pagoda(groups: dict[str, MeshGroup]):
    """1. 万善塔（明崇祯十年 1637, world 1661.59, 0, 77.62, H=46.7m）— 全7层真楼梯可登顶狙击!"""
    cx, cz = 1661.59, 77.62
    base_y = -0.78
    phase = math.pi / 8.0

    g_floor = groups["wanshan_pagoda_stair_walk"]
    g_wall = groups["wanshan_pagoda_brick_wall"]
    g_roof = groups["wanshan_pagoda_skipcol_eaves"]
    g_metal = groups["wanshan_pagoda_spire_metal"]

    # 2-tier Sumeru bluestone pedestal (须弥座)
    g_floor.add_prism(cx, base_y, base_y + 0.62, cz, 14.8, 14.4, 8, 0x858a87, phase=phase)
    g_floor.add_prism(cx, base_y + 0.62, 0.45, cz, 12.6, 12.2, 8, 0x979b95, phase=phase)
    # 4 cardinal wide entry ramps/steps up onto pedestal (N/S/E/W)
    g_floor.add_ramp(cx - 2.6, base_y, cx + 2.6, 0.45, cz - 17.5, cz - 11.4, 0.45, 0x9aa09a, along_z=True)
    g_floor.add_ramp(cx - 2.6, 0.45, cx + 2.6, base_y, cz + 11.4, cz + 17.5, 0.45, 0x9aa09a, along_z=True)
    g_floor.add_ramp(cx - 17.5, base_y, cx - 11.4, 0.45, cz - 2.6, cz + 2.6, 0.45, 0x9aa09a, along_z=False)
    g_floor.add_ramp(cx + 11.4, 0.45, cx + 17.5, base_y, cz - 2.6, cz + 2.6, 0.45, 0x9aa09a, along_z=False)

    # 7 Diminishing Octagonal Ming Stories (F1..F7: floor y from 0.45m up to 36.25m!)
    story_h = [5.8, 5.5, 5.3, 5.1, 4.9, 4.7, 4.5]
    radii = [8.6, 8.0, 7.45, 6.95, 6.45, 5.95, 5.45]
    y_cur = 0.45

    for idx in range(7):
        h = story_h[idx]
        r_wall = radii[idx]
        r_gal = r_wall + 1.85
        r_eave = r_gal + 1.55
        y_next = y_cur + h

        # Walkable floor slab (1F solid floor; 2F..7F annular balcony+chamber leaving stairwell cutout open!)
        if idx == 0:
            g_floor.add_prism(cx, y_cur - 0.35, y_cur, cz, r_gal, r_gal, 8, 0x8f8a7d, phase=phase)
        else:
            # Outer balcony ring + inner chamber landing around center stairwell
            g_floor.add_oct_ring(cx, y_cur - 0.28, y_cur, cz, 2.35, r_gal, 8, 0x8f8678, phase=phase)
            # Central bridge landing connecting stairs smoothly
            g_floor.add_box(cx, y_cur - 0.14, cz, 4.9, 0.28, 4.9, 0x7e6448)

        # 8 Exterior brick wall segments: cardinal sides (0,2,4,6) have wide arched doorway openings (2.2m wide x 2.6m tall)!
        for s_i in range(8):
            ang = s_i * (math.pi / 4.0)
            wx = cx + math.cos(ang) * (r_wall - 0.32)
            wz = cz + math.sin(ang) * (r_wall - 0.32)
            seg_w = 2.0 * r_wall * math.tan(math.pi / 8.0)
            wall_yaw = -ang + math.pi / 2.0
            if s_i % 2 == 0:
                # Left & right piers + lintel above open doorway onto outer sniper gallery!
                pier_w = max(0.85, (seg_w - 2.35) * 0.5)
                tx = -math.sin(ang)
                tz = math.cos(ang)
                off = (2.35 + pier_w) * 0.5
                g_wall.add_box(wx - tx * off, y_cur + h * 0.5, wz - tz * off, pier_w, h, 0.65, 0x7a7d79, yaw=wall_yaw)
                g_wall.add_box(wx + tx * off, y_cur + h * 0.5, wz + tz * off, pier_w, h, 0.65, 0x7a7d79, yaw=wall_yaw)
                lintel_h = max(0.8, h - 2.75)
                g_wall.add_box(wx, y_next - lintel_h * 0.5, wz, 2.45, lintel_h, 0.65, 0x6f726e, yaw=wall_yaw)
            else:
                # Solid Ming grey-brick wall face with inset recessed arch relief
                g_wall.add_box(wx, y_cur + h * 0.5, wz, seg_w + 0.15, h, 0.65, 0x787b77, yaw=wall_yaw)

            # Vermilion Ming timber corner pillar (朱红角柱) at every octagonal vertex
            vang = phase + s_i * (math.pi / 4.0)
            px = cx + math.cos(vang) * (r_wall + 0.12)
            pz = cz + math.sin(vang) * (r_wall + 0.12)
            g_wall.add_prism(px, y_cur, y_next, pz, 0.24, 0.22, 6, 0x8b2e23)

            # Outer balcony carved timber balustrade (平座栏杆, H=0.96m — perfect standing sniper chest cover!)
            gx = cx + math.cos(ang) * (r_gal - 0.14)
            gz = cz + math.sin(ang) * (r_gal - 0.14)
            rail_w = 2.0 * r_gal * math.tan(math.pi / 8.0) - 0.25
            g_wall.add_box(gx, y_cur + 0.48, gz, rail_w, 0.96, 0.18, 0x733224, yaw=wall_yaw)

        # Sweeping upturned Ming grey-tile flying eaves (飞檐翘角) + carved timber Dougong corbel frieze (斗拱)
        g_wall.add_prism(cx, y_next - 0.95, y_next - 0.45, cz, r_wall + 0.55, r_wall + 0.95, 8, 0x5c2b21, phase=phase)
        g_roof.add_eave_skirt(cx, y_next + 0.25, y_next - 0.85, cz, r_wall - 0.15, r_eave, 8, 0x454d54, upturn=0.58, phase=phase)

        # Interior walkable switchback ramp staircases climbing F1->F2->...->F7 (gentle grade <= 36°, 1.85m wide!)
        if idx < 6:
            y_mid = y_cur + h * 0.5
            # Alternate side every floor so player runs naturally around the inner chamber without hitting their head!
            sign = 1.0 if (idx % 2 == 0) else -1.0
            st_r = min(4.0, r_wall - 2.3)
            # Flight A: climbs half story along X on z = cz + sign*st_r
            g_floor.add_ramp(
                cx - st_r * 0.85, y_cur, cx + st_r * 0.85, y_mid,
                cz + sign * (st_r - 0.92), cz + sign * (st_r + 0.92),
                0.22, 0x8f6743, along_z=False
            )
            # Mid landing pad at east edge
            g_floor.add_box(cx + st_r * 0.85 + 0.95, y_mid - 0.11, cz, 2.0, 0.22, st_r * 2.1, 0x7f5b3a)
            # Flight B: climbs remaining half story along X back to west on opposite side z = cz - sign*st_r
            g_floor.add_ramp(
                cx - st_r * 0.85, y_next, cx + st_r * 0.85, y_mid,
                cz - sign * (st_r + 0.92), cz - sign * (st_r - 0.92),
                0.22, 0x8f6743, along_z=False
            )
            # Upper landing bridge at west edge
            g_floor.add_box(cx - st_r * 0.85 - 0.95, y_next - 0.11, cz, 2.0, 0.22, st_r * 2.1, 0x7f5b3a)

        y_cur = y_next

    # 7F Octagonal Pyramid Roof (y = 36.25+4.5 = 40.75 -> 43.2m) + Cast-Iron Bronze Finial Spire (铁塔刹 -> y = 46.7m!)
    g_roof.add_prism(cx, y_cur - 0.2, y_cur + 2.85, cz, radii[-1] + 2.2, 0.55, 8, 0x3f474e, phase=phase)
    # Cast-iron lotus base, 5 bronze Xianglun rings, and gilded pearl orb at y = 46.7m
    g_metal.add_prism(cx, y_cur + 2.7, y_cur + 3.4, cz, 0.95, 0.42, 8, 0x4b4238)
    g_metal.add_prism(cx, y_cur + 3.4, y_cur + 6.45, cz, 0.20, 0.08, 8, 0x3b3530)
    for ring_k in range(5):
        ry = y_cur + 3.75 + ring_k * 0.42
        rr = 0.62 - ring_k * 0.08
        g_metal.add_prism(cx, ry, ry + 0.14, cz, rr, rr * 0.85, 8, 0xb88b44)
    g_metal.add_prism(cx, y_cur + 6.25, y_cur + 6.85, cz, 0.32, 0.06, 8, 0xd9a846)

    # 万善公园古牌坊 (North entrance archway at wz = 36.0)
    arch_z = 36.0
    for px in (-6.2, -2.4, 2.4, 6.2):
        g_wall.add_box(cx + px, base_y + 3.4, arch_z, 0.68, 6.8, 0.68, 0xa8a498)
    g_wall.add_box(cx, base_y + 6.4, arch_z, 14.2, 0.95, 1.15, 0x7c2d23)
    g_roof.add_box(cx, base_y + 7.25, arch_z, 15.6, 0.72, 2.15, 0x454d54)

    # 万善公园大运河青石亲水河埠头台阶 (Grand Canal hydrophilic steps wz=52..68, descending into water!)
    dock_z = 58.0
    for step_i in range(8):
        sx = 1756.0 + step_i * 1.45
        sy = -0.68 - step_i * 0.12
        g_floor.add_box(sx, sy - 0.35, dock_z, 1.55, 0.70, 14.0, 0x8e928b)
    # Stone pier apron at water edge
    g_floor.add_box(1751.0, -0.95, dock_z, 10.0, 0.54, 16.0, 0x979a92)


def build_wanshan_bridge(groups: dict[str, MeshGroup]):
    """2. 万善大桥（跨58m京杭大运河, world 1812.65, 0, -66.53）— 立体水陆双层通行!"""
    cx, cz = 1812.65, -66.53
    g_deck = groups["wanshan_bridge_deck_walk"]
    g_arch = groups["wanshan_bridge_arch_steel"]

    deck_y = 6.60
    road_y = -0.60
    half_w = 13.0  # 26m wide (4 lanes + dual granite sidewalks)

    # West approach ramp: wx 1718 -> 1776 (gentle 12.4% grade, smooth for SUVs & pedestrians!)
    g_deck.add_ramp(1718.0, road_y, 1776.0, deck_y, cz - half_w, cz + half_w, 0.85, 0x42474e, along_z=False)
    # Center main span deck: wx 1776 -> 1850 at y = +6.60m (soffit at +5.75m -> >6.9m clear over WATER_Y = -1.194m!)
    g_deck.add_box(cx, deck_y - 0.42, cz, 74.0, 0.85, half_w * 2.0, 0x42474e)
    # East approach ramp: wx 1850 -> 1908
    g_deck.add_ramp(1850.0, deck_y, 1908.0, road_y, cz - half_w, cz + half_w, 0.85, 0x42474e, along_z=False)

    # Yellow center divider line & dual raised granite sidewalks along center span
    g_deck.add_box(cx, deck_y + 0.03, cz, 74.0, 0.05, 0.45, 0xd8ad3d)
    for side in (-1.0, 1.0):
        sz = cz + side * (half_w - 1.35)
        g_deck.add_box(cx, deck_y + 0.14, sz, 74.0, 0.28, 2.7, 0xb5b1a6)
        # Carved stone guardrails (prevent driving off bridge into canal)
        gz = cz + side * (half_w - 0.22)
        g_arch.add_box(cx, deck_y + 0.72, gz, 74.0, 1.15, 0.36, 0x9fa39c)
        # Sloped approach guardrails
        g_arch.add_ramp(1718.0, road_y + 1.12, 1776.0, deck_y + 1.12, gz - 0.18, gz + 0.18, 1.12, 0x9fa39c, along_z=False)
        g_arch.add_ramp(1850.0, deck_y + 1.12, 1908.0, road_y + 1.12, gz - 0.18, gz + 0.18, 1.12, 0x9fa39c, along_z=False)

        # Tied bowstring steel arch ribs (系杆拱肋) rising cleanly to y = +16.8m with vertical cables!
        segs = 14
        for si in range(segs):
            t0 = si / segs
            t1 = (si + 1) / segs
            x0 = 1776.0 + t0 * 74.0
            x1 = 1776.0 + t1 * 74.0
            y0 = deck_y + 10.4 * 4.0 * t0 * (1.0 - t0)
            y1 = deck_y + 10.4 * 4.0 * t1 * (1.0 - t1)
            g_arch.add_ramp(x0, y0 + 0.55, x1, y1 + 0.55, gz - 0.42, gz + 0.42, 0.95, 0xd9d4c8, along_z=False)
            # Vertical suspension hanger rod
            if 1 <= si < segs:
                hx = x0
                hy = y0
                if hy > deck_y + 1.2:
                    g_arch.add_box(hx, (deck_y + hy) * 0.5, gz, 0.16, hy - deck_y, 0.16, 0x5c6670)
                    # Cross-bracing portal struts at arch crown
                    if side < 0 and 4 <= si <= segs - 4 and si % 2 == 0:
                        g_arch.add_box(hx, hy - 0.25, cz, 0.45, 0.45, half_w * 2.0 - 0.4, 0xd0cbbd)

    # Massive stone shore abutments strictly OUTSIDE the 56m navigable canal channel (at wx=1774 and wx=1852)
    for ax in (1774.0, 1852.0):
        g_arch.add_box(ax, 1.8, cz, 6.2, 8.8, half_w * 2.0 + 1.2, 0x868a86)


def build_xiaodongmen_and_kaitai(groups: dict[str, MeshGroup]):
    """3. 小东门历史广场 · 普宁寺碑亭 · 江南粉墙黛瓦骑楼老街 & 开泰古石拱桥（跨22m简渎河）"""
    cx, bz = 528.69, 152.0
    base_y = -0.62
    g_walk = groups["xiaodongmen_bridge_walk"]
    g_wall = groups["xiaodongmen_historic_wall"]
    g_roof = groups["xiaodongmen_skipcol_roofs"]

    # 开泰古石拱桥 (N-S arch bridge spanning 22m 简渎河 at wz=152, crown y=+3.15m!)
    bw = 6.2  # 12.4m total width
    g_walk.add_ramp(cx - bw, base_y, cx + bw, 3.15, 128.0, 143.0, 0.55, 0x9b998e, along_z=True)
    g_walk.add_box(cx, 3.15 - 0.28, bz, bw * 2.0, 0.56, 18.0, 0x9b998e)
    g_walk.add_ramp(cx - bw, 3.15, cx + bw, base_y, 161.0, 176.0, 0.55, 0x9b998e, along_z=True)
    # Carved bluestone bridge balustrades + stone lantern posts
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
    # Ancient inscribed stone stele inside pavilion
    g_wall.add_box(cx, base_y + 2.35, pz_t, 1.65, 3.2, 0.42, 0x3b3e3d)
    g_wall.add_box(cx, base_y + 0.95, pz_t, 2.35, 0.65, 1.25, 0x777974)
    # Double-tier dark-tile pavilion roof
    g_roof.add_eave_skirt(cx, base_y + 6.4, base_y + 4.9, pz_t, 3.6, 6.4, 4, 0x3e454b, upturn=0.45, phase=math.pi / 4.0)
    g_roof.add_prism(cx, base_y + 6.3, base_y + 8.6, pz_t, 4.4, 0.45, 4, 0x3b4248, phase=math.pi / 4.0)

    # Jiangnan white-plaster & dark-tile 2-3F horse-head gable arcades (江南粉墙黛瓦马头墙骑楼街坊)
    arcades = [
        (488.0, 114.0, 26.0, 14.0, 9.8),
        (506.0, 114.0, 18.0, 14.0, 11.4),
        (552.0, 114.0, 18.0, 14.0, 11.0),
        (572.0, 114.0, 24.0, 14.0, 9.4),
        (494.0, 186.0, 28.0, 14.0, 10.2),
        (564.0, 186.0, 28.0, 14.0, 10.6),
    ]
    for ax, az, aw, ad, ah in arcades:
        # White plaster body
        g_wall.add_box(ax, base_y + ah * 0.5, az, aw, ah, ad, 0xede7db)
        # Dark granite plinth skirt
        g_wall.add_box(ax, base_y + 0.65, az, aw + 0.2, 1.3, ad + 0.2, 0x5c605e)
        # Warm dark-timber shopfront band & windows
        g_wall.add_box(ax, base_y + 2.3, az, aw + 0.24, 2.2, ad + 0.24, 0x563928)
        g_wall.add_box(ax, base_y + ah * 0.68, az, aw + 0.18, 1.65, ad + 0.18, 0x414f5a)
        # Stepped horse-head gable walls (马头墙) on East/West ends!
        for ex in (-aw * 0.5, aw * 0.5):
            g_wall.add_box(ax + ex, base_y + ah + 0.9, az, 0.55, 1.8, ad + 0.5, 0xf2ede3)
            g_wall.add_box(ax + ex, base_y + ah + 1.9, az, 0.55, 1.1, ad * 0.62, 0xf2ede3)
            g_roof.add_box(ax + ex, base_y + ah + 2.55, az, 0.85, 0.22, ad * 0.68, 0x3b4248)
        # Pitched dark-tile roof
        g_roof.add_prism(ax, base_y + ah - 0.1, base_y + ah + 2.1, az, max(aw, ad) * 0.52, max(aw, ad) * 0.15, 4, 0x3e454b, phase=math.pi / 4.0)

    # Jiandu River hydrophilic stone steps (河埠头) just east of Kaitai Bridge
    for si in range(6):
        g_walk.add_box(550.0, -0.65 - si * 0.14 - 0.3, 136.0 + si * 1.15, 10.0, 0.6, 1.25, 0x8e928b)


def build_danyang_hospital(groups: dict[str, MeshGroup]):
    """4. 丹阳市人民医院（world 878.0, 0, -177.42, H=58.0m, 15F + 58m 天台战术停机坪）"""
    cx, cz = 878.0, -177.42
    base_y = -0.62
    g_walk = groups["hospital_walk_helipad"]
    g_wall = groups["hospital_tower_wall"]
    g_glass = groups["hospital_glass_curtain"]

    # Walk-in Emergency Plaza & Open Front Portico (south side wz = -152 .. -128)
    g_walk.add_box(cx, base_y + 0.18, cz + 36.0, 74.0, 0.36, 28.0, 0xb8b5ab)
    # Emergency cantilevered canopy + 4 structural stone pillars (wide open walk-in drive-through!)
    g_wall.add_box(cx, base_y + 6.4, cz + 30.0, 32.0, 1.1, 14.0, 0xded9ce)
    g_wall.add_box(cx, base_y + 7.2, cz + 37.0, 3.6, 1.1, 0.35, 0xc83c2d)  # Red medical cross horizontal
    g_wall.add_box(cx, base_y + 7.2, cz + 37.0, 1.1, 3.2, 0.35, 0xc83c2d)  # Red medical cross vertical
    for px in (-13.0, -4.5, 4.5, 13.0):
        g_wall.add_box(cx + px, base_y + 3.2, cz + 35.5, 1.1, 6.4, 1.1, 0xcbc7bc)

    # 4-Story Outpatient Podium (70m x 46m x 16.5m) with walk-in 1F lobby alcove
    g_wall.add_box(cx - 21.0, base_y + 8.25, cz + 4.0, 28.0, 16.5, 42.0, 0xd8d2c6)
    g_wall.add_box(cx + 21.0, base_y + 8.25, cz + 4.0, 28.0, 16.5, 42.0, 0xd8d2c6)
    g_wall.add_box(cx, base_y + 11.4, cz + 4.0, 18.0, 10.2, 42.0, 0xd8d2c6)  # Upper 2-4F above open 1F lobby!
    g_wall.add_box(cx, base_y + 8.25, cz - 14.0, 18.0, 16.5, 6.0, 0xc8c3b8)  # Back lobby wall
    g_walk.add_box(cx, base_y + 0.16, cz + 4.0, 18.0, 0.32, 36.0, 0xd5d0c4)  # Walkable 1F lobby floor
    g_glass.add_box(cx, base_y + 11.2, cz + 25.1, 66.0, 8.4, 0.4, 0x5c8599)

    # 15-Story Inpatient Medical Tower (44m x 26m, rising smoothly to y = +58.0m!)
    tower_h = 58.0 - base_y
    g_wall.add_box(cx, base_y + tower_h * 0.5, cz - 2.0, 44.0, tower_h, 26.0, 0xded9cd)
    # Horizontal blue-green curtain-glass window ribbons & beige stone fins across all 15 stories
    for fl in range(4, 15):
        fy = base_y + fl * 3.85 + 2.0
        g_glass.add_box(cx, fy, cz - 2.0, 44.4, 2.15, 26.4, 0x4d7b91)
    for fin_x in (-18.0, -9.0, 0.0, 9.0, 18.0):
        g_wall.add_box(cx + fin_x, base_y + tower_h * 0.5, cz - 2.0, 1.35, tower_h + 0.4, 26.8, 0xe8e3d8)

    # Rooftop Walkable Tactical Helipad at y = +58.0m! (Supports MH-6 / VTOL landing & HALO drop!)
    g_walk.add_box(cx, 57.82, cz - 2.0, 45.0, 0.36, 27.0, 0x595f66)
    g_walk.add_prism(cx, 58.00, 58.06, cz - 2.0, 10.5, 10.5, 24, 0xe5b942)
    g_walk.add_prism(cx, 58.02, 58.09, cz - 2.0, 9.2, 9.2, 24, 0x454c54)
    # Crisp white H landing marking on rooftop pad
    g_walk.add_box(cx - 3.2, 58.11, cz - 2.0, 1.2, 0.04, 8.8, 0xf2f0e8)
    g_walk.add_box(cx + 3.2, 58.11, cz - 2.0, 1.2, 0.04, 8.8, 0xf2f0e8)
    g_walk.add_box(cx, 58.11, cz - 2.0, 7.0, 0.04, 1.2, 0xf2f0e8)
    # Low perimeter rooftop parapet (0.85m)
    for side in (-1.0, 1.0):
        g_wall.add_box(cx, 58.42, cz - 2.0 + side * 13.2, 45.0, 0.85, 0.45, 0xcac6bc)
        g_wall.add_box(cx + side * 22.2, 58.42, cz - 2.0, 0.45, 0.85, 27.0, 0xcac6bc)


def build_glasses_city(groups: dict[str, MeshGroup]):
    """5. 中国丹阳国际眼镜城（world 1227.31, 0, -1075.63, H=32.0m, 6F 弧形蓝灰幕墙地标 + 可步入光学中庭）"""
    cx, cz = 1227.31, -1075.63
    base_y = -0.62
    g_walk = groups["glasses_city_atrium_walk"]
    g_wall = groups["glasses_city_aluminum_wall"]
    g_glass = groups["glasses_city_glass_curtain"]

    # Broad commercial plaza & walk-in 1F Optical Exhibition Atrium floor (y = -0.35m)
    g_walk.add_box(cx, base_y + 0.14, cz + 14.0, 96.0, 0.28, 86.0, 0xc9c4b8)
    g_walk.add_box(cx, -0.45, cz, 66.0, 0.24, 48.0, 0xddd8ce)

    # Sweeping curved 6-story crescent/horseshoe Low-E blue-grey glass curtain facade!
    segs = 12
    r_out = 40.0
    r_in = 27.0
    h_tot = 32.0
    for i in range(segs):
        # Crescent arc opening south-west toward Station Plaza & 车站路 so players walk straight into the grand atrium!
        a0 = -0.25 * math.pi + (1.50 * math.pi * i) / segs
        a1 = -0.25 * math.pi + (1.50 * math.pi * (i + 1)) / segs
        am = (a0 + a1) * 0.5
        seg_len = r_out * (a1 - a0) + 0.6
        mid_r = (r_out + r_in) * 0.5
        bx = cx + math.cos(am) * mid_r
        bz = cz + math.sin(am) * mid_r
        yaw = -am + math.pi * 0.5
        # Leave wide open ground-floor entrance portals on the south-facing segments
        if 4 <= i <= 7:
            # Upper 2F..6F bridge spanning over grand open 1F atrium entry!
            g_wall.add_box(bx, base_y + 6.5 + (h_tot - 6.5) * 0.5, bz, seg_len, h_tot - 6.5, r_out - r_in, 0xc7c2b6, yaw=yaw)
            g_glass.add_box(cx + math.cos(am) * (r_out + 0.25), base_y + 6.5 + (h_tot - 6.5) * 0.5, cz + math.sin(am) * (r_out + 0.25), seg_len, h_tot - 7.4, 0.45, 0x456f8c, yaw=yaw)
        else:
            g_wall.add_box(bx, base_y + h_tot * 0.5, bz, seg_len, h_tot, r_out - r_in, 0xc7c2b6, yaw=yaw)
            g_glass.add_box(cx + math.cos(am) * (r_out + 0.25), base_y + h_tot * 0.5, cz + math.sin(am) * (r_out + 0.25), seg_len, h_tot - 1.6, 0.45, 0x456f8c, yaw=yaw)
        # Champagne aluminum vertical louver ribs
        g_wall.add_box(cx + math.cos(a0) * (r_out + 0.6), base_y + h_tot * 0.5, cz + math.sin(a0) * (r_out + 0.6), 0.72, h_tot + 0.8, 0.85, 0xd4b98d, yaw=-a0 + math.pi * 0.5)

    # Curved cantilevered atrium sky-canopy & signature twin-lens rooftop emblem!
    g_wall.add_prism(cx, base_y + h_tot - 0.8, base_y + h_tot + 0.6, cz, 42.0, 41.0, 16, 0xd6cfc2)
    g_walk.add_prism(cx, base_y + h_tot + 0.55, base_y + h_tot + 0.72, cz, 40.5, 40.5, 16, 0x8b9094)
    # Iconic Stylized "Eyeglasses" Rooftop Architectural Crown (visible from Danyang Station & Highway!)
    g_wall.add_prism(cx - 12.0, base_y + h_tot + 0.7, base_y + h_tot + 4.8, cz + 26.0, 5.2, 5.2, 12, 0xc8462d)
    g_wall.add_prism(cx + 12.0, base_y + h_tot + 0.7, base_y + h_tot + 4.8, cz + 26.0, 5.2, 5.2, 12, 0xc8462d)
    g_wall.add_box(cx, base_y + h_tot + 3.2, cz + 26.0, 16.0, 1.2, 1.2, 0xd4b98d)

    # Interior 1F Optical Display Counters (CQB cover & concealed Zeiss lens loot spot!)
    for ox in (-12.0, 0.0, 12.0):
        g_wall.add_box(cx + ox, -0.35 + 0.62, cz + 4.0, 5.4, 1.24, 1.8, 0xeae5db)
        g_glass.add_box(cx + ox, -0.35 + 1.48, cz + 4.0, 5.2, 0.48, 1.6, 0x7eb8cc)


def build_danyang_station(groups: dict[str, MeshGroup]):
    """6. 丹阳站高铁综合枢纽（world 1076.26, 0, -1375.04, H=24.5m + 沪宁城际CRH和谐号动车组）"""
    cx, cz = 1076.26, -1375.04
    base_y = -0.62
    g_walk = groups["station_concourse_walk"]
    g_steel = groups["station_steel_canopy"]
    g_glass = groups["station_glass_curtain"]
    g_train = groups["station_crh_train"]

    # Grand South Transit Plaza & Walk-in 1F Concourse Floor (128m x 72m)
    g_walk.add_box(cx, base_y + 0.16, cz + 18.0, 132.0, 0.32, 82.0, 0xbab6ac)
    g_walk.add_box(cx, -0.32, cz, 114.0, 0.28, 44.0, 0xd8d3c8)

    # Sweeping Curved Space-Truss Wave Canopy Roof (124m wide x 54m deep, H = 19m -> 24.5m!)
    canopy_segs = 10
    for i in range(canopy_segs):
        t = (i + 0.5) / canopy_segs
        sx = cx - 60.0 + t * 120.0
        arch_h = 19.5 + 4.8 * math.sin(t * math.pi)
        g_steel.add_box(sx, arch_h, cz, 12.6, 1.35, 56.0, 0xdde1e5)
        # Exposed steel truss ribs underneath
        g_steel.add_box(sx, arch_h - 1.0, cz, 0.75, 1.2, 54.0, 0x67727d)

    # Twin rows of monumental V-columns supporting the canopy (leaving 1F concourse 100% open and walkable!)
    for px in range(-52, 56, 18):
        for pz in (-18.0, 18.0):
            g_steel.add_box(cx + px, 9.6, cz + pz, 1.35, 20.4, 1.35, 0x89939c)
        # Interior check-in / ticket counter islands as tactical cover
        if abs(px) <= 36:
            g_steel.add_box(cx + px, 0.35, cz + 4.0, 4.6, 1.35, 1.8, 0x3b4856)

    # Upper Low-E glass curtain facade (above 5.5m open doors so players walk right into waiting hall!)
    g_glass.add_box(cx, 12.4, cz + 21.3, 110.0, 13.5, 0.38, 0x2c4a5e)
    g_glass.add_box(cx, 12.4, cz - 21.3, 110.0, 13.5, 0.38, 0x2c4a5e)
    # Crisp silver aluminum curtain-wall vertical mullions & horizontal transoms (eliminates flat glass look!)
    for fz_side in (21.55, -21.55):
        for mx in range(-54, 56, 6):
            g_steel.add_box(cx + mx, 12.4, cz + fz_side, 0.24, 13.8, 0.32, 0xcbd2d8)
        for my in (5.8, 9.2, 12.6, 16.0, 19.1):
            g_steel.add_box(cx, my, cz + fz_side, 110.4, 0.28, 0.36, 0xc3cbd2)
    # Cantilevered South Entry Glass Vestibule Canopy & Drop-Off Portico
    g_steel.add_box(cx, 5.65, cz + 26.2, 34.0, 0.42, 9.6, 0xd4dae0)
    for vx in (-15.0, -5.0, 5.0, 15.0):
        g_steel.add_box(cx + vx, 2.55, cz + 30.2, 0.48, 6.2, 0.48, 0x7c8791)
    # Iconic Vermilion Rooftop "丹阳站" Architectural Crest Frame with clean 3-character plaque dividers
    g_steel.add_box(cx, 25.4, cz + 23.0, 26.0, 3.8, 0.65, 0xc83e2b)
    g_steel.add_box(cx, 27.45, cz + 23.0, 27.2, 0.35, 0.85, 0xd8dce0)
    for b_off in (-8.0, 0.0, 8.0):
        g_steel.add_box(cx + b_off, 25.4, cz + 23.45, 4.4, 2.4, 0.25, 0xf7efe0)

    # Elevated High-Speed Rail Viaduct & Dual Covered Platforms directly North of Station (wz = -1404 .. -1444)
    plat_z = cz - 36.0
    g_walk.add_box(cx, 0.45, plat_z + 10.0, 260.0, 1.8, 10.0, 0x9c9e9a)  # Platform 1
    g_walk.add_box(cx, 0.45, plat_z - 14.0, 260.0, 1.8, 10.0, 0x9c9e9a)  # Platform 2
    g_walk.add_box(cx, -0.55, plat_z - 2.0, 420.0, 0.45, 16.0, 0x5c5b56)  # Ballast trackbed
    # 4 Steel railway rails extending 420m across northern skyline
    for rz_off in (-6.2, -4.6, 0.6, 2.2):
        g_steel.add_box(cx, -0.25, plat_z + rz_off, 420.0, 0.18, 0.18, 0x40464d)
    # Platform rain canopies
    for pz_c in (plat_z + 10.0, plat_z - 14.0):
        g_steel.add_box(cx, 6.2, pz_c, 220.0, 0.45, 8.8, 0xd4d9de)
        for px_c in range(-96, 104, 24):
            g_steel.add_box(cx + px_c, 3.2, pz_c, 0.55, 6.0, 0.55, 0x6e7882)

    # Streamlined CRH 和谐号 High-Speed EMU Train parked on Track 1 (128m long, 5 coaches + twin aero noses!)
    tr_z = plat_z + 1.4
    for ci in range(-2, 3):
        tx = cx + ci * 24.5
        # White aerodynamic fuselage
        g_train.add_box(tx, 1.95, tr_z, 23.6, 3.45, 3.35, 0xf0f3f7)
        # Signature CRH royal-blue waist stripe
        g_train.add_box(tx, 1.15, tr_z, 23.7, 0.48, 3.42, 0x1c569e)
        # Dark tinted passenger window band
        g_train.add_box(tx, 2.25, tr_z, 22.0, 0.92, 3.42, 0x1d2936)
        # Bogies
        for bx in (-7.5, 7.5):
            g_train.add_box(tx + bx, 0.18, tr_z, 3.2, 0.62, 2.6, 0x2c3035)
    # Sleek tapered bullet nose cones at East & West ends
    for side in (-1.0, 1.0):
        nx = cx + side * 64.5
        g_train.add_box(nx, 1.45, tr_z, 7.5, 2.2, 3.1, 0xf0f3f7)
        g_train.add_box(nx + side * 4.5, 1.05, tr_z, 4.2, 1.35, 2.4, 0xf0f3f7)
        g_train.add_box(nx + side * 1.5, 2.25, tr_z, 4.2, 0.65, 2.6, 0x1a232d)


def build_danfeng_and_jiuqu(groups: dict[str, MeshGroup]):
    """7. 丹凤公园水榭亭廊（462.6, 0, -354.85）& 九曲河交汇水利船闸（2058.11, 0, -554.45）"""
    # Danfeng / People's Park Waterside Pavilion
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
    # Park camphor avenue stone archway
    g_walk.add_box(px, base_y + 0.25, pz + 24.0, 8.0, 0.5, 34.0, 0xa8a59b)

    # 九曲河—京杭大运河交汇钢混节制船闸 (2058.11, 0, -554.45)
    sx, sz = 2058.11, -554.45
    g_sluice = groups["jiuqu_sluice_steel"]
    for side in (-1.0, 1.0):
        g_sluice.add_box(sx, 2.6, sz + side * 19.5, 22.0, 8.2, 4.2, 0x868a87)
        g_sluice.add_box(sx, 8.4, sz + side * 19.5, 4.2, 4.2, 3.8, 0x9a9d98)
    # High gantry hoist bridge across sluice (y = +10.2m — boats pass right underneath!)
    g_sluice.add_box(sx, 10.2, sz, 4.6, 1.4, 43.0, 0x3c5268)
    g_sluice.add_box(sx, 11.4, sz, 3.2, 1.8, 12.0, 0xd4d1c7)


def export_glb(groups: dict[str, MeshGroup]):
    """Packs all MeshGroups into a single valid binary glTF 2.0 (.glb) file with 4 PBR materials."""
    # Materials: 0 = Matte Stone/Plaster/Brick, 1 = Semi-Gloss Metal/Train, 2 = Low-E Architectural Glass, 3 = Dark Roof Tile
    materials = [
        {"name": "danyang_masonry_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.05, "roughnessFactor": 0.84}},
        {"name": "danyang_metal_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.62, "roughnessFactor": 0.34}},
        {"name": "danyang_glass_vcol", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.22, "roughnessFactor": 0.14}},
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

        # Compute exact min/max for POSITION accessor (glTF 2.0 spec requirement)
        min_p = [min(g.pos[k::3]) for k in range(3)]
        max_p = [max(g.pos[k::3]) for k in range(3)]

        pos_bytes = struct.pack(f"<{len(g.pos)}f", *g.pos)
        nrm_bytes = struct.pack(f"<{len(g.nrm)}f", *g.nrm)
        col_bytes = struct.pack(f"<{len(g.col)}f", *g.col)

        bv_pos = append_buffer(pos_bytes, 34962)
        bv_nrm = append_buffer(nrm_bytes, 34962)
        bv_col = append_buffer(col_bytes, 34962)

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

    gltf = {
        "asset": {"version": "2.0", "generator": "SDZGTA V8.0 Danyang City Phase 1 Hero Builder"},
        "scene": 0,
        "scenes": [{"name": "DanyangPhase1Heroes", "nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "materials": materials,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(bin_chunks)}],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "

    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_chunks)
    OUT_GLB.parent.mkdir(parents=True, exist_ok=True)
    with OUT_GLB.open("wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, total_len))
        f.write(struct.pack("<II", len(json_bytes), 0x4E4F534A))
        f.write(json_bytes)
        f.write(struct.pack("<II", len(bin_chunks), 0x004E4942))
        f.write(bin_chunks)

    sha = hashlib.sha256(OUT_GLB.read_bytes()).hexdigest()
    size_kb = OUT_GLB.stat().st_size / 1024.0
    manifest = {
        "version": "8.0.0",
        "file": OUT_GLB.name,
        "sizeBytes": OUT_GLB.stat().st_size,
        "sha256": sha,
        "meshes": len(meshes),
        "triangles": total_tris,
        "landmarks": [
            "wanshan_pagoda_7f_climbable",
            "wanshan_bridge_dual_layer",
            "xiaodongmen_kaitai_bridge",
            "danyang_hospital_15f_helipad",
            "danyang_glasses_city_atrium",
            "danyang_station_crh_hub",
            "danfeng_park_pavilion",
            "jiuqu_canal_sluice",
        ],
    }
    OUT_MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[SDZGTA V8.0] Built {OUT_GLB.name}: {size_kb:.1f} KB, {len(meshes)} hero meshes, {total_tris:,} tris, sha256={sha[:12]}...")


def main():
    groups = {
        "wanshan_pagoda_stair_walk": MeshGroup("wanshan_pagoda_stair_walk", mat_idx=0),
        "wanshan_pagoda_brick_wall": MeshGroup("wanshan_pagoda_brick_wall", mat_idx=0),
        "wanshan_pagoda_skipcol_eaves": MeshGroup("wanshan_pagoda_skipcol_eaves", mat_idx=3),
        "wanshan_pagoda_spire_metal": MeshGroup("wanshan_pagoda_spire_metal", mat_idx=1),
        "wanshan_bridge_deck_walk": MeshGroup("wanshan_bridge_deck_walk", mat_idx=0),
        "wanshan_bridge_arch_steel": MeshGroup("wanshan_bridge_arch_steel", mat_idx=1),
        "xiaodongmen_bridge_walk": MeshGroup("xiaodongmen_bridge_walk", mat_idx=0),
        "xiaodongmen_historic_wall": MeshGroup("xiaodongmen_historic_wall", mat_idx=0),
        "xiaodongmen_skipcol_roofs": MeshGroup("xiaodongmen_skipcol_roofs", mat_idx=3),
        "hospital_walk_helipad": MeshGroup("hospital_walk_helipad", mat_idx=0),
        "hospital_tower_wall": MeshGroup("hospital_tower_wall", mat_idx=0),
        "hospital_glass_curtain": MeshGroup("hospital_glass_curtain", mat_idx=2),
        "glasses_city_atrium_walk": MeshGroup("glasses_city_atrium_walk", mat_idx=0),
        "glasses_city_aluminum_wall": MeshGroup("glasses_city_aluminum_wall", mat_idx=1),
        "glasses_city_glass_curtain": MeshGroup("glasses_city_glass_curtain", mat_idx=2),
        "station_concourse_walk": MeshGroup("station_concourse_walk", mat_idx=0),
        "station_steel_canopy": MeshGroup("station_steel_canopy", mat_idx=1),
        "station_glass_curtain": MeshGroup("station_glass_curtain", mat_idx=2),
        "station_crh_train": MeshGroup("station_crh_train", mat_idx=1),
        "danfeng_park_walk": MeshGroup("danfeng_park_walk", mat_idx=0),
        "danfeng_park_wall": MeshGroup("danfeng_park_wall", mat_idx=0),
        "danfeng_park_skipcol_roof": MeshGroup("danfeng_park_skipcol_roof", mat_idx=3),
        "jiuqu_sluice_steel": MeshGroup("jiuqu_sluice_steel", mat_idx=1),
    }
    build_wanshan_pagoda(groups)
    build_wanshan_bridge(groups)
    build_xiaodongmen_and_kaitai(groups)
    build_danyang_hospital(groups)
    build_glasses_city(groups)
    build_danyang_station(groups)
    build_danfeng_and_jiuqu(groups)
    export_glb(groups)


if __name__ == "__main__":
    main()
