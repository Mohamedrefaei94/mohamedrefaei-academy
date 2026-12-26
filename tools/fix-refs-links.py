#!/usr/bin/env python3
"""Fill the references list's links from the URLs the lesson body already cites.

Pages built by the review pipeline can come with an empty href on every
<a class="rl"> in the references list, so the sources at the end of the lesson
go nowhere. Each reference names its source ("سُورَةُ ... الْآيَةُ N",
"صَحِيحُ مُسْلِمٍ N", "صَحِيحُ الْبُخَارِيِّ N"); the body already links the same
sources, so the URL is taken from there, never invented.

usage: fix-refs-links.py LESSON_NUMBER [...]
"""
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DIGITS = '٠١٢٣٤٥٦٧٨٩'


def ar2int(s):
    out = ''.join(str(DIGITS.index(c)) for c in s if c in DIGITS)
    return int(out) if out else None


def fix_page(path):
    h = io.open(path, encoding='utf-8').read()
    quran, sunnah = {}, {}
    for href in re.findall(r'href="(https://[^"]+)"', h):
        m = re.search(r'quran\.com/(\d+)/([\d-]+)', href)
        if m:
            quran[m.group(2)] = href
        m = re.search(r'sunnah\.com/(bukhari|muslim):(\d+)', href)
        if m:
            sunnah[(m.group(1), m.group(2))] = href

    m = re.search(r'<ul class="refs">(.*?)</ul>', h, re.S)
    if not m:
        return 0, 0
    block = m.group(1)
    fixed = missing = 0

    def one(item):
        nonlocal fixed, missing
        lab = re.search(r'>([^<]+)</a>', item)
        if not lab:
            return item
        lab = lab.group(1)
        url = None
        if 'سُورَة' in lab or 'سورة' in lab:
            two = re.search(r'الْآيَتَانِ\s*([٠-٩]+)\s*وَ\s*([٠-٩]+)', lab)
            if two:
                key = '%d-%d' % (ar2int(two.group(1)), ar2int(two.group(2)))
            else:
                n = re.search(r'الْآيَةُ\s*([٠-٩]+)', lab)
                key = str(ar2int(n.group(1))) if n else None
            url = quran.get(key)
        elif 'مُسْلِم' in lab:
            n = re.search(r'([٠-٩]+)', lab)
            url = sunnah.get(('muslim', str(ar2int(n.group(1))))) if n else None
        elif 'الْبُخَارِيِّ' in lab:
            n = re.search(r'([٠-٩]+)', lab)
            url = sunnah.get(('bukhari', str(ar2int(n.group(1))))) if n else None
        if not url:
            missing += 1
            return item
        if re.search(r'href=""', item):
            fixed += 1
        return re.sub(r'href="[^"]*"', 'href="%s"' % url, item, count=1)

    new = ''.join(one(it) for it in re.findall(r'<li>.*?</li>', block, re.S))
    io.open(path, 'w', encoding='utf-8').write(h.replace(block, new, 1))
    return fixed, missing


def main():
    for arg in sys.argv[1:]:
        n = int(arg)
        p = os.path.join(ROOT, 'islamic', 'sira', 'lesson-%02d' % n, 'index.html')
        fixed, missing = fix_page(p)
        print('lesson %d: %d links filled, %d unresolved' % (n, fixed, missing))


if __name__ == '__main__':
    main()
