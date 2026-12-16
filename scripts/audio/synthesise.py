"""Records every phrase in a manifest with Piper and writes <key>.mp3 files.

Run with the Python that has `piper-tts` and `lameenc` installed (see docs/AUDIO.md):

    python scripts/audio/synthesise.py manifest.json clips/ path/to/fr_FR-siwis-medium.onnx

Safe to re-run: clips that already exist are skipped.
"""
import json
import sys
import time
from pathlib import Path

import lameenc
from piper_tts import PiperVoice


def to_mp3(pcm: bytes, rate: int) -> bytes:
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(rate)
    enc.set_channels(1)
    enc.set_quality(2)
    return bytes(enc.encode(pcm)) + bytes(enc.flush())


def main() -> None:
    manifest_path, out_dir, model_path = sys.argv[1:4]
    items = json.loads(Path(manifest_path).read_text(encoding="utf-8"))
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    voice = PiperVoice.load(model_path)

    todo = [i for i in items if not (out / f"{i['key']}.mp3").exists()]
    print(f"{len(items)} phrases, {len(items) - len(todo)} already done, recording {len(todo)}", flush=True)
    started = time.time()
    for n, item in enumerate(todo, 1):
        pcm = bytearray()
        rate = voice.config.sample_rate
        for chunk in voice.synthesize(item["text"]):
            pcm += chunk.audio_int16_bytes
            rate = chunk.sample_rate
        if not pcm:
            print(f"  EMPTY audio for: {item['text'][:60]}", flush=True)
            continue
        (out / f"{item['key']}.mp3").write_bytes(to_mp3(bytes(pcm), rate))
        if n % 100 == 0 or n == len(todo):
            per = (time.time() - started) / n
            print(f"  {n}/{len(todo)} (~{round(per * (len(todo) - n) / 60, 1)} min left)", flush=True)


if __name__ == "__main__":
    main()
