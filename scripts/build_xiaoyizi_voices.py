#!/usr/bin/env python3
"""
SDZGTA V3.2 — Xiaoyizi (小姨子) Xiong-Da Style Funny Voice Pack Generator
Synthesizes 17 Chinese comedic voice lines via edge_tts (zh-CN-YunjianNeural)
and applies ffmpeg vocal-tract formant-lowering + chest-resonance EQ DSP
to produce an earnest, thick, goofy Xiong-Da (熊大) timbre.

Outputs:
  public/assets/voices/<id>.mp3  (17 mono 24kHz 48kbps MP3 clips)
  public/assets/voices/manifest.json
"""
from __future__ import annotations
import asyncio
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "assets" / "voices"
TMP_DIR = ROOT / ".tmp_voices"

VOICE_NAME = "zh-CN-YunjianNeural"
VOICE_RATE = "-10%"
VOICE_PITCH = "-14Hz"

XIONGDA_AF = (
    "asetrate=24000*0.885,"
    "aresample=24000,"
    "atempo=1.08,"
    "equalizer=f=200:width_type=q:w=1.2:g=4.5,"
    "equalizer=f=640:width_type=q:w=1.4:g=2.4,"
    "lowpass=f=7200,"
    "loudnorm=I=-16:TP=-1.5:LRA=11"
)

CLIPS = [
    {
        "id": "select_human_1",
        "category": "select_human",
        "text": "俺叫小姨子，今天咱俩一块儿守省丹中，可别拖俺后腿嗷！",
    },
    {
        "id": "select_frog_1",
        "category": "select_frog",
        "text": "呱！小姨子奶蛙形态上线咯，别看俺脖子长，压枪稳着呢！",
    },
    {
        "id": "morph_frog_1",
        "category": "morph_frog",
        "text": "呱！憋不住咯，俺这就变身金色大奶蛙，看谁还敢欺负俺！",
    },
    {
        "id": "morph_frog_2",
        "category": "morph_frog",
        "text": "大变活蛙咯！这绿色连帽卫衣配俺这金脖子，帅不帅你就说吧！",
    },
    {
        "id": "morph_human_1",
        "category": "morph_human",
        "text": "呼，变回人形啦，眼镜扶正，咱还是省丹中那个斯文靓仔！",
    },
    {
        "id": "taunt_1",
        "category": "taunt",
        "text": "喂，对面那个穿校服滴，放学别走，操场升旗台单挑啊！",
    },
    {
        "id": "taunt_2",
        "category": "taunt",
        "text": "咋回事儿啊，都四点四十了还不放学，这操场咋越走越像做梦呢？",
    },
    {
        "id": "taunt_3",
        "category": "taunt",
        "text": "别躲在树后头猫着啦，俺戴着大眼镜一眼就把你瞅见咯！",
    },
    {
        "id": "taunt_4",
        "category": "taunt",
        "text": "嘿嘿，小姨子今天手感热得发烫，谁来都是给俺送演训分！",
    },
    {
        "id": "taunt_5",
        "category": "taunt",
        "text": "俺跟你说嗷，真打起来俺可不是吃素滴，奶蛙跳起来连直升机都拦不住！",
    },
    {
        "id": "kill_1",
        "category": "kill",
        "text": "漂亮！拿下！这波操作够俺在小卖部吹三天咯！",
    },
    {
        "id": "kill_2",
        "category": "kill",
        "text": "哎呀妈呀，不好意思嗷，手一滑就把你数字解构咯！",
    },
    {
        "id": "headshot_1",
        "category": "headshot",
        "text": "嗷呜，正中眉心！俺这枪法，教官看了都得给俺鼓掌！",
    },
    {
        "id": "hurt_1",
        "category": "hurt",
        "text": "哎呦喂！谁拿滋水枪偷袭俺后背呢，不讲武德嗷！",
    },
    {
        "id": "hurt_2",
        "category": "hurt",
        "text": "疼疼疼！别打俺眼镜框，刚配的新镜片儿可贵着呢！",
    },
    {
        "id": "reload_1",
        "category": "reload",
        "text": "等会儿等会儿别开枪，俺换个弹匣先，马上回来收拾你！",
    },
    {
        "id": "drive_1",
        "category": "drive",
        "text": "坐稳扶好咯！小姨子老司机发车，省丹中秋名山走起！",
    },
    {
        "id": "callout_enemy_1",
        "category": "callout_enemy",
        "text": "注意注意！前面树底下有人猫着呢，跟紧小姨子，准备开火！",
    },
    {
        "id": "callout_loot_1",
        "category": "callout_loot",
        "text": "哇塞！这箱子里出大红物资咯，快来分赃，手慢无嗷！",
    },
    {
        "id": "callout_help_1",
        "category": "callout_help",
        "text": "救命啊兄弟们！俺护甲快碎成渣啦，赶紧给俺扔个医疗包！",
    },
    {
        "id": "callout_extract_1",
        "category": "callout_extract",
        "text": "绿烟升起来咯！揣好宝贝赶紧撤离，四点四十准时放学回家！",
    },
]


def normalize_proxy_env() -> None:
    """Fix aiohttp warning where HTTPS_PROXY uses https://127.0.0.1:PORT."""
    for key in ("HTTPS_PROXY", "https_proxy", "HTTP_PROXY", "http_proxy", "ALL_PROXY", "all_proxy"):
        val = os.environ.get(key)
        if val and val.lower().startswith("https://127.0.0.1:"):
            fixed = "http://" + val[len("https://"):]
            os.environ[key] = fixed


def find_ffmpeg() -> str:
    found = shutil.which("ffmpeg")
    if found:
        return found
    winget = Path(r"C:\Users\zyy20\AppData\Local\Microsoft\WinGet\Links\ffmpeg.exe")
    if winget.exists():
        return str(winget)
    raise FileNotFoundError("ffmpeg executable not found on PATH or WinGet links")


def find_ffprobe(ffmpeg_path: str) -> str | None:
    found = shutil.which("ffprobe")
    if found:
        return found
    candidate = Path(ffmpeg_path).with_name("ffprobe.exe")
    if candidate.exists():
        return str(candidate)
    return None


def probe_duration(mp3_path: Path, ffmpeg_path: str, ffprobe_path: str | None) -> float:
    if ffprobe_path:
        res = subprocess.run(
            [
                ffprobe_path,
                "-v", "error",
                "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1",
                str(mp3_path),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if res.returncode == 0 and res.stdout.strip():
            try:
                return round(float(res.stdout.strip()), 3)
            except ValueError:
                pass
    # Fallback parse ffmpeg stderr
    res = subprocess.run(
        [ffmpeg_path, "-i", str(mp3_path)],
        capture_output=True,
        text=True,
        check=False,
    )
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", res.stderr)
    if m:
        h, mn, s = int(m.group(1)), int(m.group(2)), float(m.group(3))
        return round(h * 3600 + mn * 60 + s, 3)
    return 2.5


async def synthesize_raw(text: str, out_raw: Path, retries: int = 2) -> None:
    import edge_tts

    last_err = None
    for attempt in range(retries + 1):
        try:
            comm = edge_tts.Communicate(
                text=text,
                voice=VOICE_NAME,
                rate=VOICE_RATE,
                pitch=VOICE_PITCH,
            )
            await comm.save(str(out_raw))
            if out_raw.exists() and out_raw.stat().st_size > 512:
                return
            raise RuntimeError(f"Generated raw audio too small: {out_raw}")
        except Exception as exc:
            last_err = exc
            if attempt < retries:
                wait = 1.2 * (attempt + 1)
                print(f"  [retry {attempt + 1}/{retries}] {out_raw.name}: {exc} (wait {wait:.1f}s)")
                await asyncio.sleep(wait)
    raise RuntimeError(f"Failed to synthesize {out_raw.name} after {retries + 1} attempts: {last_err}")


def process_dsp(raw_mp3: Path, final_mp3: Path, ffmpeg_path: str) -> None:
    cmd = [
        ffmpeg_path,
        "-y",
        "-hide_banner",
        "-loglevel", "error",
        "-i", str(raw_mp3),
        "-af", XIONGDA_AF,
        "-ac", "1",
        "-ar", "24000",
        "-b:a", "48k",
        str(final_mp3),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0 or not final_mp3.exists() or final_mp3.stat().st_size < 512:
        raise RuntimeError(f"ffmpeg DSP failed for {final_mp3.name}: {res.stderr.strip()}")


async def main_async() -> int:
    normalize_proxy_env()
    ffmpeg_path = find_ffmpeg()
    ffprobe_path = find_ffprobe(ffmpeg_path)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    TMP_DIR.mkdir(parents=True, exist_ok=True)

    manifest_clips = []
    t0 = time.time()
    print(f"[voices] Generating {len(CLIPS)} Xiong-Da style funny clips for 小姨子...")
    print(f"[voices] TTS={VOICE_NAME} rate={VOICE_RATE} pitch={VOICE_PITCH} | ffmpeg={ffmpeg_path}")

    rebuild_all = "--rebuild" in sys.argv
    try:
        for idx, clip in enumerate(CLIPS, 1):
            cid = clip["id"]
            raw_path = TMP_DIR / f"{cid}_raw.mp3"
            final_path = OUT_DIR / f"{cid}.mp3"

            if rebuild_all or not final_path.exists() or final_path.stat().st_size < 1024:
                await synthesize_raw(clip["text"], raw_path, retries=2)
                process_dsp(raw_path, final_path, ffmpeg_path)
            dur = probe_duration(final_path, ffmpeg_path, ffprobe_path)
            size_kb = final_path.stat().st_size / 1024.0

            manifest_clips.append(
                {
                    "id": cid,
                    "category": clip["category"],
                    "file": f"assets/voices/{cid}.mp3",
                    "text": clip["text"],
                    "durationSec": dur,
                }
            )
            print(f"  [{idx:02d}/{len(CLIPS)}] {cid:16s} | {dur:4.2f}s | {size_kb:5.1f} KB | {clip['text']}")

        manifest = {
            "version": "3.4.0",
            "voiceStyle": "xiaoyizi_xiongda_funny",
            "baseVoice": VOICE_NAME,
            "clips": manifest_clips,
        }
        manifest_path = OUT_DIR / "manifest.json"
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

        total_kb = sum((OUT_DIR / f"{c['id']}.mp3").stat().st_size for c in CLIPS) / 1024.0
        print(
            f"[voices] DONE: {len(manifest_clips)} clips + manifest.json "
            f"({total_kb:.1f} KB total) in {time.time() - t0:.1f}s"
        )
        return 0
    finally:
        shutil.rmtree(TMP_DIR, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(asyncio.run(main_async()))
