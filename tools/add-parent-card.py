#!/usr/bin/env python3
"""Add the #parent-card block to a lesson page that was built without it.

  python3 tools/add-parent-card.py 16 /downloads/lesson16-deep.json

Content comes only from the lesson's own deep.json (parentCard/parentCardEn,
questions, homework/homeworkEn). Markup matches the block in lesson-01 exactly.
"""
import io, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")

SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16.1c-.8 0-1.5.3-2 .8l-7-4.1c.1-.3.1-.5.1-.8'
       's0-.5-.1-.8l7-4.1c.5.5 1.2.8 2 .8 1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3c0 .3 0 .5.1.8L8.1 9.8C7.6 9.3 6.9 9 '
       '6.1 9c-1.7 0-3 1.3-3 3s1.3 3 3 3c.8 0 1.5-.3 2-.8l7 4.1c-.1.2-.1.5-.1.7 0 1.6 1.3 3 3 3s3-1.3 3-3-1.3-2.9-3-2.9z"/></svg>')
SVG2 = SVG.replace('<svg ', '<svg ', 1)


def esc(t):
    return (t or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def block(nn, d):
    pts = d.get("parentCard") or []
    pts_en = d.get("parentCardEn") or []
    if isinstance(pts, str):
        pts = [pts]
    if isinstance(pts_en, str):
        pts_en = [pts_en]
    items = []
    for i, ar in enumerate(pts):
        en = pts_en[i] if i < len(pts_en) else ""
        items.append('<li><p class="ar">%s</p><p class="en" dir="ltr">%s</p></li>' % (esc(ar), esc(en)))
    qs = [q for q in (d.get("questions") or []) if isinstance(q, list) and len(q) >= 3]
    guide = []
    if qs:
        q1 = qs[0]
        guide.append('<p>اقْرَأْ مَعَ ابْنِكَ الدَّرْسَ، وَاسْأَلْهُ: %s</p>' % esc(q1[0]))
        guide.append('<p class="en" dir="ltr">Read the lesson with your child and ask him: %s</p>' % esc(q1[2]))
    if len(qs) > 1:
        q2 = qs[1]
        guide.append('<p class="q">%s</p>' % esc(q2[0]))
        guide.append('<p class="en" dir="ltr">%s</p>' % esc(q2[2]))
    hw, hw_en = d.get("homework"), d.get("homeworkEn")
    if hw:
        guide.append('<p class="q famq">%s</p>' % esc(hw))
        guide.append('<p class="en" dir="ltr">%s</p>' % esc(hw_en or ""))
    share_url = "/islamic/sira/lesson-%s/card-parent/" % nn
    return ('<section class="pcard" id="parent-card">'
            '<div class="pchead"><h2 class="pctitle"><span class="en-lbl">Parent\'s Card</span></h2></div>'
            '<ul class="pcpts">' + "".join(items) + '</ul>'
            '<div class="pcguide">' + "".join(guide) + '</div>'
            '<div class="pcfoot"><img class="pcphoto" src="../images/imam.jpg" alt="Imam Mohamed Refaei">'
            '<div class="pcid"><div class="pcsig">Imam Mohamed Refaei</div>'
            '<button class="pcshare" type="button" data-share data-share-card="parent-card-v4.jpg" '
            'data-share-url="%s">%s<span>Share this card with other parents</span></button>'
            '<button class="pcshare pcshare-copy" type="button" data-share="copy" data-share-url="%s">Copy link</button>'
            '<p class="pcshareline">%s<span>mohamedrefaei.com · Lesson %s</span></p>'
            '</div></div></section>') % (share_url, SVG, share_url, SVG2, nn.lstrip("0"))


def main():
    n, json_path = sys.argv[1], sys.argv[2]
    nn = "%02d" % int(n)
    d = json.load(io.open(json_path, encoding="utf-8"))
    p = os.path.join(SIRA, "lesson-%s" % nn, "index.html")
    s = io.open(p, encoding="utf-8").read()
    if 'id="parent-card"' in s:
        print("already has parent card", nn)
        return
    marker = '<section class="endblock">'
    if marker not in s:
        raise SystemExit("no endblock in lesson %s" % nn)
    s = s.replace(marker, marker + block(nn, d), 1)
    io.open(p, "w", encoding="utf-8").write(s)
    print("added parent card", nn)


if __name__ == "__main__":
    main()
