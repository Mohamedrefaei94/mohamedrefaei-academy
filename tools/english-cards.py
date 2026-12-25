#!/usr/bin/env python3
"""Put the English words on every Seerah card in islamic/sira/index.html.

The card carries: picture, English title, one short English sentence, the audio,
the verse in Arabic with its English translation, and an English reference.

Reads islamic/sira/cards-en.json  (n -> {line, ref, text, kind})
Writes islamic/sira/index.html    (idempotent: safe to run again)

Arabic stays on the card only as the verse itself. Everything around it is English.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, "islamic", "sira", "index.html")
DATA = os.path.join(ROOT, "islamic", "sira", "cards-en.json")

CSS = """<style id="card-en-css">
.line-en{font-family:Arial,Helvetica,sans-serif;direction:ltr;text-align:left;font-size:19px;line-height:1.65;margin:8px 0 12px}
.ref-en{font-family:Arial,Helvetica,sans-serif;direction:ltr;text-align:left;font-size:15px;font-weight:700;color:var(--teal)}
.ayah-en{font-family:Arial,Helvetica,sans-serif;direction:ltr;text-align:left;font-size:15px;line-height:1.65;color:var(--ink2);margin:10px 0 0}
.ayah{direction:rtl;text-align:right}
@media(max-width:420px){.line-en{font-size:17px}.ayah-en{font-size:14px}}
</style>"""


AR2LAT = str.maketrans("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669", "0123456789")


def esc(t):
    return (t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def main():
    html = open(PAGE, encoding="utf-8").read()
    data = json.load(open(DATA, encoding="utf-8"))

    # the page is for people who do not read Arabic: English left to right,
    # the verse itself stays Arabic right to left.
    html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">', 1)
    html = re.sub(r'<title>.*?</title>', '<title>The Prophet\'s Life for Children — 85 lessons</title>', html, count=1, flags=re.S)

    if 'id="card-en-css"' in html:
        html = re.sub(r'<style id="card-en-css">.*?</style>', CSS, html, flags=re.S)
    else:
        html = html.replace("</style>", "</style>\n" + CSS, 1)

    done = 0
    for n, d in sorted(data.items(), key=lambda kv: int(kv[0])):
        m = re.search(r'(<article class="card" id="l%s">)(.*?)(</article>)' % n, html, re.S)
        if not m:
            print("card l%s not found" % n)
            continue
        body = m.group(2)

        # 1. the one sentence under the title, in English
        body = re.sub(r'<p class="line">.*?</p>',
                      '<p class="line line-en">%s</p>' % esc(d["line"]), body, count=1, flags=re.S)

        # 2. the reference, in English
        body = re.sub(r'<p class="ref">.*?</p>',
                      '<p class="ref ref-en">%s</p>' % esc(d["ref"]), body, count=1, flags=re.S)

        # 3. the card plays the English recording of that sentence
        n2 = n.zfill(2)
        body = re.sub(r'src="audio/sira-%s\.mp3"' % n2, 'src="audio/sira-%s-en-card.mp3"' % n2, body, count=1)

        # 4. every number on the card is a Latin number, not an Arabic-Indic one
        body = re.sub(r'<span class="num">([\u0660-\u0669]+)</span>',
                      lambda mm: '<span class="num">%s</span>' % mm.group(1).translate(AR2LAT), body, count=1)

        # 5. the verse stays Arabic, its English translation goes under it
        body = re.sub(r'\s*<p class="ayah-en">.*?</p>', '', body, flags=re.S)
        if '<p class="ayah-en">' not in body:
            body = re.sub(r'(<p class="ayah( hadith)?">.*?</p>)',
                          lambda mm: mm.group(1) + '\n  <p class="ayah-en">%s</p>' % esc(d["text"]),
                          body, count=1, flags=re.S)

        html = html[:m.start(2)] + body + html[m.end(2):]
        done += 1

    open(PAGE, "w", encoding="utf-8").write(html)
    print("cards updated: %d" % done)


if __name__ == "__main__":
    main()
