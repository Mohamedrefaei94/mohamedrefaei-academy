#!/usr/bin/env python3
"""Render a unit's learning-sections page: passage with questions, repeat after
me, answer aloud, the writing track, and the unit check.

    python3 tools/make-unit-sections-page.py data/arabic-units/g1u2.json \
        --spec data/arabic-units/g1u2-sections.json --out /tmp/unit2.html

All Arabic content comes from the spec - the unit's own words and sentences.
The components live in tools/arabic-unit-sections.html and are inlined here.
"""
import argparse, html, importlib.util, json, os

HERE = os.path.dirname(os.path.abspath(__file__))

def _load(name):
    spec = importlib.util.spec_from_file_location(name.replace("-", "_").replace(".py", ""), os.path.join(HERE, name))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); return mod

def esc(v): return html.escape(str(v), quote=True)

def render(unit, spec, canonical):
    gen = _load("make-arabic-unit.py")
    number = unit.get("unit"); slug = unit.get("slug") or "unit-%s" % number
    title_en = unit.get("titleEn") or "Unit %s" % number
    title_ar = unit.get("titleAr", "")
    page_title = "%s — Arabic for Children" % title_en
    out = [gen.HEAD.format(title=esc(page_title),
                           description=esc("The unit's reading, listening and writing — Arabic for Children."),
                           robots="", canonical=canonical)]
    out.append('<main class="book">\n')
    out.append('<p class="crumb"><a href="/arabic/children/">Arabic for Children</a> &rsaquo; '
               '<a href="/arabic/children/%s/">%s</a> &rsaquo; Read and write</p>\n' % (slug, esc(title_en)))
    out.append('<h1 class="u-title">%s<span class="u-title-ar" lang="ar" dir="rtl">%s</span></h1>\n'
               % (esc(title_en), esc(title_ar)))
    out.append('<p class="u-topic">Read, listen, say it aloud, write &middot; '
               '<span class="ar" lang="ar" dir="rtl">اقْرَأْ وَاسْتَمِعْ وَقُلْ وَاكْتُبْ</span></p>\n')
    data = dict(spec)
    data["audio"] = data.get("audio") or "/assets/arabic/audio/"
    out.append('<script>window.US_DATA=%s;</script>\n' % json.dumps(data, ensure_ascii=False))
    out.append(open(os.path.join(HERE, "arabic-unit-sections.html"), encoding="utf-8").read())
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
