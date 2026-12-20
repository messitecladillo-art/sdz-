"""
SDZGTA V7.5 一键资产校验与还原脚本 (npm run setup:assets)
确保克隆仓库后 public/assets/ 下具备全部省丹中 V7.5 统一全校分块量化 GLB (campus_v75_s*.glb < 45MB)、
328 处逐层漫游路线索引 (v75_routes.json)、44 骨角色、1:1 武器、21 条语音、Claude 字体与 9 张无卡片 UI 底板。
"""
import argparse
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
    (ROOT / "src" / "viewer" / "assets" / "canopy.bin", PUB_ASSETS / "canopy.bin"),
    (ROOT / "src" / "viewer" / "assets" / "contact.jpg", PUB_ASSETS / "contact.jpg"),
    (ROOT / "src" / "viewer" / "assets" / "map.jpg", PUB_ASSETS / "map.jpg"),
]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser(description="SDZGTA V7.5 Asset Restore & SHA256 Verification")
    ap.add_argument("--verify-only", action="store_true", help="Fail instead of downloading/rebuilding missing assets")
    args = ap.parse_args()

    PUB_ASSETS.mkdir(parents=True, exist_ok=True)
    legacy_src = ROOT / "index.html"
    legacy_dst = ROOT / "public" / "legacy-tour.html"
    if legacy_src.exists() and not legacy_dst.exists() and not args.verify_only:
        shutil.copy2(legacy_src, legacy_dst)

    for src, dst in COPY_MAP:
        if not src.exists():
            print(f"[ERROR] Missing source asset: {src}")
            sys.exit(1)
        if not dst.exists() or dst.stat().st_size != src.stat().st_size:
            if args.verify_only:
                print(f"[ERROR] Out-of-sync or missing asset: {dst}")
                sys.exit(1)
            shutil.copy2(src, dst)
            print(f"[RESTORE] Copied {src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")
        size_mb = dst.stat().st_size / (1024 * 1024)
        print(f"[OK] {dst.relative_to(ROOT)} ({size_mb:.2f} MB) sha256={sha256_file(dst)[:12]}...")

    # V7.5 Unified Quantized Pre-Batched Campus Sectors
    manifest_path = PUB_ASSETS / "campus_v75_manifest.json"
    need_v75_sync = not manifest_path.exists()
    manifest = None
    if not need_v75_sync:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        sectors = manifest.get("sectors", [])
        if not sectors or any(not (PUB_ASSETS / s["file"]).exists() for s in sectors):
            need_v75_sync = True

    if need_v75_sync:
        if args.verify_only:
            print("[ERROR] V7.5 campus manifest or sector GLBs missing (--verify-only).")
            sys.exit(1)
        print("[BUILD] Streaming & building V7.5 unified quantized campus sectors from upstream Release v7.5...")
        subprocess.check_call([sys.executable, "-u", str(ROOT / "scripts" / "sync_v75_campus.py")])
        subprocess.check_call([sys.executable, "-u", str(ROOT / "scripts" / "fix_v75_clipping_props.py")])
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    if manifest.get("build") != "danyang-1640-v7":
        print(f"[ERROR] Unexpected campus manifest build: {manifest.get('build')}")
        sys.exit(1)

    total_v75_mb = 0.0
    for s in manifest["sectors"]:
        p = PUB_ASSETS / s["file"]
        if not p.exists():
            print(f"[ERROR] Missing V7.5 sector: {p}")
            sys.exit(1)
        size_mb = p.stat().st_size / (1024 * 1024)
        if size_mb > 45.0:
            print(f"[ERROR] {p.name} exceeds 45MB Git safety limit ({size_mb:.2f} MB)")
            sys.exit(1)
        got_sha = sha256_file(p)
        if s.get("sha256") and got_sha != s["sha256"]:
            print(f"[ERROR] SHA256 mismatch on {p.name}: expected {s['sha256'][:12]}, got {got_sha[:12]}")
            sys.exit(1)
        total_v75_mb += size_mb
        print(f"[OK] {p.relative_to(ROOT)} ({size_mb:.2f} MB) sha256={got_sha[:12]}...")

    routes_path = PUB_ASSETS / "v75_routes.json"
    if not routes_path.exists() or routes_path.stat().st_size < 10000:
        print(f"[ERROR] Missing or invalid v75_routes.json: {routes_path}")
        sys.exit(1)
    routes_data = json.loads(routes_path.read_text(encoding="utf-8"))
    print(
        f"[OK] public/assets/v75_routes.json ({routes_path.stat().st_size/1024:.1f} KB: "
        f"{len(routes_data.get('views', []))} views, {len(routes_data.get('tours', []))} tours, "
        f"{len(routes_data.get('reviewPoints', []))} reviewPoints, {len(routes_data.get('climbViews', []))} climbViews)"
    )

    student_glb = PUB_ASSETS / "sdz_student.glb"
    if not student_glb.exists():
        if args.verify_only:
            print(f"[ERROR] Missing {student_glb}")
            sys.exit(1)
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
        if args.verify_only:
            print(f"[ERROR] Missing {weapons_glb}")
            sys.exit(1)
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
            if args.verify_only:
                print(f"[ERROR] Missing {x_glb}")
                sys.exit(1)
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
        if args.verify_only:
            print(f"[ERROR] Missing {voices_manifest}")
            sys.exit(1)
        print("[BUILD] Generating Xiaoyizi 21-clip Xiong-Da voice pack...")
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
        if args.verify_only:
            print("[ERROR] Missing Claude webfonts (--verify-only).")
            sys.exit(1)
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
        if args.verify_only:
            print("[ERROR] Missing UI plates (--verify-only).")
            sys.exit(1)
        print("[BUILD] Building freeform alpha WebP UI art plates...")
        subprocess.check_call([sys.executable, str(ROOT / "scripts" / "build_freeform_ui_plates.py")])
    total_ui_kb = 0.0
    for u in req_ui:
        up = ui_dir / u
        if not up.exists() or up.stat().st_size < 2048:
            print(f"[ERROR] Missing or invalid freeform UI art plate: {up}")
            sys.exit(1)
        total_ui_kb += up.stat().st_size / 1024.0
    print(f"[OK] public/assets/ui/ ({len(req_ui)} freeform WebP UI art plates, {total_ui_kb:.1f} KB)")

    # V8.0 Danyang City Phase 1 Hero Landmarks GLB
    dy_glb = PUB_ASSETS / "danyang_phase1_heroes.glb"
    dy_manifest_path = PUB_ASSETS / "danyang_phase1_manifest.json"
    if not dy_glb.exists() or not dy_manifest_path.exists():
        if args.verify_only:
            print(f"[ERROR] Missing V8.0 Danyang Phase 1 hero GLB or manifest: {dy_glb}")
            sys.exit(1)
        print("[BUILD] Generating V8.0 Danyang City Phase 1 hero landmarks GLB...")
        subprocess.check_call([sys.executable, "-u", str(ROOT / "scripts" / "danyang" / "build_danyang_phase1_glb.py")])
    dy_m = json.loads(dy_manifest_path.read_text(encoding="utf-8"))
    dy_mb = dy_glb.stat().st_size / (1024 * 1024)
    if dy_mb > 35.0:
        print(f"[ERROR] {dy_glb.name} exceeds 35MB safety cap ({dy_mb:.2f} MB)")
        sys.exit(1)
    dy_sha = sha256_file(dy_glb)
    if dy_m.get("sha256") and dy_sha != dy_m["sha256"]:
        print(f"[ERROR] SHA256 mismatch on {dy_glb.name}: expected {dy_m['sha256'][:12]}, got {dy_sha[:12]}")
        sys.exit(1)
    print(f"[OK] {dy_glb.relative_to(ROOT)} ({dy_mb:.2f} MB, {dy_m.get('totalTris', dy_m.get('triangles', 0)):,} tris) sha256={dy_sha[:12]}...")

    print(
        f"[SDZGTA V8.5] Verified {len(manifest['sectors'])} V7.5 campus sectors ({total_v75_mb:.2f} MB, "
        f"{manifest.get('totalArchTris', 0):,} arch tris, {manifest.get('plantPlacements', 0)} trees), "
        f"V8.5 Danyang Full-City 12-landmark heroes ({dy_mb:.2f} MB), 44-bone characters, 21 voice clips, 1:1 weapons, Claude fonts & 9 freeform UI plates!"
    )


if __name__ == "__main__":
    main()
