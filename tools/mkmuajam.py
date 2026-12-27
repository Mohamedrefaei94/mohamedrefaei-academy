import io, os

src = io.open('quran/pages/index.html', encoding='utf-8').read()
head = src[:src.index('<div class="qbar">')]
tail = ('<script src="/quran/assets/quran.js" defer></script>\n'
        '<script src="/assets/install-app.js" defer></script>\n</body></html>\n')
head = head.replace('<title>صفحات المصحف — Imam Mohamed Refaei</title>',
                    '<title>معجم ألفاظ القرآن — Imam Mohamed Refaei</title>')
head = head.replace('<meta name="description" content="All 604 pages of the mushaf, each linked to its first verse.">',
                    '<meta name="description" content="Every Quranic word with its English meaning and where it first appears.">')

QBAR = ('<div class="qbar"><a class="qbtn" href="/quran/" aria-label="All surahs">'
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" fill="none" '
        'stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></a>'
        '<div class="qhead"><div class="qh-en"><span class="qh-ar-name" dir="rtl">\u0639\u0644\u0648\u0645 \u0627\u0644\u0642\u0631\u0622\u0646</span>'
        '<span class="qh-latn">Quranic sciences</span></div>'
        '<div class="qh-meta" data-i18n="muajam">\u0645\u0639\u062c\u0645 \u0627\u0644\u0623\u0644\u0641\u0627\u0638</div></div>'
        '<span><select class="qlang" id="qlang" aria-label="\u0644\u063a\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629">'
        '<option value="ar">\u0639\u0631\u0628\u064a</option><option value="en">English</option>'
        '<option value="ur">\u0627\u0631\u062f\u0648</option></select></span></div>')

css = io.open('tools/muajam.css', encoding='utf-8').read()
body = io.open('tools/muajam.html', encoding='utf-8').read()
js = io.open('tools/muajam.js', encoding='utf-8').read()

os.makedirs('quran/muajam', exist_ok=True)
out = head + QBAR + '<style>\n' + css + '</style>\n' + body + '<script>\n' + js + '</script>\n' + tail
io.open('quran/muajam/index.html', 'w', encoding='utf-8').write(out)
print('written', len(out))
