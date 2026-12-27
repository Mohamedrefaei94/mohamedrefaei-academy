from playwright.sync_api import sync_playwright
import json
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
    pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true,reciter:123}));localStorage.removeItem('quran-repeat')}catch(e){}")
    pg.goto(B + "/quran/surah/1/?cb=rep2", wait_until="load", timeout=60000)
    pg.wait_for_timeout(2200)
    pg.click("#repBtn"); pg.wait_for_timeout(400)
    pg.fill("#rpCount", "2"); pg.dispatch_event("#rpCount", "change")
    pg.click("#rpStart")
    out = []
    for i in range(30):
        pg.wait_for_timeout(1000)
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            return {t:a?+a.currentTime.toFixed(1):null, paused:a?a.paused:null, ind:(ind&&!ind.hidden)?ind.textContent:null}}""")
        out.append(s)
        if s["paused"] and s["ind"] is None:
            break
    print(json.dumps(out[-6:], ensure_ascii=False))
    print("stopped at", len(out), "s; errs", errs)
    c.close(); b.close()
