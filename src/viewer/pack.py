"""Package the offline viewer. No build tools or Python packages are needed.

    python pack.py path/to/campus.glb path/to/校园漫游.html
    python pack.py path/to/campus.glb path/to/site/index.html --external
    python pack.py --index path/to/site/index.html
"""
import argparse
import base64
import json
import os
from pathlib import Path
import re
import shutil
import struct
import tempfile

HERE = Path(__file__).resolve().parent
CHUNK = 3 * 1024 * 1024


def check_glb(source):
    with source.open("rb") as file:
        header = file.read(20)
        if len(header) != 20:
            raise ValueError("GLB 文件头不完整")
        magic, version, length, json_length, kind = struct.unpack("<4s4I", header)
        if (magic != b"glTF" or version != 2 or length != source.stat().st_size
                or kind != 0x4E4F534A or json_length > length - 20):
            raise ValueError("需要有效的 glTF 2.0 二进制 GLB 模型")
        data = json.loads(file.read(json_length).decode("utf-8"))
    for key in ("buffers", "images"):
        for item in data.get(key, []):
            url = item.get("uri", "")
            if url and not url.lower().startswith("data:"):
                raise ValueError("模型引用独立文件，请将几何与纹理全部内嵌在 GLB 中。")
    special = {"KHR_draco_mesh_compression", "EXT_meshopt_compression", "KHR_texture_basisu"}
    unsupported = special.intersection(data.get("extensionsRequired", []))
    if unsupported:
        raise ValueError("请导出普通 GLB，当前文件要求额外解码器 " + ", ".join(sorted(unsupported)))


def safe_script(value):
    return re.sub(r"</script", lambda _: r"<\/script", value, flags=re.I)


def pack(source, output, external=False):
    output = Path(output).expanduser().resolve()
    source = Path(source).expanduser().resolve() if source else None
    if source:
        if source == output:
            raise ValueError("模型和 HTML 输出路径必须不同。")
        check_glb(source)
    if output.suffix.lower() not in (".html", ".htm"):
        raise ValueError("输出文件需要 .html 或 .htm 后缀。")
    output.parent.mkdir(parents=True, exist_ok=True)
    template = (HERE / "view.html.in").read_text(encoding="utf-8-sig")
    bundle = safe_script((HERE / "viewer.bundle.js").read_text(encoding="utf-8"))
    license_text = safe_script((HERE / "LICENSE-three.txt").read_text(encoding="utf-8"))
    for asset, marker in [('canopy.bin', '@@CANOPY@@'), ('map.jpg', '@@MAP@@'), ('contact.jpg', '@@CONTACT@@')]:
        payload = base64.b64encode((HERE / 'assets' / asset).read_bytes()).decode('ascii')
        template = template.replace(marker, payload)
    before, after = template.split("@@MODEL@@")
    after = after.replace("@@LICENSE@@", license_text).replace("@@BUNDLE@@", bundle)
    if source and external:
        sidecar = output.parent / "campus.glb"
        if source != sidecar:
            with tempfile.NamedTemporaryFile(dir=output.parent, suffix=".glb.tmp", delete=False) as tmp:
                side_tmp = Path(tmp.name)
            try:
                shutil.copyfile(source, side_tmp)
                side_tmp.replace(sidecar)
            finally:
                side_tmp.unlink(missing_ok=True)
    with tempfile.NamedTemporaryFile(dir=output.parent, suffix=".html.tmp", delete=False) as tmp:
        name = Path(tmp.name)
    try:
        with name.open("wb") as target:
            target.write(before.encode("utf-8"))
            if source and not external:
                with source.open("rb") as model:
                    while True:
                        block = model.read(CHUNK)
                        if not block:
                            break
                        target.write(base64.b64encode(block))
            target.write(after.encode("utf-8"))
        os.replace(name, output)
    finally:
        name.unlink(missing_ok=True)
    return output


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="将旧校区模型与离线三维查看器打包。")
    ap.add_argument("model", nargs="?", help="输入 GLB 文件")
    ap.add_argument("output", nargs="?", help="输出 HTML 文件")
    ap.add_argument("--external", action="store_true", help="将 campus.glb 放在 HTML 同一目录")
    ap.add_argument("--index", metavar="HTML", help="只生成引用同目录 campus.glb 的网页")
    args = ap.parse_args()
    if args.index and (args.model or args.output or args.external):
        ap.error("--index 单独使用")
    if not args.index and not (args.model and args.output):
        ap.error("需要输入模型和输出 HTML 路径")
    try:
        result = pack(None if args.index else args.model, args.index or args.output, bool(args.index or args.external))
        print(result)
    except (ValueError, OSError) as exc:
        ap.exit(1, str(exc) + "\n")
