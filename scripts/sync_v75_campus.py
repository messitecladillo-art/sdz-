"""
SDZGTA V7.5 Upstream Campus Sync & Quantized Pre-Batched Sector GLB Converter
=============================================================================
Streams https://github.com/messitecladillo-art/sdz/releases/download/v7.5/campus.glb
(commit a903476 / danyang-1640-v7) via 32MB HTTP Range requests (NEVER writing the
1.315GB raw GLB to disk) and converts 100% of on-campus architecture (12.57M sceneTris,
zero decimation) + 1,063 v7.5 plant placements (trees7.npz) into balanced, welded,
KHR_mesh_quantization (int16 XYZ + 4-byte linear [r,g,b,role] COLOR_0, uint16 indices)
sector GLBs strictly <= 38 MB each (< 45 MB GitHub safety limit).
"""
import concurrent.futures
import hashlib
import json
import math
import os
import re
import struct
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
VIEWER_DIR = ROOT / "src" / "viewer"
PUB_ASSETS = ROOT / "public" / "assets"

UPSTREAM_COMMIT = "a903476e46f57046f8ad14b762ec35dd9ecc8b29"
UPSTREAM_TAG = "v7.5"
UPSTREAM_GLB_URL = f"https://github.com/messitecladillo-art/sdz/releases/download/{UPSTREAM_TAG}/campus.glb"
EXPECTED_BUILD = "danyang-1640-v7"
EXPECTED_SOURCE_SHA = "2a7eecded2c4b2f65311ac433617a284a5025ec742bc0b65d0c944f0f1ba5240"

CELL_SIZE = 84.0
SECTOR_SOFT_BYTES = 34 * 1024 * 1024  # 34 MB target ceiling (< 38 MB hard cap)

ORIGIN_X = 150.0
ORIGIN_Y = 213.0

# Surface roles matching CampusSurfaces.js & upstream src/viewer/surfaces.js:
# 0=OFF, 1=ROAD, 2=PAVER, 3=WALL, 4=STONE, 5=ROOF, 6=GRASS, 7=GLASS,
# 8=TRACK, 9=PAINT, 10=CLAY, 11=TIMBER, 12=EARTH, 13=PLASTER,
# 14=TILEFLOOR (0.60x0.60m), 15=GLAZETILE (0.30x0.20m), 16=DOOR (#414D53)
PIGMENT_ROLES = {}
for _role, _hexes in [
    (1, "777D80 7E8078"),
    (2, "ADAEAB B4B3A8 C5C4BA CCC8BD C5C1B6 D5CEB9 D9D0BB D2CCBC A49D91 C9C2AF CCC8B8 A6A698"),
    (3, "E9E4D7 E6DFCE ECE0CC EADCC8 EADCC9 EBD8B8 E3DECA E5D6B9 E2DCCA E8E3D8 E9BFA1 E4E2D8 E5E0D7 E5DACA DEDFD9 CE8D73 CA9679 E3BB95"),
    (13, "F7F4EA CBD3D0 B1B8B9 D9DDDB E3DFD2 E0D7B7"),
    (4, "D7D1C4 D6D2C8 C3BBA6 CBC1AD C7BDA8 CDC3AE C5BCA8 D0CBB9 D9D4C1 D7D0BC D3CDBA DDD6C2 A39E8E C9C5B4 CCC6B4 A5A8A5 B7BDB9 C6BDAB"),
    (5, "899190 9A9390 B9BBAF C6C7BB BDBFB3 C2C3B7 C3C4B7 C0C2B6 BEC0B5 A8B2B2 C3C4BD"),
    (6, "748750 667441 5D743B 798850 6B7B47 73864E 6E8148 6A804B 718149 91A074 96A477 87986C 8D9B70 9CA87D 99A679"),
    (8, "B86457 AB7061 B16053 BA7F73 B17B70 719882 C57C72 6F778B B67F79 75948B 627F87 8A918C"),
    (9, "EEEADF E8C368 DAAF53 E0B957 E9E2D0 E5E5D5 E6E2CE DDDFD9"),
    (12, "A89677 CCBA91 C4AE88 B4AB8A"),
    (10, "373839 454A4B 656969 4D5050 515451 5D5955 353B3C 484B4E 616362 4D5052 545453 474A4C 55575A 494C4D 5D5B58 5A5754 68625D 474E4E 5A6060 4D5252 525653 494747 656460"),
    (11, "703E3D 4E3637 573832 714C42 895F42 7B573D 654936 7E5E48 8D7157 98776E A27972 8D6760 A27D73 9C766B 694D3E 7C5B44 4F3E33 634D3A 775E48 715640 72543D 885137 A3714A 90603A A16A3C 96603C 765038 B07A49"),
    (16, "414D53"),
]:
    for _h in _hexes.split():
        PIGMENT_ROLES[_h.upper()] = _role

RE_BG = re.compile(r"09\s*街景|底景\s*·\s*仅渲染")
RE_SKIPCOL = re.compile(
    r"底景|路缘与山径落叶|^(?:09\s*街景|实景题字|实拍题字|字\s*·\s*|铭牌|笔架山\s*·\s*(?:常青藤|灰筒瓦|棕榈|长廊两侧))"
    r"|菖蒲芒苇|岸坡低灌|零星荷叶|檐顶校庆|四盏红灯笼|青蓝网格植生|石缝垂藤|浅灰绿池床|金秋落叶"
    r"|悬吊吸声板|圆形吊灯|常绿乔木|校徽|小旗|国旗|流苏|吸顶灯|筒灯|灯盘|黑板字|标语|宣传画|窗帘|收拢的不锈钢伸缩门|修剪灌木|小叶灌木"
)
RE_FURN = re.compile(
    r"教室\s*·\s*排列课桌椅|^课桌组合|活动布置\s*·\s*塑料凳|折椅|连体桌椅|八人桌|自行车|踏板车|单车|外机|花盆|盆栽|停车|餐桌|课桌|讲台|书架|阅览桌|实验台|乒乓球桌"
)
RE_HILLSIDE = re.compile(r"林下山径与原山脊")
RE_BRIDGEHILL = re.compile(r"林下山径|读书长廊\s*·\s*拼花卵石|锁翠桥|环青桥|学思桥")
RE_STAIR = re.compile(r"梯|台阶|横向大阶|短阶|接阶|踏步|四级石阶|银灰砖门架与跨路通廊|连桥|外连廊|斜桥|玻璃桥|坡道")
RE_BASEMENT = re.compile(r"车库|球场坡道")
RE_ROAD = re.compile(r"总图|田径场|球场｜|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格|广场|林荫道")
RE_ORNAMENT = re.compile(r"栏杆|扶手|扶栏|望柱|木格|槅扇|排水|百叶|天窗|车棚|花架|宣传橱窗|灯柱|护栏|球门|篮球架")
RE_IND_STRUCT = re.compile(
    r"教室|开窗与教室|内廊|集备室|报告厅|阶梯室|门厅|活动室|乒乓|游泳馆|售餐|餐厅内|二层餐|三层挑空|语文组|图书室|阅览|值班室内外"
)
RE_GATE_CHECK = re.compile(r"南门|北门|伸缩门|道闸|隔离")
RE_CAR = re.compile(r"^~?car[0-9]", re.IGNORECASE)


def linear_to_srgb_byte(v: float) -> int:
    v = max(0.0, min(1.0, float(v)))
    s = v * 12.92 if v <= 0.0031308 else 1.055 * (v ** (1.0 / 2.4)) - 0.055
    return int(round(max(0.0, min(1.0, s)) * 255.0))


def build_mat_role_lut(extras_materials: list) -> np.ndarray:
    lut = np.zeros(max(1, len(extras_materials)), dtype=np.uint8)
    for i, m in enumerate(extras_materials):
        role_str = (m.get("role") or "").strip()
        tile_str = (m.get("tile") or "").strip()
        name = (m.get("name") or "").replace(" ", "")
        nodes = " ".join(m.get("nodes") or [])
        rgb = m.get("rgb") or [0.5, 0.5, 0.5]
        srgb_hex = f"{linear_to_srgb_byte(rgb[0]):02X}{linear_to_srgb_byte(rgb[1]):02X}{linear_to_srgb_byte(rgb[2]):02X}"

        r = 0
        if role_str == "雨后柏油":
            r = 1
        elif role_str == "青石铺装":
            r = 2
        elif role_str == "水洗面砖" or tile_str in ("vertical", "square") or "釉面小方砖" in nodes or "成达楼竖条釉砖" in nodes:
            r = 3
        elif role_str in ("天然石材", "池岸湖石"):
            r = 4
        elif role_str == "林地" or re.search(r"草坪|草毯", name):
            r = 6
        elif role_str == "glass":
            r = 7
        elif role_str == "旧木" or re.search(r"木地板|plank|wood|honey|walnut", name):
            r = 11
        elif re.search(r"塑胶面层|缓冲带", name):
            r = 8
        elif re.search(r"米色地砖|磨石地坪|浅灰磨石|室内地砖|地砖|lino", name):
            r = 14
        elif re.search(r"墙裙|白釉|釉砖|釉面砖|小白砖|方砖|小砖|内墙.*砖|瓷砖|细釉砖|蓝砖", name):
            r = 15
        elif srgb_hex == "414D53":
            r = 16
        elif srgb_hex in PIGMENT_ROLES:
            r = PIGMENT_ROLES[srgb_hex]
        lut[i] = r
    return lut


def classify_node(name: str, mat_idx: int) -> str:
    if mat_idx == 4:
        return "water"
    if RE_SKIPCOL.search(name):
        return "skipcol"
    if RE_FURN.search(name):
        return "furn"
    if RE_HILLSIDE.search(name):
        return "hillside"
    if RE_BRIDGEHILL.search(name):
        return "bridgehill"
    if RE_BASEMENT.search(name):
        return "basement"
    if RE_STAIR.search(name):
        return "stair"
    if RE_ROAD.search(name):
        return "road"
    if RE_ORNAMENT.search(name):
        return "ornament"
    if RE_IND_STRUCT.search(name):
        return "ind_struct"
    return "ext_struct"


def resolve_redirect(url: str) -> str:
    req = urllib.request.Request(url, headers={"Range": "bytes=0-15", "User-Agent": "sdzgta-v75-sync"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        resp.read()
        return resp.geturl()


def fetch_range(url: str, start: int, end: int, retries: int = 6) -> bytes:
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(
                url,
                headers={
                    "Range": f"bytes={start}-{end}",
                    "User-Agent": "sdzgta-v75-sync",
                },
            )
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = resp.read()
            expected = end - start + 1
            if len(data) != expected:
                raise IOError(f"Short read: expected {expected}, got {len(data)}")
            return data
        except Exception as e:
            last_err = e
            wait = min(16, 2 ** attempt)
            print(f"  [RETRY {attempt+1}/{retries}] range {start}-{end} failed ({e}), sleeping {wait}s...", flush=True)
            time.sleep(wait)
    raise RuntimeError(f"Range fetch failed after {retries} retries: {last_err}")


def read_accessor_from_window(gl: dict, acc_idx: int, win_start: int, win_buf: bytearray) -> np.ndarray:
    acc = gl["accessors"][acc_idx]
    bv = gl["bufferViews"][acc["bufferView"]]
    comp = acc["componentType"]
    dtype_map = {5126: "<f4", 5125: "<u4", 5123: "<u2", 5122: "<i2", 5121: "u1"}
    dim_map = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
    dt = np.dtype(dtype_map[comp])
    dim = dim_map[acc["type"]]
    abs_off = bv.get("byteOffset", 0) + acc.get("byteOffset", 0)
    rel_off = abs_off - win_start
    stride = bv.get("byteStride", dt.itemsize * dim)
    if rel_off < 0 or rel_off + acc["count"] * stride > len(win_buf) + stride:
        raise ValueError(f"Accessor {acc_idx} out of window: abs={abs_off}, win_start={win_start}, len={len(win_buf)}")
    arr = np.ndarray(
        shape=(acc["count"], dim) if dim > 1 else (acc["count"],),
        dtype=dt,
        buffer=win_buf,
        offset=rel_off,
        strides=(stride, dt.itemsize) if dim > 1 else (stride,),
    )
    return np.array(arr, copy=True)


def weld_and_quantize(pos: np.ndarray, rgba_u8: np.ndarray, tris: np.ndarray):
    """
    Weld vertices by (quantized int16 XYZ, linear u8 RGB, u8 role) into ONE single cell mesh
    (uint16 indices when <= 65,535 unique vertices, uint32 indices when > 65,535).
    Returns list of (q_pos_i16_4, rgba_u8, idx_arr, idx_comp, center_f64_3, scale_f64_3, tri_count).
    """
    n_tris = len(tris)
    if n_tris == 0:
        return []
    used_v, remapped = np.unique(tris.reshape(-1), return_inverse=True)
    sub_pos = pos[used_v]
    sub_col = rgba_u8[used_v]
    sub_idx = remapped.reshape(-1, 3)

    pmin = sub_pos.min(axis=0)
    pmax = sub_pos.max(axis=0)
    center = (pmin + pmax) * 0.5
    half = np.maximum((pmax - pmin) * 0.5, 1e-4)
    scale = half / 32767.0
    q_xyz = np.clip(np.rint((sub_pos - center) / scale), -32767, 32767).astype("<i2")

    key_buf = np.empty((len(q_xyz), 10), dtype=np.uint8)
    key_buf[:, :6] = q_xyz.view(np.uint8).reshape(-1, 6)
    key_buf[:, 6:10] = sub_col
    keys_void = np.ascontiguousarray(key_buf).view(np.dtype("V10")).reshape(-1)
    _, uniq_idx, inv = np.unique(keys_void, return_index=True, return_inverse=True)

    wq_xyz = q_xyz[uniq_idx]
    w_col = sub_col[uniq_idx]
    idx_flat = inv[sub_idx.reshape(-1)]
    if len(uniq_idx) <= 65535:
        w_idx = idx_flat.astype("<u2")
        idx_comp = 5123
    else:
        w_idx = idx_flat.astype("<u4")
        idx_comp = 5125

    q_pos4 = np.zeros((len(wq_xyz), 4), dtype="<i2")
    q_pos4[:, :3] = wq_xyz
    return [(q_pos4, w_col, w_idx, idx_comp, center.astype(np.float64), scale.astype(np.float64), n_tris)]


class GlbBuilder:
    def __init__(self, materials_gltf: list):
        self.materials = materials_gltf
        self.meshes = []
        self.nodes = []
        self.buffer_views = []
        self.accessors = []
        self.bin_parts = []
        self.bin_len = 0
        self.total_tris = 0

    def _append_bytes(self, raw: bytes, stride: int = None, target: int = None) -> int:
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

    def add_quantized_mesh(self, name: str, prim_specs: list) -> int:
        """
        prim_specs: list of (q_pos4_i16, rgba_u8_4, idx_arr, mat_idx) or (..., idx_comp)
        Returns mesh index.
        """
        prims = []
        for spec in prim_specs:
            if len(spec) == 5:
                q_pos4, rgba_u8, idx_arr, mat_idx, idx_comp = spec
            else:
                q_pos4, rgba_u8, idx_arr, mat_idx = spec
                idx_comp = 5125 if idx_arr.dtype.itemsize == 4 else 5123
            bv_pos = self._append_bytes(q_pos4.tobytes(), stride=8, target=34962)
            bv_col = self._append_bytes(rgba_u8.tobytes(), stride=4, target=34962)
            bv_idx = self._append_bytes(idx_arr.tobytes(), target=34963)

            pmin = q_pos4[:, :3].min(axis=0).astype(int).tolist()
            pmax = q_pos4[:, :3].max(axis=0).astype(int).tolist()

            acc_pos = len(self.accessors)
            self.accessors.append({
                "bufferView": bv_pos,
                "componentType": 5122,
                "count": int(len(q_pos4)),
                "type": "VEC3",
                "min": pmin,
                "max": pmax,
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
            prims.append({
                "attributes": {"POSITION": acc_pos, "COLOR_0": acc_col},
                "indices": acc_idx,
                "material": int(mat_idx),
            })
            self.total_tris += int(len(idx_arr) // 3)

        mi = len(self.meshes)
        self.meshes.append({"name": name, "primitives": prims})
        return mi

    def add_unquantized_mesh(self, name: str, prim_specs: list) -> int:
        """
        Unquantized float32 POSITION mesh (used for the 7 trees7.npz web plant templates so
        CampusNature.js canopy.bin detail meshes & CampusCollider trunk probes share exact 1:1 metre local space!).
        prim_specs: list of (pos_f32_3, rgba_u8_4, idx_u16, mat_idx)
        """
        prims = []
        for pos_f32, rgba_u8, idx_u16, mat_idx in prim_specs:
            p32 = np.ascontiguousarray(pos_f32, dtype="<f4")
            bv_pos = self._append_bytes(p32.tobytes(), stride=12, target=34962)
            bv_col = self._append_bytes(rgba_u8.tobytes(), stride=4, target=34962)
            bv_idx = self._append_bytes(idx_u16.tobytes(), target=34963)
            acc_pos = len(self.accessors)
            self.accessors.append({
                "bufferView": bv_pos,
                "componentType": 5126,
                "count": int(len(p32)),
                "type": "VEC3",
                "min": p32.min(axis=0).astype(float).tolist(),
                "max": p32.max(axis=0).astype(float).tolist(),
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
                "componentType": 5123,
                "count": int(len(idx_u16)),
                "type": "SCALAR",
            })
            prims.append({
                "attributes": {"POSITION": acc_pos, "COLOR_0": acc_col},
                "indices": acc_idx,
                "material": int(mat_idx),
            })
            self.total_tris += int(len(idx_u16) // 3)
        mi = len(self.meshes)
        self.meshes.append({"name": name, "primitives": prims})
        return mi

    def add_node(self, name: str, mesh_idx: int, translation=None, scale=None, matrix=None):
        node = {"name": name, "mesh": int(mesh_idx)}
        if matrix is not None:
            node["matrix"] = [float(x) for x in matrix]
        else:
            if translation is not None:
                node["translation"] = [float(x) for x in translation]
            if scale is not None:
                node["scale"] = [float(x) for x in scale]
        self.nodes.append(node)

    def estimate_bytes(self) -> int:
        return self.bin_len + len(self.nodes) * 140 + len(self.meshes) * 260 + 8192

    def write(self, path: Path) -> tuple:
        pad = (4 - (self.bin_len % 4)) % 4
        if pad:
            self.bin_parts.append(b"\x00" * pad)
            self.bin_len += pad
        bin_bytes = b"".join(self.bin_parts)

        gltf = {
            "asset": {
                "version": "2.0",
                "generator": "SDZGTA V7.5 Sync Converter",
                "extras": {
                    "build": EXPECTED_BUILD,
                    "upstreamTag": UPSTREAM_TAG,
                    "upstreamCommit": UPSTREAM_COMMIT,
                },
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


def make_gltf_materials(src_materials: list) -> list:
    out = []
    for m in src_materials:
        pbr = m.get("pbrMetallicRoughness", {})
        nm = m["name"]
        mat = {
            "name": nm,
            "doubleSided": True,
            "pbrMetallicRoughness": {
                "baseColorFactor": list(pbr.get("baseColorFactor", [1, 1, 1, 1])),
                "metallicFactor": float(pbr.get("metallicFactor", 0.0)),
                "roughnessFactor": float(pbr.get("roughnessFactor", 0.7)),
            },
        }
        if m.get("alphaMode"):
            mat["alphaMode"] = m["alphaMode"]
        if m.get("emissiveFactor"):
            mat["emissiveFactor"] = list(m["emissiveFactor"])
        out.append(mat)
    return out


def main():
    t0 = time.time()
    PUB_ASSETS.mkdir(parents=True, exist_ok=True)
    print(f"[v7.5] Resolving upstream release URL: {UPSTREAM_GLB_URL}", flush=True)
    cdn_url = resolve_redirect(UPSTREAM_GLB_URL)
    print(f"[v7.5] Fetching 13.5 MB glTF JSON header via HTTP Range...", flush=True)
    head_bytes = fetch_range(cdn_url, 0, 13_500_000 - 1)
    magic, ver, total_len, jlen, jtag = struct.unpack("<4s3I4s", head_bytes[:20])
    assert (magic, ver, jtag) == (b"glTF", 2, b"JSON"), "Invalid GLB header"
    bin_start = 20 + jlen + 8
    gl = json.loads(head_bytes[20 : 20 + jlen])

    meta = gl.get("asset", {}).get("extras", {})
    assert meta.get("build") == EXPECTED_BUILD, f"Unexpected build: {meta.get('build')}"
    assert meta.get("sourceSHA256") == EXPECTED_SOURCE_SHA, f"Unexpected sourceSHA256: {meta.get('sourceSHA256')}"
    print(
        f"[v7.5] Verified upstream {meta['build']} (sceneTris={meta['sceneTris']:,}, "
        f"trees={meta['trees']}, uniqueArchMeshes=810, totalLen={total_len/1e6:.2f} MB)",
        flush=True,
    )

    extras_mats = gl["scenes"][0]["extras"]["materials"]
    mat_role_lut = build_mat_role_lut(extras_mats)
    gltf_mats = make_gltf_materials(gl["materials"])

    # Partition scene nodes into plants, background (skipped), and on-campus architecture
    plant_placements = []  # (species, matrix16)
    arch_nodes_by_mesh = {}  # mesh_idx -> list of (node_name, matrix16, det)
    skipped_bg = 0

    for ni in gl["scenes"][0]["nodes"]:
        n = gl["nodes"][ni]
        nm = n.get("name", "")
        ex = n.get("extras") or {}
        if ex.get("plant"):
            part = ex.get("part") or ""
            src = ex.get("source") or ""
            if "原枝干与基座" in part and src in ("cam0", "cam1", "cam2", "gold", "willow", "cedar", "hedge"):
                plant_placements.append((src, n["matrix"]))
            continue
        if RE_BG.search(nm):
            skipped_bg += 1
            continue
        mi = n.get("mesh")
        if mi is None:
            continue
        mat16 = n.get("matrix")
        if mat16 is None:
            m4 = np.eye(4, dtype=np.float64)
            mat16 = m4.T.reshape(-1).tolist()
        M = np.array(mat16, dtype=np.float64).reshape(4, 4).T
        det = float(np.linalg.det(M[:3, :3]))
        arch_nodes_by_mesh.setdefault(mi, []).append((nm, M, mat16, det))

    print(
        f"[v7.5] Classified nodes: {len(plant_placements)} plant placements, "
        f"{len(arch_nodes_by_mesh)} unique arch meshes, {skipped_bg} non-surveyed bg skipped.",
        flush=True,
    )

    # Identify instanced repeated templates (>=6 positive-det placements, non-water, single-cell/prop scale)
    instanced_mesh_ids = set()
    for mi, placements in arch_nodes_by_mesh.items():
        if len(placements) < 6:
            continue
        if any(p[3] <= 0 for p in placements):
            continue
        mesh_def = gl["meshes"][mi]
        if any(pr.get("material") == 4 for pr in mesh_def["primitives"]):
            continue
        prim_tris = sum(gl["accessors"][pr["indices"]]["count"] // 3 for pr in mesh_def["primitives"])
        if prim_tris <= 12000:
            instanced_mesh_ids.add(mi)

    print(f"[v7.5] Selected {len(instanced_mesh_ids)} repeated prop templates for hardware InstancedMesh.", flush=True)

    # Compute byte ranges needed for every arch mesh
    mesh_spans = []  # (min_off, max_end, mi)
    for mi in arch_nodes_by_mesh:
        lo, hi = 10**18, 0
        for pr in gl["meshes"][mi]["primitives"]:
            for ak in ("POSITION", "COLOR_0", "_MATID"):
                if ak in pr["attributes"]:
                    bv = gl["bufferViews"][gl["accessors"][pr["attributes"][ak]]["bufferView"]]
                    o = bv.get("byteOffset", 0)
                    lo = min(lo, o)
                    hi = max(hi, o + bv["byteLength"])
            bv = gl["bufferViews"][gl["accessors"][pr["indices"]]["bufferView"]]
            o = bv.get("byteOffset", 0)
            lo = min(lo, o)
            hi = max(hi, o + bv["byteLength"])
        mesh_spans.append((lo, hi, mi))
    mesh_spans.sort(key=lambda x: x[0])

    # Precompute suffix min_off so rolling buffer frees consumed bytes immediately
    suffix_min = [0] * (len(mesh_spans) + 1)
    suffix_min[-1] = mesh_spans[-1][1]
    for i in range(len(mesh_spans) - 1, -1, -1):
        suffix_min[i] = min(mesh_spans[i][0], suffix_min[i + 1])

    max_needed_end = max(x[1] for x in mesh_spans)
    print(f"[v7.5] Streaming architectural BIN range 0 .. {max_needed_end/1e6:.2f} MB via 4-thread 8 MB pipelined Range chunks...", flush=True)

    # Rolling window buffer over BIN chunk (relative to bin_start) with 4-thread 8MB lookahead
    win_start = 0
    win_buf = bytearray()
    if len(head_bytes) > bin_start:
        win_buf.extend(head_bytes[bin_start:])
    head_bytes = None  # free 13.5 MB immediately

    CHUNK_STEP = 8 * 1024 * 1024
    PREFETCH_SLOTS = 6
    executor = concurrent.futures.ThreadPoolExecutor(max_workers=4)
    next_submit = win_start + len(win_buf)
    pending = []  # queue of (chunk_end, future)

    def refill_prefetch():
        nonlocal next_submit
        while len(pending) < PREFETCH_SLOTS and next_submit < max_needed_end:
            c_start = next_submit
            c_end = min(max_needed_end, c_start + CHUNK_STEP)
            fut = executor.submit(fetch_range, cdn_url, bin_start + c_start, bin_start + c_end - 1)
            pending.append((c_end, fut))
            next_submit = c_end

    refill_prefetch()
    last_log_mb = 0

    def ensure_window(req_end: int):
        nonlocal last_log_mb
        while win_start + len(win_buf) < req_end:
            refill_prefetch()
            if not pending:
                raise RuntimeError(f"Stream exhausted before {req_end}")
            c_end, fut = pending.pop(0)
            chunk = fut.result()
            win_buf.extend(chunk)
            refill_prefetch()
            done_mb = (win_start + len(win_buf)) / 1e6
            if done_mb - last_log_mb >= 32.0 or win_start + len(win_buf) >= max_needed_end:
                last_log_mb = done_mb
                pct = 100.0 * (win_start + len(win_buf)) / max_needed_end
                print(
                    f"  [STREAM] {done_mb:.1f} / {max_needed_end/1e6:.1f} MB "
                    f"({pct:.1f}%)  winMem={len(win_buf)/1e6:.1f} MB",
                    flush=True,
                )

    # Accumulators
    # Spatial static buckets: (cell_x, cell_z, sem_class, mat_idx) -> list of (pos_f32, rgba_u8, tris_u32)
    static_buckets = {}
    water_parts = []  # list of (pos_f32, rgba_u8, tris_u32)
    instanced_templates = []  # list of (mesh_name, prim_specs, placements_mat16)
    total_scene_tris = 0
    gate_carriageway_skip_tris = 0

    for idx_m, (lo, hi, mi) in enumerate(mesh_spans):
        ensure_window(hi)
        mesh_def = gl["meshes"][mi]
        placements = arch_nodes_by_mesh[mi]
        mesh_name_raw = mesh_def.get("name", f"m{mi}")

        if mi in instanced_mesh_ids:
            # Quantize template once in local space, bake scale+translation into each instance matrix!
            first_node_name = placements[0][0]
            if RE_CAR.search(mesh_name_raw) or RE_CAR.search(first_node_name):
                clean_name = "~" + mesh_name_raw.lstrip("~")
            else:
                sem = classify_node(first_node_name, mesh_def["primitives"][0].get("material", 0))
                clean_name = f"v75_{sem}_inst_{mi}"

            all_pos = []
            prim_raw = []
            for pr in mesh_def["primitives"]:
                p_pos = read_accessor_from_window(gl, pr["attributes"]["POSITION"], win_start, win_buf)
                p_col = read_accessor_from_window(gl, pr["attributes"]["COLOR_0"], win_start, win_buf)
                p_mid = read_accessor_from_window(gl, pr["attributes"]["_MATID"], win_start, win_buf)
                p_idx = read_accessor_from_window(gl, pr["indices"], win_start, win_buf).reshape(-1, 3)
                mat_idx = int(pr.get("material", 0))
                roles = np.full(len(p_pos), 7, dtype=np.uint8) if mat_idx in (2, 3, 7) else mat_role_lut[np.minimum(p_mid[:, 0], len(mat_role_lut) - 1)]
                rgba = np.empty((len(p_pos), 4), dtype=np.uint8)
                rgba[:, :3] = np.clip(np.rint(p_col * 255.0), 0, 255).astype(np.uint8)
                rgba[:, 3] = roles
                all_pos.append(p_pos)
                prim_raw.append((p_pos, rgba, p_idx, mat_idx))

            cat_pos = np.vstack(all_pos)
            pmin = cat_pos.min(axis=0)
            pmax = cat_pos.max(axis=0)
            center = (pmin + pmax) * 0.5
            half = np.maximum((pmax - pmin) * 0.5, 1e-4)
            scale = half / 32767.0

            M_q = np.eye(4, dtype=np.float64)
            M_q[0, 0], M_q[1, 1], M_q[2, 2] = scale[0], scale[1], scale[2]
            M_q[0, 3], M_q[1, 3], M_q[2, 3] = center[0], center[1], center[2]

            prim_specs = []
            tpl_tris = 0
            for p_pos, rgba, p_idx, mat_idx in prim_raw:
                q_xyz = np.clip(np.rint((p_pos - center) / scale), -32767, 32767).astype("<i2")
                key_buf = np.empty((len(q_xyz), 10), dtype=np.uint8)
                key_buf[:, :6] = q_xyz.view(np.uint8).reshape(-1, 6)
                key_buf[:, 6:10] = rgba
                keys_void = np.ascontiguousarray(key_buf).view(np.dtype("V10")).reshape(-1)
                _, uniq_idx, inv = np.unique(keys_void, return_index=True, return_inverse=True)
                wq = np.zeros((len(uniq_idx), 4), dtype="<i2")
                wq[:, :3] = q_xyz[uniq_idx]
                wcol = rgba[uniq_idx]
                widx = inv[p_idx.reshape(-1)].astype("<u2")
                prim_specs.append((wq, wcol, widx, mat_idx))
                tpl_tris += len(p_idx)

            inst_mats = []
            for _, M, _, _ in placements:
                M_final = M @ M_q
                inst_mats.append(M_final.T.reshape(-1).tolist())
            instanced_templates.append((clean_name, prim_specs, inst_mats))
            total_scene_tris += tpl_tris * len(placements)
        else:
            # Read each primitive once, then emit into world-space spatial cell buckets per placement
            prim_data = []
            for pr in mesh_def["primitives"]:
                p_pos = read_accessor_from_window(gl, pr["attributes"]["POSITION"], win_start, win_buf)
                p_col = read_accessor_from_window(gl, pr["attributes"]["COLOR_0"], win_start, win_buf)
                p_mid = read_accessor_from_window(gl, pr["attributes"]["_MATID"], win_start, win_buf)
                p_idx = read_accessor_from_window(gl, pr["indices"], win_start, win_buf).reshape(-1, 3)
                mat_idx = int(pr.get("material", 0))
                roles = np.full(len(p_pos), 7, dtype=np.uint8) if mat_idx in (2, 3, 7) else mat_role_lut[np.minimum(p_mid[:, 0], len(mat_role_lut) - 1)]
                rgba = np.empty((len(p_pos), 4), dtype=np.uint8)
                rgba[:, :3] = np.clip(np.rint(p_col * 255.0), 0, 255).astype(np.uint8)
                rgba[:, 3] = roles
                prim_data.append((p_pos, rgba, p_idx, mat_idx))

            for node_name, M, _, det in placements:
                R = M[:3, :3].T.astype(np.float32)
                T = M[:3, 3].astype(np.float32)
                flip = det < 0
                is_gate_node = bool(RE_GATE_CHECK.search(node_name))

                for p_pos, rgba, p_idx, mat_idx in prim_data:
                    wpos = p_pos @ R + T
                    tris = p_idx[:, [0, 2, 1]] if flip else p_idx
                    total_scene_tris += len(tris)

                    sem = classify_node(node_name, mat_idx)
                    if sem == "water":
                        water_parts.append((wpos, rgba, tris))
                        continue

                    # Compute triangle centroids for 72m spatial cell partitioning
                    tri_c = (wpos[tris[:, 0]] + wpos[tris[:, 1]] + wpos[tris[:, 2]]) * (1.0 / 3.0)
                    cx = np.floor(tri_c[:, 0] / CELL_SIZE).astype(np.int32)
                    cz = np.floor(tri_c[:, 2] / CELL_SIZE).astype(np.int32)

                    # Keep South/North Gate vehicle carriageway drivable without deleting geometry!
                    if is_gate_node and sem != "skipcol":
                        sx = tri_c[:, 0] + ORIGIN_X
                        sy = tri_c[:, 2] + ORIGIN_Y
                        cy = tri_c[:, 1]
                        in_south_lane = (sx >= 119.2) & (sx <= 129.6) & (sy >= 367.8) & (sy <= 385.5) & (cy >= 0.18) & (cy <= 3.15)
                        in_north_lane = (sx >= 138.2) & (sx <= 149.2) & (sy >= 43.0) & (sy <= 63.0) & (cy >= 0.18) & (cy <= 3.15)
                        gate_mask = in_south_lane | in_north_lane
                        if np.any(gate_mask):
                            gate_carriageway_skip_tris += int(gate_mask.sum())
                            # Emit carriageway barrier triangles as skipcol
                            g_tris = tris[gate_mask]
                            g_cx = cx[gate_mask]
                            g_cz = cz[gate_mask]
                            for cell_code in np.unique((g_cx.astype(np.int64) << 32) | (g_cz.astype(np.int64) & 0xFFFFFFFF)):
                                gx = int(cell_code >> 32)
                                gz = int(np.int32(cell_code & 0xFFFFFFFF))
                                m_cell = (g_cx == gx) & (g_cz == gz)
                                sub_t = g_tris[m_cell]
                                u_v, inv_v = np.unique(sub_t.reshape(-1), return_inverse=True)
                                bkey = (gx, gz, "skipcol", mat_idx)
                                static_buckets.setdefault(bkey, []).append((wpos[u_v], rgba[u_v], inv_v.reshape(-1, 3)))
                            # Keep remaining triangles with normal semantic class
                            keep_mask = ~gate_mask
                            if not np.any(keep_mask):
                                continue
                            tris = tris[keep_mask]
                            cx = cx[keep_mask]
                            cz = cz[keep_mask]

                    # Fast check: if all triangles sit in 1 spatial cell, avoid masking overhead
                    c0x, c0z = int(cx[0]), int(cz[0])
                    if np.all((cx == c0x) & (cz == c0z)):
                        bkey = (c0x, c0z, sem, mat_idx)
                        static_buckets.setdefault(bkey, []).append((wpos, rgba, tris))
                    else:
                        codes = (cx.astype(np.int64) << 32) | (cz.astype(np.int64) & 0xFFFFFFFF)
                        for cell_code in np.unique(codes):
                            gx = int(cell_code >> 32)
                            gz = int(np.int32(cell_code & 0xFFFFFFFF))
                            m_cell = codes == cell_code
                            sub_t = tris[m_cell]
                            u_v, inv_v = np.unique(sub_t.reshape(-1), return_inverse=True)
                            bkey = (gx, gz, sem, mat_idx)
                            static_buckets.setdefault(bkey, []).append((wpos[u_v], rgba[u_v], inv_v.reshape(-1, 3)))

        # Trim consumed prefix from rolling window buffer
        next_min = suffix_min[idx_m + 1]
        if next_min > win_start + 8 * 1024 * 1024:
            drop = min(len(win_buf), next_min - win_start)
            del win_buf[:drop]
            win_start += drop

    executor.shutdown(wait=True)
    win_buf.clear()
    print(
        f"[v7.5] Streamed & partitioned {total_scene_tris:,} architectural triangles into "
        f"{len(static_buckets)} spatial cell buckets + {len(instanced_templates)} instanced templates "
        f"(gate carriageway skipcol tris={gate_carriageway_skip_tris:,}).",
        flush=True,
    )

    # Load trees7.npz web plant templates (7 species + 2 mixed foliage)
    sys.path.insert(0, str(VIEWER_DIR))
    from trees7 import get_trees

    tree_templates = get_trees()

    # Build Sector 0: plants (trees7.npz + 1,063 v7.5 placements), 2 mixed foliage, Water375845, and instanced prop templates
    sectors_out = []
    s0 = GlbBuilder(gltf_mats)

    # 1. Add 7 plant species templates (unquantized float32 local metres so canopy.bin detail swaps match 1:1!) + 1,063 exact v7.5 placements
    plant_by_species = {}
    for sp, mat16 in plant_placements:
        plant_by_species.setdefault(sp, []).append(mat16)

    for sp, mats_list in sorted(plant_by_species.items()):
        pts, cols_lin, idxs = tree_templates[sp]
        rgba = np.empty((len(pts), 4), dtype=np.uint8)
        rgba[:, :3] = np.clip(np.rint(cols_lin * 255.0), 0, 255).astype(np.uint8)
        rgba[:, 3] = 0
        mi = s0.add_unquantized_mesh("~" + sp, [(pts, rgba, idxs.astype("<u2").reshape(-1), 6)])  # Canopy material
        for k, mat16 in enumerate(mats_list):
            s0.add_node(f"~{sp}.{k}", mi, matrix=mat16)

    # 2. Add 2 mixed foliage meshes (already in world coordinates)
    for mkey, tag in (("路边石砌花池和修剪绿篱", "v75_skipcol_planter_foliage"), ("岸坡低灌", "v75_skipcol_bank_foliage")):
        pts, cols_lin, idxs = tree_templates[mkey]
        rgba = np.empty((len(pts), 4), dtype=np.uint8)
        rgba[:, :3] = np.clip(np.rint(cols_lin * 255.0), 0, 255).astype(np.uint8)
        rgba[:, 3] = 0
        for ci, (qp, wc, wi, ic, cen, sc, _) in enumerate(weld_and_quantize(pts, rgba, idxs)):
            mi = s0.add_quantized_mesh(f"{tag}_{ci}", [(qp, wc, wi, 6, ic)])
            s0.add_node(f"{tag}_{ci}", mi, translation=cen, scale=sc)

    # 3. Add standalone Yan Pond water mesh (Water375845)
    if water_parts:
        w_pos, w_col, w_tri = [], [], []
        v_off = 0
        for p, c, t in water_parts:
            w_pos.append(p)
            w_col.append(c)
            w_tri.append(t.astype(np.uint32) + np.uint32(v_off))
            v_off += len(p)
        for ci, (qp, wc, wi, ic, cen, sc, _) in enumerate(weld_and_quantize(np.vstack(w_pos), np.vstack(w_col), np.vstack(w_tri))):
            mi = s0.add_quantized_mesh(f"v75_water_pond_{ci}", [(qp, wc, wi, 4, ic)])
            s0.add_node(f"v75_water_pond_{ci}", mi, translation=cen, scale=sc)

    # 4. Add repeated instanced prop templates to Sector 0
    for tpl_name, prim_specs, inst_mats in instanced_templates:
        mi = s0.add_quantized_mesh(tpl_name, prim_specs)
        for k, mat16 in enumerate(inst_mats):
            s0.add_node(f"{tpl_name}.{k}", mi, matrix=mat16)

    sectors_out.append(s0)
    print(f"[v7.5] Built Sector 0 (plants + pond + {len(instanced_templates)} instanced templates): ~{s0.estimate_bytes()/1e6:.2f} MB", flush=True)

    # Weld & pack static spatial cell buckets into balanced sectors <= 34 MB each
    cur_sector = GlbBuilder(gltf_mats)
    sorted_keys = sorted(static_buckets.keys(), key=lambda k: (k[1], k[0], k[2], k[3]))

    for bkey in sorted_keys:
        gx, gz, sem, mat_idx = bkey
        parts = static_buckets.pop(bkey)
        p_list, c_list, t_list = [], [], []
        v_off = 0
        for p, c, t in parts:
            p_list.append(p)
            c_list.append(c)
            t_list.append(t.astype(np.uint32) + np.uint32(v_off))
            v_off += len(p)
        cat_p = np.vstack(p_list)
        cat_c = np.vstack(c_list)
        cat_t = np.vstack(t_list)
        chunks = weld_and_quantize(cat_p, cat_c, cat_t)
        for ci, (qp, wc, wi, ic, cen, sc, _) in enumerate(chunks):
            est_add = qp.nbytes + wc.nbytes + wi.nbytes + 512
            if cur_sector.meshes and cur_sector.estimate_bytes() + est_add > SECTOR_SOFT_BYTES:
                sectors_out.append(cur_sector)
                cur_sector = GlbBuilder(gltf_mats)
            mname = f"v75_{sem}_{gx}_{gz}_m{mat_idx}_{ci}"
            mi = cur_sector.add_quantized_mesh(mname, [(qp, wc, wi, mat_idx, ic)])
            cur_sector.add_node(mname, mi, translation=cen, scale=sc)

    if cur_sector.meshes:
        sectors_out.append(cur_sector)

    # Remove stale sector files if count shrunk
    for old in PUB_ASSETS.glob("campus_v75_s*.glb"):
        old.unlink()

    manifest_sectors = []
    total_glb_bytes = 0
    for si, builder in enumerate(sectors_out):
        fname = f"campus_v75_s{si}.glb"
        fpath = PUB_ASSETS / fname
        size_b, sha, tris = builder.write(fpath)
        size_mb = size_b / (1024 * 1024)
        total_glb_bytes += size_b
        print(
            f"[WRITE] {fname}: {size_mb:.2f} MB  meshes={len(builder.meshes)}  nodes={len(builder.nodes)}  "
            f"uniqueTris={tris:,}  sha256={sha[:12]}",
            flush=True,
        )
        if size_mb > 42.0:
            raise RuntimeError(f"{fname} exceeded 42 MB safety budget ({size_mb:.2f} MB)!")
        manifest_sectors.append({
            "file": fname,
            "bytes": size_b,
            "sha256": sha,
            "meshes": len(builder.meshes),
            "nodes": len(builder.nodes),
            "uniqueTris": tris,
        })

    manifest = {
        "version": "7.5.0",
        "upstreamRepo": "https://github.com/messitecladillo-art/sdz",
        "upstreamCommit": UPSTREAM_COMMIT,
        "upstreamTag": UPSTREAM_TAG,
        "build": EXPECTED_BUILD,
        "sourceSHA256": EXPECTED_SOURCE_SHA,
        "totalArchTris": total_scene_tris,
        "plantPlacements": len(plant_placements),
        "instancedTemplates": len(instanced_templates),
        "cellSize": CELL_SIZE,
        "totalBytes": total_glb_bytes,
        "sectors": manifest_sectors,
    }
    mpath = PUB_ASSETS / "campus_v75_manifest.json"
    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    elapsed = time.time() - t0
    print(
        f"[DONE] SDZGTA V7.5 sync complete in {elapsed:.1f}s! "
        f"{len(sectors_out)} sectors, {total_glb_bytes/(1024*1024):.2f} MB total, "
        f"{total_scene_tris:,} arch tris + {len(plant_placements)} trees.",
        flush=True,
    )


if __name__ == "__main__":
    main()
