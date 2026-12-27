from playwright.sync_api import sync_playwright
import json
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-gpu"])
    for lang in ("ar", "en"):
        c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = c.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}));localStorage.removeItem('quran-khatma')}catch(e){}" % lang)
        pg.goto(B + "/quran/khatma/?cb=k" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(1500)
        pg.screenshot(path="/downloads/khatma_%s_setup.png" % lang)
        pg.locator('.kchip[data-d="30"]').click()
        pg.wait_for_timeout(800)
        info = pg.evaluate("""()=>({pages:document.getElementById('tPages').textContent,
            range:document.getElementById('tRange').textContent,
            juz:document.getElementById('tJuz').textContent,
            stat:document.getElementById('stat').textContent,
            items:document.querySelectorAll('#list li').length,
            first:document.querySelector('#list li').textContent,
            last:[...document.querySelectorAll('#list li')].slice(-1)[0].textContent})""")
        print(lang, json.dumps(info, ensure_ascii=False)[:400], "errs", errs)
        pg.screenshot(path="/downloads/khatma_%s_plan.png" % lang)
        pg.click("#doneBtn")
        pg.wait_for_timeout(600)
        print(lang, "after done:", pg.evaluate("()=>({stat:document.getElementById('stat').textContent, w:document.getElementById('fill').style.width, ls:localStorage.getItem('quran-khatma')})"))
        pg.screenshot(path="/downloads/khatma_%s_done.png" % lang)
        c.close()
    b.close()
