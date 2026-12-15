#!/usr/bin/env python3
"""Records a lesson written as a conversation (narration/script.json segments with "lines") with
Doubao Seed Audio 1.5, then cuts each page into the deck's clips and checks every clip.

PAID (about CNY 1 per minute of audio). Run it only when the Owner authorised the scope and a minute cap.
Free: --dry-run, --print-prompts, --check, --cut-only.

    SEED_CAP_MIN=<minutes for this authorisation> SEED_LEDGER=<ledger json> \\
    python3 record-dialogue.py lessons/<deck> [--only page,page] [--redo page,page] [--finish]

    --dry-run        what would be recorded, and roughly how many minutes
    --print-prompts  the exact text sent for each page
    --cut-only       cut and check the takes already on disk, no API call
    --check          check the published clips again (transcription, numbers, ends, levels)
    --only A,B       work on these pages only (page id = slide id, or a feedback clip id)
    --redo A,B       record these pages again even though a take exists
    --pace auto      shorten pauses to a third of a second and bring every page to about 285 characters a minute
                     (free, pitch unchanged, at most 20% faster, never slower). Seed Audio has no speed setting and
                     its pages come out anywhere from 190 to 300. A number (--pace 1.15) speeds up every page alike.
                     Kept in the manifest, so later runs of the lesson use the same
    --finish         when every clip is recorded and passes, set voice and voiceStatus in script.json
    --accept A,B     with --finish: pages you listened to and found right although the check objects

One page (slide) is ONE take, so people really answer each other; feedback replies are takes of their own.
Takes are kept outside the repo (~/.cache/jr-classroom-takes/<deck>) under the hash of what was asked, so a
rerun only records pages whose script changed. The ledger counts billed milliseconds; a page whose
estimated length would pass the cap is not started (exit 2). Lines are found with local whisper-cli and
silence detection; nothing else is sent anywhere. The key is read from
~/.config/volcengine/ark-api-key.env and is never printed. macOS only (uses the system's pinyin).
"""
import array, ctypes, ctypes.util, datetime, hashlib, json, math, os, pathlib, re, subprocess, sys
import tempfile, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

URL = "https://ark.cn-beijing.volces.com/api/v3/contents/generations"
MODEL = "doubao-seed-audio-1-5-261128"
PROVIDER = "volcengine-ark-seed-audio"
VOICE = "seed-audio-cast-1"
CAST = {
    "xiaofei": ("小飞老师", "zh_male_liufei_uranus_bigtts",
                "是三十岁出头的青年男性，普通话标准，嗓音温和带笑意，像坐在旁边带朋友做事，语速偏快，说话利落，字和字之间紧凑"),
    "xiaohua": ("小花老师", "zh_female_vv_uranus_bigtts",
                "是三十岁左右的女老师，普通话标准，声音沉稳清晰，语速偏快，句子之间不停顿，话不多但每句都准，像在指着屏幕带人核对"),
    "xiaolin": ("小林", "zh_female_xiaohe_uranus_bigtts",
                "是二十五岁左右的年轻女性，零基础刚学编程两周，声音轻快自然，反应快，会嘀咕，会自己笑自己"),
}
MALE = {"xiaofei"}
ROOM = "安静的房间，没有背景音乐，没有环境声。{n}坐在同一台电脑前正常聊天，语速比平时聊天快两成，一句接一句，接话紧凑自然，不播音腔，也不抢话。"
ALONE = "安静的房间，没有背景音乐，没有环境声。像当面回应坐在旁边的学生，语速比平时聊天快两成，不播音腔。"
# How it was asked until 2026-12-15 (came out slow, about 220 characters a minute). Only to find those takes again.
OLD_WORDS = [("语速偏快，说话利落，字和字之间紧凑", "不急不慢"), ("语速偏快，句子之间不停顿，", "语速平稳，"), ("语速比平时聊天快两成，一句接一句，接话紧凑自然", "接话自然"), ("学生，语速比平时聊天快两成，", "学生，")]
PAUSE = 0.32          # the longest pause --pace leaves, seconds
TARGET_SPEED, MOST = 285, 1.2   # --pace auto: characters a minute, and the most a voice is sped up
SLOWEST = 255         # characters a minute; the 刘飞 2.0 lessons run at 280
TARGET_LUFS = -23.3   # the level of the recorded 刘飞 2.0 lessons (median of 60 clips)
LINE_SPREAD = 1.5     # LU a single line may stay away from the target, so whispers remain softer
RATE = 16000
MODELS = pathlib.Path.home() / ".cache/jr-media-models"
lock = threading.Lock()


def sha(v): return hashlib.sha256(v if isinstance(v, bytes) else v.encode()).hexdigest()
def now(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def run(*a, **k): return subprocess.run([str(x) for x in a], check=True, capture_output=True, **k)


# ───────────── script → pages ─────────────

def pages(script):
    """[{id, clips: [{id, text, lines}]}] — one per slide, then one per feedback reply."""
    for section in script["sections"]:
        yield {"id": section["id"], "clips": [{"id": s["id"], "text": s["text"], "lines": s["lines"]} for s in section["segments"]]}
        practice = section.get("practice")
        for outcome, line in (practice or {}).get("feedback", {}).items():
            cid = f"{practice['id']}--{outcome.replace(':', '-')}"
            yield {"id": cid, "clips": [{"id": cid, "text": line["text"], "lines": line["lines"]}]}


def page_lines(page): return [l for c in page["clips"] for l in c["lines"]]
def spoken(line): return line.get("say", line["text"])


def prompt_of(page):
    lines = page_lines(page)
    who = list(dict.fromkeys(l["who"] for l in lines))
    cast = [f"{CAST[w][0]}@音频{i + 1} {CAST[w][2]}" for i, w in enumerate(who)]
    room = ALONE if len(who) == 1 else ROOM.format(n={2: "两个人", 3: "三个人"}[len(who)])
    talk = [f"{CAST[l['who']][0]}{l['tone'].removesuffix('说')}说：“{spoken(l).replace('“', '「').replace('”', '」')}”" for l in lines]
    return "\n".join(cast + [room]) + "\n\n" + "\n".join(talk), [CAST[w][1] for w in who]


def estimate_ms(page): return int(sum(len(spoken(l)) for l in page_lines(page)) / 4.2 * 1000) + 800


# ───────────── the paid call ─────────────

def generate(key, page):
    text, speakers = prompt_of(page)
    body = {"model": MODEL, "output_format": "mp3", "content": [{"type": "text", "text": text}] + [
        {"type": "audio_url", "audio_url": {"url": f"speaker://{s}"}, "role": "reference_audio"} for s in speakers]}
    for attempt in range(6):
        req = urllib.request.Request(URL, data=json.dumps(body, ensure_ascii=False).encode(), method="POST",
                                     headers={"Content-Type": "application/json", "Authorization": "Bearer " + key})
        try:
            data = json.load(urllib.request.urlopen(req, timeout=600))
            break
        except urllib.error.HTTPError as e:
            detail = e.read()[:300].decode("utf8", "replace")
            if e.code == 429 and attempt < 5:
                time.sleep(20 * (attempt + 1)); continue
            raise RuntimeError(f"{page['id']}: HTTP {e.code} {detail}")
    ms = int(data["usage"]["duration_ms"])
    audios = data["content"]["audios"]
    first = audios[0] if isinstance(audios, list) else audios
    return (first["url"] if isinstance(first, dict) else first), ms


def record(todo, takes, deck_id):
    cap = float(os.environ["SEED_CAP_MIN"]) * 60000
    ledger_path = pathlib.Path(os.environ["SEED_LEDGER"])
    ledger = json.loads(ledger_path.read_text()) if ledger_path.exists() else {"billed_ms": 0, "calls": []}
    env = (pathlib.Path.home() / ".config/volcengine/ark-api-key.env").read_text()
    key = re.search(r"^ARK_API_KEY=(.+)$", env, re.M).group(1).strip().strip('"')
    held = {"ms": 0}
    stopped, failed = [], []

    def one(page):
        want = int(estimate_ms(page) * 1.3)
        with lock:
            if ledger["billed_ms"] + held["ms"] + want > cap:
                stopped.append(page["id"]); return
            held["ms"] += want
        try:
            url, ms = generate(key, page)
            with lock:  # billed even if the download below fails
                ledger["billed_ms"] += ms
                ledger["calls"].append({"deck": deck_id, "page": page["id"], "ms": ms, "at": now()})
                ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=1))
            audio = urllib.request.urlopen(url, timeout=120).read()
            take_path(takes, page, fresh=True).write_bytes(audio)
            print(f"recorded {page['id']} {ms / 1000:.1f}s  total {ledger['billed_ms'] / 60000:.2f} min", flush=True)
        except Exception as e:  # keep the other pages going; report at the end
            failed.append(f"{page['id']}: {e}")
        finally:
            with lock: held["ms"] -= want

    with ThreadPoolExecutor(3) as pool: list(pool.map(one, todo))
    for f in failed: print("FAILED", f)
    if stopped: print(f"STOPPED at the cap ({cap / 60000:.1f} min), not recorded: {', '.join(stopped)}")
    return 2 if stopped else 1 if failed else 0


def take_path(takes, page, fresh=False):
    """Where the take of this page is or will be; a take asked for in the old words still counts."""
    text, speakers = prompt_of(page)
    name = lambda t: takes / f"{page['id']}.{sha(MODEL + t + '|'.join(speakers))[:16]}.mp3"
    head, talk = text.split("\n\n", 1)
    for new, old in OLD_WORDS: head = head.replace(new, old)
    before = name(head + "\n\n" + talk)
    return before if before.exists() and not name(text).exists() and not fresh else name(text)


# ───────────── words → comparable syllables ─────────────

_cf = None
def pinyin(ch):
    global _cf
    if _cf is None:
        _cf = ctypes.CDLL(ctypes.util.find_library("CoreFoundation"))
        for name in ("CFStringCreateWithCString", "CFStringCreateMutableCopy"):
            getattr(_cf, name).restype = ctypes.c_void_p
        _cf.CFStringCreateWithCString.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_uint32]
        _cf.CFStringCreateMutableCopy.argtypes = [ctypes.c_void_p, ctypes.c_long, ctypes.c_void_p]
        _cf.CFStringTransform.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_bool]
        _cf.CFStringGetCString.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_long, ctypes.c_uint32]
        _cf.CFRelease.argtypes = [ctypes.c_void_p]
    if ch in _py: return _py[ch]
    utf8 = 0x08000100
    s = _cf.CFStringCreateWithCString(None, ch.encode(), utf8)
    m = _cf.CFStringCreateMutableCopy(None, 0, s)
    for t in ("kCFStringTransformMandarinLatin", "kCFStringTransformStripCombiningMarks"):
        _cf.CFStringTransform(m, None, ctypes.c_void_p.in_dll(_cf, t), False)
    buf = ctypes.create_string_buffer(64)
    _cf.CFStringGetCString(m, buf, 64, utf8)
    _cf.CFRelease(m); _cf.CFRelease(s)
    _py[ch] = buf.value.decode().strip().lower()
    return _py[ch]
_py = {"得": "de", "的": "de", "地": "de", "不": "bu", "行": "hang", "哪": "na", "那": "na", "嗯": "en", "零": "ling", "两": "er"}

DIGITS = "零一二三四五六七八九"
def number_zh(n):
    """Integer 0–9999 as it is said."""
    if n < 10: return DIGITS[n]
    out, zero = "", False
    for unit, name in ((1000, "千"), (100, "百"), (10, "十"), (1, "")):
        d = n // unit % 10
        if d: out += ("零" if zero and out else "") + DIGITS[d] + name; zero = False
        elif out: zero = True
    return out[1:] if out.startswith("一十") else out


def units(text):
    """Comparable syllables of a sentence: pinyin without tones, English letter by letter, numbers as said."""
    text = re.sub(r"(\d+)\.(\d+)", lambda m: number_zh(int(m[1])) + "点" + "".join(DIGITS[int(c)] for c in m[2]), text)
    text = re.sub(r"\d{1,4}", lambda m: number_zh(int(m[0])), text)
    text = re.sub(r"(?<=[A-Za-z])\s*\.\s*(?=[A-Za-z])", "点", text)
    out = []
    for i, ch in enumerate(text):
        if "㐀" <= ch <= "鿿": out.append((pinyin(ch), ch))
        elif ch.isascii() and ch.isalpha(): out.append((ch.lower(), ch))
    return out


def near(a, b):
    """Same syllable, or one a local transcriber commonly mixes up (zh/z, ng/n, n/l)."""
    if a == b: return True
    if len(a) == 1 or len(b) == 1: return False
    f = lambda s: re.sub(r"ng$", "n", re.sub(r"^(zh|ch|sh)", lambda m: m[0][0], s)).replace("l", "n", 1 if s[0] == "l" else 0)
    return f(a) == f(b)


def align(want, got):
    """Global alignment; returns for each wanted index the matched got index or None."""
    n, m = len(want), len(got)
    score = [[-j for j in range(m + 1)]] + [[-i - 1] + [0] * m for i in range(n)]
    for i in range(1, n + 1):
        row, up, a = score[i], score[i - 1], want[i - 1]
        for j in range(1, m + 1):
            row[j] = max(up[j - 1] + (2 if a == got[j - 1] else 1 if near(a, got[j - 1]) else -1), up[j] - 1, row[j - 1] - 1)
    pairs, i, j = [None] * n, n, m
    while i and j:
        a, b = want[i - 1], got[j - 1]
        if score[i][j] == score[i - 1][j - 1] + (2 if a == b else 1 if near(a, b) else -1):
            pairs[i - 1] = j - 1; i -= 1; j -= 1
        elif score[i][j] == score[i - 1][j] - 1: i -= 1
        else: j -= 1
    return pairs


# ───────────── audio ─────────────

def pcm(path):
    raw = run("ffmpeg", "-v", "error", "-i", path, "-ac", 1, "-ar", RATE, "-f", "s16le", "-").stdout
    return array.array("h", raw)


def levels(samples, step=160):
    """dBFS of every 10 ms."""
    out = []
    for i in range(0, len(samples) - step + 1, step):
        e = sum(s * s for s in samples[i:i + step]) / step
        out.append(10 * math.log10(e / 32768 ** 2) if e else -100.0)
    return out


def pitch(samples, start_ms, end_ms):
    """Median voice pitch (Hz) of a stretch, to tell a male voice from a female one."""
    x = samples[int(start_ms * 16):int(end_ms * 16)]
    x = [(x[i] + x[i + 1]) / 2 for i in range(0, len(x) - 1, 2)]  # 8 kHz
    found = []
    hop = max(400, len(x) // 40)
    for at in range(0, len(x) - 440, hop):
        w = x[at:at + 440]
        e = sum(v * v for v in w[:320])
        if e / 320 < 300 ** 2: continue
        best, lag = 0, 0
        for k in range(20, 115):
            c = sum(w[i] * w[i + k] for i in range(0, 320, 2)) * 2
            e2 = sum(w[i + k] ** 2 for i in range(0, 320, 2)) * 2
            r = c / math.sqrt(e * e2 + 1)
            if r > best * 1.03: best, lag = r, k
        if best > 0.6: found.append(8000 / lag)
    found.sort()
    return found[len(found) // 2] if len(found) >= 3 else None


def transcribe(path, model="small"):
    """(text, [(syllable, char, ms)]) with local whisper.cpp."""
    with tempfile.TemporaryDirectory() as tmp:
        wav = pathlib.Path(tmp) / "a.wav"
        for pad in (0.6, 1.1, 0.3):  # whisper.cpp aborts on a few exact lengths; another pause at the end gets past it
            run("ffmpeg", "-v", "error", "-y", "-i", path, "-af", f"apad=pad_dur={pad}", "-ac", 1, "-ar", RATE, wav)
            try:
                run("whisper-cli", "-m", MODELS / {"small": "ggml-small-q5_1.bin", "base": "ggml-base.bin"}[model], "-l", "zh", "-nfa", "-dtw", model, "-mc", 0, "-np",
                    "-ojf", "-of", wav.with_suffix(""), "--prompt", "以下是普通话的对话。", "-f", wav)
                break
            except subprocess.CalledProcessError:
                if pad == 0.3: raise
        data = json.loads(wav.with_suffix(".json").read_bytes().decode("utf8", "surrogateescape"))
    tokens = [t for s in data["transcription"] for t in s["tokens"] if not t["text"].startswith("[_")]
    blob, times = b"", []
    for t in tokens:  # a Chinese character may be split over tokens: join the bytes first
        b = t["text"].encode("utf8", "surrogateescape")
        at = t["t_dtw"] * 10 if t.get("t_dtw", -1) >= 0 else (t["offsets"]["from"] + t["offsets"]["to"]) / 2
        blob += b; times += [at] * len(b)
    text, char_times, pos = blob.decode("utf8", "ignore"), [], 0
    for ch in text:
        pos = blob.index(ch.encode(), pos)
        char_times.append(times[pos]); pos += len(ch.encode())
    out = []
    for piece in re.finditer(r"\d+(?:\.\d+)?|[A-Za-z]+(?:\s*\.\s*[A-Za-z]+)*|[㐀-鿿]", text):
        for syl, ch in units(piece[0]): out.append((syl, ch, char_times[piece.start()]))
    return text.strip(), out


def find_lines(page, samples, heard):
    """Start of each line in the take (ms) and the quiet stretch before it: [(start, quiet_from, quiet_to, ok)]."""
    lv = levels(samples)
    top = sorted(lv)[int(len(lv) * 0.9)]
    floor = max(top - 30, sorted(lv)[int(len(lv) * 0.03)] + 4)
    quiet, i = [], 0
    while i < len(lv):
        if lv[i] < floor:
            j = i
            while j < len(lv) and lv[j] < floor: j += 1
            if j - i >= 8: quiet.append((i * 10, j * 10))
            i = j
        else: i += 1
    want, owner = [], []
    for n, line in enumerate(page_lines(page)):
        for syl, _ in units(spoken(line)): want.append(syl); owner.append(n)
    pairs = align(want, [h[0] for h in heard])
    total = len(lv) * 10
    first = quiet[0][1] if quiet and quiet[0][0] == 0 else 0
    out = [(first, 0, first, True)]
    for n in range(1, len(page_lines(page))):
        before = [heard[p][2] for p, o in zip(pairs, owner) if p is not None and o < n][-1:] or [0]
        after = [heard[p][2] for p, o in zip(pairs, owner) if p is not None and o >= n][:1] or [total]
        prev = out[-1][0]
        near_by = [q for q in quiet if q[1] > before[0] - 250 and q[0] < after[0] + 150 and q[0] > prev + 200 and q[1] < total]
        if near_by:
            a, b = max(near_by, key=lambda q: (q[1] - q[0]) - 0.6 * abs(q[1] - after[0]) * (abs(q[1] - after[0]) > 200))
            out.append((b, a, b, True))
        else:  # no pause at all: the quietest moment between the two words
            lo, hi = int(max(before[0], prev + 200) / 10), int(after[0] / 10) + 1
            at = min(range(lo, max(hi, lo + 1)), key=lambda k: lv[min(k, len(lv) - 1)]) * 10
            out.append((at, at, at, False))
    tail = quiet[-1][0] if quiet and quiet[-1][1] >= total - 20 else total
    return out, tail, total


def loudness(path_or_args, at=None):
    args = ["ffmpeg", "-hide_banner", "-nostats"]
    if at: args += ["-ss", f"{at[0] / 1000:.3f}", "-t", f"{max(0.45, (at[1] - at[0]) / 1000):.3f}"]
    log = run(*args, "-i", path_or_args, "-af", "apad=pad_dur=0.4,ebur128=peak=true", "-f", "null", "-").stderr.decode("utf8", "replace")
    return float(re.findall(r"I:\s+(-?[\d.]+|-inf)", log)[-1].replace("-inf", "-70"))


def quicken(wav, pace):
    """Shortens the pauses of a cut clip and speaks it faster. Returns old ms → new ms."""
    log = run("ffmpeg", "-hide_banner", "-nostats", "-i", wav, "-af", "silencedetect=noise=-38dB:d=0.3", "-f", "null", "-").stderr.decode("utf8", "replace")
    found = zip(re.findall(r"silence_start: (-?[\d.]+)", log), re.findall(r"silence_end: ([\d.]+)", log))
    # the start and the end of a pause stay, so breaths and word endings are not touched
    gone = [(float(a) + PAUSE / 2, float(b) - PAUSE / 2) for a, b in found if float(b) - float(a) > PAUSE and float(a) > 0.02]
    inside = "+".join(f"between(t,{a:.3f},{b:.3f})" for a, b in gone) or "0"
    out = wav.with_suffix(".pace.wav")
    run("ffmpeg", "-v", "error", "-y", "-i", wav, "-af",
        f"asetnsamples=120,aselect='not({inside})',asetpts=N/SR/TB,apad=pad_dur=0.15" + (f",atempo={pace}" if pace != 1 else ""), out)
    out.replace(wav)
    return lambda ms: int((ms - 1000 * sum(max(0, min(b, ms / 1000) - a) for a, b in gone)) / pace)


def page_pace(page, take):
    """How much faster this page has to be spoken, once its pauses are short, to reach TARGET_SPEED."""
    quiet = -38 + loudness(take) - TARGET_LUFS
    log = run("ffmpeg", "-hide_banner", "-nostats", "-i", take, "-af", f"silencedetect=noise={quiet:.1f}dB:d=0.3", "-f", "null", "-").stderr.decode("utf8", "replace")
    pauses = sum(max(0, float(s) - PAUSE) for s in re.findall(r"silence_duration: ([\d.]+)", log))
    minutes = (len(pcm(take)) / RATE - pauses) / 60
    speed = sum(len(units(spoken(l))) for l in page_lines(page)) / minutes
    return round(max(1.0, min(MOST, TARGET_SPEED / speed)), 3)


def cut(page, take, out_dir, pace=None):
    """Cuts one take into its clips. Returns {clip id: manifest entry} and notes for the report."""
    samples = pcm(take)
    _, heard = transcribe(take)
    if pace == "auto": pace = page_pace(page, take)
    starts, tail, total = find_lines(page, samples, heard)
    hints = take.with_suffix(".pauses.json")  # {"line number from 0": [quiet from, quiet to]} in ms, where the search picked the wrong pause
    if hints.exists():
        for k, (q0, q1) in json.loads(hints.read_text()).items(): starts[int(k)] = (q1, q0, q1, True)
    lines, notes, entries, n = page_lines(page), [], {}, 0
    ends = [s[1] for s in starts[1:]] + [tail]
    lv = levels(samples)  # a finished take dies away to silence; one that stops loud lost its last word
    hard_end = max(lv[-3:]) > sorted(lv)[int(len(lv) * 0.9)] - 25
    if hard_end: notes.append(f"{page['id']}: the take stops on sound, the last word is cut off; record it again")
    for clip in page["clips"]:
        last = n + len(clip["lines"]) - 1
        # 90 ms of air before the first word, up to 300 ms after the last one
        a = max(starts[n][0] - 90, (starts[n][1] + starts[n][2]) / 2 if n else 0)
        room = (starts[last + 1][1] + starts[last + 1][2]) / 2 if last + 1 < len(starts) else total
        b = min(ends[last] + 300, room)
        gains = []
        for k in range(n, last + 1):
            if k and not starts[k][3]: notes.append(f"{clip['id']}: no pause before line {k - n + 1} ({spoken(lines[k])[:10]}…)")
            off = TARGET_LUFS - loudness(take, (starts[k][0], ends[k]))
            gains.append(max(-12.0, min(12.0, off - max(-LINE_SPREAD, min(LINE_SPREAD, off)))))
        # gain steps sit in the middle of the pause between two lines
        expr = f"{gains[-1]:.2f}"
        for k in range(last - 1, n - 1, -1):
            mid = ((starts[k + 1][1] + starts[k + 1][2]) / 2 - a) / 1000
            expr = f"if(lt(t,{mid:.3f}),{gains[k - n]:.2f},{expr})"
        length = (b - a) / 1000
        target = out_dir / f"{clip['id']}.mp3"
        tmp = target.with_suffix(".tmp.wav")
        run("ffmpeg", "-v", "error", "-y", "-i", take, "-ac", 1, "-ar", 24000, "-af",
            f"atrim={a / 1000:.3f}:{b / 1000:.3f},asetpts=PTS-STARTPTS,asetnsamples=240,volume='pow(10,({expr})/20)':eval=frame,"
            f"afade=t=in:d=0.02,afade=t=out:st={max(0, length - 0.06):.3f}:d=0.06", tmp)
        moved = int
        if pace:
            run("ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"volume={TARGET_LUFS - loudness(tmp):.2f}dB", "-c:a", "pcm_f32le", tmp.with_suffix(".lv.wav"))
            tmp.with_suffix(".lv.wav").replace(tmp)
            moved = quicken(tmp, pace)
        run("ffmpeg", "-v", "error", "-y", "-i", tmp, "-af",
            f"volume={TARGET_LUFS - loudness(tmp):.2f}dB,alimiter=limit=0.8:level=false", "-ac", 1, "-ar", 24000, "-b:a", "64k", target)
        tmp.unlink()
        entries[clip["id"]] = {"textHash": sha(clip["text"]), "audioHash": sha(target.read_bytes()), "chars": len(clip["text"]),
                               "recordedAt": datetime.datetime.fromtimestamp(take.stat().st_mtime, datetime.timezone.utc).isoformat(),
                               "lines": [{"who": lines[k]["who"], "startMs": 0 if k == n else moved(starts[k][0] - a)} for k in range(n, last + 1)],
                               "take": take.stem.rsplit(".", 1)[-1]}
        n = last + 1
    if hard_end: entries[page["clips"][-1]["id"]]["hardEnd"] = True
    return entries, notes


# ───────────── the check ─────────────

NUMBER = "零一二三四五六七八九十百千"
def word_problems(clip, heard):
    """Missing, extra or different words and numbers, against the script."""
    want = [u for l in clip["lines"] for u in units(spoken(l))]
    got = [(h[0], h[1]) for h in heard]
    pairs = align([w[0] for w in want], [g[0] for g in got])
    missing = "".join(w[1] if p is None else " " for w, p in zip(want, pairs)).split()
    used = {p for p in pairs if p is not None}
    extra = "".join(g[1] if i not in used else " " for i, g in enumerate(got)).split()
    wrong = [(want[i][1], got[p][1]) for i, p in enumerate(pairs) if p is not None and not near(want[i][0], got[p][0])]
    cjk = lambda runs: [r for r in runs if re.search("[㐀-鿿]", r)]
    bad = [f"missing 「{r}」" for r in cjk(missing) if len(r) >= 2]
    bad += [f"extra 「{r}」" for r in cjk(extra) if len(r.strip("哈呵嘿啊嗯")) >= 2]  # a laugh is not an extra word
    for i, p in enumerate(pairs):
        w = want[i][1]
        if w in NUMBER and (p is None or not near(want[i][0], got[p][0])):
            bad.append(f"number 「{w}」 heard as 「{got[p][1] if p is not None else ''}」 after 「{''.join(x[1] for x in want[max(0, i - 4):i])}」")
    errors = len(wrong) + sum(map(len, missing)) + sum(map(len, extra))
    if errors > max(3, 0.2 * len(want)): bad.append(f"{errors} of {len(want)} syllables differ")
    for side, i in (("first", 0), ("last", len(want) - 1)):
        if pairs[i] is None and "㐀" <= want[i][1] <= "鿿": bad.append(f"{side} word 「{want[i][1]}」 not heard")
    return bad


def check_clip(clip, entry, path):
    """Problems of one clip: missing, extra or different words, wrong numbers, clipped ends, wrong voice."""
    bad = []
    if entry["textHash"] != sha(clip["text"]): return ["stale: the script changed after recording"], 0
    if entry["audioHash"] != sha(path.read_bytes()): return ["the file is not the recorded one"], 0
    text, heard = transcribe(path)
    words = word_problems(clip, heard)
    if words:  # a second local model gets a say before a page is called wrong
        text2, heard2 = transcribe(path, "base")
        if word_problems(clip, heard2): text += f"\n{'':10}also:   {text2}"
        else: words = []
    bad += words
    samples = pcm(path)
    lv = levels(samples)
    top = sorted(lv)[int(len(lv) * 0.9)]
    if max(lv[:2]) > top - 14: bad.append("starts on sound (clipped start)")
    if max(lv[-5:-1]) > top - 14: bad.append("ends on sound (clipped end)")
    if entry.get("hardEnd"): bad.append("the take stops on sound (last word cut off)")
    edges = [l["startMs"] for l in entry["lines"]] + [len(lv) * 10]
    if [l["who"] for l in entry["lines"]] != [l["who"] for l in clip["lines"]] or sorted(edges) != edges: bad.append("line starts out of order")
    hz = []
    for k, line in enumerate(clip["lines"]):
        f = pitch(samples, edges[k], edges[k + 1]); hz.append(round(f) if f else None)
        if f and (f > 190 if line["who"] in MALE else f < 160): bad.append(f"line {k + 1} pitch {f:.0f} Hz does not sound like {line['who']}")
    print(f"{clip['id']:28} {len(lv) / 100:5.1f}s {loudness(path):6.1f} LUFS  pitch {hz}  {'; '.join(bad) or 'ok'}")
    if bad: print(f"{'':10}script: {' '.join(spoken(l) for l in clip['lines'])}\n{'':10}heard:  {text}")
    return bad, loudness(path)


# ───────────── main ─────────────

def option(name):
    return set(sys.argv[sys.argv.index(name) + 1].split(",")) if name in sys.argv else set()


def main():
    deck = pathlib.Path(sys.argv[1])
    script_path = deck / "narration/script.json"
    script = json.loads(script_path.read_text())
    missing = [s["id"] for x in script["sections"] for s in x["segments"] if not s.get("lines")]
    if missing: raise SystemExit(f"{deck.name}: no dialogue lines in {', '.join(missing[:4])}… (see references/thirty-days-series.md 4b)")
    out = deck / "public/audio"
    mf = out / "manifest.json"
    manifest = json.loads(mf.read_text()) if mf.exists() else {}
    if manifest.get("clips") and manifest.get("provider") != PROVIDER:
        raise SystemExit(f"{deck.name} is already recorded with {manifest.get('voice')}; recorded lessons stay as they are")
    every = list(pages(script))
    only, redo = option("--only"), option("--redo")
    unknown = (only | redo) - {p["id"] for p in every}
    if unknown: raise SystemExit(f"unknown page: {', '.join(unknown)}; pages are {', '.join(p['id'] for p in every)}")
    work = [p for p in every if not (only or redo) or p["id"] in only | redo]
    takes = pathlib.Path(os.environ.get("SEED_TAKES", pathlib.Path.home() / ".cache/jr-classroom-takes")) / deck.name
    code = 0
    if "--print-prompts" in sys.argv:
        for p in work: print(f"── {p['id']}\n{prompt_of(p)[0]}\n")
        return 0
    pace = sys.argv[sys.argv.index("--pace") + 1] if "--pace" in sys.argv else manifest.get("pace")
    if pace and pace != "auto": pace = float(pace)
    if pace and pace != "auto" and not 1 <= pace <= 1.25: raise SystemExit("--pace is between 1 and 1.25")
    if pace != manifest.get("pace") and (only or redo) and manifest.get("clips"): raise SystemExit("a new --pace is for the whole lesson, without --only/--redo")
    if "--check" not in sys.argv:
        todo = [p for p in work if p["id"] in redo or not take_path(takes, p).exists()]
        print(f"{deck.name}: {len(every)} pages, {len(todo)} to record, about {sum(map(estimate_ms, todo)) / 60000:.1f} min")
        if "--dry-run" in sys.argv: return 0
        takes.mkdir(parents=True, exist_ok=True); out.mkdir(parents=True, exist_ok=True)
        if "--cut-only" not in sys.argv and todo: code = record(todo, takes, deck.name)
        manifest = {"provider": PROVIDER, "route": "volcengine-ark", "model": MODEL, "voice": VOICE, "cast": script["cast"],
                    "scriptHash": "", **({"pace": pace} if pace else {}), "clips": manifest.get("clips", {})}
        ready = [p for p in work if take_path(takes, p).exists()]
        with ThreadPoolExecutor(3) as pool: results = list(pool.map(lambda p: cut(p, take_path(takes, p), out, pace), ready))
        for entries, notes in results:
            manifest["clips"].update(entries)
            for n in notes: print("note ", n)
        order = [c["id"] for p in every for c in p["clips"]]
        for stale in set(manifest["clips"]) - set(order): (out / f"{stale}.mp3").unlink(missing_ok=True)
        manifest["clips"] = {c: manifest["clips"][c] for c in order if c in manifest["clips"]}
        manifest["scriptHash"] = sha(script_path.read_bytes())
        mf.write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n")

    bad, lufs, total, said, ms = [], [], 0, 0, 0
    for p in work:
        for clip in p["clips"]:
            entry, path = manifest.get("clips", {}).get(clip["id"]), out / f"{clip['id']}.mp3"
            if not entry or not path.exists(): bad.append(p["id"]); print(f"{clip['id']:28} not recorded"); continue
            problems, level = check_clip(clip, entry, path)
            if lufs and abs(level - lufs[-1]) > 2.5: problems = problems + ["level jump"]; print(f"{'':10}level jump from {lufs[-1]:.1f} to {level:.1f} LUFS")
            lufs.append(level); total += 1
            said += sum(len(units(spoken(l))) for l in clip["lines"]); ms += len(pcm(path)) / RATE * 1000
            if problems: bad.append(p["id"])
    bad = list(dict.fromkeys(bad))
    print(f"\n{deck.name}: {total} clips checked, {'all pass' if not bad else 'look at: ' + ','.join(bad)}")
    speed = said / ms * 60000 if ms else 0
    print(f"{speed:.0f} characters a minute" + ("" if speed >= SLOWEST else f" — slow, the other lessons run at about 280; use --pace"))
    if "--finish" in sys.argv:
        if speed < SLOWEST: raise SystemExit("not finished: the lesson is too slow")
        if len(work) != len(every): raise SystemExit("--finish needs the whole lesson, without --only/--redo")
        if set(bad) - option("--accept"): raise SystemExit("not finished: re-take the pages above, or --accept the ones you have read and found right")
        script["voiceStatus"] = "recorded"
        script["voice"] = {"provider": PROVIDER, "model": MODEL, "voice": VOICE,
                           "note": "对话录制（Seed Audio 1.5）：" + "、".join(f"{CAST[w][0]} {CAST[w][1]}" for w in script["cast"])}
        script_path.write_text(json.dumps(script, ensure_ascii=False, indent=2) + "\n")
        manifest["scriptHash"] = sha(script_path.read_bytes())
        mf.write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n")
        print("finished: script.json voiceStatus = recorded")
        return 0
    return code or (1 if bad else 0)


if __name__ == "__main__":
    sys.exit(main())
