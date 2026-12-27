import io, os

src = io.open('quran/pages/index.html', encoding='utf-8').read()
head = src[:src.index('<div class="qbar">')]
QBAR = ('<div class="qbar"><a class="qbtn" href="/quran/" aria-label="All surahs">'
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" fill="none" '
        'stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></a>'
        '<div class="qhead"><div class="qh-en"><span class="qh-ar-name" dir="rtl">\u0639\u0644\u0648\u0645 \u0627\u0644\u0642\u0631\u0622\u0646</span>'
        '<span class="qh-latn">Quranic sciences</span></div>'
        '<div class="qh-meta" data-i18n="khatma">\u062e\u0637\u0629 \u062e\u062a\u0645\u0629</div></div>'
        '<span><select class="qlang" id="qlang" aria-label="\u0644\u063a\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629">'
        '<option value="ar">\u0639\u0631\u0628\u064a</option><option value="en">English</option>'
        '<option value="ur">\u0627\u0631\u062f\u0648</option></select></span></div>')
tail = ('<script src="/quran/assets/quran.js" defer></script>\n'
        '<script src="/assets/install-app.js" defer></script>\n</body></html>\n')
head = head.replace('<title>صفحات المصحف — ELREFAEI ACADEMY</title>',
                    '<title>خطة ختمة — Khatma plan</title>')
head = head.replace('<meta name="description" content="All 604 pages of the mushaf, each linked to its first verse.">',
                    '<meta name="description" content="Plan a full Quran reading: pick a period and follow a daily portion.">')

css = io.open('tools/khatma.css', encoding='utf-8').read()
body = io.open('tools/khatma.html', encoding='utf-8').read()
js = io.open('tools/khatma.js', encoding='utf-8').read()

os.makedirs('quran/khatma', exist_ok=True)
out = head + QBAR + '<style>\n' + css + '</style>\n' + body + '<script>\n' + js + '</script>\n' + tail
io.open('quran/khatma/index.html', 'w', encoding='utf-8').write(out)
print('written', len(out))
