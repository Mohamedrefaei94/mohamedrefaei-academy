#!/usr/bin/env python3
"""Render a unit's games page: word-and-picture, pairs, put the conversation in
order, and which word goes with the picture - all from the unit's own material.

    python3 tools/make-game-page.py data/arabic-units/g1u2.json \
        --spec data/arabic-units/g1u2-games.json --out arabic/children/unit-2/games/index.html

No sound, no music, no dice, no chance: every game is answered by thinking.
The games live in tools/arabic-unit-games.html, inlined here.
"""
import argparse, html, importlib.util, json, os

HERE = os.path.dirname(os.path.abspath(__file__))

def _load(name):
    spec = importlib.util.spec_from_file_location(name.replace("-", "_").replace(".py", ""),
                                                  os.path.join(HERE, name))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); return mod

def esc(v): return html.escape(str(v), quote=True)

def render(unit, spec, canonical):
    gen = _load("make-arabic-unit.py")
    number = unit.get("unit"); slug = unit.get("slug") or "unit-%s" % number
    title_en = unit.get("titleEn") or "Unit %s" % number
    title_ar = unit.get("titleAr", "")
    _pdf = (unit.get("pdf") or {}).get("file", "")
    base = ("/" + os.path.splitext(_pdf)[0].lstrip("/") + "/") if _pdf else "/assets/arabic/units/%s/" % slug
    page_title = "%s — games — Arabic for Children" % title_en
    description = "Games from the words and pictures of %s — Arabic for Children, Imam Mohamed Refaei." % title_en
    out = [gen.HEAD.format(title=esc(page_title), description=esc(description), robots="", canonical=canonical)]
    out.append('<main class="book">\n')
    out.append('<p class="crumb"><a href="/arabic/children/">Arabic for Children</a> &rsaquo; '
               '<a href="/arabic/children/%s/">%s</a> &rsaquo; Games</p>\n' % (slug, esc(title_en)))
    out.append('<h1 class="u-title">%s<span class="u-title-ar" lang="ar" dir="rtl">%s</span></h1>\n'
               % (esc(title_en), esc(title_ar)))
    out.append('<p class="u-topic">Games &middot; <span class="ar" lang="ar" dir="rtl">أَلْعَابُ الْوَحْدَةِ</span></p>\n')
    data = {"words": spec.get("words", []), "conversation": spec.get("conversation", []), "base": base}
    out.append('<script>window.UG_DATA=%s;</script>\n' % json.dumps(data, ensure_ascii=False))
    out.append(open(os.path.join(HERE, "arabic-unit-games.html"), encoding="utf-8").read())
    if spec.get("jigsaw"):
        jg = spec["jigsaw"]
        out.append('<script>window.JG_DATA=%s;</script>\n'
                   % json.dumps({"image": base + jg.get("image", "card-1.jpg"),
                                 "grid": jg.get("grid", 3)}, ensure_ascii=False))
        out.append(open(os.path.join(HERE, "arabic-jigsaw.html"), encoding="utf-8").read())
    foot = gen.FOOT.format()
    start = foot.find('<script>\n(function(){\n  var audio = document.getElementById("unit-audio");')
    if start != -1:
        end = foot.find("</script>", start) + len("</script>\n")
        foot = foot[:start] + foot[end:]
    out.append(foot)
    return "".join(out)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unit"); ap.add_argument("--spec", required=True)
    ap.add_argument("--out", required=True); ap.add_argument("--canonical", default="https://mohamedrefaei.com/")
    a = ap.parse_args()
    unit = json.load(open(a.unit, encoding="utf-8")); spec = json.load(open(a.spec, encoding="utf-8"))
    page = render(unit, spec, a.canonical)
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    open(a.out, "w", encoding="utf-8").write(page)
    print("wrote %s (%d bytes)" % (a.out, len(page)))

if __name__ == "__main__":
    main()
