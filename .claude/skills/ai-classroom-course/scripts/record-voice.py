#!/usr/bin/env python3
"""Records a lesson's narration and feedback lines with the voice the Owner approved.

Voice: 火山引擎豆包 TTS 2.0 "刘飞 2.0" through the JR backend employee-voice route
(`POST /ai-platform/employee-voice/speech`, model `jiangren-voice-doubao2`, voice profile `liufei-2`).
The backend holds the provider key; the caller sends the Owner's own JWT. This is a paid call:
only run it when the Owner has authorised the voice, the scope and a character cap.

Usage:
    TTS_JWT_FILE=<600-permission file with the Owner JWT> \
    TTS_CHAR_CAP=<Owner-approved character cap for the whole series> \
    TTS_LEDGER=<shared ledger json, one per series> \
    python3 record-voice.py lessons/<deck> [--dry-run]

- Writes public/audio/<clip>.mp3 for every segment and every practice feedback line, the clip names
  the fixture builder and the classroom expect (`<segment id>`, `<practice id>--<outcome with : as ->`).
- Skips a clip whose mp3 already exists and whose text hash matches audio/manifest.json, so a rerun only
  records new or changed lines. Changing a line's text re-records just that line.
- One ledger for the whole series counts characters actually sent; it refuses a line that would go past
  the cap (exit 2), so the Owner's cap is a hard stop.
- The Idempotency-Key is derived from deck, clip and text, so retrying the same line never bills twice.
- Rate limited (VOICE_RATE_LIMITED / 429 with that code): waits 65 s and retries the same line, up to 5 times.
- Generation failed (VOICE_GENERATION_FAILED, or the earlier request is stuck in VOICE_REQUEST_PENDING_RECONCILIATION):
  waits 30 s and retries
  with a new Idempotency-Key (suffix -r1, -r2), at most twice; each retry counts towards the cap; then stops.
- Network drop (DNS, reset, timeout): waits 60 s and retries the same line with the same key.
  Quota exhausted or any other error: stops and prints the code. Never switches voice or provider.
- Records provider, model, voice, text hash, audio hash and time in public/audio/manifest.json and sets
  narration voice fields, so stale audio can be detected when the script changes.
"""
import datetime, hashlib, json, os, pathlib, sys, time, urllib.error, urllib.request

ROUTE = "/ai-platform/employee-voice/speech"
MODEL = "jiangren-voice-doubao2"
VOICE = "liufei-2"
API_BASE = os.environ.get("PROD_API_BASE", "https://api.jiangren.com.au").rstrip("/")


def clips(script):
    for section in script["sections"]:
        for segment in section["segments"]:
            yield segment["id"], segment["text"]
        practice = section.get("practice")
        if practice:
            for outcome, line in practice["feedback"].items():
                yield f"{practice['id']}--{outcome.replace(':', '-')}", line["text"]


def sha(text):
    return hashlib.sha256(text.encode()).hexdigest()


def main():
    deck = pathlib.Path(sys.argv[1]).resolve()
    dry = "--dry-run" in sys.argv
    script_path = deck / "narration" / "script.json"
    script = json.loads(script_path.read_text())
    out = deck / "public" / "audio"
    out.mkdir(parents=True, exist_ok=True)
    manifest_path = out / "manifest.json"
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {"clips": {}}

    todo = [(cid, text) for cid, text in clips(script)
            if not ((out / f"{cid}.mp3").exists() and manifest["clips"].get(cid, {}).get("textHash") == sha(text))]
    chars = sum(len(t) for _, t in todo)
    print(f"{script['deckId']}: {len(todo)} clips to record, {chars} characters")
    if dry or not todo:
        return

    cap = int(os.environ.get("TTS_CHAR_CAP", "0"))
    if cap <= 0:
        sys.exit("TTS_CHAR_CAP must be the Owner-approved cap")
    token = pathlib.Path(os.environ["TTS_JWT_FILE"]).read_text().strip()
    ledger_path = pathlib.Path(os.environ["TTS_LEDGER"])
    ledger = json.loads(ledger_path.read_text()) if ledger_path.exists() else {"cap": cap, "used": 0, "calls": []}

    for cid, text in todo:
        if ledger["used"] + len(text) > cap:
            print(f"BLOCKED_CAP used={ledger['used']} +{len(text)} > {cap}")
            sys.exit(2)
        key = "cls-" + sha(f"{script['deckId']}|{cid}|{text}")[:40]
        body = json.dumps({"text": text, "model": MODEL, "voice": VOICE, "response_format": "mp3"}).encode()
        regenerations = 0
        for attempt in range(8):
            req = urllib.request.Request(API_BASE + ROUTE, data=body, method="POST", headers={
                "Authorization": f"Bearer {token}", "Content-Type": "application/json", "Idempotency-Key": key})
            try:
                with urllib.request.urlopen(req, timeout=180) as r:
                    audio = r.read()
                break
            except urllib.error.HTTPError as e:
                detail = e.read().decode(errors="replace")[:300]
                if "VOICE_RATE_LIMITED" in detail and attempt < 5:
                    print(f"  rate limited on {cid}, waiting 65 s"); time.sleep(65); continue
                if ("VOICE_GENERATION_FAILED" in detail or "VOICE_REQUEST_PENDING_RECONCILIATION" in detail) and regenerations < 2:
                    regenerations += 1
                    # The failed generation may still be billed, so it counts towards the cap.
                    ledger["used"] += len(text)
                    ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=1))
                    if ledger["used"] + len(text) > cap:
                        print(f"BLOCKED_CAP used={ledger['used']} +{len(text)} > {cap}")
                        sys.exit(2)
                    key = f"{key[:40]}-r{regenerations}"
                    print(f"  generation failed on {cid}, new generation in 30 s"); time.sleep(30); continue
                print(f"STOP {cid}: HTTP {e.code} {detail}")
                sys.exit(1)
            except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
                # Network drop (DNS, reset, timeout): same key, so a request that did land is not billed twice.
                if attempt < 7:
                    print(f"  network error on {cid} ({e}), retrying in 60 s"); time.sleep(60); continue
                print(f"STOP {cid}: network {e}")
                sys.exit(1)
        else:
            print(f"STOP {cid}: no audio after 8 attempts")
            sys.exit(1)
        (out / f"{cid}.mp3").write_bytes(audio)
        ledger["used"] += len(text)
        ledger["calls"].append({"deck": script["deckId"], "clip": cid, "chars": len(text),
                                "at": datetime.datetime.now(datetime.timezone.utc).isoformat()})
        ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=1))
        manifest["clips"][cid] = {"textHash": sha(text), "audioHash": hashlib.sha256(audio).hexdigest(),
                                  "chars": len(text), "recordedAt": datetime.datetime.now(datetime.timezone.utc).isoformat()}
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
        print(f"  ok {cid} ({len(text)} chars) ledger {ledger['used']}/{cap}")

    manifest.update({"provider": "volcengine-doubao-tts-2", "route": ROUTE, "model": MODEL, "voice": VOICE,
                     "scriptHash": sha(script_path.read_text())})
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
    script["voiceStatus"] = "recorded"
    script["voice"] = {"provider": "volcengine-doubao-tts-2", "model": MODEL, "voice": VOICE,
                       "note": "Owner 2026-12-05 chose 刘飞 2.0 for 30 天入门 AI"}
    script_path.write_text(json.dumps(script, ensure_ascii=False, indent=2) + "\n")
    print("done")


if __name__ == "__main__":
    main()
