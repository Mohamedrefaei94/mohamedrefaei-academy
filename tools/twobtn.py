from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-gpu"])
    for lang in ("en", "ar"):
        c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = c.new_page()
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
        pg.goto(B + "/quran/surah/1/?cb=two" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2200)
        ay = pg.locator(".ayah").first
        print(lang, "tabbar:", pg.evaluate("()=>[...document.querySelectorAll('.ayah .ay-tabs .tab')].map(e=>e.textContent.trim())"))
        print(lang, "tools:", pg.evaluate("()=>[...document.querySelectorAll('.ayah .ay-tools button, .ayah .ay-tools a')].map(e=>e.textContent.trim()||e.getAttribute('aria-label'))"))
        ay.locator(".tab-more").click()
        pg.wait_for_timeout(400)
        print(lang, "panels:", pg.evaluate("()=>[...document.querySelectorAll('.ayah .ay-more .tab')].map(e=>e.textContent.trim())"))
        ay.screenshot(path="/downloads/twobtn_%s.png" % lang)
        c.close()
    b.close()
