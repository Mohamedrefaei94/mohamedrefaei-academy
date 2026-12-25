#!/usr/bin/env python3
"""Give the lesson pages' "Contact the Sheikh" block its own styling.

The lesson build carries the contact markup but no CSS for it, so the block used to
render as bare links. This adds one scoped style block (green bar, gold frame, three
clickable boxes, closing prayer) to every published lesson page. Idempotent.
"""
import glob, io, re

CSS = """<style id="contact-block-css">
.contact{margin:30px auto 12px;max-width:640px;border:2px solid #d6ad58;border-radius:18px;background:#fff;overflow:hidden;padding:0 0 18px}
.contact .cbar{background:#092b24;color:#faf8f1;padding:14px 16px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between}
.contact .cbar .barar{font-family:"Scheherazade New",serif;font-size:21px;line-height:1.4}
.contact .cbar .baren{font:700 14px Arial,sans-serif;color:#d6ad58;letter-spacing:.02em}
.contact .cimg2{display:block;width:108px;height:108px;object-fit:cover;border-radius:50%;border:3px solid #d6ad58;margin:18px auto 10px}
.contact .cname{text-align:center;font:700 17px Arial,sans-serif;color:#092b24;margin:0 0 16px}
.contact .clink{display:block;margin:10px 16px;padding:13px 15px;border:1px solid #e3ddcd;border-radius:12px;background:#faf8f1;text-decoration:none;color:#14211d}
.contact .clink:hover,.contact .clink:focus{border-color:#d6ad58;background:#fff}
.contact .clink p{margin:0}
.contact .clink .t1{font:700 16px Arial,sans-serif;color:#092b24}
.contact .clink .t2{font-family:"Scheherazade New",serif;font-size:19px;color:#4a5a54;direction:rtl;text-align:right}
.contact .clink .t3{font:400 12px Arial,sans-serif;color:#0a6b57;word-break:break-all;margin-top:4px}
.contact .cend{text-align:center;margin:16px 16px 0;color:#4a5a54;font-family:"Scheherazade New",serif;font-size:18px}
.contact .cend .en-p{font-family:Arial,sans-serif;font-size:14px;margin:4px 0 0}
@media(max-width:480px){.contact .clink{margin:8px 10px}.contact .cimg2{width:96px;height:96px}}
</style>
"""

changed = 0
for f in sorted(glob.glob("islamic/sira/lesson-*/index.html")):
    s = io.open(f, encoding="utf-8").read()
    if 'id="contact-block-css"' in s or 'class="contact"' not in s:
        continue
    s = s.replace("</head>", CSS + "</head>", 1)
    io.open(f, "w", encoding="utf-8").write(s)
    changed += 1
print("pages styled:", changed)
