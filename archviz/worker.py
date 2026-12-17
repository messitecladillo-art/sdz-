#!/usr/bin/env python3
"""Blender 4.3.2 render worker. Run with --help for the CLI."""

import argparse
import errno
import hashlib
import http.client
import json
import os
from pathlib import Path, PurePosixPath
import platform
import re
import shutil
import struct
import subprocess
import sys
import tarfile
import tempfile
import urllib.request
import zlib

VERSION = "4.3.2"
RELEASE = "blender-4.3.2-linux-x64"
ARCHIVE = RELEASE + ".tar.xz"
# https://download.blender.org/release/Blender4.3/blender-4.3.2.sha256
SHA256 = "4da1c956673c0485e63054e563ee69198cc8f80d8157dd7592dffc8a6a5592e6"
SIZE = 368852356
OFFICIAL = (
    "https://download.blender.org/release/Blender4.3/",
    "https://mirror.blender.org/release/Blender4.3/",
)
END = b"\x00\x00\x00\x00IEND\xaeB\x60\x82"
PNG_HEADER = b"\x89PNG\r\n\x1a\n"


def log(message):
    print(message, flush=True)


def checksum(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def version_check(binary):
    if not binary:
        return False, "找不到可执行文件"
    try:
        result = subprocess.run(
            [str(binary), "--version"],
            capture_output=True,
            text=True,
            errors="replace",
            timeout=25,
            check=False,
        )
    except (OSError, subprocess.TimeoutExpired) as exc:
        return False, str(exc)
    correct = (
        result.returncode == 0
        and re.search(r"(?m)^Blender 4\.3\.2(?:\s|$)", result.stdout) is not None
    )
    detail = result.stderr.strip() or result.stdout.strip() or f"退出码 {result.returncode}"
    return correct, detail.splitlines()[0][:500]


def safe_child(root, name):
    if "\\" in name or "\x00" in name:
        raise ValueError(f"不安全的归档路径 {name!r}")
    child = PurePosixPath(name)
    if child.is_absolute() or ".." in child.parts or (child.parts and ":" in child.parts[0]):
        raise ValueError(f"不安全的归档路径 {name!r}")
    path = root.joinpath(*child.parts)
    path.resolve().relative_to(root.resolve())
    return path


def unpack_release(archive, directory):
    # Official libraries include relative symbolic links. Install regular files first.
    links = []
    with tarfile.open(archive, "r|xz") as package:
        for entry in package:
            dest = safe_child(directory, entry.name)
            if not PurePosixPath(entry.name).parts or PurePosixPath(entry.name).parts[0] != RELEASE:
                raise ValueError("Blender 归档顶层目录不符合发布包格式")
            if entry.isdir():
                dest.mkdir(parents=True, exist_ok=True)
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            if entry.issym() or entry.islnk():
                links.append((dest, entry.linkname, entry.issym()))
            elif entry.isfile():
                with package.extractfile(entry) as src, dest.open("xb") as dst:
                    shutil.copyfileobj(src, dst, 1024 * 1024)
                dest.chmod(0o755 if entry.mode & 0o111 else 0o644)
            else:
                raise ValueError(f"Blender 归档含特殊条目 {entry.name!r}")
    release = (directory / RELEASE).resolve()
    for dest, link, symbolic in links:
        value = PurePosixPath(link)
        if value.is_absolute() or "\\" in link or ":" in link:
            raise ValueError(f"不安全的归档链接 {link!r}")
        target = dest.parent / link if symbolic else directory / link
        target.resolve().relative_to(release)
        if symbolic:
            dest.symlink_to(link)
        else:
            os.link(target, dest)
    for dest, _, _ in links:
        dest.resolve(strict=True).relative_to(release)


def resolve_blender(explicit, cache, offline):
    if explicit:
        selected = shutil.which(explicit) or Path(explicit).expanduser().resolve()
        correct, detail = version_check(selected)
        if not correct:
            raise ValueError(
                f"--blender 指向的程序无法运行或版本不是 {VERSION}: {selected}\n{detail}"
            )
        return str(selected)
    installed = shutil.which("blender")
    if version_check(installed)[0]:
        return installed
    path = cache / RELEASE / "blender"
    if path.is_file():
        correct, detail = version_check(path)
        if correct:
            return str(path)
        raise RuntimeError(
            f"缓存中的 Blender 无法运行。请检查系统依赖或选择新的 --cache：{path}\n{detail}"
        )
    if platform.system() != "Linux" or platform.machine().lower() not in {"x86_64", "amd64"}:
        raise ValueError("自动安装仅适用于 Linux x86-64。请用 --blender 指定 4.3.2 程序。")
    cache.mkdir(parents=True, exist_ok=True)
    archive = cache / ARCHIVE
    valid_archive = (
        archive.is_file() and archive.stat().st_size == SIZE and checksum(archive) == SHA256
    )
    if not valid_archive:
        if offline:
            raise RuntimeError(
                "已指定 --offline，本机没有可用的 4.3.2 程序或通过校验的官方压缩包。"
            )
        failures = []
        for base in OFFICIAL:
            url = base + ARCHIVE
            try:
                log(f"下载 {url}")
                with tempfile.NamedTemporaryFile(dir=cache, suffix=".part", delete=False) as dst:
                    part = Path(dst.name)
                    try:
                        request = urllib.request.Request(
                            url, headers={"User-Agent": "Archviz-render-worker/1"}
                        )
                        with urllib.request.urlopen(request, timeout=90) as src:
                            shutil.copyfileobj(src, dst, 1024 * 1024)
                    except BaseException:
                        dst.close()
                        part.unlink(missing_ok=True)
                        raise
                try:
                    if part.stat().st_size != SIZE or checksum(part) != SHA256:
                        raise ValueError("下载大小或 SHA-256 与 Blender 官方发布文件不符")
                    os.replace(part, archive)
                finally:
                    part.unlink(missing_ok=True)
                break
            except (OSError, ValueError, http.client.HTTPException) as exc:
                failures.append(f"{url}: {exc}")
        else:
            raise RuntimeError(
                "无法下载并校验 Blender。可预置官方包到缓存或指定 --blender。\n"
                + "\n".join(failures)
            )
    with tempfile.TemporaryDirectory(dir=cache, prefix="extract-") as tmp:
        unpack_release(archive, Path(tmp))
        correct, detail = version_check(Path(tmp) / RELEASE / "blender")
        if not correct:
            raise RuntimeError(f"解压后的 Blender 无法运行。请检查 Linux 共享库。\n{detail}")
        try:
            (Path(tmp) / RELEASE).rename(cache / RELEASE)
        except OSError:
            if not version_check(path)[0]:
                raise
    return str(path)


def complete_png(path, dimensions, bit_depth=None):
    """Validate ordinary, non-interlaced Blender RGB/RGBA PNGs, including zlib, scanlines and CRCs."""
    try:
        with path.open("rb") as src:
            src.seek(-len(END), 2)
            if src.read() != END:
                return False
            src.seek(0)
            if src.read(8) != PNG_HEADER:
                return False
            inflater = zlib.decompressobj()
            raw_size = row = total = 0
            seen_data = False
            while True:
                size, kind = struct.unpack(">I4s", src.read(8))
                if size > max(16 * 1024 * 1024, dimensions[0] * dimensions[1] * 9):
                    return False
                payload = src.read(size)
                if len(payload) != size or struct.unpack(">I", src.read(4))[0] != zlib.crc32(
                    payload, zlib.crc32(kind)
                ):
                    return False
                if not row and kind != b"IHDR":
                    return False
                if kind == b"IHDR":
                    if row:
                        return False
                    w, h, bits, color, compression, filtering, interlace = struct.unpack(
                        ">IIBBBBB", payload
                    )
                    channels = {0: 1, 2: 3, 4: 2, 6: 4}.get(color)
                    if (
                        (w, h) != tuple(dimensions)
                        or not channels
                        or bits not in (8, 16)
                        or (bit_depth and bits != bit_depth)
                        or compression
                        or filtering
                        or interlace
                    ):
                        return False
                    row = 1 + w * channels * (bits // 8)
                    raw_size = row * h
                elif kind == b"IDAT":
                    seen_data = True
                    block = inflater.decompress(payload, raw_size - total + 1)
                    if any(v > 4 for v in block[(-total) % row :: row]):
                        return False
                    total += len(block)
                    if total > raw_size or inflater.unused_data or inflater.unconsumed_tail:
                        return False
                elif kind == b"IEND":
                    return (
                        not size
                        and seen_data
                        and inflater.eof
                        and total == raw_size
                        and not src.read(1)
                    )
    except (OSError, ValueError, struct.error, zlib.error):
        return False


def selected_frames(text, config, mode):
    first, last = config["frame_start"], config["frame_end"]
    if text:
        picked = set()
        for item in text.split(","):
            m = re.fullmatch(r"(\d+)(?:-(\d+))?", item.strip())
            if not m:
                raise ValueError(f"帧列表格式错误：{item}")
            a, b = int(m[1]), int(m[2] or m[1])
            if not first <= a <= b <= last:
                raise ValueError(f"帧号不在任务范围：{item}")
            picked.update(range(a, b + 1))
        return sorted(picked)
    if mode == "animation":
        return list(range(first, last + 1))
    key = "still_frames" if mode == "still" and "still_frames" in config else "verify_frames"
    frames = sorted(set(config[key]))
    if not frames or any(type(n) is not int or not first <= n <= last for n in frames):
        raise ValueError(f"job.json 中的 {key} 帧号无效")
    return frames


def publish_png(src, dest, dimensions, bit_depth):
    # A partial Blender write has no final IEND. The temporary copy is CRC- and pixel-checked before replace.
    try:
        with src.open("rb") as reader:
            reader.seek(-len(END), 2)
            if reader.read() != END:
                return False
    except (FileNotFoundError, OSError):
        return False
    with tempfile.NamedTemporaryFile(
        dir=dest.parent, prefix="." + dest.name + "-", suffix=".part", delete=False
    ) as writer:
        staged = Path(writer.name)
    try:
        with src.open("rb") as reader, staged.open("wb") as writer:
            shutil.copyfileobj(reader, writer, 1024 * 1024)
            writer.flush()
            try:
                os.fsync(writer.fileno())
            except OSError as exc:
                # A FUSE mount may only flush on close. We reopen and validate the full copy below.
                if exc.errno not in {errno.ENOSYS, errno.EINVAL, errno.ENOTSUP}:
                    raise
        if not complete_png(staged, dimensions, bit_depth):
            return False
        os.replace(staged, dest)
        log(f"已保存 {dest}")
        return True
    finally:
        staged.unlink(missing_ok=True)


def render_batch(binary, scene, script, frames, folder, temp, mode, device, dimensions, bit_depth, sequence="main"):
    command = [
        binary,
        "-b",
        str(scene),
        "--python-exit-code",
        "1",
        "-P",
        str(script),
        "--",
        "--sequence", sequence,
        "--frames",
        ",".join(map(str, frames)),
        "--output",
        str(temp),
        "--mode",
        mode,
        "--device",
        device,
    ]
    log(f"{mode} 批次 {frames}")
    pending = set(frames)

    def collect():
        for frame in sorted(pending):
            filename = f"f{frame:06d}.png"
            if publish_png(temp / filename, folder / filename, dimensions, bit_depth):
                pending.remove(frame)
                (temp / filename).unlink(missing_ok=True)

    proc = subprocess.Popen(command, cwd=script.parent)
    try:
        while proc.poll() is None:
            collect()
            try:
                proc.wait(timeout=0.7)
            except subprocess.TimeoutExpired:
                pass
        collect()
    except BaseException:
        if proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=6)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait()
        collect()
        raise
    if proc.returncode or pending:
        raise RuntimeError(
            f"Blender 退出码 {proc.returncode}，待恢复帧 {sorted(pending)}。已持久化的完整帧可续用。"
        )


def encode(config, output, ffmpeg):
    folder = output / "animation"
    frames = range(config["frame_start"], config["frame_end"] + 1)
    missing = [
        n
        for n in frames
        if not complete_png(folder / f"f{n:06d}.png", config["resolution"], config.get("bit_depth"))
    ]
    if missing:
        raise ValueError(f"无法合片。缺失或损坏的帧共 {len(missing)} 张：{missing[:32]}")
    exe = shutil.which(ffmpeg)
    if not exe:
        raise ValueError(f"找不到 FFmpeg：{ffmpeg}")
    with tempfile.NamedTemporaryFile(
        dir=output, suffix=".mp4", prefix=".encode-", delete=False
    ) as f:
        tmp = Path(f.name)
    try:
        subprocess.run(
            [
                exe,
                "-hide_banner",
                "-loglevel",
                "error",
                "-y",
                "-framerate",
                str(config["fps"]),
                "-start_number",
                str(frames.start),
                "-i",
                str(folder / "f%06d.png"),
                "-frames:v",
                str(len(frames)),
                "-c:v",
                "libx264",
                "-preset",
                "medium",
                "-crf",
                "17",
                "-pix_fmt",
                "yuv420p",
                "-vf",
                "pad=ceil(iw/2)*2:ceil(ih/2)*2",
                "-movflags",
                "+faststart",
                str(tmp),
            ],
            check=True,
        )
        if not tmp.stat().st_size:
            raise RuntimeError("FFmpeg 生成了空文件")
        os.replace(tmp, output / "campus.mp4")
        log(f"合片完成：{output / 'campus.mp4'}")
    finally:
        tmp.unlink(missing_ok=True)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--sequence", choices=["main", "south", "chengda"], default="main")
    p.add_argument("--job", type=Path, default=Path(__file__).resolve().with_name("job.json"))
    p.add_argument(
        "--output", required=True, type=Path, help="持久化目录，例如 Google Drive 中的目录"
    )
    p.add_argument(
        "--mode", choices=["preview", "verify", "animation", "still", "encode"], default="preview"
    )
    p.add_argument("--frames", help="例：1,5,9 或 10-18；默认取相应任务帧")
    p.add_argument("--rank", type=int, default=0)
    p.add_argument("--world-size", type=int, default=1)
    p.add_argument("--batch-size", type=int, default=8, help="每次加载场景连续渲染的帧数")
    p.add_argument("--device", type=str.upper, choices=["AUTO", "OPTIX", "CUDA"], default="AUTO")
    p.add_argument("--blender", help="指定可执行文件，必须是 4.3.2")
    p.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "archviz-blender")
    p.add_argument("--scratch", type=Path, help="本机临时帧目录，默认系统临时目录")
    p.add_argument("--ffmpeg", default="ffmpeg")
    p.add_argument("--offline", action="store_true")
    args = p.parse_args()
    if args.batch_size < 1 or not 0 <= args.rank < args.world_size:
        p.error("需要正批大小，并且 0 <= rank < world-size")
    job = args.job.expanduser().resolve()
    config = json.loads(job.read_text(encoding="utf-8-sig"))
    if config.get("blender_version") != VERSION:
        raise ValueError(f"需要与工作包相同的 blender_version {VERSION}")
    if not (
        type(config["frame_start"]) is int
        and type(config["frame_end"]) is int
        and 0 <= config["frame_start"] <= config["frame_end"] < 1000000
        and config["fps"] > 0
    ):
        raise ValueError("job.json 的帧区间或帧率无效")
    output = args.output.expanduser().resolve()
    if args.sequence != "main":
        output = output / args.sequence
    if args.sequence == "south":
        if args.mode in ("preview", "still"):
            config["verify_frames"] = config["south_preview_frames"]
        elif args.mode == "verify":
            config["verify_frames"] = config["south_preview_frames"][1::2]
    output.mkdir(parents=True, exist_ok=True)
    # Keep resumes deterministic when a Drive folder still contains v1 frames.
    # An explicit encode of existing frames remains independent of a Blender install.
    revision = output / ".sdz-job"
    job_id = config.get("job_id")
    if job_id:
        if revision.exists() and revision.read_text(encoding="utf-8").strip() != job_id:
            raise ValueError("输出目录属于其他版本，请用新的 --output 目录，保留原有帧。")
        if not revision.exists():
            if any(next((output / mode).glob("f??????.png"), None) is not None
                   for mode in ("preview", "verify", "still", "animation")):
                raise ValueError("目录含无版本标记的旧帧，请使用新的 --output 目录以免混帧。")
            if args.mode == "encode":
                raise ValueError("尚未生成当前版本的动画帧，请先执行 --mode animation。")
            # Multiple workers may attach to the same empty directory simultaneously.
            with tempfile.NamedTemporaryFile(dir=output, delete=False, mode="w", encoding="utf-8") as stamp:
                stamp.write(job_id + "\n")
            os.replace(stamp.name, revision)
    if args.mode == "encode":
        if args.frames or args.rank or args.world_size != 1:
            p.error("合片读取完整帧序列，请省略 --frames 和分片参数")
        return encode(config, output, args.ffmpeg)
    scene = safe_child(job.parent, config["scene"])
    script = job.with_name("render.py")
    fallback = (960, 540) if args.mode == "preview" else config["resolution"]
    dims = config.get(args.mode + "_resolution", fallback)
    bit_depth = config.get("bit_depth")
    if len(dims) != 2 or any(type(d) is not int or d <= 0 for d in dims):
        raise ValueError("无效的输出尺寸")
    folder = output / args.mode
    folder.mkdir(parents=True, exist_ok=True)
    frames = selected_frames(args.frames, config, args.mode)[args.rank :: args.world_size]
    work = [n for n in frames if not complete_png(folder / f"f{n:06d}.png", dims, bit_depth)]
    log(
        f"{args.mode} 分片 {args.rank}/{args.world_size}：分配 {len(frames)}，已完整 {len(frames) - len(work)}，待渲染 {len(work)}"
    )
    if not work:
        return
    if not (scene.is_file() and script.is_file()):
        raise ValueError(f"任务缺少场景 {scene} 或驱动 {script}")
    binary = resolve_blender(args.blender, args.cache.expanduser().resolve(), args.offline)
    if args.scratch:
        args.scratch.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="archviz-frames-", dir=args.scratch) as tmp:
        workdir = Path(tmp).resolve()
        for i in range(0, len(work), args.batch_size):
            render_batch(
                binary,
                scene,
                script,
                work[i : i + args.batch_size],
                folder,
                workdir,
                args.mode,
                args.device,
                dims,
                bit_depth,
                args.sequence,
            )


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("已中断，可重新运行同一分片续算。", file=sys.stderr)
        sys.exit(130)
    except (
        OSError,
        KeyError,
        ValueError,
        RuntimeError,
        tarfile.TarError,
        subprocess.SubprocessError,
    ) as exc:
        print(f"任务失败：{exc}", file=sys.stderr)
        sys.exit(1)
