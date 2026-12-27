from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    for lang in ("en", "ar"):
        c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = c.new_page()
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true,reciter:123}));localStorage.removeItem('quran-repeat')}catch(e){}" % lang)
        pg.goto(B + "/quran/surah/94/?cb=mv" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2200)
        pg.click("#repBtn"); pg.wait_for_timeout(400)
        pg.click("#rpStart"); pg.wait_for_timeout(2500)
        print(lang, pg.evaluate("""()=>{const e=document.getElementById('repInd');const r=e.getBoundingClientRect();
            const bar=document.querySelector('.rcbar').getBoundingClientRect();
            return {txt:e.textContent, vis:!e.hidden, pos:getComputedStyle(e).position,
                    inBar:(r.top>=bar.top-2 && r.bottom<=bar.bottom+2), top:Math.round(r.top), barBottom:Math.round(bar.bottom)}}"""))
        pg.locator(".rcbar").screenshot(path="/downloads/repind3_%s.png" % lang)
        pg.click("#repBtn"); pg.wait_for_timeout(300)
        pg.click("#rpCancel"); pg.wait_for_timeout(400)
        print(lang, "after cancel:", pg.evaluate("()=>{const e=document.getElementById('repInd');return {vis:!e.hidden}}"))
        c.close()
    b.close()
