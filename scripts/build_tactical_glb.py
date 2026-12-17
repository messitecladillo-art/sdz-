"""
SDZGTA 无头 Blender 4.3.2 资产导出管线：
直接从省丹中源仓库 Danyang.blend + archviz 实拍考证模块构建真实精细室内外增强 GLB (public/assets/interiors_v4.glb)，
严禁简化白盒，完整保留成达楼门厅/科创中心/卷铁楼梯/四层双草坪/013高三教室、文昌楼44级大台阶与302圆洞廊、
北苑学生食堂与文昌苑红屏售餐厅、学思桥与北门单车棚，并自动补齐成达楼 3F->4F 同材质连廊折返梯实现 1F-4F 全程徒步连通。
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
OUT_GLB = ROOT / "public" / "assets" / "interiors_v4.glb"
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
        # If Base Color is linked to a Cycles procedural chain (no image texture), unlink so diffuse_color / accurate base survives
        bc = bs.inputs.get("Base Color")
        if bc and bc.is_linked:
            # Extract fallback color from diffuse_color (set by streetlife.mat)
            dc = tuple(m.diffuse_color[:3])
            for l in list(bc.links):
                nt.links.remove(l)
            bc.default_value = (dc[0], dc[1], dc[2], 1.0)
        # Handle Blackbody emission nodes
        ec = bs.inputs.get("Emission Color")
        if ec and ec.is_linked:
            src_node = ec.links[0].from_node
            rgb = tuple(m.diffuse_color[:3])
            if src_node.type == "BLACKBODY":
                rgb = kelvin_to_linear_rgb(src_node.inputs[0].default_value)
            for l in list(ec.links):
                nt.links.remove(l)
            ec.default_value = (rgb[0], rgb[1], rgb[2], 1.0)
        # Unlink procedural bump/roughness maps (Three.js applies GPU procedural relief!)
        for inp_name in ("Roughness", "Normal", "Metallic", "Coat Weight", "Sheen Weight"):
            inp = bs.inputs.get(inp_name)
            if inp and inp.is_linked:
                for l in list(inp.links):
                    nt.links.remove(l)
        # Glass transparency tuning: realistic low-reflectance architectural glass, never silver mirror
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
    H4 = 11.20 - foyer_v3.BASE  # 10.496 relative to BASE=0.704 -> world Z = 11.20m exact match with terrace_v3!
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
        # Mid-landing & 4F exit bridge landing connecting directly into terrace_v3 east corridor
        g.box(s * 6.157, -7.553, half - 0.106, 2.949, 1.184, 0.212, "step")
        g.box(s * 6.157, -4.155, H4 - 0.12, 3.1, 3.4, 0.24, "floor")
    # 4F connecting walkway slab along east side leading onto terrace_v3 (world x ~ 134..138, y ~ 100..115)
    g.box(0.0, -4.15, H4 - 0.12, 15.4, 3.2, 0.24, "floor")
    g.emit("三至四层贯通折返梯与露台连廊平台")


def classify_tier(ob):
    name = ob.name
    micro_keys = (
        "二六自行车", "借阅机", "分架图书", "花束", "排列课桌椅",
        "连排桌", "餐桌", "回收车", "折椅", "吊扇", "铁树", "展柜", "雨箅"
    )
    return "micro" if any(k in name for k in micro_keys) else "struct"


def main():
    if not SRC_BLEND.exists():
        raise FileNotFoundError(f"Missing baseline blend file: {SRC_BLEND}")

    bpy.ops.wm.open_mainfile(filepath=str(SRC_BLEND), load_ui=False)
    s = bpy.context.scene

    # Set fallback CJK font env if available on Windows
    for font_candidate in (
        r"C:\Windows\Fonts\simhei.ttf",
        r"C:\Windows\Fonts\simkai.ttf",
        r"C:\Windows\Fonts\msyh.ttc",
    ):
        if os.path.exists(font_candidate):
            os.environ.setdefault("SDZ_FONT", font_candidate)
            break

    baseline_ptrs = {o.as_pointer() for o in s.objects}

    import streetlife
    import classrooms
    import campus_v2
    import south_route
    import xuesi_v3
    import chengda
    import foyer_v3
    import terrace_v3
    import chengda_class_v3
    import wenchang_v4
    import dining_v4

    print("[SDZGTA] Preparing archviz v4 modules...", flush=True)
    streetlife.joints(s)
    south_route.prepare(s)
    for mod in (campus_v2, xuesi_v3, chengda, foyer_v3, terrace_v3, chengda_class_v3, wenchang_v4, dining_v4):
        mod.prepare(s)

    # Apply classroom desk anchors so chengda_class_v3 can replace the two 4F Senior-3 classrooms authentically
    cls_res = classrooms.apply(s)
    print("[SDZGTA] classrooms anchor:", cls_res, flush=True)
    after_cls_ptrs = {o.as_pointer() for o in s.objects}

    # Build targeted authentic exterior/interior tactical modules
    export_candidates = set()

    def run_and_track(label, fn):
        before = {o.as_pointer() for o in s.objects}
        res = fn(s)
        added = [o for o in s.objects if o.as_pointer() not in before]
        print(f"[SDZGTA] Built {label}: {res} (+{len(added)} objs)", flush=True)
        return added

    # Context dependencies needed by wenchang_v4 & dining_v4 (we only export selected tactical parts)
    campus_v2_objs = run_and_track("campus_v2", campus_v2.build)
    south_objs = run_and_track("south_route", south_route.build)
    # Keep Wenchang west lobby from campus_v2 & dining podium shell from south_route
    for o in campus_v2_objs:
        if "文昌楼" in o.name:
            export_candidates.add(o)
    for o in south_objs:
        if "文昌苑" in o.name:
            export_candidates.add(o)

    for label, fn in (
        ("streetlife", streetlife.apply),
        ("xuesi_v3", xuesi_v3.build),
        ("chengda", chengda.build),
        ("foyer_v3", foyer_v3.build),
        ("terrace_v3", terrace_v3.build),
        ("chengda_class_v3", chengda_class_v3.build),
        ("wenchang_v4", wenchang_v4.build),
        ("dining_v4", dining_v4.build),
    ):
        added = run_and_track(label, fn)
        for o in added:
            export_candidates.add(o)

    # Also grab the 2 modified 4F Senior-3 desk objects created in classrooms.apply & updated by chengda_class_v3
    for o in s.objects:
        if o.type == "MESH" and o.get("座位数") == 32:
            export_candidates.add(o)

    # Add 3F -> 4F stairs inside Chengda foyer
    before_st = {o.as_pointer() for o in s.objects}
    add_chengda_3f_to_4f_stairs(s)
    for o in s.objects:
        if o.as_pointer() not in before_st:
            export_candidates.add(o)

    # Filter export objects: valid MESH objects in campus bounds (exclude off-site workbench z < -20, cameras, lights, speculative theatre chairs if too heavy or keep theatre clean)
    final_objs = []
    stats = {"struct": 0, "micro": 0, "total_polys": 0, "zones": {}}
    for o in export_candidates:
        if o.name not in bpy.data.objects:
            continue
        if o.type != "MESH" or not o.data or len(o.data.polygons) == 0:
            continue
        # Check world Z bounds (skip workbench items at Z=-90)
        mat_w = o.matrix_world
        wz = mat_w.translation.z
        if wz < -20.0:
            continue
        # Skip speculative closed lecture theatre chairs/shell that overlap Chengda 2F-3F corridor space
        if "报告厅" in o.name or "折椅" in o.name:
            continue
        tier = classify_tier(o)
        o["sdz_tier"] = tier
        stats[tier] += 1
        stats["total_polys"] += len(o.data.polygons)
        zone = o.name.split("·")[0].strip()
        stats["zones"][zone] = stats["zones"].get(zone, 0) + 1
        final_objs.append(o)

    print(f"[SDZGTA] Selected {len(final_objs)} tactical interior/detail meshes ({stats['total_polys']} polys)", flush=True)

    normalize_materials_for_gltf(final_objs)

    bpy.ops.object.select_all(action="DESELECT")
    for o in final_objs:
        o.select_set(True)
    if final_objs:
        bpy.context.view_layer.objects.active = final_objs[0]

    OUT_GLB.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUT_GLB),
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_extras=True,
        export_lights=False,
        export_cameras=False,
        export_animations=False,
    )

    size_mb = OUT_GLB.stat().st_size / (1024 * 1024)
    stats["glb_bytes"] = OUT_GLB.stat().st_size
    stats["glb_mb"] = round(size_mb, 2)
    MANIFEST.write_text(json.dumps(stats, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[SDZGTA] Exported {OUT_GLB} ({size_mb:.2f} MB) successfully!", flush=True)
    if size_mb > 35.0:
        raise RuntimeError(f"Exported interiors_v4.glb is too large ({size_mb:.2f} MB > 35 MB)")


if __name__ == "__main__":
    main()
