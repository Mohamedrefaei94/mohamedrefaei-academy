#!/usr/bin/env python3
"""Give the lesson pages' "Contact the Sheikh" block its own styling.

The lesson build carries the contact markup but no CSS for it, so the block used to
render as bare links. This adds one scoped style block (green bar, gold frame, three
clickable boxes, closing prayer) to every published lesson page. Idempotent.
"""
import glob, io, re

CSS = """<style id="contact-block-css">
.contact{margin:30px auto 12px;max-width:640px;border:2px solid #d6ad58;border-radius:18px;background:#fff;overflow:hidden;padding:0 0 18px}
.contact .cbar{background:#092b24;color:#faf8f1;padding:14px 16px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.contact .cbar .barar{font-family:"Scheherazade New",serif;font-size:22px;line-height:1.4}
.contact .cbar .baren{font:700 14px Arial,sans-serif;color:#d6ad58;letter-spacing:.02em}
.contact .cimg2{display:block;width:108px;height:108px;object-fit:cover;border-radius:50%;border:3px solid #d6ad58;margin:18px auto 10px}
.contact .cname{text-align:center;font:700 17px Arial,sans-serif;color:#092b24;margin:0 0 16px}
.contact .clink{display:flex;flex-direction:column;align-items:center;text-align:center;margin:10px 16px;padding:13px 15px;border:1px solid #e3ddcd;border-radius:12px;background:#faf8f1;text-decoration:none;color:#14211d}
.contact .clink:hover,.contact .clink:focus{border-color:#d6ad58;background:#fff}
.contact .clink p{margin:0}
.contact .clink .t2{order:1;font-family:"Scheherazade New",serif;font-size:21px;line-height:1.5;color:#092b24;direction:rtl;text-align:center}
.contact .clink .t1{order:2;font:700 15px Arial,sans-serif;color:#4a5a54;margin-top:2px}
.contact .clink .t3{order:3;font:400 12px Arial,sans-serif;color:#0a6b57;word-break:break-all;margin-top:6px}
.contact .cend{text-align:center;margin:16px 16px 0;color:#092b24;font-family:"Scheherazade New",serif;font-size:19px;line-height:1.5}
.contact .cend .en-p,.contact .cend+p.en-p{display:block;text-align:center;font-family:Arial,sans-serif;font-size:14px;color:#4a5a54;margin:4px 16px 0}
h2 .ar-lbl,h2 .en-lbl{display:block}
h2 .en-lbl{margin-top:2px;font-size:.8em;color:#4a5a54}
@media(max-width:480px){.contact .clink{margin:8px 10px}.contact .cimg2{width:96px;height:96px}}
</style>
"""

# nothing on a lesson page may be wider than the phone: the contact block's photo had
# no rule at all on the new pages, so a 700px image widened the whole page and pushed
# the lesson sideways. These rules hold for every lesson, not just this block.
FIT = """<style id="fit-narrow">
img{max-width:100%;height:auto}
h1,h2,h3{overflow-wrap:anywhere}
body{overflow-x:hidden}
</style>
"""

changed = 0
for f in sorted(glob.glob("islamic/sira/lesson-*/index.html")):
    s = io.open(f, encoding="utf-8").read()
    if 'class="contact"' not in s:
        continue
    if 'id="contact-block-css"' in s:
        s = re.sub(r'<style id="contact-block-css">.*?</style>', CSS.strip(), s, count=1, flags=re.S)
    else:
        s = s.replace("</head>", CSS + "</head>", 1)
    if 'id="fit-narrow"' in s:
        s = re.sub(r'<style id="fit-narrow">.*?</style>', FIT.strip(), s, count=1, flags=re.S)
    else:
        s = s.replace("</head>", FIT + "</head>", 1)
    io.open(f, "w", encoding="utf-8").write(s)
    changed += 1
print("pages styled:", changed)
