from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-gpu"])
    for lang in ("ar", "en"):
        c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = c.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:120]))
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
        pg.goto(B + "/quran/surah/2/?cb=ab" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2200)
        ay = pg.locator(".ayah").first
        ay.locator(".tab-more").click()
        pg.wait_for_timeout(300)
        ay.locator('.ay-more .tab[data-t="asbab"]').click()
        pg.wait_for_timeout(2500)
        r = pg.evaluate("""()=>{const p=document.querySelector('.ayah .ay-panel');return {hidden:p.hidden,len:(p.innerText||'').length,txt:(p.innerText||'').slice(0,200)}}""")
        print(lang, r["hidden"], r["len"], repr(r["txt"])[:240], "ERR", errs)
        ay.locator(".ay-panel").screenshot(path="/downloads/asbab_%s.png" % lang)
        c.close()
    b.close()
