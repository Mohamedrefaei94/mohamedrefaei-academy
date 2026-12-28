#!/usr/bin/env python3
"""Build the Quran reader pages for mohamedrefaei.com.

Text, translations, word-by-word and recitation URLs come from the open Quran
text service. Data is fetched once into a local cache and then written
into the site as static JSON + static HTML, so the reader works without the API
except for tafsir, which is fetched per verse when the reader opens it.

Usage:
  python3 tools/quran-build.py --chapters 1        # one surah
  python3 tools/quran-build.py --chapters all      # the whole mushaf
"""
import argparse
import difflib
import json
import os
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from concurrent.futures import ThreadPoolExecutor

API = "https://api.quran.com/api/v4"
AUDIO_BASE = "https://verses.quran.com/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get("QURAN_CACHE", "/workspace/qcache")

# English (20,131,19,22,85,84,149), Urdu (234,54,97,819), French 31, Spanish 83, Turkish 77,
# Indonesian 33, Bengali 161, Russian 45, Portuguese 43, Persian 29, German 27, Malay 39, transliteration 57
TRANSLATIONS = [20, 131, 19, 22, 85, 84, 149,
                234, 54, 97, 819,
                31, 83, 77, 33, 161, 45, 43, 29, 27, 39,
                57]
RTL_LANGS = {"arabic", "urdu", "persian", "pashto", "sindhi"}
# Recitations: mp3quran.net, one full-surah file per surah plus the provider's
# own ayah timings (used for per-ayah playback and highlighting).
# Every mushaf below was verified 114/114 audio files + 114/114 timing sets.
MP3Q = [
    {"id": 123, "slug": "mishary-alafasy/r1", "ar": "مشاري راشد العفاسي", "en": "Mishary Rashid Alafasy", "style": "مرتل", "group": "murattal"},
    {"id": 53, "slug": "abdulbasit-abdulsamad/r3", "ar": "عبد الباسط عبد الصمد", "en": "Abdul Basit Abdul Samad", "style": "مرتل", "group": "murattal"},
    {"id": 112, "slug": "muhammad-minshawi/r1", "ar": "محمد صديق المنشاوي", "en": "Muhammad Siddiq Al-Minshawi", "style": "مرتل", "group": "murattal"},
    {"id": 118, "slug": "mahmoud-husary/r1", "ar": "محمود خليل الحصري", "en": "Mahmoud Khalil Al-Husary", "style": "مرتل", "group": "murattal"},
    {"id": 4, "slug": "abubakr-shatri/r1", "ar": "أبو بكر الشاطري", "en": "Abu Bakr Al-Shatri", "style": "مرتل", "group": "murattal"},
    {"id": 54, "slug": "abdulrahman-sudais/r1", "ar": "عبد الرحمن السديس", "en": "Abdur-Rahman Al-Sudais", "style": "مرتل", "group": "murattal"},
    {"id": 31, "slug": "saud-shuraim/r1", "ar": "سعود الشريم", "en": "Saud Al-Shuraim", "style": "مرتل", "group": "murattal"},
    {"id": 102, "slug": "maher-muaiqly/r1", "ar": "ماهر المعيقلي", "en": "Maher Al-Muaiqly", "style": "مرتل", "group": "murattal"},
    {"id": 5, "slug": "ahmad-ajmi/r1", "ar": "أحمد بن علي العجمي", "en": "Ahmad bin Ali Al-Ajmi", "style": "مرتل", "group": "murattal"},
    {"id": 74, "slug": "ali-hudhaifi/r1", "ar": "علي الحذيفي", "en": "Ali Al-Hudhaify", "style": "مرتل", "group": "murattal"},
    {"id": 92, "slug": "yasser-dosari/r1", "ar": "ياسر الدوسري", "en": "Yasser Al-Dosari", "style": "مرتل", "group": "murattal"},
    {"id": 109, "slug": "muhammad-ayyub/r1", "ar": "محمد أيوب", "en": "Muhammad Ayyub", "style": "مرتل", "group": "murattal"},
    {"id": 30, "slug": "saad-ghamdi/r1", "ar": "سعد الغامدي", "en": "Saad Al-Ghamdi", "style": "مرتل", "group": "murattal"},
    {"id": 219, "slug": "wadee-yamani/r1", "ar": "وديع اليمني", "en": "Wadee Al-Yamani", "style": "مرتل", "group": "murattal"},
    {"id": 273, "slug": "haitham-dukhain/r1", "ar": "هيثم الدخين", "en": "Haitham Al-Dukhain", "style": "تلاوة مميزة", "group": "murattal"},
    {"id": 113, "slug": "muhammad-minshawi/r2", "ar": "محمد صديق المنشاوي", "en": "Muhammad Siddiq Al-Minshawi", "style": "مجود", "group": "mujawwad"},
    {"id": 119, "slug": "mahmoud-husary/r2", "ar": "محمود خليل الحصري", "en": "Mahmoud Khalil Al-Husary", "style": "مجود", "group": "mujawwad"},
    {"id": 51, "slug": "abdulbasit-abdulsamad/r1", "ar": "عبد الباسط عبد الصمد", "en": "Abdul Basit Abdul Samad", "style": "مجود", "group": "mujawwad"},
]
MP3_BY_ID = {m["id"]: m for m in MP3Q}
TIMING_URL = "https://mp3quran.net/api/v3/ayat_timing?surah={n}&read={id}"
PAGE_URL = ("/verses/by_page/{p}?language=en&words=true&"
            "word_fields=text_qpc_hafs,line_number,char_type_name&fields=text_qpc_hafs&per_page=50")
PAGE_URL_IP = ("/verses/by_page/{p}?language=en&words=true&"
               "word_fields=text_indopak,line_number,char_type_name&mushaf=2&per_page=50")
TAFSIRS_EN = [169, 168, 817]
TAFSIRS_AR = [91, 16, 14, 15, 90]
SIMILAR = os.path.isdir(os.path.join(ROOT, "quran/data/similar"))


def fetch(path, tries=4):
    url = API + path
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "mohamedrefaei.com quran builder"})
            with urllib.request.urlopen(req, timeout=45) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            if i == tries - 1:
                raise SystemExit(f"failed: {url}: {e}")
            time.sleep(1.5 * (i + 1))


def cached(name, path):
    os.makedirs(CACHE, exist_ok=True)
    fp = os.path.join(CACHE, name + ".json")
    if os.path.exists(fp) and os.path.getsize(fp) > 2:
        with open(fp, encoding="utf-8") as f:
            return json.load(f)
    data = fetch(path)
    with open(fp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    return data


def cached_url(name, url):
    os.makedirs(CACHE, exist_ok=True)
    fp = os.path.join(CACHE, name + ".json")
    if os.path.exists(fp) and os.path.getsize(fp) > 2:
        with open(fp, encoding="utf-8") as f:
            return json.load(f)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (mohamedrefaei.com quran builder)"})
    with urllib.request.urlopen(req, timeout=45) as r:
        data = json.loads(r.read().decode("utf-8"))
    with open(fp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    return data


def clean_translation(text):
    """Drop the <sup foot_note=...>N</sup> footnote markers quran.com embeds."""
    text = re.sub(r"<sup[^>]*>.*?</sup>", "", text or "")
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return re.sub(r"\s*[-–—]+\s*$", "", text).strip()


AR_DIGITS = "٠١٢٣٤٥٦٧٨٩"


def ar_num(n):
    return "".join(AR_DIGITS[int(d)] for d in str(n))


def chapters():
    en = cached("chapters_en", "/chapters?language=en")["chapters"]
    ar = {c["id"]: c for c in cached("chapters_ar", "/chapters?language=ar")["chapters"]}
    ur = {c["id"]: c for c in cached("chapters_ur", "/chapters?language=ur")["chapters"]}
    out = []
    for c in en:
        out.append({
            "n": c["id"],
            "ar": c["name_arabic"],
            "en": c["name_simple"],
            "tr": c.get("translated_name", {}).get("name") or "",
            "place": c["revelation_place"],
            "order": c["revelation_order"],
            "count": c["verses_count"],
            "pages": c["pages"],
            "bismillah": c["bismillah_pre"],
            "ar_full": "سورة " + c["name_arabic"],
            "ur": ur.get(c["id"], {}).get("translated_name", {}).get("name") or "",
        })
    return out


def resources():
    tr = cached("translations", "/resources/translations")["translations"]
    tf = cached("tafsirs", "/resources/tafsirs")["tafsirs"]
    translations = [{"id": t["id"], "name": t["name"], "lang": t["language_name"]}
                    for t in tr if t["id"] in TRANSLATIONS]
    tafsirs = [{"id": t["id"], "name": t["name"], "lang": t["language_name"]}
               for t in tf if t["id"] in TAFSIRS_EN + TAFSIRS_AR]
    reciters = [{"id": m["id"], "name": m["en"], "ar": m["ar"], "style": m["style"],
                 "group": m["group"], "mode": "surah"} for m in MP3Q]
    return translations, tafsirs, reciters


def hafs(text):
    """The mushaf's own sukun: head of ha (U+06E1), never the round U+0652."""
    return (text or "").replace("\u0652", "\u06e1")


# The ayah text_uthmani is authoritative. Two words arrive wrong from the
# word-by-word endpoint; correct them here so every rebuild keeps the fix.
WORD_CORRECTIONS = {
    "11:13": ("\u0627\u0641\u06e1\u062a\u064e\u0631\u064e\u0627\u0647\u064f",
              "\u0671\u0641\u06e1\u062a\u064e\u0631\u064e\u0649\u0670\u0647\u064f"),
    "80:25": ("\u0627\u064e\u0646\u0651\u064e\u0627",
              "\u0623\u064e\u0646\u0651\u064e\u0627"),
}


def apply_word_corrections(verses):
    for v in verses:
        fix = WORD_CORRECTIONS.get(v["k"])
        if not fix:
            continue
        old, new = fix
        for w in v["w"]:
            if old in w[0]:
                w[0] = w[0].replace(old, new)
    return verses


def surah_data(n, translations):
    tr_ids = ",".join(str(i) for i in TRANSLATIONS)
    d = cached(f"verses6_{n}",
               f"/verses/by_chapter/{n}?language=en&words=true"
               f"&word_fields=text_uthmani,text_qpc_hafs,translation,transliteration"
               f"&translations={tr_ids}&fields=text_uthmani,text_qpc_hafs&per_page=300")
    ip = indopak_data(n)
    verses = []
    for v in d["verses"]:
        words = []
        for w in v.get("words", []):
            if w.get("char_type_name") != "word":
                continue
            words.append([
                hafs(w.get("text_uthmani") or w.get("text") or ""),
                (w.get("translation") or {}).get("text") or "",
                w.get("audio_url") or "",
                (w.get("transliteration") or {}).get("text") or "",
                None,  # reserved for IndoPak word text
                hafs(w.get("text_qpc_hafs") or w.get("text_uthmani") or w.get("text") or ""),
            ])
        trs = {}
        for t in v.get("translations", []):
            trs[str(t["resource_id"])] = clean_translation(t.get("text"))
        lit = " ".join(w[3] for w in words if len(w) > 3 and w[3]).strip()
        ipt = ip.get(v["verse_key"], "")
        parts = [x for x in ipt.split() if x]
        if len(parts) == len(words):
            for i, w in enumerate(words):
                w.append(parts[i])
        verses.append({
            "k": v["verse_key"],
            "ipt": ipt,
            "lit": lit,
            "t": hafs(v.get("text_qpc_hafs") or v["text_uthmani"]),
            "w": words,
            "tr": trs,
            "p": v.get("page_number"),
            "j": v.get("juz_number"),
            "h": v.get("hizb_number"),
            "r": v.get("ruku_number"),
            "s": v.get("sajdah_number"),
        })
    return apply_word_corrections(verses)


TJ_RX = re.compile(r"<tajweed class=([a-z_0-9]+)>(.*?)</tajweed>|<span class=end>.*?</span>", re.S)


def _tj_runs(t):
    # Some verses carry a bare <tajweed class=...> wrapper; drop the tags so the
    # letters inside stay in the sequence (they simply get no colour).
    t = re.sub(r"</?tajweedclass[^>]*>", "", t or "")
    runs, i = [], 0
    for m in TJ_RX.finditer(t):
        if m.start() > i:
            runs.append((t[i:m.start()], None))
        if m.group(1):
            runs.append((m.group(2), m.group(1)))
        i = m.end()
    if i < len(t):
        runs.append((t[i:], None))
    # Any leftover tag-like fragment (the source has a few malformed wrappers)
    # is markup, not text: drop it so it never enters the letter sequence.
    return [(re.sub(r"<[^>]*>", "", txt).replace("<", "").replace(">", ""), cls) for txt, cls in runs]


def _tj_words(t):
    words, cur = [], []
    for txt, cls in _tj_runs(t):
        for ch in txt:
            if ch.isspace():
                if cur:
                    words.append(cur)
                    cur = []
            elif cur and cur[-1][1] == cls:
                cur[-1] = (cur[-1][0] + ch, cls)
            else:
                cur.append((ch, cls))
    if cur:
        words.append(cur)
    return words


def indopak_data(n):
    try:
        d = cached(f"indopak_{n}", f"/quran/verses/indopak?chapter_number={n}")
    except SystemExit:
        return {}
    out = {}
    for v in d.get("verses", []):
        t = (v.get("text_indopak") or "").replace("\u200f", " ").replace("\u200e", " ").replace("\u200b", "")
        out[v["verse_key"]] = t
    return out


def _tj_align_ok(tj_words, words):
    """True when every tajweed word has the same base letters as our word.

    Base letters only: the two texts carry different marks (U+0652 vs U+06E1),
    but the consonants must line up one-for-one, word for word, or the colours
    would land on the wrong letters and the verse is left uncoloured.
    """
    if len(tj_words) != len(words):
        return False
    for tw, w in zip(tj_words, words):
        bases = []
        for text, _cls in tw:
            for ch in text:
                if not _is_mark(ch):
                    bases.append(ch)
        if "".join(bases) != "".join(ch for ch in w[0] if not _is_mark(ch)):
            return False
    return True


def tajweed_data(n, verses):
    """Per-word tajweed classes for a surah, aligned to the QPC text.

    The source markup is written on the Uthmani text, so the two base-letter
    sequences are aligned; only harmless script differences (the long-a carrier
    ى and the bare alef) may be inserted or dropped. Anything else rejects the
    verse, which then stays uncoloured instead of being coloured wrongly.
    """
    try:
        d = cached(f"tajweed_{n}", f"/quran/verses/uthmani_tajweed?chapter_number={n}")
    except SystemExit:
        return {}
    tagged = {v["verse_key"]: v.get("text_uthmani_tajweed", "") for v in d.get("verses", [])}
    noise = {"\u0649", "\u0627"}
    out = {}
    for v in verses:
        t = tagged.get(v["k"])
        if not t:
            continue
        src_bases, src_cls = [], []
        for text, cls in _tj_runs(t):
            for ch in text:
                if _is_mark(ch) or ch.isspace():
                    continue
                b = _norm_base(ch)
                if not b:
                    continue
                src_bases.append(b)
                src_cls.append(cls)
        ours, spans = [], []
        for w in v["w"]:
            bs = _bases(w[0])
            spans.append((len(ours), len(ours) + len(bs)))
            ours.extend(bs)
        sm = difflib.SequenceMatcher(None, src_bases, ours, autojunk=False)
        mapping = [None] * len(ours)
        ok = True
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag == "equal":
                for k in range(i2 - i1):
                    mapping[j1 + k] = i1 + k
                continue
            dropped = src_bases[i1:i2]
            added = ours[j1:j2]
            if tag == "replace" and all(c in noise for c in dropped + added):
                for k in range(min(len(dropped), len(added))):
                    mapping[j1 + k] = i1 + k
                continue
            if any(c not in noise for c in dropped) or any(c not in noise for c in added) or len(added) > 2:
                ok = False
                break
        if not ok or any(m is None for m in mapping):
            continue
        out[v["k"]] = [[src_cls[mapping[i]] if mapping[i] is not None else None
                        for i in range(a, b)] for a, b in spans]
    return out


def prefetch_timings(n):
    """Fetch this surah's ayah timings for every reciter in parallel."""
    def one(m):
        try:
            cached_url(f"mp3q_{m['id']}_{n}", TIMING_URL.format(n=n, id=m["id"]))
        except Exception as e:  # noqa: BLE001
            print("timing failed", m["id"], n, e)
    with ThreadPoolExecutor(max_workers=10) as ex:
        list(ex.map(one, MP3Q))


def audio_data(n, reciters):
    prefetch_timings(n)
    out = {}
    for r in reciters:
        m = MP3_BY_ID[r["id"]]
        url = f"https://cdn.mp3quran.net/audio/{m['slug']}/{n:03d}.mp3"
        seg = {}
        try:
            t = cached_url(f"mp3q_{r['id']}_{n}", TIMING_URL.format(n=n, id=r["id"]))
            for a in t:
                if a.get("start_time") is None:
                    continue
                seg[f"{n}:{a['ayah']}"] = [int(a["start_time"]), int(a.get("end_time") or 0)]
        except Exception as e:  # noqa: BLE001
            print("timing failed", r["id"], n, e)
        if seg:
            out[str(r["id"])] = {"mode": "surah", "url": url, "v": seg}
    return out


# ---------------------------------------------------------------- HTML pieces
def esc(s):
    return (s or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def ayah_marker(num):
    """The ayah number in a gold ring — the site's own badge style."""
    return f'<span class="ay-num" aria-label="Ayah {num}"><span>{ar_num(num)}</span></span>'


ICON = {
    "play": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5.5v13l10-6.5z\" fill=\"currentColor\"/></svg>",
    "pause": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 5h3.4v14H7zM13.6 5H17v14h-3.4z\" fill=\"currentColor\"/></svg>",
    "bookmark": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6.5 3.5h11v17l-5.5-4-5.5 4z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/></svg>",
    "copy": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"8.5\" y=\"8.5\" width=\"11\" height=\"11\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M15.5 5.5h-9a2 2 0 0 0-2 2v9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/></svg>",
    "share": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 15V4m0 0L8 8m4-4 4 4M5 14v4.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
    "more": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"5.5\" cy=\"12\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.6\" fill=\"currentColor\"/></svg>",
    "gear": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M12 3.2v2.4M12 18.4v2.4M4.6 12H2.2M21.8 12h-2.4M6.7 6.7 5 5M19 19l-1.7-1.7M17.3 6.7 19 5M5 19l1.7-1.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/></svg>",
    "list": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6.5h16M4 12h16M4 17.5h16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",
    "search": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"m15 15 4.5 4.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",
    "speaker": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 9.5h3.4L12 5.6v12.8L7.4 14.5H4z\" fill=\"currentColor\"/><path d=\"M15.6 8.6a4.6 4.6 0 0 1 0 6.8M18.2 6.1a8.2 8.2 0 0 1 0 11.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",
    "left": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14.5 5 8 12l6.5 7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
    "right": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9.5 5 16 12l-6.5 7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
}

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-180-v2.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#092b24">
<link rel="stylesheet" href="/quran/assets/quran.css">
<script src="/assets/header-nav.js" defer></script>
</head>
<body data-page="{page}">
<header class="site">
  <a class="logo" href="/#home" aria-label="ELREFAEI ACADEMY - home">
    <img class="logo-mark" src="/assets/logo-mark.webp" alt="" width="512" height="512">
    <span class="logo-text"><span class="lg-academy">ELREFAEI ACADEMY</span><span class="lg-name">Imam Mohamed Refaei</span></span>
  </a>
  <nav>
    <a href="/quran" class="is-here"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" style="vertical-align:-3px;margin-right:6px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10.4 5.2 8.2 4.7 5 4.9v12.4c3.2-.2 5.4.3 7 1.6 1.6-1.3 3.8-1.8 7-1.6V4.9c-3.2-.2-5.4.3-7 1.7Z"/><path d="M12 6.6v12.3"/></svg><span>The Quran</span></a>
    <a href="/quran/iqra/"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" style="vertical-align:-3px;margin-right:6px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/></svg><span>Recite &amp; Check</span></a>
    <a href="/islamic">Islamic Studies</a>
    <a href="/arabic">Learn Arabic</a>
    <a href="/books">Library</a>
    <a href="/games">Games</a>
    <a href="/#contact">Contact</a>
    <button class="lang-btn" onclick="location.href='/'">Home</button>
  </nav>
</header>
"""

SITE_HEADER_CSS = """
header.site{background:#092b24;color:#fff;padding:16px 6%;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;position:relative;z-index:10}
header.site .logo{display:flex;align-items:center;gap:12px;text-decoration:none;color:#d6ad58;font-weight:bold;font-size:22px;line-height:1}
header.site .logo-mark{height:52px;width:52px;border-radius:50%;object-fit:cover;background:#0d3a30}
header.site .logo-text{display:flex;flex-direction:column;line-height:1.02;gap:2px}
header.site .logo-text .lg-academy{font-size:.80em;letter-spacing:.16em;font-weight:800;text-transform:uppercase}
header.site .logo-text .lg-name{font-family:"Great Vibes","Segoe Script","Brush Script MT",cursive;font-size:1.12em;font-weight:400;color:#d6ad58;direction:ltr}
header.site nav{position:static;display:flex;gap:14px;flex-wrap:wrap;align-items:center;background:none;border:0;margin:0;padding:0;overflow:visible;justify-content:center}
header.site nav a{color:#fff;text-decoration:none;font-size:16px;background:none;border:0;border-radius:0;padding:0;white-space:nowrap}
header.site nav a:hover{color:#d6ad58}
header.site nav a.is-here{color:#d6ad58}
header.site .lang-btn{background:#d6ad58;color:#092b24;border:0;border-radius:9px;padding:8px 14px;font-weight:bold;font-size:15px;cursor:pointer;font-family:inherit}
@media(max-width:640px){
  header.site{padding:12px 5%;justify-content:center;text-align:center}
  header.site .logo{font-size:15px;gap:8px}
  header.site .logo-mark{height:38px;width:38px;flex:0 0 38px}
  header.site .logo-text .lg-academy{font-size:11px;letter-spacing:.09em;white-space:nowrap}
  header.site .logo-text .lg-name{font-size:15px;white-space:nowrap}
  header.site nav a{font-size:14px}
  header.site nav{gap:10px}
}
"""


# Marks that Unicode classes as letters but the mushaf uses as signs over a letter.
_TJ_EXTRA_MARKS = set("ٰٲٳٕٖٓٔٗ٘"
                      "ۡۢۥۦ۪ۭۧۨ۫۬")


def _is_mark(ch):
    return ch in _TJ_EXTRA_MARKS or unicodedata.category(ch) in ("Mn", "Cf")


def _norm_base(ch):
    """Fold script variants that carry the same letter, and drop the stretch mark."""
    if ch == "\u0640":            # tatweel: a stretch, not a letter
        return ""
    if ch in "\u0622\u0623\u0625\u0671":
        return "\u0627"
    if ch in "\u0649\u064a\u06cc\u066e\u0626":
        return "\u0649"
    if ch in "\u0624":
        return "\u0648"
    return ch


def _bases(text):
    out = []
    for i, ch in enumerate(text):
        if _is_mark(ch) or ch.isspace():
            continue
        b = _norm_base(ch)
        if b:
            out.append(b)
    return out


NOISE_BASES = {"\u0649", "\u0627"}


def tj_word_aligned(classes, src, shown):
    """Paint the tajweed classes onto the mushaf text of the same word.

    The classes are one per base letter of the Uthmani word; the page shows the
    QPC text, which differs in a few carrier letters. Align the two base-letter
    sequences and accept only noise differences. Anything else leaves the word
    plain, so a colour can never slide onto a neighbouring letter.
    """
    if not classes:
        return esc(shown)
    src_b = _bases(src or "")
    shown_b = _bases(shown)
    if len(src_b) == len(classes) and src_b == shown_b:
        return tj_word(classes, shown, shown)
    sm = difflib.SequenceMatcher(None, src_b, shown_b, autojunk=False)
    mapping = [None] * len(shown_b)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                mapping[j1 + k] = i1 + k
            continue
        dropped, added = src_b[i1:i2], shown_b[j1:j2]
        if tag == "replace" and all(c in NOISE_BASES for c in dropped + added):
            for k in range(min(len(dropped), len(added))):
                mapping[j1 + k] = i1 + k
            continue
        if all(c in NOISE_BASES for c in dropped + added) and len(added) <= 2 and len(dropped) <= 2:
            continue
        return esc(shown)
    if any(m is None for m in mapping):
        return esc(shown)
    newc = [classes[mapping[i]] if mapping[i] < len(classes) else None for i in range(len(shown_b))]
    return tj_word(newc, shown, shown)


def tj_word(classes, plain, shown=None):
    """One word, coloured by tajweed rule, painted onto the mushaf (QPC) text.

    `classes` holds one rule per base letter of this word (or None). Colours are
    painted by base-letter index; if the counts disagree the word stays plain,
    so a colour can never slide onto a neighbouring letter.
    """
    shown = shown or plain
    if not classes:
        return esc(shown)
    idx = -1
    parts = []
    for i, ch in enumerate(shown):
        if not _is_mark(ch) and not ch.isspace():
            idx += 1
        cls = classes[idx] if 0 <= idx < len(classes) else None
        if parts and parts[-1][1] == cls:
            parts[-1] = (parts[-1][0] + ch, cls)
        else:
            parts.append((ch, cls))
    if idx + 1 != len(classes):
        return esc(shown)
    return "".join(f'<span class="tj tj-{cls}">{esc(text)}</span>' if cls else esc(text)
                   for text, cls in parts)


def ayah_html(v, surah_ar, similar=False, tj=None):
    num = v["k"].split(":")[1]
    segs = (tj or {}).get(v["k"])
    words = "".join(
        f'<span class="w" data-a="{esc(w[2])}"><i><span class="u">{tj_word(segs[i] if segs and i < len(segs) else None, w[0], w[5] if len(w) > 5 else w[0])}</span>'
        f'<span class="p">{tj_word(segs[i] if segs and i < len(segs) else None, w[0], w[4] if len(w) > 4 else w[0])}</span></i>'
        f'<em class="lit">{esc(w[3] if len(w) > 3 else "")}</em><em class="gl">{esc(w[1])}</em></span>'
        for i, w in enumerate(v["w"]))
    default_tr = v["tr"].get("20") or next(iter(v["tr"].values()), "")
    similar_tab = ('        <button type="button" class="tab" data-t="similar" data-i18n="similar">آيات متشابهة</button>\n'
                   if similar else "")
    ip_words = " ".join(
        tj_word(segs[i] if segs and i < len(segs) else None, w[0], w[4])
        for i, w in enumerate(v["w"]) if len(w) > 4 and w[4])
    ip_line = ip_words or esc(v.get("ipt") or "")
    q = urllib.parse.quote(v["t"][:40])
    return f"""    <article class="ayah" id="a{v['k'].replace(':','-')}" data-k="{v['k']}" data-p="{v['p']}" data-j="{v['j']}" data-h="{v['h']}">
      <div class="ay-words" dir="rtl">{words}{ayah_marker(num)}</div>
      <div class="ay-words ay-ip" dir="rtl">{ip_line} {ayah_marker(num)}</div>
      <p class="ay-lit">{esc(v.get("lit") or v["tr"].get("57", ""))}</p>
      <p class="ay-tr">{esc(default_tr)}</p>
      <div class="ay-tabs">
        <button type="button" class="tab" data-t="tafsir" data-i18n="tafsir">تفسير</button>
        <button type="button" class="tab" data-t="trans" data-i18n="trans">تراجم</button>
        <button type="button" class="tab" data-t="wbw" aria-pressed="true" data-i18n="wbw">كلمة بكلمة</button>
{similar_tab}      </div>
      <div class="ay-panel" hidden></div>
      <div class="ay-tools">
        <button type="button" class="tool play" aria-label="تشغيل الآية">{ICON['play']}</button>
        <button type="button" class="tool bm" aria-label="حفظ الآية">{ICON['bookmark']}</button>
        <button type="button" class="tool copy" aria-label="نسخ الآية">{ICON['copy']}</button>
        <button type="button" class="tool share" aria-label="مشاركة الآية">{ICON['share']}</button>
        <button type="button" class="tool more" aria-label="المزيد">{ICON['more']}</button>
      </div>
    </article>"""


def surah_page(ch, verses, translations, tafsirs, reciters, prev_ch, next_ch, similar=False, tajweed=None):
    n = ch["n"]
    body_verses = "\n".join(ayah_html(v, ch["ar"], similar, tajweed) for v in verses)
    bism = ""
    if ch["bismillah"]:
        bism = ('<p class="bismillah" dir="rtl">' + hafs("بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ") + '</p>')
    juzs = sorted({v["j"] for v in verses if v["j"]})
    pages = sorted({v["p"] for v in verses if v["p"]})
    nav = []
    if prev_ch:
        nav.append(f'<a class="pnav" href="/quran/surah/{prev_ch["n"]}/">{ICON["left"]}<span>{esc(prev_ch["en"])}</span></a>')
    else:
        nav.append('<span class="pnav off"></span>')
    nav.append(f'<a class="pnav center" href="/quran/">{ICON["list"]}<span>All surahs</span></a>')
    if next_ch:
        nav.append(f'<a class="pnav right" href="/quran/surah/{next_ch["n"]}/"><span>{esc(next_ch["en"])}</span>{ICON["right"]}</a>')
    else:
        nav.append('<span class="pnav off"></span>')
    hizbs = sorted({v["h"] for v in verses if v["h"]})
    place_ar = "مكية" if str(ch["place"]).lower().startswith("mecc") else "مدنية"
    meta = f'صفحة {ar_num(pages[0])}' + (f'–{ar_num(pages[-1])}' if len(pages) > 1 else "")
    meta += f' &middot; الجزء {"، ".join(ar_num(j) for j in juzs)}'
    if hizbs:
        meta += f' &middot; الحزب {"، ".join(ar_num(h) for h in hizbs)}'
    meta += f' &middot; {ar_num(ch["count"])} آية &middot; {place_ar}'
    tr_attr = esc(json.dumps(translations, ensure_ascii=False))
    tf_attr = esc(json.dumps(tafsirs, ensure_ascii=False))
    rc_attr = esc(json.dumps(reciters, ensure_ascii=False))
    page = HEAD.format(
        title=f'{ch["en"]} — Quran — ELREFAEI ACADEMY',
        desc=f'Read Surah {ch["en"]} ({ch["ar"]}) with word-by-word English, translations, tafsir and recitation.',
        page="surah")
    page += f"""<div class="qbar" id="qbar">
  <a class="qbtn" href="/quran/" aria-label="كل السور">{ICON['list']}</a>
  <div class="qhead">
    <div class="qh-en"><span class="qh-ar-name" dir="rtl">{esc(ch['ar'])}</span><span class="qh-latn">{esc(ch['en'])}</span></div>
    <div class="qh-meta" data-page="{pages[0]}" data-pagelast="{pages[-1]}" data-juz="{','.join(str(j) for j in juzs)}" data-hizb="{','.join(str(h) for h in hizbs)}" data-count="{ch['count']}" data-place="{'meccan' if str(ch['place']).lower().startswith('mecc') else 'medinan'}">{meta}</div>
  </div>
  <button class="qbtn" id="playSurah" aria-label="تشغيل السورة">{ICON['play']}</button>
  <select class="qlang" id="qlang" aria-label="لغة الواجهة"><option value="ar">عربي</option><option value="en">English</option><option value="ur">اردو</option></select>
  <button class="qbtn" id="openSettings" aria-label="إعدادات العرض">{ICON['gear']}</button>
</div>
<div class="rcbar">
  <div class="rcbar-pick">
    <button type="button" class="rcbar-btn" id="rcPick" aria-haspopup="listbox" aria-expanded="false" aria-controls="rcList">
      <span class="rcbar-ico" aria-hidden="true">{ICON['speaker']}</span>
      <span class="rcbar-name" id="rcName"></span>
      <span class="rcbar-arrow" aria-hidden="true"></span>
    </button>
    <div class="rcpanel" id="rcList" role="listbox" aria-label="قائمة القراء" hidden></div>
  </div>
  <button type="button" class="tj-btn size-btn" id="sizeBtn" aria-pressed="false" aria-label="حجم النص"><span class="sz-a">أ</span><span class="sz-lb">عادي</span></button>
  <a class="tj-btn ms-open" href="/quran/mushaf/?p={pages[0]}" data-i18n="readerMode">وضع القارئ</a>
  <button type="button" class="tj-btn night-btn" id="nightToggle" aria-pressed="false" data-i18n="night">الوضع الليلي</button>
  <button type="button" class="tj-btn" id="tjToggle" aria-pressed="false" data-i18n="tajweed">ألوان التجويد</button>
</div>
<div class="rrange" id="rrange">
  <span class="rr-lab" data-i18n="playRange">نطاق التلاوة</span>
  <div class="rr-opts" role="group" aria-label="نطاق التلاوة">
    <button type="button" class="rr-b on" data-r="all" data-i18n="rAll">السورة كاملة</button>
    <button type="button" class="rr-b" data-r="one" data-i18n="rOne">آية واحدة</button>
    <button type="button" class="rr-b" data-r="range" data-i18n="rRange">من آية … لآية …</button>
  </div>
  <div class="rr-in" id="rrIn" hidden>
    <label class="rr-f" id="rrOneWrap"><span data-i18n="rAyah">رقم الآية</span><input type="number" id="rrOne" min="1" inputmode="numeric"></label>
    <label class="rr-f" id="rrFromWrap" hidden><span data-i18n="rFrom">من</span><input type="number" id="rrFrom" min="1" inputmode="numeric"></label>
    <label class="rr-f" id="rrToWrap" hidden><span data-i18n="rTo">إلى</span><input type="number" id="rrTo" min="1" inputmode="numeric"></label>
  </div>
</div>
<div class="tjlegend" aria-label="مفتاح ألوان التجويد">
  <span><i class="dot tj-ghunnah"></i><span data-i18n="tjGhunnah">غنة</span></span>
  <span><i class="dot tj-ikhafa"></i><span data-i18n="tjIkhafa">إخفاء</span></span>
  <span><i class="dot tj-ikhafa_shafawi"></i><span data-i18n="tjIkhafaShafawi">إخفاء شفوي</span></span>
  <span><i class="dot tj-idgham_ghunnah"></i><span data-i18n="tjIdghamGhunnah">إدغام بغنة</span></span>
  <span><i class="dot tj-idgham_wo_ghunnah"></i><span data-i18n="tjIdghamWoGhunnah">إدغام بغير غنة</span></span>
  <span><i class="dot tj-iqlab"></i><span data-i18n="tjIqlab">إقلاب</span></span>
  <span><i class="dot tj-qalaqah"></i><span data-i18n="tjQalaqah">قلقلة</span></span>
  <span><i class="dot tj-madda_normal"></i><span data-i18n="tjMaddaNormal">مد طبيعي</span></span>
  <span><i class="dot tj-madda_permissible"></i><span data-i18n="tjMaddaPermissible">مد جائز</span></span>
  <span><i class="dot tj-madda_necessary"></i><span data-i18n="tjMaddaNecessary">مد لازم</span></span>
  <span><i class="dot tj-ham_wasl"></i><span data-i18n="tjHamWasl">همزة وصل</span></span>
  <span><i class="dot tj-laam_shamsiyah"></i><span data-i18n="tjLaamShamsiyah">لام شمسية</span></span>
</div>

<main class="qwrap" data-surah="{n}" data-translations="{tr_attr}" data-tafsirs="{tf_attr}" data-reciters="{rc_attr}">
  <h1 class="sr-only">{esc(ch['en'])} — {esc(ch['ar'])}</h1>
{bism}
{body_verses}
  <nav class="pager">{''.join(nav)}</nav>
</main>
<audio id="player" preload="none"></audio>
<div class="sheet" id="settings" hidden>
  <div class="sheet-in">
    <div class="sheet-h"><b data-i18n="settings">الإعدادات</b><button class="qbtn" id="closeSettings" aria-label="إغلاق">&#10005;</button></div>
    <label class="row"><span data-i18n="arSize">حجم الخط العربي</span><input type="range" id="setSize" min="22" max="52" step="1"></label>
    <label class="row"><span data-i18n="arFont">الخط العربي</span><select id="setFont"><option value="kfgqpc">خط المجمع (KFGQPC)</option><option value="amiri">أميري</option><option value="amiri-quran">أميري قرآن</option><option value="scheherazade">شهرزاد</option></select></label>
    <label class="row"><span data-i18n="wbw">كلمة بكلمة</span><input type="checkbox" id="setWbw"></label>
    <label class="row"><span data-i18n="lit">النقل الحرفي (لاتيني)</span><input type="checkbox" id="setLit"></label>
    <label class="row"><span data-i18n="night">الوضع الليلي</span><input type="checkbox" id="setNight"></label>
    <label class="row"><span data-i18n="tajweed">تلوين التجويد</span><input type="checkbox" id="setTajweed"></label>
    <label class="row"><span data-i18n="translation">الترجمة</span><select id="setTrans"></select></label>
    <label class="row"><span data-i18n="reciter">القارئ</span><select id="setReciter"></select></label>
  </div>
</div>
<div class="toast" id="toast" hidden></div>
<script src="/quran/assets/quran.js" defer></script>
</body>
</html>
"""
    return page


# ---------------------------------------------------------------- mushaf pages
MUSHAF_TOTAL = 604


def page_verses(p, indopak=False):
    name = f"page_ip_{p}" if indopak else f"page_m_{p}"
    url = PAGE_URL_IP if indopak else PAGE_URL
    return cached(name, url.format(p=p))["verses"]


def mushaf_lines(verses, tj, by_n, indopak=False):
    """One mushaf page: word tokens per printed line, with surah bands and basmalas."""
    byline, bands = {}, []
    juz = hizb = None
    for v in verses:
        key = v["verse_key"]
        sn, an = (int(x) for x in key.split(":"))
        juz = juz or v.get("juz_number")
        hizb = hizb or v.get("hizb_number")
        # tj is keyed by surah; the classes for this verse live under its surah
        tjd = tj.get(sn) if isinstance(tj, dict) and sn in tj else tj
        cls = (tjd or {}).get(key) or []
        wi = -1
        for w in v["words"]:
            ln = w.get("line_number") or 1
            if w.get("char_type_name") == "word":
                wi += 1
                c = cls[wi] if wi < len(cls) else None
                if indopak:
                    txt = w.get("text_indopak") or ""
                    html = tj_word(c, txt, txt)
                else:
                    txt = hafs(w.get("text_qpc_hafs") or w.get("text_uthmani") or "")
                    html = tj_word_aligned(c, w.get("text") or txt, txt)
                byline.setdefault(ln, []).append({"t": html, "k": key})
            else:
                byline.setdefault(ln, []).append({"n": an, "k": key})
        if an == 1 and v["words"]:
            first = min((w.get("line_number") or 1) for w in v["words"])
            ch = by_n.get(sn) or {}
            bas = bool(ch.get("bismillah")) and sn not in (1,)
            bands.append((max(1, first - (2 if bas else 1)), sn, ch.get("ar", ""), bas))
    out = []
    bmap = {b[0]: b for b in bands}
    for ln in range(1, (max(byline) if byline else 1) + 1):
        if ln in bmap:
            _, sn, ar, bas = bmap[ln]
            out.append({"k": "band", "n": sn, "ar": ar})
            if bas:
                out.append({"k": "basmala"})
        if ln in byline:
            out.append({"k": "line", "w": byline[ln]})
    return out, juz, hizb


def mushaf_pages(chs, translations):
    """Build the 604-page mushaf: QPC Hafs pages plus IndoPak pages for Urdu."""
    by_n = {c["n"]: c for c in chs}
    tj = {}
    for n in range(1, 115):
        tj[n] = tajweed_data(n, surah_data(n, translations))

    def one(p):
        try:
            return p, page_verses(p, False), page_verses(p, True)
        except Exception as e:  # noqa: BLE001
            print("page failed", p, e)
            return p, [], []

    pages = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        for p, mad, ip in pool.map(one, range(1, MUSHAF_TOTAL + 1)):
            pages[p] = (mad, ip)

    idx = {"total": MUSHAF_TOTAL, "pages": {}, "surahs": {}}
    for p in range(1, MUSHAF_TOTAL + 1):
        mad, ip = pages[p]
        for tag, verses, indopak in (("m1", mad, False), ("m2", ip, True)):
            if not verses:
                continue
            lines, juz, hizb = mushaf_lines(verses, tj, by_n, indopak)
            write(f"/quran/data/mushaf/{tag}/{p}.json",
                  json.dumps({"p": p, "j": juz, "h": hizb, "l": lines},
                             ensure_ascii=False, separators=(",", ":")))
        if not mad:
            continue
        keys = [v["verse_key"] for v in mad]
        surahs = sorted({int(k.split(":")[0]) for k in keys})
        idx["pages"][p] = {"j": mad[0].get("juz_number"), "h": mad[0].get("hizb_number"),
                           "s": surahs, "f": keys[0], "t": keys[-1]}
        for sn in surahs:
            if sn not in idx["surahs"]:
                c = by_n.get(sn) or {}
                idx["surahs"][sn] = {"p": p, "ar": c.get("ar", ""), "en": c.get("en", ""),
                                     "c": c.get("count", 0)}
    write("/quran/data/mushaf/index.json",
          json.dumps(idx, ensure_ascii=False, separators=(",", ":")))


def reciters_json(reciters):
    write("/quran/data/reciters.json", json.dumps(reciters, ensure_ascii=False, separators=(",", ":")))


def mushaf_shell():
    page = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Mushaf — ELREFAEI ACADEMY</title>
<meta name="description" content="The 604-page mushaf, page by page, with recitation.">
<meta name="theme-color" content="#0f2c25">
<link rel="stylesheet" href="/quran/assets/mushaf.css">
</head>
<body>
<main class="msh">
  <div class="msh-page" id="mshPage">
    <div class="msh-top"><span id="mshSurah"></span><span id="mshJuz"></span></div>
    <div class="msh-body" id="mshBody" dir="rtl"></div>
    <div class="msh-foot">
      <button type="button" class="msh-nav" id="mshPrev" aria-label="previous page">&#8249;</button>
      <span class="msh-pageno" id="mshPageNo"></span>
      <button type="button" class="msh-nav" id="mshNext" aria-label="next page">&#8250;</button>
    </div>
  </div>
</main>
<div class="mshbar">
  <select id="mshReciter" aria-label="reciter"></select>
  <select id="mshRange" aria-label="range"><option value="page">page</option><option value="surah">surah</option></select>
  <button type="button" id="mshPlay"><span class="lb">Play</span></button>
  <button type="button" id="mshSize"><span class="sz-a">أ</span><span class="lb">Normal</span></button>
  <button type="button" id="mshTj" aria-pressed="false"><span class="lb">Tajweed</span></button>
  <button type="button" id="mshNight" aria-pressed="false"><span class="lb">Night</span></button>
  <button type="button" id="mshMark"><span class="lb">Mark here</span></button>
  <button type="button" id="mshGo"><span class="lb">Resume</span></button>
  <button type="button" id="mshMarksBtn"><span class="lb">Marks</span></button>
  <button type="button" id="mshExit"><span class="lb">Exit</span></button>
</div>
<div class="msh-sheet" id="mshSheet" hidden>
  <div class="msh-sheet-in">
    <div class="msh-sheet-h"><b id="mshSheetTitle">Marks</b><button type="button" id="mshSheetX">&#10005;</button></div>
    <label class="msh-f"><span>الاسم</span><input type="text" id="mshMarkName" maxlength="40" placeholder="وردي"></label>
    <div class="msh-colors" id="mshColors"></div>
    <button type="button" class="msh-save" id="mshMarkSave">حفظ العلامة</button>
    <div class="msh-list" id="mshList"></div>
  </div>
</div>
<script src="/quran/assets/mushaf.js" defer></script>
</body>
</html>
"""
    write("/quran/mushaf/index.html", page)


def index_page(chs, built, translations, tafsirs, reciters):
    rows = []
    for c in chs:
        live = c["n"] in built
        href = f'/quran/surah/{c["n"]}/' if live else "#"
        cls = "srow" if live else "srow soon"
        tag = f'<span class="soon-tag">soon</span>' if not live else ""
        rows.append(
            f'<a class="{cls}" href="{href}" data-n="{c["n"]}" data-ar="{esc(c["ar"])}" data-en="{esc(c["en"])}" data-tr="{esc(c["tr"])}">'
            f'<span class="sn">{ar_num(c["n"])}</span>'
            f'<span class="sm"><b dir="rtl"><span class="nm-ar">{esc(c["ar"])}</span>'
            f'<span class="nm-ur" dir="rtl">{esc(c.get("ur") or c["ar"])}</span>'
            f'<span class="nm-en">{esc(c["en"])}</span></b><em>{esc(c["tr"])}</em>'
            f'<span class="sm-meta"><span class="p-ar">{"مكية" if c["place"] == "makkah" else "مدنية"}</span>'
            f'<span class="p-en">{"Meccan" if c["place"] == "makkah" else "Medinan"}</span>'
            f'<span class="p-ur">{"مکی" if c["place"] == "makkah" else "مدنی"}</span>'
            f'<span class="sep">·</span>'
            f'<span class="c-ar">{ar_num(c["count"])} آية</span>'
            f'<span class="c-en">{c["count"]} verses</span>'
            f'<span class="c-ur">{ar_num(c["count"])} آیات</span></span></span>'
            f'<span class="sa" dir="rtl">{esc(c["ar"])}</span>{tag}</a>')
    tr_attr = esc(json.dumps(translations, ensure_ascii=False))
    tf_attr = esc(json.dumps(tafsirs, ensure_ascii=False))
    rc_attr = esc(json.dumps(reciters, ensure_ascii=False))
    page = HEAD.format(title="Quran — ELREFAEI ACADEMY",
                       desc="Read the whole Quran: Uthmani text, word-by-word English, translations, tafsir and recitation.",
                       page="index")
    page += f"""<div class="qbar">
  <div class="qhead"><div class="qh-en"><span class="qh-ar-name" dir="rtl">المصحف الشريف</span><span class="qh-latn">The Quran</span></div><div class="qh-meta">١١٤ سورة &middot; النص العثماني &middot; كلمة بكلمة &middot; تفسير &middot; تلاوات</div></div>
  <select class="qlang" id="qlang" aria-label="لغة الواجهة"><option value="ar">عربي</option><option value="en">English</option><option value="ur">اردو</option></select>
  <button class="qbtn" id="openSettings" aria-label="إعدادات العرض">{ICON['gear']}</button>
</div>
<main class="qwrap" data-translations="{tr_attr}" data-tafsirs="{tf_attr}" data-reciters="{rc_attr}">
  <div class="search-box">
    <span class="si">{ICON['search']}</span>
    <input id="q" type="search" placeholder="ابحث في القرآن — بالعربي أو بالإنجليزي" data-i18n-ph="search" autocomplete="off">
  </div>
  <div id="results" class="results" hidden></div>
  <section class="surahs">
    <h2 data-i18n="surahs">السور</h2>
    <div class="slist" id="slist">{''.join(rows)}</div>
  </section>
  <section class="surahs">
    <h2 data-i18n="juzs">الأجزاء</h2>
    <div class="jgrid">{''.join(f'<a class="jtile" href="/quran/juz/{j}/">الجزء {ar_num(j)}</a>' for j in range(1, 31))}</div>
  </section>
  <section class="surahs">
    <h2 data-i18n="hizbs">الأحزاب</h2>
    <div class="jgrid">{''.join(f'<a class="jtile" href="/quran/hizb/{j}/">الحزب {ar_num(j)}</a>' for j in range(1, 61))}</div>
    <p class="qnote"><a href="/quran/pages/">صفحات المصحف كاملة (٦٠٤) &rarr;</a></p>
  </section>
  <p class="qnote">النص العثماني: مصحف المدينة — مجمع الملك فهد، بخط KFGQPC حفص. التلاوات وتوقيتات الآيات من أرشيف التلاوات.</p>
</main>
<div class="sheet" id="settings" hidden>
  <div class="sheet-in">
    <div class="sheet-h"><b data-i18n="settings">الإعدادات</b><button class="qbtn" id="closeSettings" aria-label="إغلاق">&#10005;</button></div>
    <label class="row"><span data-i18n="arSize">حجم الخط العربي</span><input type="range" id="setSize" min="22" max="52" step="1"></label>
    <label class="row"><span data-i18n="arFont">الخط العربي</span><select id="setFont"><option value="kfgqpc">خط المجمع (KFGQPC)</option><option value="amiri">أميري</option><option value="amiri-quran">أميري قرآن</option><option value="scheherazade">شهرزاد</option></select></label>
    <label class="row"><span data-i18n="wbw">كلمة بكلمة</span><input type="checkbox" id="setWbw"></label>
    <label class="row"><span data-i18n="lit">النقل الحرفي (لاتيني)</span><input type="checkbox" id="setLit"></label>
    <label class="row"><span data-i18n="night">الوضع الليلي</span><input type="checkbox" id="setNight"></label>
    <label class="row"><span data-i18n="tajweed">تلوين التجويد</span><input type="checkbox" id="setTajweed"></label>
    <label class="row"><span data-i18n="translation">الترجمة</span><select id="setTrans"></select></label>
    <label class="row"><span data-i18n="reciter">القارئ</span><select id="setReciter"></select></label>
  </div>
</div>
<div class="toast" id="toast" hidden></div>
<script src="/quran/assets/quran.js" defer></script>
</body>
</html>
"""
    return page


def juz_index():
    """Juz -> first verse, from the API, for the juz pages."""
    d = cached("juzs", "/juzs")
    out = []
    for j in d.get("juzs", []):
        first = (j.get("verse_mapping") or {})
        if isinstance(first, dict) and first:
            surah = sorted(first.keys(), key=lambda x: int(x))[0]
            out.append({"n": j["juz_number"], "surah": int(surah), "range": first[surah]})
    return out


AR_NORM = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي"})


def norm_ar(t):
    out = []
    for ch in t:
        o = ord(ch)
        if 0x064B <= o <= 0x065F or o in (0x0670, 0x0640) or 0x06D6 <= o <= 0x06ED:
            continue
        out.append(ch)
    return "".join(out).translate(AR_NORM)


def similar_verses(chs):
    """Verses with similar wording, from the open Mutashabihat dataset (Waqar144/Quran_Mutashabihat_Data)."""
    src_url = ("https://raw.githubusercontent.com/Waqar144/Quran_Mutashabihat_Data/"
               "master/mutashabiha_data.json")
    fp = os.path.join(CACHE, "mutashabiha.json")
    if not os.path.exists(fp):
        os.makedirs(CACHE, exist_ok=True)
        req = urllib.request.Request(src_url, headers={"User-Agent": "mohamedrefaei.com quran builder"})
        with urllib.request.urlopen(req, timeout=60) as r:
            open(fp, "wb").write(r.read())
    data = json.load(open(fp, encoding="utf-8"))
    key_of, text_of = {}, {}
    i = 0
    for n in range(1, 115):
        p = os.path.join(ROOT, f"quran/data/surahs/{n}.json")
        if not os.path.exists(p):
            continue
        for v in json.load(open(p, encoding="utf-8"))["verses"]:
            i += 1
            key_of[i] = v["k"]
            text_of[v["k"]] = v.get("t") or " ".join(w[0] for w in v.get("w", []))
    if not key_of:
        print("similar: no verse data yet, skipping")
        return False
    def nums(v):
        return v if isinstance(v, list) else [v]

    pairs = {}
    for _juz, items in data.items():
        for it in items:
            srcs = [key_of[x] for x in nums(it["src"]["ayah"]) if x in key_of]
            muts = [key_of[y] for m in it.get("muts", []) for y in nums(m["ayah"]) if y in key_of]
            for a in srcs:
                for b in muts:
                    if b == a:
                        continue
                    pairs.setdefault(a, set()).add(b)
                    pairs.setdefault(b, set()).add(a)
    per_surah = {}
    for a, bs in pairs.items():
        n = int(a.split(":")[0])
        rows = [{"k": b, "t": text_of.get(b, "")} for b in sorted(bs, key=lambda k: (int(k.split(":")[0]), int(k.split(":")[1])))]
        per_surah.setdefault(n, {})[a] = rows
    for n, obj in per_surah.items():
        write(f"/quran/data/similar/{n}.json", json.dumps(obj, ensure_ascii=False, separators=(",", ":")))
    print("similar: verses covered", len(pairs))
    return True


def _verse_marks():
    """(surah, ayah, page, juz, hizb) for every verse, read back from the built surah pages."""
    out = []
    for n in range(1, 115):
        fp = os.path.join(ROOT, f"quran/surah/{n}/index.html")
        if not os.path.exists(fp):
            continue
        html = open(fp, encoding="utf-8").read()
        for m in re.finditer(r'data-k="(\d+):(\d+)" data-p="(\d+)" data-j="(\d+)" data-h="(\d+)"', html):
            out.append(tuple(int(x) for x in m.groups()))
    return out


def group_pages(chs, kind, count):
    """One page per juz or hizb: the surahs it covers, with verse ranges and direct links."""
    by_n = {c["n"]: c for c in chs}
    idx = 3 if kind == "juz" else 4
    label = "Juz" if kind == "juz" else "Hizb"
    groups = {}
    for v in _verse_marks():
        groups.setdefault(v[idx], {}).setdefault(v[0], []).append(v[1])
    for g in sorted(groups):
        rows = []
        for surah in sorted(groups[g]):
            ayahs = sorted(groups[g][surah])
            ch = by_n[surah]
            span = f"{ayahs[0]}" if len(ayahs) == 1 else f"{ayahs[0]}&ndash;{ayahs[-1]}"
            rows.append(f'<a class="srow" href="/quran/surah/{surah}/#a{surah}-{ayahs[0]}">'
                        f'<span class="sn">{surah}</span>'
                        f'<span class="sm"><b>{esc(ch["en"])}</b><em>{len(ayahs)} verses</em></span>'
                        f'<span class="sa" dir="rtl">{esc(ch["ar"])} · <span dir="ltr">{span}</span></span></a>')
        prev_link = (f'<a class="pnav" href="/quran/{kind}/{g-1}/">{ICON["left"]}<span>{label} {g-1}</span></a>'
                     if g > 1 else '<span class="pnav off"></span>')
        next_link = (f'<a class="pnav right" href="/quran/{kind}/{g+1}/"><span>{label} {g+1}</span>{ICON["right"]}</a>'
                     if g < count else '<span class="pnav off"></span>')
        word_key = "juzWord" if kind == "juz" else "hizbWord"
        word_ar = "الجزء" if kind == "juz" else "الحزب"
        page = HEAD.format(title=f"{label} {g} — Quran — ELREFAEI ACADEMY",
                           desc=f"Read {label} {g} of the Quran with word-by-word English, translations and tafsir.",
                           page="juz")
        page += (f'<div class="qbar"><a class="qbtn" href="/quran/" aria-label="All surahs">{ICON["list"]}</a>'
                 f'<div class="qhead"><div class="qh-en">{label} {g}</div>'
                 f'<div class="qh-meta">{len(groups[g])} surahs</div></div>'
                 f'<select class="qlang" id="qlang" aria-label="لغة الواجهة"><option value="ar">عربي</option><option value="en">English</option><option value="ur">اردو</option></select></div>'
                 f'<main class="qwrap"><section class="surahs"><h2><span data-i18n="{word_key}">{word_ar}</span> {g}</h2>'
                 f'<div class="slist">{"".join(rows)}</div></section>'
                 f'<nav class="pager">{prev_link}<a class="pnav center" href="/quran/">All surahs</a>{next_link}</nav></main>'
                 f'<script src="/quran/assets/quran.js" defer></script></body></html>')
        write(f"/quran/{kind}/{g}/index.html", page)


def pages_index(chs):
    """One page listing all 604 mushaf pages with the first verse of each."""
    by_n = {c["n"]: c for c in chs}
    first = {}
    for surah, ayah, page, juz, hizb in _verse_marks():
        if page not in first:
            first[page] = (surah, ayah, juz, hizb)
    rows = []
    for page in sorted(first):
        surah, ayah, juz, hizb = first[page]
        ch = by_n[surah]
        rows.append(f'<a class="srow" href="/quran/surah/{surah}/#a{surah}-{ayah}">'
                    f'<span class="sn">{ar_num(page)}</span>'
                    f'<span class="sm"><b dir="rtl"><span class="nm-ar">{esc(ch["ar"])}</span>'
                    f'<span class="nm-ur" dir="rtl">{esc(ch.get("ur") or ch["ar"])}</span>'
                    f'<span class="nm-en">{esc(ch["en"])}</span></b>'
                    f'<em>آية {ar_num(ayah)} · الجزء {ar_num(juz)} · الحزب {ar_num(hizb)}</em></span>'
                    f'<span class="sa" dir="rtl">{ar_num(surah)}</span></a>')
    page = HEAD.format(title="صفحات المصحف — ELREFAEI ACADEMY",
                       desc="All 604 pages of the mushaf, each linked to its first verse.",
                       page="juz")
    page += (f'<div class="qbar"><a class="qbtn" href="/quran/" aria-label="All surahs">{ICON["list"]}</a>'
             f'<div class="qhead"><div class="qh-en"><span class="qh-ar-name" dir="rtl">صفحات المصحف</span><span class="qh-latn">Mushaf pages</span></div><div class="qh-meta">٦٠٤ صفحة</div></div>'
             f'<span><select class="qlang" id="qlang" aria-label="لغة الواجهة"><option value="ar">عربي</option><option value="en">English</option><option value="ur">اردو</option></select></span></div>'
             f'<main class="qwrap"><section class="surahs"><h2 data-i18n="pagesTitle">صفحات المصحف</h2>'
             f'<div class="slist">{"".join(rows)}</div></section></main>'
             f'<script src="/quran/assets/quran.js" defer></script></body></html>')
    write("/quran/pages/index.html", page)


def write(path, text):
    full = os.path.join(ROOT, path.lstrip("/"))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(text)
    print("wrote", path, len(text.encode()))


def iqra_page(chs):
    rc_attr = json.dumps([{"id": m["id"], "ar": m["ar"], "en": m["en"], "style": m["style"]} for m in MP3Q],
                         ensure_ascii=False).replace("<", "\\u003c")
    page = HEAD.format(
        title="اقرأ وسمّع — ELREFAEI ACADEMY",
        desc="وضع «اقرأ وسمّع»: اختر السورة، اسمع التلاوة، ثم سمّع بصوتك ليصحّح لك كلمة بكلمة.",
        page="iqra")
    page += f"""<main class="iqp">
  <header class="iqp-top">
    <a class="iqp-back" href="/quran/" aria-label="Quran">&#9776;</a>
    <div class="iqp-title"><span id="iqpSurah"></span><span class="iqp-meta" id="iqpMeta"></span></div>
    <div class="iqp-tools">
      <button type="button" id="iqpMark" aria-label="Bookmark"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M7 4h10v16l-5-4-5 4z"/></svg></button>
      <button type="button" id="iqpSearch" aria-label="Search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg></button>
      <button type="button" id="iqpSize" aria-label="Text size"><span class="iqp-sz">أ</span></button>
      <button type="button" id="iqpSet" aria-label="Settings"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/></svg></button>
    </div>
  </header>
  <section class="iqp-page" id="iqpPage" dir="rtl"></section>
  <footer class="iqp-bar">
    <div class="iqp-row">
      <button type="button" class="iqp-mic" id="iqpMic" aria-label="Recite"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/></svg></button>
      <div class="iqp-stat" id="iqpStat" dir="rtl"><b id="iqpCount">&#1632;</b> / <span id="iqpTotal">&#1639;&#1639;&#1636;&#1635;&#1632;</span></div>
      <button type="button" class="iqp-chip" id="iqpSess"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c0-3.6 3.1-5.5 7-5.5s7 1.9 7 5.5"/></svg><b id="iqpSessN">0</b><span id="iqpSessLabel"></span></button>
    </div>
    <div class="iqp-row iqp-row-nav">
      <button type="button" class="iqp-sq" id="iqpBook" aria-label="Mushaf"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 6.6C10.4 5.2 8.2 4.7 5 4.9v12.4c3.2-.2 5.4.3 7 1.6 1.6-1.3 3.8-1.8 7-1.6V4.9c-3.2-.2-5.4.3-7 1.7Z"/><path d="M12 6.6v12.3"/></svg></button>
      <button type="button" class="iqp-sq" id="iqpHide" aria-label="Hide the text"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"/><path d="M4 20 20 4"/></svg></button>
      <button type="button" class="iqp-sq" id="iqpPrev" aria-label="Previous page"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
      <span class="iqp-pageno" id="iqpPageNo">1</span>
      <button type="button" class="iqp-sq" id="iqpNext" aria-label="Next page"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
      <button type="button" class="iqp-sq" id="iqpPen" aria-label="Select"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 20l4-1 10-10-3-3L5 16z"/><path d="M14 5l3 3"/></svg></button>
    </div>
    <p class="iqp-state" id="iqpState" role="status" aria-live="polite"></p>
  </footer>
</main>
<script src="/quran/assets/iqra2.js" defer></script>
</body>
</html>
"""

    return page


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chapters", default="1", help="'all' or a comma list like 1,2,112")
    ap.add_argument("--index-only", action="store_true")
    args = ap.parse_args()

    chs = chapters()
    translations, tafsirs, reciters = resources()
    by_n = {c["n"]: c for c in chs}
    if args.chapters.strip() == "all":
        todo = [c["n"] for c in chs]
    else:
        todo = [int(x) for x in args.chapters.split(",") if x.strip()]

    write("/quran/data/chapters.json", json.dumps(chs, ensure_ascii=False, separators=(",", ":")))

    def fetch_one(n):
        return n, surah_data(n, translations), audio_data(n, reciters)

    results = {}
    with ThreadPoolExecutor(max_workers=6) as pool:
        for n, verses, aud in pool.map(fetch_one, todo):
            results[n] = (verses, aud)

    for n in todo:
        verses, aud = results[n]
        write(f"/quran/data/surahs/{n}.json", json.dumps(
            {"n": n, "translations": translations, "reciters": reciters, "audio": aud,
             "verses": [{"k": v["k"], "tr": v["tr"], "w": v["w"]} for v in verses]},
            ensure_ascii=False, separators=(",", ":")))

    global SIMILAR
    SIMILAR = similar_verses(chs) or os.path.isdir(os.path.join(ROOT, "quran/data/similar"))

    for n in todo:
        ch = by_n[n]
        verses, aud = results[n]
        write(f"/quran/data/surahs/{n}.json", json.dumps(
            {"n": n, "translations": translations, "reciters": reciters, "audio": aud,
             "verses": [{"k": v["k"], "tr": v["tr"], "w": v["w"]} for v in verses]},
            ensure_ascii=False, separators=(",", ":")))
        write(f"/quran/data/text/{n}.json", json.dumps(
            {"n": n, "v": [{"n": int(v["k"].split(":")[1]), "w": [hafs(w[5] if len(w) > 5 and w[5] else w[0]) for w in v["w"]]} for v in verses]},
            ensure_ascii=False, separators=(",", ":")))
        prev_ch = by_n.get(n - 1)
        next_ch = by_n.get(n + 1)
        write(f"/quran/surah/{n}/index.html",
              surah_page(ch, verses, translations, tafsirs, reciters, prev_ch, next_ch,
                         similar=os.path.exists(os.path.join(ROOT, f"quran/data/similar/{n}.json")),
                         tajweed=tajweed_data(n, verses)))

    built = {n for n in range(1, 115)
             if os.path.exists(os.path.join(ROOT, f"quran/data/surahs/{n}.json"))}

    # search index over the surahs built so far
    index = []
    for n in sorted(built):
        ch = by_n[n]
        for v in surah_data(n, translations):
            index.append({"k": v["k"], "s": ch["en"], "t": v["t"],
                          "a": norm_ar(v["t"]), "e": v["tr"].get("20", "")})
    write("/quran/data/search.json", json.dumps(index, ensure_ascii=False, separators=(",", ":")))

    reciters_json(reciters)
    mushaf_pages(chs, translations)
    mushaf_shell()

    group_pages(chs, "juz", 30)
    group_pages(chs, "hizb", 60)
    pages_index(chs)

    # index lists every surah; the ones built so far link, the rest say soon
    write("/quran/index.html", index_page(chs, built, translations, tafsirs, reciters))
    write("/quran/iqra/index.html", iqra_page(chs))


if __name__ == "__main__":
    main()
