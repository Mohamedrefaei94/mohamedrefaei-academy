#!/usr/bin/env python3
"""Keep the old Seerah lesson links alive after the renumbering.

The section went from 85 to 139 lessons, so an old lesson number no longer points at
its lesson (old 4 is now 6, old 20 is now 38, and so on). islamic/sira/number-map.json
holds the whole map.

Each old page gets a permanent forward to its new number, but the forward only fires
once the new page is actually there: until the batch that publishes it lands, the old
page keeps serving its own lesson instead of sending the reader to a 404. Nothing is
deleted, so this is safe to run again and again.

  python3 tools/sira-redirects.py            # report
  python3 tools/sira-redirects.py --write    # write the forwards
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
MAP = os.path.join(SIRA, "number-map.json")
MARK = "sira-forward"

SNIPPET = """<link rel="canonical" href="https://mohamedrefaei.com/islamic/sira/lesson-{new:02d}/">
<script id="{mark}">(function(){{
  /* forward only when the new page is really there: it carries this marker */
  var t="/islamic/sira/lesson-{new:02d}/", tag='name="sira-lesson" content="{new}"';
  fetch(t).then(function(r){{return r.ok?r.text():"";}}).then(function(h){{
    if(h&&h.indexOf(tag)>-1)location.replace(t);
  }}).catch(function(){{}});
}})();</script>
"""


def main(write):
    m = json.load(io.open(MAP, encoding="utf-8"))["old_to_new"]
    done = skipped = missing = 0
    for old, new in sorted(m.items(), key=lambda kv: int(kv[0])):
        old, new = int(old), int(new)
        page = os.path.join(SIRA, "lesson-%02d" % old, "index.html")
        if not os.path.exists(page):
            missing += 1
            continue
        if new == old:
            skipped += 1
            continue
        html = io.open(page, encoding="utf-8").read()
        snippet = SNIPPET.format(new=new, mark=MARK)
        # clear whatever an earlier run put there, so the forward is written once
        html = re.sub(r'<link rel="canonical" href="[^"]*/islamic/sira/lesson-\d+/">\s*', '', html)
        html = re.sub(r'<script id="%s">.*?</script>\s*' % MARK, '', html, flags=re.S)
        html = html.replace("</head>", snippet + "</head>", 1)
        if write:
            io.open(page, "w", encoding="utf-8").write(html)
        done += 1
    print("forwards %s: %d | same number: %d | not published: %d" % ("written" if write else "to write", done, skipped, missing))
    return 0


if __name__ == "__main__":
    sys.exit(main("--write" in sys.argv))
