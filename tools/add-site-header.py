#!/usr/bin/env python3
"""Put the academy header at the top of a page built outside the site's own templates.

Usage:  python3 tools/add-site-header.py <file.html> [...] [--section sira]

It inserts the same header the Islamic Studies section uses (logo, section links,
home button) plus the small block of scoped CSS it needs, and leaves the rest of
the page exactly as it is. Running it twice does nothing.
"""
import io, os, sys

CSS = """
/* ---- the academy header, kept apart from the page's own styles ---- */
header.site{background:#092b24;color:#fff;padding:16px 6%;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;position:relative;z-index:10}
header.site .logo{display:flex;align-items:center;gap:12px;text-decoration:none;color:#d6ad58;font-weight:bold;font-size:22px;line-height:1}
header.site .logo-mark{height:52px;width:52px;border-radius:50%;object-fit:cover;background:#0d3a30}
header.site .logo-text{display:flex;flex-direction:column;line-height:1.02;gap:2px}
header.site .logo-text .lg-academy{font-size:.80em;letter-spacing:.16em;font-weight:800;text-transform:uppercase}
header.site .logo-text .lg-name{font-family:"Great Vibes","Segoe Script","Brush Script MT",cursive;font-size:1.12em;font-weight:400;color:#d6ad58;direction:ltr}
header.site nav{position:static;display:flex;gap:14px;flex-wrap:wrap;align-items:center;background:none;border:0;margin:0;padding:0;overflow:visible;justify-content:center}
header.site nav a{color:#fff;text-decoration:none;font-size:16px;background:none;border:0;border-radius:0;padding:0;white-space:nowrap}
header.site nav a:hover{color:#d6ad58}
header.site .lang-btn{background:#d6ad58;color:#092b24;border:0;border-radius:9px;padding:8px 14px;font-weight:bold;font-size:15px;cursor:pointer;font-family:inherit}
@media(max-width:640px){
  header.site{padding:12px 5%;justify-content:center;text-align:center}
  header.site .logo{font-size:15px;gap:8px}
  header.site .logo-mark{height:38px;width:38px;flex:0 0 38px}
  header.site .logo-text .lg-academy{font-size:11px;letter-spacing:.09em;white-space:nowrap}
  header.site .logo-text .lg-name{font-size:15px;white-space:nowrap}
  header.site nav a{font-size:14px}
  header.site nav{gap:10px}
}
"""

HEADER = """<header class="site">
  <a class="logo" href="/#home" aria-label="ELREFAEI ACADEMY - home">
    <img class="logo-mark" src="/assets/logo-mark.webp" alt="" width="512" height="512">
    <span class="logo-text"><span class="lg-academy">ELREFAEI ACADEMY</span><span class="lg-name">Imam Mohamed Refaei</span></span>
  </a>
  <nav>
    <a href="/islamic">الدراسات الإسلامية</a>
    <a href="/islamic/sira">السيرة</a>
    <a href="/arabic">تعلّم العربية</a>
    <a href="/books">المكتبة</a>
    <a href="/games">الألعاب</a>
    <a href="/#contact">تواصل</a>
    <button class="lang-btn" onclick="location.href='/'">الرئيسية</button>
  </nav>
</header>
"""

META = """<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-180-v2.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#092b24">
"""


def add(path):
    s = io.open(path, encoding="utf-8").read()
    if 'class="site"' in s:
        print("already has it:", path)
        return False
    if "</head>" not in s or "<body>" not in s:
        print("no head/body:", path)
        return False
    s = s.replace("</head>", META + "<style>" + CSS + "</style>\n</head>", 1)
    s = s.replace("<body>", "<body>\n" + HEADER, 1)
    io.open(path, "w", encoding="utf-8").write(s)
    print("header added:", path)
    return True


if __name__ == "__main__":
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not files:
        print(__doc__)
        sys.exit(2)
    for f in files:
        add(f)
