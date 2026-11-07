#!/usr/bin/env python3
"""用 Edge TTS（en-US-JennyNeural，語速 -25%）補「單字本身」的音檔 → audio/<單字小寫>.m4a。

單字原本走 Gemini Achernar（batch_tts.py），但那條有每日 100 次上限。Science 補充單字（sciencesup_week*）
一次 34 個字，改走 Edge TTS（沒有日配額，跟例句同一個聲音）。冪等：已存在的跳過，--force 全部重做。
含空格的詞（food chain、life cycle）檔名沿用既有慣例（audio/food chain.m4a，speak() 用 text.trim().toLowerCase() 組路徑）。

用法：
    /Library/Frameworks/Python.framework/Versions/3.11/bin/python3 tools/gen_word_tts_edge.py sciencesup_week01_data.js sciencesup_week02_data.js ...
    ... tools/gen_word_tts_edge.py --all-sciencesup            # sciencesup_week*_data.js 全部
    ... tools/gen_word_tts_edge.py --all-sciencesup --force
需要：~/.local/bin/edge-tts（403 時先 `uv tool upgrade edge-tts`）、ffmpeg。
"""
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

SITE_DIR = Path(__file__).resolve().parent.parent
AUDIO_DIR = SITE_DIR / "audio"
VOICE = "en-US-JennyNeural"
RATE = "-25%"
WORKERS = 4
EDGE_TTS = Path.home() / ".local/bin/edge-tts"

WORD_RE = re.compile(r"""^\s*word:\s*(['"])(.*?)\1\s*,""", re.M)


def words_in(path: Path) -> list[str]:
    return [m.group(2) for m in WORD_RE.finditer(path.read_text(encoding="utf-8"))]


def synthesize(word: str) -> tuple[str, bool, str]:
    dst = AUDIO_DIR / f"{word.strip().lower()}.m4a"
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        mp3 = Path(tmp.name)
    try:
        subprocess.run(
            [str(EDGE_TTS), "--voice", VOICE, f"--rate={RATE}", "--text", word, "--write-media", str(mp3)],
            check=True, capture_output=True,
        )
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(mp3), "-c:a", "aac", "-b:a", "32k", "-ac", "1", "-ar", "24000", str(dst)],
            check=True, capture_output=True,
        )
        return word, True, f"{dst.stat().st_size // 1024} KB"
    except subprocess.CalledProcessError as e:
        return word, False, (e.stderr or b"").decode()[-200:]
    finally:
        mp3.unlink(missing_ok=True)


def main() -> None:
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    force = "--force" in args
    names = [a for a in args if not a.startswith("--")]
    if "--all-sciencesup" in args:
        files = sorted(SITE_DIR.glob("sciencesup_week*_data.js"))
    else:
        files = [SITE_DIR / n for n in names]

    wanted: list[str] = []
    for f in files:
        if not f.exists():
            sys.exit(f"找不到 {f}")
        for w in words_in(f):
            if w not in wanted:
                wanted.append(w)

    todo = [w for w in wanted if force or not (AUDIO_DIR / f"{w.strip().lower()}.m4a").exists()]
    print(f"{len(files)} 個檔、{len(wanted)} 個字，要產生 {len(todo)} 個（已有 {len(wanted) - len(todo)} 個）")

    done = failed = 0
    with ThreadPoolExecutor(max_workers=WORKERS) as pool:
        for word, ok, info in pool.map(synthesize, todo):
            if ok:
                done += 1
                print(f"  ✅ [{done + failed}/{len(todo)}] {word} … {info}")
            else:
                failed += 1
                print(f"  ❌ {word} … {info}")
    print(f"\n完成 {done} 個，失敗 {failed} 個")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
