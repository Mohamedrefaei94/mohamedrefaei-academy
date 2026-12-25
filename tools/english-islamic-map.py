#!/usr/bin/env python3
"""Turn the /islamic curriculum map into an English page.

The current islamic/index.html is the design source of truth; this script only
rewrites its text. English strings live in islamic/en-titles.json:

  {"sections": {"1": {"purpose": "...", "source": "...", "new": "..."}},
   "bands": {"5-6": "Ages 5-6"},
   "lessons": {"<arabic title>": {"t": "English title", "d": "English line"}}}

Lesson titles are translated as far as the file goes and left in Arabic where it
does not, so the map can be converted section by section.

  python3 tools/english-islamic-map.py            # report progress
  python3 tools/english-islamic-map.py --write     # rewrite islamic/index.html
"""
import json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ISL = os.path.join(ROOT, "islamic")
EN = json.load(open(os.path.join(ISL, "en-titles.json"), encoding="utf-8"))
AR_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")

def num(s): return s.translate(AR_DIGITS)

def count_en(s):
    s = num(s)
    s = s.replace("صفحة تقريبًا", "about").replace("دروس", "lessons").replace("درسًا", "lessons").replace("درس", "lesson")
    return re.sub(r"\s+", " ", s).strip()

BAND_WORDS = [("٥–٦", "Ages 5-6"), ("٧–٩", "Ages 7-9"), ("١٠–١٢", "Ages 10-12")]
def band_en(s):
    for k, v in BAND_WORDS:
        if k in s: return v
    return EN.get("bands", {}).get(s.strip(), s)

NAV = """<nav>
    <a href="/#academy">Academy</a>
    <a href="/read">Learn to Read</a>
    <a href="/arabic">Learn Arabic</a>
    <a href="/islamic">Islamic Studies</a>
    <a href="/games">Games</a>
    <a href="/books">Library</a>
    <a href="/#contact">Contact</a>
    <button class="lang-btn" onclick="location.href='/'">Home</button>
  </nav>"""


CHROME = [
 ("قسم الدراسات الإسلامية للأطفال — الخريطة الشاملة", "Islamic Studies for Children — the full curriculum map"),
 ("الخريطة الشاملة: عشرة أقسام، ٣٧٩ درسًا، وكل درس بالقالب نفسه.", "The map: ten sections, 379 lessons, every lesson in the same template."),
 ("القسم للأطفال من خمس إلى اثنتي عشرة سنة. كل قسم كامل في نفسه: من قرأ فيه لا يحتاج أن يخرج من الموقع.\nكل درس فيه كل ما يحتاجه الطفل: معاني الكلمات، ونص الآية أو الحديث، والشرح، والمستفاد، والأسئلة بإجاباتها، والتطبيق، والواجب،\nوبطاقة لولي الأمر، ونسخة PDF. ولا يوجد في الدرس أي رابط خارجي: المرجع يُكتب باسمه ورقمه في آخر الدرس فقط.",
  "The section is for children from five to twelve. Every section stands on its own: a child who reads it never has to leave the site.\nEach lesson holds what the child needs: word meanings, the verse or hadith, the explanation, what to take away, questions with answers, a practice, a take-home task,\na parent card and a PDF. No lesson carries an outside link: a source is named with its number at the end of the lesson only."),
 ("قالب الدرس الثابت", "The fixed lesson template"),
 ("هذا ترتيب الشيخ، وهو واحد في كل درس في كل قسم:", "The sheikh's order, the same in every lesson of every section:"),
 ("المفردات", "Vocabulary"),
 ("شرح الكلمات الصعبة قبل الدرس، بكلمة وكلمة.", "The hard words explained before the lesson, one by one."),
 ("الدرس", "The lesson"),
 ("نص الآية أو الحديث أو النص الذي يتعلمه الطفل، مضبوطًا بالشكل.", "The verse, hadith or text the child learns, fully vowelled."),
 ("الشرح", "Explanation"),
 ("شرح الدرس بلغة الطفل، جملة جملة.", "The lesson explained in a child's language, sentence by sentence."),
 ("المستفاد", "What he takes away"),
 ("ما يخرج به الطفل من الدرس، في نقاط قصيرة.", "What the child leaves with, in short points."),
 ("الأسئلة", "Questions"),
 ("أسئلة مراجعة، ومعها الإجابة في مكانها.", "Review questions, with the answer in its place."),
 ("التطبيق", "Practice"),
 ("عمل واحد يعمله الطفل في يومه.", "One thing the child does that day."),
 ("الواجب", "Take-home task"),
 ("تكليف صغير يراجعه ولي الأمر.", "A small task the parent reviews."),
 ("بطاقة ولي الأمر", "Parent card"),
 ("بطاقة صغيرة في آخر الدرس يشاركها ولي الأمر.", "A small card at the end of the lesson for the parent to share."),
 ("تحميل PDF", "PDF download"),
 ("نسخة PDF من الدرس لمن أراد تحميله أو طباعته.", "A PDF of the lesson to download or print."),
 ("الأقسام العشرة", "The ten sections"),
 ("الصفحات المتوقعة", "Expected pages"),
 ("القسم", "Section"),
 ("الدروس", "Lessons"),
 ("المصدر", "Source"),
 ("المجموع", "Total"),
 ("الصفحات تقديرية: المستوى الأول ≈ ٣ صفحات للدرس، والثاني ≈ ٥، والثالث ≈ ٨.", "Page counts are estimates: level one about 3 pages a lesson, level two about 5, level three about 8."),
 ("افتح قسم السيرة — ٨٥ درسًا ←", "Open the Seerah section — 85 lessons →"),
 ("هذا القسم مسار واحد متصل بالترتيب الزمني (٨٥ درسًا في ٨ وحدات)، وكل درس معلَّم بالمستوى الذي يناسبه، لأن السيرة لا تُفصل عن ترتيبها. البطاقة الواحدة لكل درس، والدرس الكامل هو الأساس.",
  "This section is one path in time order (85 lessons in 8 units), and every lesson is marked with the level that suits it, because the seerah is never taken out of its order. One card per lesson, and the full lesson is the base."),
 ("الوحدة ١: قبل النبوة", "Unit 1: Before Prophethood"),
 ("الوحدة ٢: الوحي والدعوة بمكة", "Unit 2: Revelation and the call in Makkah"),
 ("الوحدة ٣: الهجرة والمدينة", "Unit 3: The migration and Madinah"),
 ("الوحدة ٤: بدر وأحد", "Unit 4: Badr and Uhud"),
 ("الوحدة ٥: الأحزاب والحديبية", "Unit 5: The Trench and Hudaybiyah"),
 ("الوحدة ٦: خيبر وفتح مكة وحنين", "Unit 6: Khaybar, the opening of Makkah and Hunayn"),
 ("الوحدة ٧: تبوك والوفود وحجة الوداع", "Unit 7: Tabuk, the delegations and the farewell pilgrimage"),
 ("الوحدة ٨: الوفاة وما بعدها والشمائل", "Unit 8: His death, what came after, and his character"),
 ("5–6 سنوات", "Ages 5-6"),
 ("7–9 سنوات", "Ages 7-9"),
 ("10–12 سنة", "Ages 10-12"),
 ("ترتيب البناء:", "Build order:"),
 ("يبدأ بالسيرة (القسم النموذجي المبني الآن)، وبعد موافقة الشيخ على النموذج يُبنى القرآن ثم العقيدة ثم الآداب ثم قصص الأنبياء، ثم الحديث وقصص القرآن وأسماء الله والفقه والأعياد.",
  "It starts with the seerah (the model section built now); after the sheikh approves the model, the Quran comes next, then creed, then manners, then the stories of the prophets, then hadith, the stories of the Quran, the names of Allah, worship and the seasons."),
 ("الخريطة أُعدّت في ٢٥ ديسمبر ٢٠٢٦.", "The map was prepared on 25 December 2026."),
 ("موجود — يحتاج تبسيطًا", "Exists — needs simplifying"),
 ("موجود — القراءة جاهزة", "Exists — reading ready"),
 ("موجود — ٨٥ درسًا", "Exists — 85 lessons"),
 ("موجود — يحتاج اختصارًا", "Exists — needs shortening"),
 ("موجود — يحتاج بناءً جديدًا", "Exists — needs rebuilding"),
 ("جديد كله", "All new"),
]

def chrome(html):
    for ar, en in sorted(CHROME, key=lambda p: -len(p[0])):
        html = html.replace(ar, en)
    return html

def main(write):
    secs = [json.load(open(os.path.join(ISL, "sec-%d.json" % n), encoding="utf-8")) for n in range(1, 11)]
    total = sum(len(b["lessons"]) for d in secs for b in d["bands"])
    done = len(EN.get("lessons", {}))
    print("lesson titles translated: %d / %d" % (done, total))
    for d in secs:
        miss = [l["t"] for b in d["bands"] for l in b["lessons"] if l["t"] not in EN.get("lessons", {})]
        print("  section %2d %-22s %d/%d" % (d["n"], d["nameEn"], len([l for b in d["bands"] for l in b["lessons"]]) - len(miss), len([l for b in d["bands"] for l in b["lessons"]])))
    if not write:
        return 0

    src_path = os.path.join(ISL, "index.html")
    ar_file = os.path.join(ISL, "plan-ar", "index.html")
    html = open(ar_file if os.path.exists(ar_file) else src_path, encoding="utf-8").read()

    ar_dir = os.path.join(ISL, "plan-ar")
    os.makedirs(ar_dir, exist_ok=True)
    ar_file = os.path.join(ar_dir, "index.html")
    if not os.path.exists(ar_file):
        shutil.copyfile(src_path, ar_file)
        print("arabic original saved at islamic/plan-ar/")

    html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en">', 1)
    html = re.sub(r"<nav>.*?</nav>", lambda m: NAV, html, count=1, flags=re.S)
    jump = "<nav>" + "".join('<a href="#s%d"><b>%d</b> %s</a>' % (d["n"], d["n"], d["nameEn"]) for d in secs) + "</nav>"
    html = re.sub(r'<nav><a href="#s1">.*?</nav>', lambda m: jump, html, count=1, flags=re.S)
    html = re.sub(r"<h1[^>]*>.*?</h1>", lambda m: "<h1>Islamic Studies for Children</h1>", html, count=1, flags=re.S)

    for d in secs:
        se = EN["sections"][str(d["n"])]
        html = html.replace('<span class="sname">%s</span>' % d["name"], '<span class="sname">%s</span>' % d["nameEn"], 1)
        html = html.replace('<p class="purpose">%s</p>' % d["purpose"], '<p class="purpose">%s</p>' % se["purpose"], 1)
        if d.get("source"):
            html = html.replace('<div class="src"><p><b>المصدر:</b> %s</p><p><b>ما يحتاج كتابة جديدة:</b> %s</p></div>'
                                % (d["source"], d.get("new", "")),
                                '<div class="src"><p><b>Source:</b> %s</p><p><b>What is written fresh:</b> %s</p></div>'
                                % (se["source"], se["new"]), 1)
        for b in d["bands"]:
            for l in b["lessons"]:
                e = EN.get("lessons", {}).get(l["t"])
                if not e: continue
                html = html.replace('<span class="lt">%s</span><span class="ld">%s</span>' % (l["t"], l["d"]),
                                    '<span class="lt">%s</span><span class="ld">%s</span>' % (e["t"], e["d"]), 1)

    html = re.sub(r'<h4>([^<]*?)<span class="cnt">([^<]*)</span></h4>',
                  lambda m: '<h4>%s <span class="cnt">%s</span></h4>' % (band_en(num(m.group(1))).strip(), count_en(m.group(2))), html)
    html = re.sub(r'<span class="smeta">([^<]*)</span>',
                  lambda m: '<span class="smeta">%s</span>' % count_en(m.group(1)), html)
    html = re.sub(r'<span class="snum">([^<]*)</span>', lambda m: '<span class="snum">%s</span>' % num(m.group(1)), html)

    html = chrome(html)
    html = html.translate(AR_DIGITS)
    html = html.replace("صفحة", "pages")
    html = re.sub(r"(\d+)\s*—\s*[\u0600-\u06FF][^<]*", lambda m: "%s — %s" % (m.group(1), {d["n"]: d["nameEn"] for d in secs}[int(m.group(1))]), html)
    html = re.sub(r"<td>([\u0660-\u0669]+)</td>", lambda m: "<td>%s</td>" % num(m.group(1)), html)
    html = re.sub(r"<td>([\u0660-\u0669]+) صفحة</td>", lambda m: "<td>%s pages</td>" % num(m.group(1)), html)
    open(src_path, "w", encoding="utf-8").write(html)
    print("wrote islamic/index.html in english")
    return 0

if __name__ == "__main__":
    sys.exit(main("--write" in sys.argv))
