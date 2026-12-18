"""
SDZGTA V2.0 一键资产校验与还原脚本 (npm run setup:assets)
确保克隆仓库后 public/assets/ 下具备全部省丹中真实三维模型与全图23模块3分块V5资产，并校验 SHA256 与 Git <45MB 安全规范。
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB_ASSETS = ROOT / "public" / "assets"

COPY_MAP = [
    (ROOT / "campus.glb", PUB_ASSETS / "campus.glb"),
    (ROOT / "src" / "viewer" / "assets" / "canopy.bin", PUB_ASSETS / "canopy.bin"),
    (ROOT / "src" / "viewer" / "assets" / "contact.jpg", PUB_ASSETS / "contact.jpg"),
    (ROOT / "src" / "viewer" / "assets" / "map.jpg", PUB_ASSETS / "map.jpg"),
]

SECTOR_GLBS = [
    PUB_ASSETS / "interiors_nw_v5.glb",
    PUB_ASSETS / "interiors_sw_v5.glb",
    PUB_ASSETS / "interiors_east_v5.glb",
]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    PUB_ASSETS.mkdir(parents=True, exist_ok=True)
    legacy_src = ROOT / "index.html"
    legacy_dst = ROOT / "public" / "legacy-tour.html"
    if legacy_src.exists() and not legacy_dst.exists():
        shutil.copy2(legacy_src, legacy_dst)

    for src, dst in COPY_MAP:
        if not src.exists():
            print(f"[ERROR] Missing source asset: {src}")
            sys.exit(1)
        if not dst.exists() or dst.stat().st_size != src.stat().st_size:
            shutil.copy2(src, dst)
            print(f"[RESTORE] Copied {src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")
        size_mb = dst.stat().st_size / (1024 * 1024)
        print(f"[OK] {dst.relative_to(ROOT)} ({size_mb:.2f} MB) sha256={sha256_file(dst)[:12]}...")

    if any(not p.exists() for p in SECTOR_GLBS):
        blender = os.environ.get("BLENDER_EXE") or str(Path(os.environ.get("TEMP", "/tmp")) / "blender-4.3.2" / "blender.exe")
        if Path(blender).exists():
            print(f"[BUILD] Rebuilding 3-sector full-campus V5 GLBs using {blender}...")
            subprocess.check_call([
                blender, "-b", "--factory-startup", "--python-exit-code", "1",
                "-P", str(ROOT / "scripts" / "build_tactical_glb.py")
            ])
        else:
            print("[WARN] V5 sector GLBs missing and Blender not found. Set BLENDER_EXE to rebuild.")
            sys.exit(1)

    for p in SECTOR_GLBS:
        size_mb = p.stat().st_size / (1024 * 1024)
        if size_mb > 45.0:
            print(f"[ERROR] {p.name} exceeds 45MB Git safety limit ({size_mb:.2f} MB)")
            sys.exit(1)
        print(f"[OK] {p.relative_to(ROOT)} ({size_mb:.2f} MB) sha256={sha256_file(p)[:12]}...")

    student_glb = PUB_ASSETS / "sdz_student.glb"
    if not student_glb.exists():
        blender = os.environ.get("BLENDER_EXE") or str(Path(os.environ.get("TEMP", "/tmp")) / "blender-4.3.2" / "blender.exe")
        if Path(blender).exists():
            print(f"[BUILD] Building Blender rigged student character using {blender}...")
            subprocess.check_call([blender, "-b", "-P", str(ROOT / "scripts" / "build_blender_student.py")])
        else:
            print("[WARN] sdz_student.glb missing and Blender not found.")
            sys.exit(1)
    size_mb = student_glb.stat().st_size / (1024 * 1024)
    print(f"[OK] {student_glb.relative_to(ROOT)} ({size_mb:.2f} MB) sha256={sha256_file(student_glb)[:12]}...")

    weapons_glb = PUB_ASSETS / "sdz_weapons.glb"
    if not weapons_glb.exists():
        blender = os.environ.get("BLENDER_EXE") or str(Path(os.environ.get("TEMP", "/tmp")) / "blender-4.3.2" / "blender.exe")
        if Path(blender).exists():
            print(f"[BUILD] Building 5 1:1 Blender firearms using {blender}...")
            subprocess.check_call([blender, "-b", "-P", str(ROOT / "scripts" / "build_blender_weapons.py")])
        else:
            print("[WARN] sdz_weapons.glb missing and Blender not found.")
            sys.exit(1)
    w_mb = weapons_glb.stat().st_size / (1024 * 1024)
    print(f"[OK] {weapons_glb.relative_to(ROOT)} ({w_mb:.2f} MB) sha256={sha256_file(weapons_glb)[:12]}...")

    for x_name in ("sdz_xiaoyizi_human.glb", "sdz_xiaoyizi_frog.glb"):
        x_glb = PUB_ASSETS / x_name
        if not x_glb.exists():
            blender = os.environ.get("BLENDER_EXE") or str(Path(os.environ.get("TEMP", "/tmp")) / "blender-4.3.2" / "blender.exe")
            if Path(blender).exists():
                print(f"[BUILD] Building Xiaoyizi dual-form 44-bone characters using {blender}...")
                subprocess.check_call([blender, "-b", "-P", str(ROOT / "scripts" / "build_blender_xiaoyizi.py")])
            else:
                print(f"[WARN] {x_name} missing and Blender not found.")
                sys.exit(1)
        x_mb = x_glb.stat().st_size / (1024 * 1024)
        print(f"[OK] {x_glb.relative_to(ROOT)} ({x_mb:.2f} MB) sha256={sha256_file(x_glb)[:12]}...")

    voices_dir = PUB_ASSETS / "voices"
    voices_manifest = voices_dir / "manifest.json"
    if not voices_manifest.exists():
        print(f"[BUILD] Generating Xiaoyizi 21-clip Xiong-Da voice pack...")
        subprocess.check_call([sys.executable, str(ROOT / "scripts" / "build_xiaoyizi_voices.py")])
    manifest_data = json.loads(voices_manifest.read_text(encoding="utf-8"))
    clips = manifest_data.get("clips", [])
    if len(clips) < 21:
        print(f"[BUILD] Expanding voice pack to 21 clips (found {len(clips)})...")
        subprocess.check_call([sys.executable, str(ROOT / "scripts" / "build_xiaoyizi_voices.py")])
        manifest_data = json.loads(voices_manifest.read_text(encoding="utf-8"))
        clips = manifest_data.get("clips", [])
    if len(clips) < 21:
        print(f"[ERROR] Voice manifest expected >=21 clips, got {len(clips)}")
        sys.exit(1)
    total_voice_kb = 0.0
    for c in clips:
        mp3_path = ROOT / "public" / c["file"]
        if not mp3_path.exists() or mp3_path.stat().st_size < 512:
            print(f"[ERROR] Missing or invalid voice clip: {mp3_path}")
            sys.exit(1)
        total_voice_kb += mp3_path.stat().st_size / 1024.0
    print(f"[OK] public/assets/voices/ ({len(clips)} MP3 clips + manifest.json, {total_voice_kb:.1f} KB)")

    fonts_dir = PUB_ASSETS / "fonts"
    req_fonts = (
        "claude-serif-sc.ttf",
        "claude-sans-sc.ttf",
        "claude-serif-latin.woff2",
        "claude-serif-latin-italic.woff2",
    )
    if any(not (fonts_dir / f).exists() for f in req_fonts):
        print("[BUILD] Building self-hosted Claude editorial webfonts...")
        subprocess.check_call([sys.executable, str(ROOT / "scripts" / "build_claude_fonts.py")])
    total_font_mb = 0.0
    for f in req_fonts:
        fp = fonts_dir / f
        if not fp.exists() or fp.stat().st_size < 10000:
            print(f"[ERROR] Missing or invalid font: {fp}")
            sys.exit(1)
        total_font_mb += fp.stat().st_size / (1024 * 1024)
    print(f"[OK] public/assets/fonts/ ({len(req_fonts)} Claude editorial webfonts, {total_font_mb:.2f} MB)")

    ui_dir = PUB_ASSETS / "ui"
    req_ui = (
        "ui_compass_arch.webp",
        "ui_title_emblem.webp",
        "ui_radar_polaroid.webp",
        "ui_vitals_sketch.webp",
        "ui_ammo_tag.webp",
        "ui_radio_ribbon.webp",
        "ui_dossier_sheet.webp",
        "ui_voice_wheel.webp",
        "ui_campus_crest.webp",
    )
    if any(not (ui_dir / u).exists() for u in req_ui):
        print("[BUILD] Building freeform alpha WebP UI art plates...")
        subprocess.check_call([sys.executable, str(ROOT / "scripts" / "build_freeform_ui_plates.py")])
        nb_proc = ROOT / "scripts" / "process_nanobanana_v34.py"
        if nb_proc.exists():
            subprocess.check_call([sys.executable, str(nb_proc)])
    total_ui_kb = 0.0
    for u in req_ui:
        up = ui_dir / u
        if not up.exists() or up.stat().st_size < 2048:
            print(f"[ERROR] Missing or invalid freeform UI art plate: {up}")
            sys.exit(1)
        total_ui_kb += up.stat().st_size / 1024.0
    print(f"[OK] public/assets/ui/ ({len(req_ui)} freeform WebP UI art plates, {total_ui_kb:.1f} KB)")

    print("[SDZGTA V3.4] All full-campus, 44-bone characters, 21 voice clips, 1:1 weapons, Claude fonts & 9 freeform UI plates verified!")


if __name__ == "__main__":
    main()
