#!/usr/bin/env python3
"""Build the Islamic Studies section pages and the icon grid on /islamic.

  python3 tools/build-islamic-sections.py            # report
  python3 tools/build-islamic-sections.py --write    # write the pages

One list, one place: SECTIONS below. A section page lists its lessons in order
(number + Arabic title + English title); a lesson links to its page only when that
page exists, so a section that is still being built shows "Soon", never a dead link.
"""
import io, json, os, re, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ISL = os.path.join(ROOT, "islamic")
EN = json.load(io.open(os.path.join(ISL, "en-titles.json"), encoding="utf-8")) if os.path.exists(os.path.join(ISL, "en-titles.json")) else {"lessons": {}}
SIRA = os.path.join(ISL, "sira")

ICONS = {
    "companions": '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3A4.5 4.5 0 0 1 15 18.5V20"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14h1.6a3.9 3.9 0 0 1 3.9 3.9V20"/>',
    "history": '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/><path d="M12 3v3"/>',
    "duas": '<path d="M6 20c0-3 2-4 3-6s1-4 1-6"/><path d="M18 20c0-3-2-4-3-6s-1-4-1-6"/><path d="M12 4v3"/><path d="M4 20h16"/>',
    "tajweed": '<path d="M5 4h9a3 3 0 0 1 0 6H5z"/><path d="M5 10h11a3 3 0 0 1 0 6H5z"/><path d="M5 16h6"/><circle cx="19" cy="18" r="2"/>',
    "followers": '<circle cx="12" cy="6" r="2.6"/><path d="M7 21v-2a5 5 0 0 1 5-5 5 5 0 0 1 5 5v2"/><path d="M4 12l2 2M20 12l-2 2"/>',
    "fiqh-kids": '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M7 7l-3 6h6L7 7zM17 7l-3 6h6l-3-6z"/><path d="M9 21h6"/>',
    "aqeedah": '<path d="M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    "quran": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M19 18v3H6.5"/><path d="M9 7h6M9 10h6"/>',
    "sira": '<path d="M12 3.2a2.4 2.4 0 0 1 0 4.8"/><path d="M5 20.5h14"/><path d="M7 20.5v-5a5 5 0 0 1 10 0v5"/><path d="M10.4 9.6h3.2"/><path d="M10.6 20.5v-3a1.4 1.4 0 0 1 2.8 0v3"/>',
    "prophets": '<path d="M4 20h16"/><path d="M6 20V9l6-4 6 4v11"/><path d="M10 20v-5h4v5"/>',
    "adab": '<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/>',
    "hadith": '<path d="M4 6h9M4 11h9M4 16h6"/><path d="M16 5v10"/><circle cx="16" cy="18" r="2"/>',
    "quran-stories": '<path d="M3 6h7v13H3zM14 6h7v13h-7z"/><path d="M10 6v13M14 6v13"/>',
    "names": '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8.5 12h7"/>',
    "fiqh": '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M7 7l-3 6h6L7 7zM17 7l-3 6h6l-3-6z"/><path d="M8 21h8"/>',
    "tafsir": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H17v11H6.5A2.5 2.5 0 0 0 4 16.5z"/><path d="M6 17h11"/><circle cx="15.5" cy="17.5" r="3"/><path d="M17.8 19.8L21 23"/>',
    "memorization": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M19 18v3H6.5"/><path d="M11.5 8.4a1.9 1.9 0 0 1 2.7 2.5l-2.7 2.6-2.7-2.6a1.9 1.9 0 0 1 2.7-2.5z"/>',
    "seasons": '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/><circle cx="12" cy="12" r="3"/>',
}

SECTIONS = [
    ("1", "sira", "Seerah", "السيرة"),
    ("2", "aqeedah", "Creed", "العقيدة"),
    ("3", "quran", "Quran", "القرآن"),
    ("4", "tafsir", "Tafsir", "التفسير"),
    ("5", "prophets", "Stories of the Prophets", "قصص الأنبياء"),
    ("6", "followers", "Stories of the Followers", "قصص التابعين"),
    ("7", "companions", "Lives of the Companions", "حياة الصحابة"),
    ("8", "history", "Islamic History", "التاريخ الإسلامي"),
    ("9", "hadith", "Hadith", "الحديث الشريف"),
    ("10", "adab", "Manners and Morals", "الآداب والأخلاق"),
    ("11", "duas", "Duas and Adhkar", "الأدعية والأذكار"),
    ("12", "names", "The Beautiful Names", "أسماء الله الحسنى"),
    ("13", "fiqh", "Practical Worship", "الفقه"),
    ("14", "fiqh-kids", "Fiqh for Kids", "الفقه للصغار"),
    ("15", "tajweed", "Tajweed", "التجويد"),
    ("16", "memorization", "Quran Memorization", "تحفيظ القرآن"),
    ("17", "seasons", "Festivals and Seasons", "الأعياد والمواسم"),
    ("18", "quran-stories", "Stories of the Quran", "قصص القرآن"),
]

CSS = """
@font-face{font-family:"Scheherazade New";src:url("/assets/fonts/scheherazade-new-400.woff2") format("woff2");font-weight:400;font-display:swap}
:root{--teal:#092b24;--gold:#d6ad58;--paper:#faf8f1;--ink:#14211d;--ink2:#4a5a54;--line:#e3ddcd;--soft:#eef3ee}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.7 Arial,Helvetica,sans-serif}
.wrap{max-width:960px;margin:0 auto;padding:26px 5% 70px}
h1{font-size:clamp(26px,6vw,38px);line-height:1.25;margin:6px 0 4px;color:var(--teal)}
.ar-name{font-size:20px;color:var(--ink2);margin:0 0 22px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px;margin:22px 0 10px}
.tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px 12px;background:#fff;border:1px solid var(--line);border-radius:16px;text-decoration:none;color:var(--teal);text-align:center;transition:border-color .15s,transform .15s}
.tile:hover{border-color:var(--gold);transform:translateY(-2px)}
.tile svg{width:46px;height:46px;stroke:var(--teal);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tile b{font-size:16px;font-weight:700;line-height:1.3}
.tile .tile-ar{font-family:"Scheherazade New",serif;font-size:19px;line-height:1.2;color:var(--ink2)}
.tile .badge{font-size:12px;color:var(--ink2);background:var(--soft);border-radius:999px;padding:2px 9px}
.tile .badge.live{background:var(--teal);color:#fff}
.rows{list-style:none;padding:0;margin:18px 0}
.rows li{display:grid;grid-template-columns:46px 1fr;gap:12px;align-items:start;padding:14px 0;border-bottom:1px solid var(--line)}
.rows .n{width:34px;height:34px;border-radius:50%;background:var(--teal);color:#fff;font:700 15px/34px Arial;text-align:center}
.rows a{color:var(--teal);text-decoration:none;font-weight:700;font-size:18px}
.rows a:hover{text-decoration:underline}
.rows .ar{display:block;font-family:"Scheherazade New",serif;font-size:20px;color:var(--ink2);direction:rtl;text-align:right;margin-top:4px}
.rows li.unit-head{border-bottom:0;padding:22px 0 4px}
.rows li.unit-head b{font-size:19px;color:var(--gold)}
.rows .soon{font-size:13px;color:#8a7b52;background:#f4ecd8;border-radius:999px;padding:1px 9px;margin-left:8px}
.rows .plain{font-weight:700;font-size:18px;color:var(--ink)}
.cta{display:inline-block;margin:8px 0 0;padding:11px 18px;border-radius:12px;background:var(--gold);color:var(--teal);font-weight:700;text-decoration:none}
.note{color:var(--ink2);font-size:16px;margin:10px 0 0}
.note a{color:var(--teal)}
.back{display:inline-block;margin:0 0 6px;color:var(--teal);text-decoration:none;font-weight:700}
@media(max-width:640px){.grid{grid-template-columns:repeat(2,1fr);gap:10px}.tile{padding:20px 10px}.tile svg{width:40px;height:40px}.rows li{grid-template-columns:38px 1fr}.rows .n{width:30px;height:30px;line-height:30px;font-size:14px}}
"""

def page(title, body):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<style>{CSS}</style>
</head>
<body>
<div class="wrap">
{body}
</div>
</body>
</html>
"""

def sira_rows():
    rows = []
    dirs = sorted(d for d in os.listdir(SIRA) if re.fullmatch(r"lesson-\d+", d))
    for d in dirs:
        n = int(d.split("-")[1])
        s = io.open(os.path.join(SIRA, d, "index.html"), encoding="utf-8").read()
        ar = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
        en = re.search(r'class="en-title"[^>]*>(.*?)</', s, re.S)
        ar_t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", ar.group(1))).strip() if ar else ""
        en_t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", en.group(1))).strip() if en else ""
        rows.append({"n": n, "ar": ar_t, "en": en_t, "href": f"/islamic/sira/{d}/"})
    return rows

# A section whose written plan is being replaced: keep the outline that is here,
# but say plainly that the final plan is still coming.
PENDING_PLAN = {
    "prophets": "The full plan for this section is being prepared, in units. "
                "The outline below is the earlier draft, kept here until the new plan arrives.",
}


def plan_units(slug):
    """The full written plan for a section, unit by unit, when it has one."""
    path = os.path.join(ISL, "plan-%s.json" % slug)
    if not os.path.exists(path):
        return None
    d = json.load(io.open(path, encoding="utf-8"))
    return d.get("units") or None


def planned_rows(slug):
    path = None
    for f in sorted(os.listdir(ISL)):
        m = re.fullmatch(r"sec-\d+\.json", f)
        if not m:
            continue
        cand = os.path.join(ISL, f)
        try:
            d0 = json.load(io.open(cand, encoding="utf-8"))
        except Exception:
            continue
        if d0.get("id") == slug:
            path = cand
            d = d0
            break
    if not path:
        return []
    out = []
    for b in d["bands"]:
        for l in b["lessons"]:
            out.append(l["t"])
    return out

def built_count(slug, planned):
    n = 0
    for i, _ in enumerate(planned, 1):
        if os.path.exists(os.path.join(ISL, slug, "lesson-%02d" % i, "index.html")):
            n += 1
    return n


def build(write):
    sira = sira_rows()
    made = 0
    for no, slug, name_en, name_ar in SECTIONS:
        if slug == "sira":
            items = sira
            body = [f'<a class="back" href="/islamic">← All sections</a>',
                    f"<h1>{html.escape(name_en)}</h1>",
                    f'<p class="ar-name" lang="ar" dir="rtl">{html.escape(name_ar)}</p>',
                    f'<a class="cta" href="/islamic/sira/">Browse the illustrated cards →</a>',
                    f'<p class="note">{len(items)} lessons published so far, in order. The rest of the unit is being built.</p>',
                    '<ol class="rows">']
            for it in items:
                body.append(f'<li><span class="n">{it["n"]}</span><span><a href="{it["href"]}">{html.escape(it["en"] or "Lesson %d" % it["n"])}</a>'
                            f'<span class="ar" lang="ar" dir="rtl">{html.escape(it["ar"])}</span></span></li>')
            body.append("</ol>")
        else:
            planned = planned_rows(slug)
            units = plan_units(slug)
            body = [f'<a class="back" href="/islamic">← All sections</a>',
                    f"<h1>{html.escape(name_en)}</h1>",
                    f'<p class="ar-name" lang="ar" dir="rtl">{html.escape(name_ar)}</p>',
                    ('<p class="note">Coming soon. ' + html.escape(PENDING_PLAN[slug]) + '</p>'
                     if slug in PENDING_PLAN else
                     f'<p class="note">{len(planned)} lessons in the plan. {built_count(slug, planned)} published so far; the rest are marked Soon.</p>'
                     if planned else
                     '<p class="note">This section is coming soon. Its lessons will be listed here. <span class="soon">Soon</span></p>'),
                    '<ol class="rows">']
            counter = [0]

            def lesson_li(t):
                counter[0] += 1
                i = counter[0]
                en = EN.get("lessons", {}).get(t, {})
                title = html.escape(en.get("t") or t)
                href = os.path.join(ISL, slug, "lesson-%02d" % i, "index.html")
                if os.path.exists(href):
                    head = f'<a href="/islamic/{slug}/lesson-{i:02d}/">{title}</a>'
                else:
                    head = f'<span class="plain">{title}</span> <span class="soon">Soon</span>'
                ar = f'<span class="ar" lang="ar" dir="rtl">{html.escape(t)}</span>' if en.get("t") or True else ""
                return f'<li><span class="n">{i}</span><span>{head}{ar}</span></li>'

            if units:
                for u in units:
                    body.append(f'<li class="unit-head"><span></span><span><b>{html.escape(u["unit"])}</b></span></li>')
                    for t in u["lessons"]:
                        body.append(lesson_li(t))
            else:
                for t in planned:
                    body.append(lesson_li(t))
            body.append("</ol>")
        if slug == "sira":
            continue  # the illustrated cards page is the sira section
        out = os.path.join(ISL, slug, "index.html")
        if write:
            os.makedirs(os.path.dirname(out), exist_ok=True)
            io.open(out, "w", encoding="utf-8").write(page(f"{name_en} — Islamic Studies", "\n".join(body)))
            made += 1
    # the icon grid
    tiles = []
    for no, slug, name_en, name_ar in SECTIONS:
        live = len(sira) if slug == "sira" else 0
        badge = f'<span class="badge live">{live} lessons</span>' if live else '<span class="badge">Soon</span>'
        href = "/islamic/sira/" if slug == "sira" else "/islamic/%s/" % slug
        tiles.append(f'<a class="tile" href="{href}"><svg viewBox="0 0 24 24">{ICONS[slug]}</svg><b>{html.escape(name_en)}</b>'
                     f'<span class="tile-ar" lang="ar" dir="rtl">{html.escape(name_ar)}</span>{badge}</a>')
    grid = ('<a class="back" href="/">← Home</a>'
            "<h1>Islamic Studies</h1>"
            '<p class="ar-name" lang="ar" dir="rtl">الدراسات الإسلامية</p>'
            f'<div class="grid">{"".join(tiles)}</div>'
            '<p class="note">Choose a section. Sections marked Soon are being written; '
            '<a href="/islamic/plan-en/">the full curriculum plan</a> is kept as a page.</p>')
    if write:
        cur = io.open(os.path.join(ISL, "index.html"), encoding="utf-8").read()
        plan = os.path.join(ISL, "plan-en", "index.html")
        os.makedirs(os.path.dirname(plan), exist_ok=True)
        if "plan-en" not in cur and "class=\"grid\"" not in cur:
            io.open(plan, "w", encoding="utf-8").write(cur)
            print("curriculum plan kept at islamic/plan-en/")
        io.open(os.path.join(ISL, "index.html"), "w", encoding="utf-8").write(page("Islamic Studies — ELREFAEI ACADEMY", grid))
        made += 1
    finish()
    print("pages written:", made, "| sira lessons:", len(sira))
    return 0

def finish():
    """Site header, the menu script and the font the Arabic lines need."""
    import subprocess
    pages = [os.path.join(ISL, "index.html")] + [
        os.path.join(ISL, slug, "index.html") for _, slug, _, _ in SECTIONS
        if slug != "sira" and os.path.exists(os.path.join(ISL, slug, "index.html"))]
    subprocess.run([sys.executable, os.path.join(ROOT, "tools", "add-site-header.py")] + pages,
                   capture_output=True, text=True)
    for f in pages:
        t = io.open(f, encoding="utf-8").read()
        if "header-nav.js" not in t:
            t = t.replace("</body>", '<script src="/assets/header-nav.js" defer></script>\n</body>', 1)
        if "scheherazade" not in t.lower():
            t = t.replace("</head>", '<link rel="stylesheet" href="/assets/scheherazade.css">\n</head>', 1) if os.path.exists(os.path.join(ROOT, "assets", "scheherazade.css")) else t
        io.open(f, "w", encoding="utf-8").write(t)
    print("header and menu script on", len(pages), "pages")

if __name__ == "__main__":
    sys.exit(build("--write" in sys.argv))
