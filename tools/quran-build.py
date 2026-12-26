#!/usr/bin/env python3
"""Build the Quran reader pages for mohamedrefaei.com.

Text, translations, word-by-word and recitation URLs come from the Quran.com
API v4 (api.quran.com). Data is fetched once into a local cache and then written
into the site as static JSON + static HTML, so the reader works without the API
except for tafsir, which is fetched per verse when the reader opens it.

Usage:
  python3 tools/quran-build.py --chapters 1        # one surah
  python3 tools/quran-build.py --chapters all      # the whole mushaf
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

API = "https://api.quran.com/api/v4"
AUDIO_BASE = "https://verses.quran.com/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get("QURAN_CACHE", "/workspace/qcache")

TRANSLATIONS = [20, 131, 19, 22, 85, 84, 149, 57]  # 57 = transliteration
RECITERS = [7, 2, 9, 6, 4, 3]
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
            "ar_full": ar.get(c["id"], {}).get("translated_name", {}).get("name") or c["name_arabic"],
        })
    return out


def resources():
    tr = cached("translations", "/resources/translations")["translations"]
    tf = cached("tafsirs", "/resources/tafsirs")["tafsirs"]
    rc = cached("recitations", "/resources/recitations")["recitations"]
    translations = [{"id": t["id"], "name": t["name"], "lang": t["language_name"]}
                    for t in tr if t["id"] in TRANSLATIONS]
    tafsirs = [{"id": t["id"], "name": t["name"], "lang": t["language_name"]}
               for t in tf if t["id"] in TAFSIRS_EN + TAFSIRS_AR]
    reciters = [{"id": r["id"], "name": r["translated_name"]["name"],
                 "style": (r.get("style") or "")} for r in rc if r["id"] in RECITERS]
    return translations, tafsirs, reciters


def surah_data(n, translations):
    tr_ids = ",".join(str(i) for i in TRANSLATIONS)
    d = cached(f"verses3_{n}",
               f"/verses/by_chapter/{n}?language=en&words=true"
               f"&word_fields=text_uthmani,translation,transliteration"
               f"&translations={tr_ids}&fields=text_uthmani&per_page=300")
    verses = []
    for v in d["verses"]:
        words = []
        for w in v.get("words", []):
            if w.get("char_type_name") != "word":
                continue
            words.append([
                w.get("text_uthmani") or w.get("text") or "",
                (w.get("translation") or {}).get("text") or "",
                w.get("audio_url") or "",
                (w.get("transliteration") or {}).get("text") or "",
            ])
        trs = {}
        for t in v.get("translations", []):
            trs[str(t["resource_id"])] = clean_translation(t.get("text"))
        lit = " ".join(w[3] for w in words if len(w) > 3 and w[3]).strip()
        verses.append({
            "k": v["verse_key"],
            "lit": lit,
            "t": v["text_uthmani"],
            "w": words,
            "tr": trs,
            "p": v.get("page_number"),
            "j": v.get("juz_number"),
            "h": v.get("hizb_number"),
            "r": v.get("ruku_number"),
            "s": v.get("sajdah_number"),
        })
    return verses


def audio_data(n, reciters):
    out = {}
    for r in reciters:
        d = cached(f"audio_{r['id']}_{n}", f"/recitations/{r['id']}/by_chapter/{n}?per_page=300")
        urls = {f["verse_key"]: AUDIO_BASE + f["url"] for f in d.get("audio_files", [])}
        out[str(r["id"])] = urls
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
    <a href="/quran" class="is-here"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" style="vertical-align:-3px;margin-right:6px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10.4 5.2 8.2 4.7 5 4.9v12.4c3.2-.2 5.4.3 7 1.6 1.6-1.3 3.8-1.8 7-1.6V4.9c-3.2-.2-5.4.3-7 1.7Z"/><path d="M12 6.6v12.3"/></svg><span>Quran</span></a>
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


def ayah_html(v, surah_ar, similar=False):
    num = v["k"].split(":")[1]
    words = "".join(
        f'<span class="w" data-a="{esc(w[2])}"><i>{esc(w[0])}</i>'
        f'<em class="lit">{esc(w[3] if len(w) > 3 else "")}</em><em class="gl">{esc(w[1])}</em></span>'
        for w in v["w"])
    default_tr = v["tr"].get("20") or next(iter(v["tr"].values()), "")
    similar_tab = ('        <button type="button" class="tab" data-t="similar">Similar verses</button>\n'
                   if similar else "")
    q = urllib.parse.quote(v["t"][:40])
    return f"""    <article class="ayah" id="a{v['k'].replace(':','-')}" data-k="{v['k']}" data-p="{v['p']}" data-j="{v['j']}" data-h="{v['h']}">
      <div class="ay-words" dir="rtl">{words}{ayah_marker(num)}</div>
      <p class="ay-lit">{esc(v.get("lit") or v["tr"].get("57", ""))}</p>
      <p class="ay-tr">{esc(default_tr)}</p>
      <div class="ay-tabs">
        <button type="button" class="tab" data-t="tafsir">Tafsir</button>
        <button type="button" class="tab" data-t="trans">Translations</button>
        <button type="button" class="tab" data-t="wbw">Word by word</button>
{similar_tab}        <a class="tab" href="https://sunnah.com/search?q={q}" target="_blank" rel="noopener">Hadith &#8599;</a>
      </div>
      <div class="ay-panel" hidden></div>
      <div class="ay-tools">
        <button type="button" class="tool play" aria-label="Play this verse">{ICON['play']}</button>
        <button type="button" class="tool bm" aria-label="Bookmark this verse">{ICON['bookmark']}</button>
        <button type="button" class="tool copy" aria-label="Copy this verse">{ICON['copy']}</button>
        <button type="button" class="tool share" aria-label="Share this verse">{ICON['share']}</button>
        <button type="button" class="tool more" aria-label="More">{ICON['more']}</button>
      </div>
    </article>"""


def surah_page(ch, verses, translations, tafsirs, reciters, prev_ch, next_ch, similar=False):
    n = ch["n"]
    body_verses = "\n".join(ayah_html(v, ch["ar"], similar) for v in verses)
    bism = ""
    if ch["bismillah"]:
        bism = ('<p class="bismillah" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</p>')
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
    meta = f'Page {pages[0]}' + (f'&ndash;{pages[-1]}' if len(pages) > 1 else "")
    meta += f' &middot; Juz {", ".join(str(j) for j in juzs)} &middot; {ch["count"]} verses &middot; {ch["place"].title()}'
    tr_attr = esc(json.dumps(translations, ensure_ascii=False))
    tf_attr = esc(json.dumps(tafsirs, ensure_ascii=False))
    rc_attr = esc(json.dumps(reciters, ensure_ascii=False))
    page = HEAD.format(
        title=f'{ch["en"]} — Quran — ELREFAEI ACADEMY',
        desc=f'Read Surah {ch["en"]} ({ch["ar"]}) with word-by-word English, translations, tafsir and recitation.',
        page="surah")
    page += f"""<div class="qbar" id="qbar">
  <a class="qbtn" href="/quran/" aria-label="All surahs">{ICON['list']}</a>
  <div class="qhead">
    <div class="qh-en">{esc(ch['en'])}</div>
    <div class="qh-meta"><span dir="rtl" class="qh-ar">{esc(ch['ar'])}</span> &middot; {meta}</div>
  </div>
  <button class="qbtn" id="playSurah" aria-label="Play this surah">{ICON['play']}</button>
  <button class="qbtn" id="openSettings" aria-label="Display settings">{ICON['gear']}</button>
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
    <div class="sheet-h"><b>Display</b><button class="qbtn" id="closeSettings" aria-label="Close">&#10005;</button></div>
    <label class="row"><span>Arabic size</span><input type="range" id="setSize" min="22" max="52" step="1"></label>
    <label class="row"><span>Arabic font</span><select id="setFont"><option value="kfgqpc">KFGQPC HAFS — the lessons Quran font</option><option value="amiri">Amiri</option><option value="amiri-quran">Amiri Quran</option><option value="scheherazade">Scheherazade New</option></select></label>
    <label class="row"><span>Word by word</span><input type="checkbox" id="setWbw"></label>
    <label class="row"><span>Transliteration</span><input type="checkbox" id="setLit"></label>
    <label class="row"><span>Night mode</span><input type="checkbox" id="setNight"></label>
    <label class="row"><span>Translation</span><select id="setTrans"></select></label>
    <label class="row"><span>Reciter</span><select id="setReciter"></select></label>
  </div>
</div>
<div class="toast" id="toast" hidden></div>
<script src="/quran/assets/quran.js" defer></script>
</body>
</html>
"""
    return page


def index_page(chs, built, translations, tafsirs, reciters):
    rows = []
    for c in chs:
        live = c["n"] in built
        href = f'/quran/surah/{c["n"]}/' if live else "#"
        cls = "srow" if live else "srow soon"
        tag = f'<span class="soon-tag">soon</span>' if not live else ""
        rows.append(
            f'<a class="{cls}" href="{href}" data-n="{c["n"]}" data-ar="{esc(c["ar"])}" data-en="{esc(c["en"])}" data-tr="{esc(c["tr"])}">'
            f'<span class="sn">{c["n"]}</span>'
            f'<span class="sm"><b>{esc(c["en"])}</b><em>{esc(c["tr"])}</em></span>'
            f'<span class="sa" dir="rtl">{esc(c["ar"])}</span>{tag}</a>')
    tr_attr = esc(json.dumps(translations, ensure_ascii=False))
    tf_attr = esc(json.dumps(tafsirs, ensure_ascii=False))
    rc_attr = esc(json.dumps(reciters, ensure_ascii=False))
    page = HEAD.format(title="Quran — ELREFAEI ACADEMY",
                       desc="Read the whole Quran: Uthmani text, word-by-word English, translations, tafsir and recitation.",
                       page="index")
    page += f"""<div class="qbar">
  <div class="qhead"><div class="qh-en">The Quran</div><div class="qh-meta">114 surahs &middot; Uthmani text &middot; word by word</div></div>
  <button class="qbtn" id="openSettings" aria-label="Display settings">{ICON['gear']}</button>
</div>
<main class="qwrap" data-translations="{tr_attr}" data-tafsirs="{tf_attr}" data-reciters="{rc_attr}">
  <div class="search-box">
    <span class="si">{ICON['search']}</span>
    <input id="q" type="search" placeholder="Search the Quran — Arabic or English" autocomplete="off">
  </div>
  <div id="results" class="results" hidden></div>
  <section id="bookmarks" class="bmk" hidden><h2>Bookmarks</h2><div id="bmkList"></div></section>
  <section class="surahs">
    <h2>Surahs</h2>
    <div class="slist" id="slist">{''.join(rows)}</div>
  </section>
  <section class="surahs">
    <h2>Juz</h2>
    <div class="jgrid">{''.join(f'<a class="jtile" href="/quran/juz/{j}/">Juz {j}</a>' for j in range(1, 31))}</div>
  </section>
  <section class="surahs">
    <h2>Hizb</h2>
    <div class="jgrid">{''.join(f'<a class="jtile" href="/quran/hizb/{j}/">Hizb {j}</a>' for j in range(1, 61))}</div>
    <p class="qnote"><a href="/quran/pages/">All 604 mushaf pages &rarr;</a></p>
  </section>
  <p class="qnote">Text, translations, word-by-word and recitations come from the Quran.com API (King Fahd Complex Uthmani text, KFGQPC Hafs).</p>
</main>
<div class="sheet" id="settings" hidden>
  <div class="sheet-in">
    <div class="sheet-h"><b>Display</b><button class="qbtn" id="closeSettings" aria-label="Close">&#10005;</button></div>
    <label class="row"><span>Arabic size</span><input type="range" id="setSize" min="22" max="52" step="1"></label>
    <label class="row"><span>Arabic font</span><select id="setFont"><option value="kfgqpc">KFGQPC HAFS — the lessons Quran font</option><option value="amiri">Amiri</option><option value="amiri-quran">Amiri Quran</option><option value="scheherazade">Scheherazade New</option></select></label>
    <label class="row"><span>Word by word</span><input type="checkbox" id="setWbw"></label>
    <label class="row"><span>Transliteration</span><input type="checkbox" id="setLit"></label>
    <label class="row"><span>Night mode</span><input type="checkbox" id="setNight"></label>
    <label class="row"><span>Translation</span><select id="setTrans"></select></label>
    <label class="row"><span>Reciter</span><select id="setReciter"></select></label>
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
        page = HEAD.format(title=f"{label} {g} — Quran — ELREFAEI ACADEMY",
                           desc=f"Read {label} {g} of the Quran with word-by-word English, translations and tafsir.",
                           page="juz")
        page += (f'<div class="qbar"><a class="qbtn" href="/quran/" aria-label="All surahs">{ICON["list"]}</a>'
                 f'<div class="qhead"><div class="qh-en">{label} {g}</div>'
                 f'<div class="qh-meta">{len(groups[g])} surahs</div></div></div>'
                 f'<main class="qwrap"><section class="surahs"><h2>{label} {g}</h2>'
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
                    f'<span class="sn">{page}</span>'
                    f'<span class="sm"><b>{esc(ch["en"])} {surah}:{ayah}</b><em>Juz {juz} · Hizb {hizb}</em></span>'
                    f'<span class="sa" dir="rtl">{esc(ch["ar"])}</span></a>')
    page = HEAD.format(title="Quran pages — ELREFAEI ACADEMY",
                       desc="All 604 pages of the mushaf, each linked to its first verse.",
                       page="juz")
    page += (f'<div class="qbar"><a class="qbtn" href="/quran/" aria-label="All surahs">{ICON["list"]}</a>'
             f'<div class="qhead"><div class="qh-en">Pages</div><div class="qh-meta">604 mushaf pages</div></div></div>'
             f'<main class="qwrap"><section class="surahs"><h2>Mushaf pages</h2>'
             f'<div class="slist">{"".join(rows)}</div></section></main>'
             f'<script src="/quran/assets/quran.js" defer></script></body></html>')
    write("/quran/pages/index.html", page)


def write(path, text):
    full = os.path.join(ROOT, path.lstrip("/"))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(text)
    print("wrote", path, len(text.encode()))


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
        prev_ch = by_n.get(n - 1)
        next_ch = by_n.get(n + 1)
        write(f"/quran/surah/{n}/index.html",
              surah_page(ch, verses, translations, tafsirs, reciters, prev_ch, next_ch,
                         similar=os.path.exists(os.path.join(ROOT, f"quran/data/similar/{n}.json"))))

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

    group_pages(chs, "juz", 30)
    group_pages(chs, "hizb", 60)
    pages_index(chs)

    # index lists every surah; the ones built so far link, the rest say soon
    write("/quran/index.html", index_page(chs, built, translations, tafsirs, reciters))


if __name__ == "__main__":
    main()
