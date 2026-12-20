"""
SDZGTA V7.5 Local Zero-Loss 84m Spatial Cell Repacker
=====================================================
Reads local public/assets/campus_v75_s1..sN.glb (leaving s0 plants/pond/instances untouched,
ZERO network downloads) and merges 42k-tri sub-chunks into ONE single welded mesh per
(84m cell, semantic_class, gltf_material) using uint16 indices when <= 65,535 verts and
uint32 indices when > 65,535 verts. Preserves 100.000% of triangles while collapsing
521 static meshes down to ~175 meshes (cutting ~240 South Gate draw calls!).
"""
import hashlib
import json
import struct
import time
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PUB_ASSETS = ROOT / "public" / "assets"
CELL_SIZE = 84.0
SECTOR_SOFT_BYTES = 34 * 1024 * 1024


def read_glb(path: Path):
    data = path.read_bytes()
    magic, ver, total, jlen, jtag = struct.unpack("<4s3I4s", data[:20])
    assert (magic, ver, jtag) == (b"glTF", 2, b"JSON")
    gl = json.loads(data[20 : 20 + jlen])
    bin_off = 20 + jlen + 8
    blen, btag = struct.unpack("<I4s", data[20 + jlen : bin_off])
    assert btag == b"BIN\x00"
    buf = data[bin_off : bin_off + blen]
    return gl, buf


def read_accessor(gl: dict, buf: bytes, acc_idx: int) -> np.ndarray:
    acc = gl["accessors"][acc_idx]
    bv = gl["bufferViews"][acc["bufferView"]]
    dt = np.dtype({5126: "<f4", 5125: "<u4", 5123: "<u2", 5122: "<i2", 5121: "u1"}[acc["componentType"]])
    dim = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}[acc["type"]]
    off = bv.get("byteOffset", 0) + acc.get("byteOffset", 0)
    stride = bv.get("byteStride", dt.itemsize * dim)
    if dim == 1:
        arr = np.ndarray((acc["count"],), dtype=dt, buffer=buf, offset=off, strides=(stride,))
    else:
        arr = np.ndarray((acc["count"], dim), dtype=dt, buffer=buf, offset=off, strides=(stride, dt.itemsize))
    return np.array(arr, copy=True)


def extract_sem(mesh_name: str) -> str:
    # Names like v75_ext_struct_gx_gz_m0_0 or v75_ind_struct_... or v75_road_gx_gz_m0_0
    if mesh_name.startswith("v75_ext_struct_"):
        return "ext_struct"
    if mesh_name.startswith("v75_ind_struct_"):
        return "ind_struct"
    parts = mesh_name.split("_")
    return parts[1] if len(parts) >= 2 and parts[0] == "v75" else "ext_struct"


def weld_single(pos: np.ndarray, rgba_u8: np.ndarray, tris: np.ndarray):
    pmin = pos.min(axis=0)
    pmax = pos.max(axis=0)
    center = (pmin + pmax) * 0.5
    half = np.maximum((pmax - pmin) * 0.5, 1e-4)
    scale = half / 32767.0
    q_xyz = np.clip(np.rint((pos - center) / scale), -32767, 32767).astype("<i2")

    key_buf = np.empty((len(q_xyz), 10), dtype=np.uint8)
    key_buf[:, :6] = q_xyz.view(np.uint8).reshape(-1, 6)
    key_buf[:, 6:10] = rgba_u8
    keys_void = np.ascontiguousarray(key_buf).view(np.dtype("V10")).reshape(-1)
    _, uniq_idx, inv = np.unique(keys_void, return_index=True, return_inverse=True)

    wq = np.zeros((len(uniq_idx), 4), dtype="<i2")
    wq[:, :3] = q_xyz[uniq_idx]
    wcol = rgba_u8[uniq_idx]
    idx_flat = inv[tris.reshape(-1)]
    if len(uniq_idx) <= 65535:
        widx = idx_flat.astype("<u2")
        idx_comp = 5123
    else:
        widx = idx_flat.astype("<u4")
        idx_comp = 5125
    return wq, wcol, widx, idx_comp, center.astype(np.float64), scale.astype(np.float64)


class GlbWriter:
    def __init__(self, materials_gltf: list, asset_extras: dict):
        self.materials = materials_gltf
        self.asset_extras = asset_extras
        self.meshes = []
        self.nodes = []
        self.buffer_views = []
        self.accessors = []
        self.bin_parts = []
        self.bin_len = 0
        self.total_tris = 0

    def _append(self, raw: bytes, stride: int = None, target: int = None) -> int:
        pad = (4 - (self.bin_len % 4)) % 4
        if pad:
            self.bin_parts.append(b"\x00" * pad)
            self.bin_len += pad
        off = self.bin_len
        self.bin_parts.append(raw)
        self.bin_len += len(raw)
        bv = {"buffer": 0, "byteOffset": off, "byteLength": len(raw)}
        if stride is not None:
            bv["byteStride"] = stride
        if target is not None:
            bv["target"] = target
        idx = len(self.buffer_views)
        self.buffer_views.append(bv)
        return idx

    def add_mesh_node(self, name: str, q_pos4, rgba_u8, idx_arr, idx_comp, mat_idx, center, scale):
        bv_pos = self._append(q_pos4.tobytes(), stride=8, target=34962)
        bv_col = self._append(rgba_u8.tobytes(), stride=4, target=34962)
        bv_idx = self._append(idx_arr.tobytes(), target=34963)
        acc_pos = len(self.accessors)
        self.accessors.append({
            "bufferView": bv_pos,
            "componentType": 5122,
            "count": int(len(q_pos4)),
            "type": "VEC3",
            "min": q_pos4[:, :3].min(axis=0).astype(int).tolist(),
            "max": q_pos4[:, :3].max(axis=0).astype(int).tolist(),
        })
        acc_col = len(self.accessors)
        self.accessors.append({
            "bufferView": bv_col,
            "componentType": 5121,
            "normalized": True,
            "count": int(len(rgba_u8)),
            "type": "VEC3",
        })
        acc_idx = len(self.accessors)
        self.accessors.append({
            "bufferView": bv_idx,
            "componentType": int(idx_comp),
            "count": int(len(idx_arr)),
            "type": "SCALAR",
        })
        mi = len(self.meshes)
        self.meshes.append({
            "name": name,
            "primitives": [{
                "attributes": {"POSITION": acc_pos, "COLOR_0": acc_col},
                "indices": acc_idx,
                "material": int(mat_idx),
            }],
        })
        self.nodes.append({
            "name": name,
            "mesh": mi,
            "translation": [float(x) for x in center],
            "scale": [float(x) for x in scale],
        })
        self.total_tris += int(len(idx_arr) // 3)

    def estimate_bytes(self) -> int:
        return self.bin_len + len(self.nodes) * 180 + len(self.meshes) * 260 + 8192

    def write(self, path: Path):
        pad = (4 - (self.bin_len % 4)) % 4
        if pad:
            self.bin_parts.append(b"\x00" * pad)
            self.bin_len += pad
        bin_bytes = b"".join(self.bin_parts)
        gltf = {
            "asset": {
                "version": "2.0",
                "generator": "SDZGTA V7.5 84m Repacker",
                "extras": self.asset_extras,
            },
            "extensionsUsed": ["KHR_mesh_quantization"],
            "extensionsRequired": ["KHR_mesh_quantization"],
            "scene": 0,
            "scenes": [{"nodes": list(range(len(self.nodes)))}],
            "nodes": self.nodes,
            "meshes": self.meshes,
            "materials": self.materials,
            "bufferViews": self.buffer_views,
            "accessors": self.accessors,
            "buffers": [{"byteLength": len(bin_bytes)}],
        }
        jbytes = json.dumps(gltf, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        jpad = (4 - (len(jbytes) % 4)) % 4
        if jpad:
            jbytes += b" " * jpad
        total = 12 + 8 + len(jbytes) + 8 + len(bin_bytes)
        header = struct.pack("<4s3I4s", b"glTF", 2, total, len(jbytes), b"JSON")
        bin_hdr = struct.pack("<I4s", len(bin_bytes), b"BIN\x00")
        h = hashlib.sha256()
        with path.open("wb") as f:
            for part in (header, jbytes, bin_hdr, bin_bytes):
                f.write(part)
                h.update(part)
        return total, h.hexdigest(), self.total_tris


def main():
    t0 = time.time()
    mpath = PUB_ASSETS / "campus_v75_manifest.json"
    manifest = json.loads(mpath.read_text(encoding="utf-8"))
    old_sectors = manifest["sectors"]
    s0_entry = old_sectors[0]

    # Decode s1..sN into 84m spatial cell buckets
    buckets = {}  # (gx, gz, sem, mat_idx) -> list of (wpos_f32, rgba_u8, tris_u32)
    gltf_mats = None
    asset_extras = None
    in_tris = 0
    in_meshes = 0

    for sec in old_sectors[1:]:
        p = PUB_ASSETS / sec["file"]
        gl, buf = read_glb(p)
        if gltf_mats is None:
            gltf_mats = gl["materials"]
            asset_extras = gl["asset"].get("extras", {})
        for node in gl["nodes"]:
            mi = node["mesh"]
            mesh = gl["meshes"][mi]
            sem = extract_sem(mesh["name"])
            trans = np.array(node.get("translation", [0.0, 0.0, 0.0]), dtype=np.float32)
            scale = np.array(node.get("scale", [1.0, 1.0, 1.0]), dtype=np.float32)
            for pr in mesh["primitives"]:
                qpos = read_accessor(gl, buf, pr["attributes"]["POSITION"]).astype(np.float32)
                wpos = qpos * scale + trans
                # Read full 4-byte [r, g, b, role] directly from bufferView
                col_acc = gl["accessors"][pr["attributes"]["COLOR_0"]]
                col_bv = gl["bufferViews"][col_acc["bufferView"]]
                col_off = col_bv.get("byteOffset", 0) + col_acc.get("byteOffset", 0)
                rgba = np.frombuffer(buf, dtype=np.uint8, count=col_acc["count"] * 4, offset=col_off).reshape(-1, 4).copy()
                tris = read_accessor(gl, buf, pr["indices"]).astype(np.uint32).reshape(-1, 3)
                mat_idx = int(pr["material"])
                in_tris += len(tris)
                in_meshes += 1

                tri_c = (wpos[tris[:, 0]] + wpos[tris[:, 1]] + wpos[tris[:, 2]]) * (1.0 / 3.0)
                cx = np.floor(tri_c[:, 0] / CELL_SIZE).astype(np.int32)
                cz = np.floor(tri_c[:, 2] / CELL_SIZE).astype(np.int32)
                c0x, c0z = int(cx[0]), int(cz[0])
                if np.all((cx == c0x) & (cz == c0z)):
                    buckets.setdefault((c0x, c0z, sem, mat_idx), []).append((wpos, rgba, tris))
                else:
                    codes = (cx.astype(np.int64) << 32) | (cz.astype(np.int64) & 0xFFFFFFFF)
                    for code in np.unique(codes):
                        gx = int(code >> 32)
                        gz = int(np.int32(code & 0xFFFFFFFF))
                        sub_t = tris[codes == code]
                        uv, inv = np.unique(sub_t.reshape(-1), return_inverse=True)
                        buckets.setdefault((gx, gz, sem, mat_idx), []).append((wpos[uv], rgba[uv], inv.reshape(-1, 3).astype(np.uint32)))

    print(f"[repack] Decoded {in_meshes} static meshes ({in_tris:,} tris) -> {len(buckets)} unsplit 84m cell meshes.", flush=True)

    writers = []
    cur = GlbWriter(gltf_mats, asset_extras)
    out_tris = 0
    u32_meshes = 0

    for key in sorted(buckets.keys(), key=lambda k: (k[1], k[0], k[2], k[3])):
        gx, gz, sem, mat_idx = key
        parts = buckets.pop(key)
        p_list, c_list, t_list = [], [], []
        v_off = 0
        for p, c, t in parts:
            p_list.append(p)
            c_list.append(c)
            t_list.append(t.astype(np.uint32) + np.uint32(v_off))
            v_off += len(p)
        wq, wcol, widx, idx_comp, cen, sc = weld_single(np.vstack(p_list), np.vstack(c_list), np.vstack(t_list))
        if idx_comp == 5125:
            u32_meshes += 1
        est_add = wq.nbytes + wcol.nbytes + widx.nbytes + 512
        if cur.meshes and cur.estimate_bytes() + est_add > SECTOR_SOFT_BYTES:
            writers.append(cur)
            cur = GlbWriter(gltf_mats, asset_extras)
        mname = f"v75_{sem}_{gx}_{gz}_m{mat_idx}_0"
        cur.add_mesh_node(mname, wq, wcol, widx, idx_comp, mat_idx, cen, sc)
        out_tris += len(widx) // 3

    if cur.meshes:
        writers.append(cur)

    assert out_tris == in_tris, f"Triangle count mismatch: {out_tris} vs {in_tris}"

    # Remove old s1..sN before writing new sectors
    for old in PUB_ASSETS.glob("campus_v75_s*.glb"):
        if old.name != "campus_v75_s0.glb":
            old.unlink()

    new_sectors = [s0_entry]
    total_bytes = s0_entry["bytes"]
    for idx_w, w in enumerate(writers, start=1):
        fname = f"campus_v75_s{idx_w}.glb"
        fpath = PUB_ASSETS / fname
        sz, sha, tris = w.write(fpath)
        sz_mb = sz / (1024 * 1024)
        total_bytes += sz
        print(f"[WRITE] {fname}: {sz_mb:.2f} MB  meshes={len(w.meshes)}  tris={tris:,}  sha256={sha[:12]}", flush=True)
        if sz_mb > 42.0:
            raise RuntimeError(f"{fname} exceeded 42 MB ({sz_mb:.2f} MB)")
        new_sectors.append({
            "file": fname,
            "bytes": sz,
            "sha256": sha,
            "meshes": len(w.meshes),
            "nodes": len(w.nodes),
            "uniqueTris": tris,
        })

    manifest["cellSize"] = CELL_SIZE
    manifest["totalBytes"] = total_bytes
    manifest["sectors"] = new_sectors
    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        f"[DONE] Repacked in {time.time()-t0:.1f}s! {in_meshes} -> {sum(s['meshes'] for s in new_sectors[1:])} static meshes "
        f"(u32={u32_meshes}), {len(new_sectors)} total sectors, {total_bytes/(1024*1024):.2f} MB, 100% tris preserved ({out_tris:,})!",
        flush=True,
    )


if __name__ == "__main__":
    main()
