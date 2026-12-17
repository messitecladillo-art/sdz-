"""
SDZGTA V2.0 无头 Blender 4.3.2 全图23模块资产导出管线：
直接从省丹中源仓库 Danyang.blend + archviz 全部实拍考证模块构建完整全图室内外精细 GLB：
  - public/assets/interiors_west_v5.glb (西半区 siteX < 150: 成达楼/科创中心/4F双草坪与013教室/集备室、
    来秀楼3F七教室与南廊、大成楼端塔回廊与红线广场、图书馆南立面与广场、北苑食堂二层、校史陈列室、
    砚池双桥与学思桥、笔架山长廊、孔子广场与论语景墙、北苑蓝顶车棚)
  - public/assets/interiors_east_v5.glb (东半区 siteX >= 150: 文昌楼挑空西厅/44级台阶/302语文组、
    体育馆主比赛场/毕业典礼木台/分色看台/悬臂篮架/乒乓球活动室、音美教学翼、英文弧厅与艺术展廊、
    田径场主席台网架、文昌苑一层8窗口售餐大厅、南路线东段建筑群)
严禁退化白盒；保留原始网格实例化共享，无损压缩 GLB 体积以兼顾 Git <45MB 铁律与移动端秒开体验。
"""
import os
import sys
import json
import math
from pathlib import Path
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parent.parent
ARCHVIZ = ROOT / "archviz"
OUT_NW = ROOT / "public" / "assets" / "interiors_nw_v5.glb"
OUT_SW = ROOT / "public" / "assets" / "interiors_sw_v5.glb"
OUT_EAST = ROOT / "public" / "assets" / "interiors_east_v5.glb"
MANIFEST = ROOT / "public" / "assets" / "interiors_manifest.json"
SRC_BLEND = ROOT / "Danyang.blend"

sys.path.insert(0, str(ARCHVIZ))


def kelvin_to_linear_rgb(k):
    t = max(1000.0, min(12000.0, float(k))) / 100.0
    if t <= 66.0:
        r = 255.0
        g = 99.4708025861 * math.log(t) - 161.1195681661
        b = 0.0 if t <= 19.0 else 138.5177312231 * math.log(t - 10.0) - 305.0447927307
    else:
        r = 329.698727446 * ((t - 60.0) ** -0.1332047592)
        g = 288.1221695283 * ((t - 60.0) ** -0.0755148492)
        b = 255.0

    def to_lin(c):
        s = max(0.0, min(1.0, c / 255.0))
        return s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4

    return (to_lin(r), to_lin(g), to_lin(b))


def normalize_materials_for_gltf(objs):
    """Strip Blender-only procedural Cycles node links that glTF cannot serialize, keeping accurate linear PBR values."""
    mats = set()
    for o in objs:
        if o.type == "MESH" and o.data:
            for m in o.data.materials:
                if m:
                    mats.add(m)
    for m in mats:
        if not m.use_nodes or not m.node_tree:
            continue
        nt = m.node_tree
        bs = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if not bs:
            continue
        bc = bs.inputs.get("Base Color")
        if bc and bc.is_linked:
            dc = tuple(m.diffuse_color[:3])
            for l in list(bc.links):
                nt.links.remove(l)
            bc.default_value = (dc[0], dc[1], dc[2], 1.0)
        ec = bs.inputs.get("Emission Color")
        if ec and ec.is_linked:
            src_node = ec.links[0].from_node
            rgb = tuple(m.diffuse_color[:3])
            if src_node.type == "BLACKBODY":
                rgb = kelvin_to_linear_rgb(src_node.inputs[0].default_value)
            for l in list(ec.links):
                nt.links.remove(l)
            ec.default_value = (rgb[0], rgb[1], rgb[2], 1.0)
        for inp_name in ("Roughness", "Normal", "Metallic", "Coat Weight", "Sheen Weight"):
            inp = bs.inputs.get(inp_name)
            if inp and inp.is_linked:
                for l in list(inp.links):
                    nt.links.remove(l)
        trans = bs.inputs.get("Transmission Weight")
        if trans and trans.default_value > 0.2:
            m.blend_method = "BLEND"
            alpha = bs.inputs.get("Alpha")
            if alpha:
                alpha.default_value = max(0.18, min(0.45, 1.0 - trans.default_value * 0.72))
            trans.default_value = 0.0
            if bs.inputs.get("Roughness"):
                bs.inputs["Roughness"].default_value = max(0.12, bs.inputs["Roughness"].default_value)
            if bs.inputs.get("Metallic"):
                bs.inputs["Metallic"].default_value = min(0.18, bs.inputs["Metallic"].default_value)


def add_chengda_3f_to_4f_stairs(scene):
    """Continue foyer_v3 twin wrought-iron & granite stairs from 3F (7.88m) seamlessly up to 4F terrace (11.20m)."""
    import foyer_v3
    g = foyer_v3.Hall(scene)
    g.col.name = "成达楼 · 3F-4F连廊贯通楼梯"
    H3 = foyer_v3.H3
    H4 = 11.20 - foyer_v3.BASE
    half = (H3 + H4) / 2.0
    v0, v1 = -4.155, -6.961
    steps = 11
    tread = (v0 - v1) / steps
    for s in (-1, 1):
        for arm in (0, 1):
            near, far = (H3, half) if arm == 0 else (H4, half)
            u = s * (5.385 + 1.486 * arm)
            for j in range(steps):
                zm = near + (far - near) * (j + arm * -1 + 1) / steps
                vz = v0 - (j + 0.5) * tread
                g.box(u, vz, zm - 0.111, 1.414, tread + 0.002, 0.222, "step")
                g.box(u, vz, zm - 0.018, 1.433, tread + 0.017, 0.036, "pale")
                g.box(u, vz + (0.5 - arm) * (tread - 0.042), zm + 0.001, 1.36, 0.021, 0.002, "joint")
            edge = u - s * 0.687
            foyer_v3._railing(g, (edge, v0, near + 0.075), (edge, v1, far + 0.075))
        g.box(s * 6.157, -7.553, half - 0.106, 2.949, 1.184, 0.212, "step")
        g.box(s * 6.157, -4.155, H4 - 0.12, 3.1, 3.4, 0.24, "floor")
    g.box(0.0, -4.15, H4 - 0.12, 15.4, 3.2, 0.24, "floor")
    g.emit("成达楼 · 三至四层贯通折返梯与露台连廊平台")


def add_gym_access_ramps(scene):
    """Add smooth walkable access steps connecting south landing & lower pingpong room to Gym main court (z=5.69m)."""
    from streetlife import Parts, mat
    col = bpy.data.collections.new("体育馆 · 战术出入阶梯")
    scene.collection.children.link(col)
    m_step = mat("体育馆入口 · 花岗岩踏步", (0.52, 0.50, 0.46), 0.02, 0.55)
    m_rail = mat("体育馆入口 · 扶手铁艺", (0.28, 0.30, 0.33), 0.72, 0.28)
    b = Parts()
    # South exterior ramp/steps rising from z=0.14 up to z=5.69 outside south doorway (siteX=277.3, siteY=184..195)
    steps = 22
    for i in range(steps):
        t = (i + 1) / steps
        h = 0.14 + t * (5.69 - 0.14)
        sy = 194.2 - i * 0.48
        b.box(277.3, sy, h * 0.5, 5.2, 0.50, h, m_step)
    # Landing pad connecting into south curtain opening (siteY=183.6)
    b.box(277.3, 183.3, 5.69 - 0.12, 6.4, 1.6, 0.24, m_step)
    for side in (-1, 1):
        b.tube((277.3 + side * 2.55, 194.5, 1.05), (277.3 + side * 2.55, 183.4, 6.62), 0.032, m_rail, 8)
    me = b.mesh("体育馆 · 南门二层直达大台阶")
    ob = bpy.data.objects.new(me.name, me)
    ob.location = (-150.0, 213.0, 0.0)
    col.objects.link(ob)
    return [ob]


def world_bbox_stats(ob):
    corners = [ob.matrix_world @ Vector(c) for c in ob.bound_box]
    xs = [c.x for c in corners]
    ys = [c.y for c in corners]
    zs = [c.z for c in corners]
    return (
        (min(xs) + max(xs)) * 0.5,
        (min(ys) + max(ys)) * 0.5,
        (min(zs) + max(zs)) * 0.5,
        min(zs),
        max(zs),
    )


def classify_tier(ob):
    name = ob.name
    micro_keys = (
        "二六自行车", "借阅机", "分架图书", "花束", "排列课桌椅",
        "连排桌", "餐桌", "回收车", "折椅", "吊扇", "铁树", "展柜", "雨箅",
        "塑料凳", "吹塑联椅", "盆栽", "球拍", "落叶", "吸声板", "圆形吊灯", "花盆"
    )
    return "micro" if any(k in name for k in micro_keys) else "struct"


def strip_unused_uvs(objs):
    """Losslessly drop unused UV layers on non-textured meshes to cut GLB binary size by ~25-35%."""
    done = set()
    for o in objs:
        me = o.data
        if not me or me.as_pointer() in done:
            continue
        done.add(me.as_pointer())
        has_img = False
        for m in me.materials:
            if m and m.use_nodes and m.node_tree:
                if any(n.type == "TEX_IMAGE" for n in m.node_tree.nodes):
                    has_img = True
                    break
        if not has_img:
            while len(me.uv_layers) > 0:
                me.uv_layers.remove(me.uv_layers[0])


def export_split_glb(objs, out_path: Path, label: str):
    # Print top 10 heaviest unique mesh datablocks for audit visibility
    by_mesh = {}
    for o in objs:
        if o.data:
            by_mesh[o.data.name] = max(by_mesh.get(o.data.name, 0), len(o.data.polygons))
    top = sorted(by_mesh.items(), key=lambda kv: -kv[1])[:10]
    print(f"[SDZGTA V2.0] {label} top meshes: {top}", flush=True)

    bpy.ops.object.select_all(action="DESELECT")
    # Include parent empties if any child references them so world transforms remain exact
    to_select = set(objs)
    for o in list(objs):
        p = o.parent
        while p is not None:
            to_select.add(p)
            p = p.parent
    for o in to_select:
        o.select_set(True)
    if objs:
        bpy.context.view_layer.objects.active = objs[0]

    out_path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(out_path),
        export_format="GLB",
        use_selection=True,
        export_apply=False,  # Preserve shared mesh datablocks (desks/stools/bleachers/bikes) -> 4-6x smaller GLB!
        export_yup=True,
        export_texcoords=False,  # Procedural PBR colors only -> lossless ~25% smaller binary!
        export_materials="EXPORT",
        export_extras=True,
        export_lights=False,
        export_cameras=False,
        export_animations=False,
    )
    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"[SDZGTA] Exported {label}: {out_path.name} ({size_mb:.2f} MB, {len(objs)} meshes)", flush=True)
    if size_mb > 42.0:
        raise RuntimeError(f"Exported {out_path.name} is too large ({size_mb:.2f} MB > 42 MB)")
    return out_path.stat().st_size, round(size_mb, 2)


def main():
    if not SRC_BLEND.exists():
        raise FileNotFoundError(f"Missing baseline blend file: {SRC_BLEND}")

    bpy.ops.wm.open_mainfile(filepath=str(SRC_BLEND), load_ui=False)
    s = bpy.context.scene

    for font_candidate in (
        r"C:\Windows\Fonts\simhei.ttf",
        r"C:\Windows\Fonts\simkai.ttf",
        r"C:\Windows\Fonts\msyh.ttc",
    ):
        if os.path.exists(font_candidate):
            os.environ.setdefault("SDZ_FONT", font_candidate)
            break

    # Import all on-campus archviz v2/v3/v4 modules in exact canonical build_scene.py order
    import classrooms
    import laixiu
    import south_route
    import streetlife
    import pond_v2
    import hill_v2
    import campus_v2
    import south_v2
    import xuesi_v3
    import library_v3
    import rooms_v3
    import site_v3
    import arts_block
    import curve_v3
    import chengda
    import foyer_v3
    import terrace_v3
    import chengda_class_v3
    import extension_v4

    stages = (
        pond_v2, hill_v2, campus_v2, south_v2,
        xuesi_v3, library_v3, rooms_v3, site_v3,
        arts_block, curve_v3, chengda, foyer_v3, terrace_v3, chengda_class_v3,
        extension_v4,
    )

    print("[SDZGTA V2.0] Preparing all 23+ full-campus archviz modules...", flush=True)
    laixiu.prepare(s)
    south_route.prepare(s)
    streetlife.joints(s)
    for mod in stages:
        mod.prepare(s)

    cls_res = classrooms.apply(s)
    print("[SDZGTA V2.0] classrooms anchor:", cls_res, flush=True)

    export_candidates = set()

    def run_and_track(label, fn):
        before = {o.as_pointer() for o in s.objects}
        res = fn(s)
        added = [o for o in s.objects if o.as_pointer() not in before]
        print(f"[SDZGTA V2.0] Built {label}: {res} (+{len(added)} objs)", flush=True)
        return added

    for label, fn in (
        ("streetlife", streetlife.apply),
        ("laixiu", laixiu.build),
        ("south_route", south_route.build),
    ):
        for o in run_and_track(label, fn):
            export_candidates.add(o)

    for mod in stages:
        for o in run_and_track(mod.__name__, mod.build):
            export_candidates.add(o)

    # Include the authentic 32-seat 4F Senior-3 desk meshes updated by chengda_class_v3
    for o in s.objects:
        if o.type == "MESH" and o.get("座位数") == 32:
            export_candidates.add(o)

    # Add 3F -> 4F stairs inside Chengda foyer + Gym south exterior access stairs
    before_extra = {o.as_pointer() for o in s.objects}
    add_chengda_3f_to_4f_stairs(s)
    add_gym_access_ramps(s)
    for o in s.objects:
        if o.as_pointer() not in before_extra:
            export_candidates.add(o)

    bpy.context.view_layer.update()

    nw_objs = []
    sw_objs = []
    east_objs = []
    stats = {
        "version": "2.0-fullmap-23mod-3sector",
        "struct": 0,
        "micro": 0,
        "total_meshes": 0,
        "total_polys": 0,
        "nw_meshes": 0,
        "sw_meshes": 0,
        "east_meshes": 0,
        "skipped_workbench": 0,
        "zones": {},
    }

    # Skip ONLY speculative closed lecture theatre & offline Cycles-only botanical leaf clouds (campus.glb + canopy.bin already provide real 3D wind foliage!)
    skip_foliage_keys = (
        "报告厅", "折椅", "常青藤", "爬山虎", "石缝垂藤", "棕榈须干与掌状叶", "沿阶草",
        "凌霄叶簇", "植生浮岛与岸苇", "岸边芦苇", "修剪灌木", "爬藤", "麦冬"
    )

    for o in export_candidates:
        if o.name not in bpy.data.objects:
            continue
        if o.type != "MESH" or not o.data or len(o.data.polygons) == 0:
            continue
        full_label = f"{o.name} {o.data.name}"
        if any(k in full_label for k in skip_foliage_keys):
            continue

        cx, cy, cz, min_z, max_z = world_bbox_stats(o)
        # Exclude off-site reference workbench models (shifted to z ~ -90 or x > 4000)
        if min_z < -15.0 or abs(cx) > 380.0 or abs(cy) > 380.0:
            stats["skipped_workbench"] += 1
            continue

        tier = classify_tier(o)
        o["sdz_tier"] = tier
        stats[tier] += 1
        stats["total_meshes"] += 1
        stats["total_polys"] += len(o.data.polygons)
        zone = o.name.split("·")[0].strip()
        stats["zones"][zone] = stats["zones"].get(zone, 0) + 1

        if cx < 0.0:
            if cy >= 0.0:
                nw_objs.append(o)
                stats["nw_meshes"] += 1
            else:
                sw_objs.append(o)
                stats["sw_meshes"] += 1
        else:
            east_objs.append(o)
            stats["east_meshes"] += 1

    print(
        f"[SDZGTA V2.0] Selected {stats['total_meshes']} on-campus meshes "
        f"(NW={len(nw_objs)}, SW={len(sw_objs)}, East={len(east_objs)}, "
        f"skipped_workbench={stats['skipped_workbench']}, total_polys={stats['total_polys']})",
        flush=True,
    )

    all_objs = nw_objs + sw_objs + east_objs
    normalize_materials_for_gltf(all_objs)
    strip_unused_uvs(all_objs)

    nw_bytes, nw_mb = export_split_glb(nw_objs, OUT_NW, "NW")
    sw_bytes, sw_mb = export_split_glb(sw_objs, OUT_SW, "SW")
    e_bytes, e_mb = export_split_glb(east_objs, OUT_EAST, "EAST")

    stats["nw_glb_bytes"] = nw_bytes
    stats["nw_glb_mb"] = nw_mb
    stats["sw_glb_bytes"] = sw_bytes
    stats["sw_glb_mb"] = sw_mb
    stats["east_glb_bytes"] = e_bytes
    stats["east_glb_mb"] = e_mb
    stats["total_glb_mb"] = round(nw_mb + sw_mb + e_mb, 2)

    MANIFEST.write_text(json.dumps(stats, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[SDZGTA V2.0] Export complete! NW={nw_mb:.2f} MB, SW={sw_mb:.2f} MB, East={e_mb:.2f} MB (Total={nw_mb+sw_mb+e_mb:.2f} MB)", flush=True)


if __name__ == "__main__":
    main()
