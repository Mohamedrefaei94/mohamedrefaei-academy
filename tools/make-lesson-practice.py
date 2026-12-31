#!/usr/bin/env python3
"""Build a religion lesson's «اقرأ واكتب» and «ألعاب» pages from one spec file.

    python3 tools/make-lesson-practice.py 22 --spec /tmp/l22-practice.json

The spec carries the lesson's own words and questions:

    {
      "words": [{"ar": "الْوُضُوءُ", "en": "wudu", "img": "word-1.jpg"}],
      "conversation": ["كَيْفَ تَتَوَضَّأُ؟"],
      "passage": {"ar": "...", "en": "..."},
      "dialogue": [{"ar": "...", "en": "...", "audio": "..."}],
      "speak": [{"ar": "...", "en": "..."}],
      "writing": {"copy": [{"ar": "..."}], "dictation": [{"ar": "..."}]},
      "check": [{"ar": "...", "en": "..."}]
    }

The games need words/conversation, the read-and-write page needs the rest.
Pages are written to islamic/muslim-child/lesson-NN/{read-write,games}/index.html;
the lesson's own reader then shows the two cards on its own.
"""
import argparse, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES = os.path.join(ROOT, "data", "islamic", "muslim-child", "lessons.json")
SECTION = "What a Muslim Child Must Know"


def rewrite(html_text, lesson, title_en, title_ar):
    """Point the Arabic-for-Children chrome at the religion series."""
    t = html_text
    t = t.replace('<a href="/arabic/children/">Arabic for Children</a>',
                  '<a href="/islamic/muslim-child/">%s</a>' % SECTION)
    t = t.replace('/arabic/children/%s/' % ("lesson-%02d" % lesson),
                  '/islamic/muslim-child/lesson-%02d/' % lesson)
    t = t.replace("Arabic for Children", SECTION)
    t = re.sub(r'<title>[^<]*</title>',
               '<title>%s — Lesson %d — %s</title>' % (title_en, lesson, SECTION), t, count=1)
    return t


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lesson", type=int)
    ap.add_argument("--spec", required=True)
    a = ap.parse_args()
    titles = json.load(open(TITLES, encoding="utf-8")).get(str(a.lesson))
    if not titles:
        sys.exit("lesson %d has no title in %s" % (a.lesson, TITLES))
    spec = json.load(open(a.spec, encoding="utf-8"))
    dest = os.path.join(ROOT, "islamic", "muslim-child", "lesson-%02d" % a.lesson)
    stub = os.path.join("/tmp", "unit-stub-%02d.json" % a.lesson)
    json.dump({"unit": a.lesson, "slug": "lesson-%02d" % a.lesson,
               "titleEn": titles.get("titleEn", ""), "titleAr": titles.get("titleAr", ""),
               "pdf": {"file": "/islamic/muslim-child/lesson-%02d/lesson-%02d.pdf"
                                % (a.lesson, a.lesson)}},
              open(stub, "w", encoding="utf-8"), ensure_ascii=False)
    made = []
    for script, page, key in (("make-unit-sections-page.py", "read-write", ("passage", "writing")),
                              ("make-game-page.py", "games", ("words",))):
        if not any(spec.get(k) for k in key):
            continue
        out_dir = os.path.join(dest, page)
        os.makedirs(out_dir, exist_ok=True)
        tmp = "/tmp/%s-%02d.html" % (page, a.lesson)
        cmd = [sys.executable, os.path.join(ROOT, "tools", script), stub, "--out", tmp]
        if script.startswith("make-game"):
            cmd[3:3] = ["--spec", a.spec]
        else:
            cmd[3:3] = ["--spec", a.spec]
        subprocess.check_call(cmd)
        html_text = open(tmp, encoding="utf-8").read()
        open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8").write(
            rewrite(html_text, a.lesson, titles.get("titleEn", ""), titles.get("titleAr", "")))
        made.append(page)
    print("lesson %02d: %s" % (a.lesson, ", ".join(made) or "nothing to build (spec has no words or writing)"))


if __name__ == "__main__":
    main()
