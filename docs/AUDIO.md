# Lesson audio

Every French phrase the app can speak (phrase tables, dialogue lines, listening questions) has a stored MP3 in the `AudioClip` table, served by `GET /api/audio/[key]`.

- **Key**: `audioKey(text)` in `src/lib/audio-key.ts` (a hash of the normalised text + the voice name). It is synchronous on purpose: iOS only plays audio that starts inside the tap handler.
- **Route**: public, read-only, `Cache-Control: private, immutable` (browser-cached; deliberately not edge-cached, because Vercel's CDN answers Range requests with a full 200 once a file is cached, and iOS Safari needs a 206), supports HTTP Range requests (iOS Safari refuses to play audio otherwise). It never calls an AI/TTS service, so it cannot be abused to spend money.
- **Client**: `src/lib/speech.ts` plays the clip on one shared, tap-unlocked `<audio>` element and falls back to the browser voice if a clip is missing.
- **Texts**: `content/audio-texts.ts` collects every speakable text. A test checks the keys are unique.

## Voice and licence

Piper (GPL engine, used only to produce files; it is not shipped) with `fr_FR-siwis-medium` (CC BY 4.0; SIWIS dataset, fine-tuned from Hi-Fi TTS reader 92, also CC BY 4.0). Attribution is shown on the Settings page. Piper's own docs say the model-card licence covers only that voice's dataset, so get a lawyer to review before commercial launch. The voice is metropolitan French, not Canadian; real recordings should replace it for TCF-style listening items.

## Regenerating clips (after content changes)

One-time setup (any folder outside the repo):

    python -m venv venv
    venv/Scripts/python -m pip install piper-tts lameenc
    venv/Scripts/python -m piper.download_voices fr_FR-siwis-medium --data-dir voices

Then, from the repo:

    npx tsx scripts/audio-manifest.ts manifest.json
    venv/Scripts/python scripts/audio/synthesise.py manifest.json clips voices/fr_FR-siwis-medium.onnx
    npx tsx scripts/audio-import.ts manifest.json clips        # DATABASE_URL = dev DB; export it for production

All steps skip work already done, so re-running only records new or changed phrases. Changing `AUDIO_VOICE` changes every key and re-records everything.

## Updating only the lab questions

After adding lab items, record the new clips as above, then re-seed just the TCF-style banks (about a minute instead of ~20):

    SEED_ONLY=labs npx prisma db seed    # DATABASE_URL = dev DB; export it for production
