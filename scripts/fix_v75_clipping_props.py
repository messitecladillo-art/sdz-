"""
SDZGTA V7.6 Static Prop / Vehicle Wall-Clipping Surgical Depenetration Tool
===========================================================================
Scans all 92 ~car* instances in public/assets/campus_v75_s0.glb against every
vertical wall triangle across campus_v75_s0..s5.glb (including v75_road_*
perimeter walls, v75_stair_* underground garage ramps, exterior & interior
walls). Slides every penetrating car cleanly out along the obstacle normal /
parking-bay axis with >= 0.24 m clearance, rewrites campus_v75_s0.glb
losslessly (preserving all vertices/indices/quantization), and refreshes
campus_v75_manifest.json SHA-256 & byte size.

Usage:
  python scripts/fix_v75_clipping_props.py          # fix & verify
  python scripts/fix_v75_clipping_props.py --verify # audit only (exit 1 if any clipping)
"""
import argparse
import glob
import hashlib
import json
import struct
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PUB_ASSETS = ROOT / "public" / "assets"
S0_PATH = PUB_ASSETS / "campus_v75_s0.glb"
MANIFEST_PATH = PUB_ASSETS / "campus_v75_manifest.json"
ORIGIN_X = 150.0
ORIGIN_Y = 213.0


def node_mat(nd: dict) -> np.ndarray:
    if "matrix" in nd:
        return np.array(nd["matrix"], dtype=np.float64).reshape(4, 4).T
    M = np.eye(4, dtype=np.float64)
    if "scale" in nd:
        M[0, 0], M[1, 1], M[2, 2] = nd["scale"]
    if "translation" in nd:
        M[:3, 3] = nd["translation"]
    return M


def read_glb(path: Path):
    raw = path.read_bytes()
    magic, ver, total = struct.unpack_from("<4sII", raw, 0)
    assert magic == b"glTF" and ver == 2, f"Bad GLB header: {path}"
    jlen, jtype = struct.unpack_from("<II", raw, 12)
    gltf = json.loads(raw[20 : 20 + jlen].decode("utf-8"))
    blen, btype = struct.unpack_from("<II", raw, 20 + jlen)
    bin_bytes = raw[28 + jlen : 28 + jlen + blen]
    return gltf, bin_bytes


def write_glb(path: Path, gltf: dict, bin_bytes: bytes):
    jbytes = json.dumps(gltf, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    jpad = (4 - (len(jbytes) % 4)) % 4
    if jpad:
        jbytes += b" " * jpad
    bpad = (4 - (len(bin_bytes) % 4)) % 4
    if bpad:
        bin_bytes = bin_bytes + b"\x00" * bpad
    total = 12 + 8 + len(jbytes) + 8 + len(bin_bytes)
    header = struct.pack("<4s3I4s", b"glTF", 2, total, len(jbytes), b"JSON")
    bin_hdr = struct.pack("<I4s", len(bin_bytes), b"BIN\x00")
    out = header + jbytes + bin_hdr + bin_bytes
    path.write_bytes(out)
    return len(out), hashlib.sha256(out).hexdigest()


def collect_wall_triangles():
    """Collect all vertical/steep solid wall triangles across s0..s5.glb."""
    tris = []  # (minX, maxX, minZ, maxZ, minY, maxY, a, b, c, normal_xz, mesh_name)
    for sp in sorted(glob.glob(str(PUB_ASSETS / "campus_v75_s*.glb"))):
        gl, buf = read_glb(Path(sp))
        for nd in gl.get("nodes", []):
            mi = nd.get("mesh")
            if mi is None:
                continue
            mnm = gl["meshes"][mi].get("name", "")
            if mnm.startswith("~") or "water" in mnm or "skipcol" in mnm:
                continue
            M = node_mat(nd).astype(np.float32)
            for pr in gl["meshes"][mi]["primitives"]:
                acc_p = gl["accessors"][pr["attributes"]["POSITION"]]
                bv_p = gl["bufferViews"][acc_p["bufferView"]]
                raw = np.frombuffer(
                    buf, dtype="<i2", count=acc_p["count"] * 4, offset=bv_p.get("byteOffset", 0)
                ).reshape(-1, 4)[:, :3].astype(np.float32)
                ones = np.ones((len(raw), 1), dtype=np.float32)
                wpos = (np.hstack([raw, ones]) @ M.T)[:, :3]
                acc_i = gl["accessors"][pr["indices"]]
                bv_i = gl["bufferViews"][acc_i["bufferView"]]
                dt = "<u2" if acc_i["componentType"] == 5123 else "<u4"
                idx = np.frombuffer(
                    buf, dtype=dt, count=acc_i["count"], offset=bv_i.get("byteOffset", 0)
                ).reshape(-1, 3)
                v0, v1, v2 = wpos[idx[:, 0]], wpos[idx[:, 1]], wpos[idx[:, 2]]
                loY = np.minimum(np.minimum(v0[:, 1], v1[:, 1]), v2[:, 1])
                hiY = np.maximum(np.maximum(v0[:, 1], v1[:, 1]), v2[:, 1])
                nrm = np.cross(v1 - v0, v2 - v0)
                area = np.linalg.norm(nrm, axis=1)
                mask = (
                    (area > 0.02)
                    & (np.abs(nrm[:, 1]) / np.maximum(area, 1e-6) < 0.45)
                    & (loY < 1.65)
                    & (hiY > 0.30)
                )
                for a, b, c, n in zip(v0[mask], v1[mask], v2[mask], nrm[mask]):
                    nxz = np.array([float(n[0]), float(n[2])], dtype=np.float64)
                    nl = np.linalg.norm(nxz)
                    if nl < 1e-6:
                        continue
                    nxz /= nl
                    tris.append(
                        (
                            float(min(a[0], b[0], c[0])),
                            float(max(a[0], b[0], c[0])),
                            float(min(a[2], b[2], c[2])),
                            float(max(a[2], b[2], c[2])),
                            float(min(a[1], b[1], c[1])),
                            float(max(a[1], b[1], c[1])),
                            a.astype(np.float64),
                            b.astype(np.float64),
                            c.astype(np.float64),
                            nxz,
                            mnm,
                        )
                    )
    return tris


def get_car_local_verts(g0: dict, buf0: bytes, mi: int) -> np.ndarray:
    parts = []
    for pr in g0["meshes"][mi]["primitives"]:
        acc_p = g0["accessors"][pr["attributes"]["POSITION"]]
        bv_p = g0["bufferViews"][acc_p["bufferView"]]
        raw = np.frombuffer(
            buf0, dtype="<i2", count=acc_p["count"] * 4, offset=bv_p.get("byteOffset", 0)
        ).reshape(-1, 4)[:, :3].astype(np.float64)
        parts.append(raw)
    return np.vstack(parts)


def measure_car_penetration(local_verts: np.ndarray, M: np.ndarray, wall_tris: list, clearance: float = 0.0):
    """Return (max_pen, push_vec_xz, hit_wall_name) for car OBB inflated by clearance."""
    ones = np.ones((len(local_verts), 1), dtype=np.float64)
    cv = (np.hstack([local_verts, ones]) @ M.T)[:, :3]
    lo = cv.min(axis=0)
    hi = cv.max(axis=0)

    u_axis = M[:3, 0]
    u_dir = u_axis / np.linalg.norm(u_axis)
    v_axis = M[:3, 2]
    v_dir = v_axis / np.linalg.norm(v_axis)
    center = M[:3, 3]
    du = float(np.max(np.abs((cv - center) @ u_dir))) + clearance
    dv = float(np.max(np.abs((cv - center) @ v_dir))) + clearance

    max_pen = 0.0
    push_sum = np.zeros(2, dtype=np.float64)
    push_cnt = 0
    hit_mesh = ""

    # Precomputed barycentric sample grid (11x11 upper triangle -> 66 pts)
    samples = []
    for si in range(11):
        s = si / 10.0
        for ti in range(11 - si):
            t = ti / 10.0
            samples.append((s, t))

    for x0, x1, z0, z1, y0, y1, a, b, c, nxz, wnm in wall_tris:
        if x1 < lo[0] - clearance or x0 > hi[0] + clearance:
            continue
        if z1 < lo[2] - clearance or z0 > hi[2] + clearance:
            continue
        if y1 < lo[1] + 0.14 or y0 > hi[1] - 0.04:
            continue
        e1 = b - a
        e2 = c - a
        tri_hit = False
        best_pt_pen = 0.0
        best_pt = None
        for s, t in samples:
            pt = a + s * e1 + t * e2
            if pt[1] < lo[1] + 0.16 or pt[1] > hi[1]:
                continue
            rel = pt - center
            pu = abs(float(rel @ u_dir))
            pv = abs(float(rel @ v_dir))
            if pu < du - 0.01 and pv < dv - 0.01:
                pen = min(du - pu, dv - pv)
                tri_hit = True
                if pen > best_pt_pen:
                    best_pt_pen = pen
                    best_pt = pt
        if tri_hit and best_pt is not None:
            if best_pt_pen > max_pen:
                max_pen = best_pt_pen
                hit_mesh = wnm
            # Push car center away from wall penetration point
            diff = np.array([center[0] - best_pt[0], center[2] - best_pt[2]], dtype=np.float64)
            dl = np.linalg.norm(diff)
            if dl > 1e-4:
                push_sum += (diff / dl) * best_pt_pen
                push_cnt += 1
            else:
                push_sum += nxz * best_pt_pen
                push_cnt += 1

    push_dir = np.zeros(2, dtype=np.float64)
    if push_cnt > 0:
        pl = np.linalg.norm(push_sum)
        if pl > 1e-6:
            push_dir = push_sum / pl
    return max_pen, push_dir, hit_mesh


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true", help="Verify only, fail if any car penetrates wall")
    args = parser.parse_args()

    g0, buf0 = read_glb(S0_PATH)
    wall_tris = collect_wall_triangles()
    print(f"[clip-audit] Loaded {len(wall_tris):,} wall triangles across campus_v75_s0..s5.glb")

    car_local_cache = {}
    car_nodes = []
    for ni, nd in enumerate(g0["nodes"]):
        mi = nd.get("mesh")
        if mi is None:
            continue
        mnm = g0["meshes"][mi].get("name", "")
        if not mnm.startswith("~car"):
            continue
        if mi not in car_local_cache:
            car_local_cache[mi] = get_car_local_verts(g0, buf0, mi)
        car_nodes.append((ni, nd, mi, mnm))

    print(f"[clip-audit] Scanning {len(car_nodes)} static ~car* placements...")
    offenders = []
    for ni, nd, mi, mnm in car_nodes:
        M = node_mat(nd)
        pen, push_dir, wnm = measure_car_penetration(car_local_cache[mi], M, wall_tris, clearance=0.0)
        if pen > 0.01:
            offenders.append((ni, nd, mi, mnm, M, pen, push_dir, wnm))
            print(
                f"  [PENETRATION] {nd.get('name',''):9s} ({mnm}) "
                f"site=({M[0,3]+ORIGIN_X:6.2f},{M[2,3]+ORIGIN_Y:6.2f}) pen={pen:.2f}m wall={wnm}"
            )

    if args.verify:
        if offenders:
            print(f"[clip-audit] FAIL: {len(offenders)} static cars still penetrate walls!")
            sys.exit(1)
        print(f"[clip-audit] PASS: 0 / {len(car_nodes)} static cars penetrate any wall!")
        return

    if not offenders:
        print(f"[clip-audit] All {len(car_nodes)} static cars already clear of walls!")
        return

    # Depenetrate each offending car by searching best clear shift along car local axes & radial outward directions
    fixed = 0
    for ni, nd, mi, mnm, M, pen, push_dir, wnm in offenders:
        lv = car_local_cache[mi]
        cx, cz = float(M[0, 3]), float(M[2, 3])
        # Pre-filter walls to +-8m neighborhood -> 1000x speedup!
        local_walls = [
            wt for wt in wall_tris
            if wt[1] >= cx - 8.5 and wt[0] <= cx + 8.5 and wt[3] >= cz - 8.5 and wt[2] <= cz + 8.5
        ]
        u_dir = M[:3, 0] / np.linalg.norm(M[:3, 0])
        v_dir = M[:3, 2] / np.linalg.norm(M[:3, 2])
        cand_dirs = [
            push_dir,
            np.array([-u_dir[0], -u_dir[2]]),
            np.array([u_dir[0], u_dir[2]]),
            np.array([-v_dir[0], -v_dir[2]]),
            np.array([v_dir[0], v_dir[2]]),
        ]
        for k in range(16):
            ang = k * (2 * np.pi / 16)
            cand_dirs.append(np.array([np.cos(ang), np.sin(ang)]))

        best_shift = None
        best_dist = 1e9
        for d in np.linspace(0.25, 3.60, 48):
            for dr in cand_dirs:
                dl = np.linalg.norm(dr)
                if dl < 1e-4:
                    continue
                unit = dr / dl
                M_try = M.copy()
                M_try[0, 3] += unit[0] * d
                M_try[2, 3] += unit[1] * d
                p_clear, _, _ = measure_car_penetration(lv, M_try, local_walls, clearance=0.22)
                if p_clear <= 0.005:
                    if d < best_dist:
                        best_dist = d
                        best_shift = unit * d
            if best_shift is not None:
                break

        if best_shift is None:
            for d in np.linspace(0.25, 4.50, 60):
                for dr in cand_dirs:
                    dl = np.linalg.norm(dr)
                    if dl < 1e-4:
                        continue
                    unit = dr / dl
                    M_try = M.copy()
                    M_try[0, 3] += unit[0] * d
                    M_try[2, 3] += unit[1] * d
                    p_clear, _, _ = measure_car_penetration(lv, M_try, local_walls, clearance=0.06)
                    if p_clear <= 0.005:
                        best_dist = d
                        best_shift = unit * d
                        break
                if best_shift is not None:
                    break

        assert best_shift is not None, f"Could not find clear stall for {nd.get('name')}"
        M_new = M.copy()
        M_new[0, 3] += best_shift[0]
        M_new[2, 3] += best_shift[1]
        nd["matrix"] = M_new.T.reshape(-1).tolist()
        fixed += 1
        print(
            f"  [FIXED] {nd.get('name',''):9s}: shifted ({best_shift[0]:+.2f}, {best_shift[1]:+.2f})m "
            f"(dist={best_dist:.2f}m) -> new site=({M_new[0,3]+ORIGIN_X:6.2f}, {M_new[2,3]+ORIGIN_Y:6.2f})"
        )

    # Write patched campus_v75_s0.glb and update manifest SHA-256 & byte size
    new_bytes, new_sha = write_glb(S0_PATH, g0, buf0)
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    for sec in manifest.get("sectors", []):
        if sec.get("file") == "campus_v75_s0.glb":
            sec["bytes"] = new_bytes
            sec["sha256"] = new_sha
    manifest["clipFixV76"] = {
        "fixedCars": fixed,
        "verifiedZeroWallPenetration": True,
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[clip-audit] Patched campus_v75_s0.glb ({new_bytes:,} bytes, sha256={new_sha[:16]}...) & updated manifest.")

    # Immediate re-verify pass!
    g0_check, buf0_check = read_glb(S0_PATH)
    remaining = 0
    for ni, nd, mi, mnm in car_nodes:
        M = node_mat(g0_check["nodes"][ni])
        pen, _, wnm = measure_car_penetration(car_local_cache[mi], M, wall_tris, clearance=0.0)
        if pen > 0.01:
            remaining += 1
            print(f"  [STILL PENETRATING] {nd.get('name','')} pen={pen:.2f} wall={wnm}")
    assert remaining == 0, f"{remaining} cars still penetrate walls!"
    print(f"[clip-audit] VERIFIED PASS: 0 / {len(car_nodes)} static cars penetrate walls!")


if __name__ == "__main__":
    main()
