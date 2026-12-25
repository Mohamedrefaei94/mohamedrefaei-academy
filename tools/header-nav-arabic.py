#!/usr/bin/env python3
"""Menu titles in the site header stay Arabic (the sheikh's call); every other
label on the site stays English. Idempotent: run it after any header change."""
import io, pathlib, re

NAV = """<nav>
    <a href="/islamic">الدراسات الإسلامية</a>
    <a href="/islamic/sira">السيرة</a>
    <a href="/arabic">تعلّم العربية</a>
    <a href="/books">المكتبة</a>
    <a href="/games">الألعاب</a>
    <a href="/#contact">تواصل</a>
    <button class="lang-btn" onclick="location.href='/'">الرئيسية</button>
  </nav>"""

# the home page keeps its own header: only the visible text of its nav links changes
HOME = {"Home":"الرئيسية","About":"من أنا","Academy":"الأكاديمية","Library":"المكتبة",
        "Learn to Read":"تعلّم القراءة","Learn Arabic":"تعلّم العربية","Games":"الألعاب",
        "Questions":"الأسئلة","Board":"السبورة","Reviews":"التقييمات","My account":"حسابي",
        "Contact":"تواصل معنا"}

changed = 0
for p in pathlib.Path('.').rglob('*.html'):
    if any(x in str(p) for x in ('node_modules', '/plan-ar/', '/assets/')): continue
    s = io.open(p, encoding='utf-8').read(); o = s
    if 'class="site"' in s:
        s = re.sub(r'(<header class="site">.*?)<nav>.*?</nav>', lambda m: m.group(1) + NAV, s, count=1, flags=re.S)
    if str(p) == 'index.html':
        for en, ar in HOME.items():
            s = re.sub(r'(data-en="%s"[^>]*>)%s<' % (re.escape(en), re.escape(en)), lambda m: m.group(1) + ar + '<', s)
    if s != o:
        io.open(p, 'w', encoding='utf-8').write(s); changed += 1
print("pages updated:", changed)
