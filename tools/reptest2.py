from playwright.sync_api import sync_playwright
import json, time
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
    pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'ar',langChosen:true,reciter:123}));localStorage.removeItem('quran-repeat')}catch(e){}")
    pg.goto(B + "/quran/surah/1/?cb=rep1", wait_until="load", timeout=60000)
    pg.wait_for_timeout(2500)
    print("reciter mode:", pg.evaluate("()=>document.querySelector('audio') && true"))
    pg.click("#repBtn")
    pg.wait_for_timeout(500)
    pg.click('#repPanel .rp-b[data-v="one"]')
    pg.fill("#rpFrom", "1"); pg.dispatch_event("#rpFrom", "change")
    pg.fill("#rpCount", "2"); pg.dispatch_event("#rpCount", "change")
    pg.wait_for_timeout(300)
    pg.click("#rpStart")
    samples = []
    for i in range(14):
        pg.wait_for_timeout(1000)
        samples.append(pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            return {t:a?+a.currentTime.toFixed(1):null, paused:a?a.paused:null, ind:ind&&!ind.hidden?ind.textContent:null, ls:localStorage.getItem('quran-repeat')}}"""))
    print(json.dumps(samples, ensure_ascii=False))
    print("errs", errs)
    pg.screenshot(path="/downloads/repeat_fix.png")
    c.close(); b.close()
