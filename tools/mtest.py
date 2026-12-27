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
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
        pg.goto(B + "/quran/muajam/?cb=m" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2500)
        print(lang, "initial", pg.evaluate("()=>({stat:document.getElementById('stat').textContent, rows:document.querySelectorAll('.mrow').length, first:(document.querySelector('.mrow')||{}).textContent})"), "errs", errs)
        pg.screenshot(path="/downloads/muajam_%s.png" % lang)
        pg.fill("#q", "رحمة")
        pg.wait_for_timeout(2000)
        print(lang, "search", pg.evaluate("()=>({stat:document.getElementById('stat').textContent, n:document.querySelectorAll('.mrow').length, first:(document.querySelector('.mrow')||{}).textContent})"))
        pg.screenshot(path="/downloads/muajam_%s_search.png" % lang)
        pg.fill("#q", "mercy")
        pg.wait_for_timeout(2000)
        print(lang, "en search", pg.evaluate("()=>({stat:document.getElementById('stat').textContent, n:document.querySelectorAll('.mrow').length, first:(document.querySelector('.mrow')||{}).textContent})"))
        pg.fill("#q", "")
        pg.locator('.mletter[data-l="ب"]').click()
        pg.wait_for_timeout(1500)
        print(lang, "letter", pg.evaluate("()=>({stat:document.getElementById('stat').textContent, n:document.querySelectorAll('.mrow').length})"))
        c.close()
    b.close()
