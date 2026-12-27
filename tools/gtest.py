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
        pg.goto(B + "/quran/surah/2/?cb=gh" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2500)
        print(lang, "more", pg.evaluate("()=>[...document.querySelectorAll('.ayah .ay-more .tab')].map(e=>e.textContent.trim())"))
        # open the second ayah's more list and click gharib
        ay = pg.locator(".ayah").nth(1)
        ay.locator(".tab-more").click()
        pg.wait_for_timeout(300)
        ay.locator('.ay-more .tab[data-t="gharib"]').click()
        pg.wait_for_timeout(2500)
        out = pg.evaluate("""()=>{const p=document.querySelectorAll('.ayah')[1].querySelector('.ay-panel');
            return {hidden:p.hidden, txt:(p.innerText||'').slice(0,420)}}""")
        print(lang, json.dumps(out, ensure_ascii=False)[:600], "errs", errs)
        ay.screenshot(path="/downloads/gharib_%s.png" % lang)
        c.close()
    b.close()
