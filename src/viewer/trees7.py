"""Web plant templates in three.js axes, always positioned by the current Blender scene.

The archive stores the project's own legacy low-poly crowns. botany.py in
danyang-1640-v5 replaces the original mesh by a collection instance without
changing matrix_world. The two mixed models retain their base in Blender and
need foliage only. Re-extraction requires the original, pre-v7 campus.glb.
"""
from pathlib import Path
import json
import struct
import numpy as np

_ARCHIVE = Path(__file__).resolve().with_name('trees7.npz')
_SPECIES = ('cam0', 'cam1', 'cam2', 'gold', 'willow', 'cedar', 'hedge')
_MIXED = ('路边石砌花池和修剪绿篱', '岸坡低灌')


def get_trees():
    """Return {collection_key: (xyz_float32, linear_rgb_float32, triangles_int32)}."""
    result = {}
    with np.load(_ARCHIVE, allow_pickle=False) as z:
        for i, key in enumerate(_SPECIES + _MIXED):
            points, colors, indices = (z[f'{attr}{i}'] for attr in 'pci')
            if not (points.shape == colors.shape and points.shape[1] == indices.shape[1] == 3
                    and np.isfinite(points).all() and np.isfinite(colors).all()
                    and 0 <= colors.min() <= colors.max() <= 1
                    and 0 <= indices.min() <= indices.max() < len(points)):
                raise ValueError(f'Invalid tree template {key}')
            result[key] = points, colors, indices.astype(np.int32, copy=False)
    return result


def _extract(source):
    with source.open('rb') as f:
        magic, version, _, jl, tag = struct.unpack('<4s3I4s', f.read(20))
        if (magic,version,tag) != (b'glTF',2,b'JSON'):
            raise ValueError('Expected GLB 2.0')
        g = json.loads(f.read(jl))
        size, tag = struct.unpack('<I4s', f.read(8))
        if tag != b'BIN\x00':
            raise ValueError('Missing BIN chunk')
        buf = f.read(size)
    def read(index):
        acc = g['accessors'][index]
        view = g['bufferViews'][acc['bufferView']]
        dtype = {5126:'<f4', 5125:'<u4', 5123:'<u2', 5121:'u1'}[acc['componentType']]
        width = {'SCALAR':1,'VEC3':3}[acc['type']]
        offset = view.get('byteOffset',0) + acc.get('byteOffset',0)
        return np.ndarray((acc['count'],width), dtype, buffer=buf, offset=offset,
            strides=(view.get('byteStride',np.dtype(dtype).itemsize*width),np.dtype(dtype).itemsize))
    def foliage(mat):
        # Same material filter used by botany.apply for the two mixed models.
        rgb = mat['name'].lstrip('#')
        r,g,b = bytes.fromhex(rgb)
        return g>r+3 and g>b+9
    archive = {}
    for i, key in enumerate(_SPECIES + _MIXED):
        mixed = key in _MIXED
        match = [m for m in g['meshes'] if (key in m['name'] if mixed else m['name']=='~'+key)]
        if len(match)!=1:
            raise ValueError(f'Expected one pre-v7 source mesh for {key}')
        xyz, color, idx = [], [], []
        count=0
        for p in match[0]['primitives']:
            mat=g['materials'][p['material']]
            if mixed and not foliage(mat):
                continue
            if p.get('mode',4)!=4 or 'COLOR_0' in p['attributes']:
                raise ValueError('Source must have triangles and per-primitive colours')
            verts=read(p['attributes']['POSITION'])
            tri=read(p['indices']).reshape(-1,3)
            # Weld duplicate split normals per paint, preserving all flat-colour boundaries.
            verts, inv = np.unique(verts,axis=0,return_inverse=True)
            tri=inv.reshape(-1)[tri]+count
            count+=len(verts)
            xyz.append(verts)
            color.append(np.broadcast_to(mat['pbrMetallicRoughness']['baseColorFactor'][:3],verts.shape))
            idx.append(tri)
        if count>=65535:
            raise ValueError('Template exceeds uint16')
        archive[f'p{i}']=np.vstack(xyz).astype('<f4')
        archive[f'c{i}']=np.vstack(color).astype('<f4')
        archive[f'i{i}']=np.vstack(idx).astype('<u2')
    np.savez_compressed(_ARCHIVE,**archive)


if __name__=='__main__':
    import argparse
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--extract',type=Path,help='Original GLB before v7')
    args=ap.parse_args()
    if args.extract:
        _extract(args.extract)
    for key,(p,c,f) in get_trees().items():
        print(key,len(p),'verts',len(f),'tris',p.min(0).round(2),p.max(0).round(2))
