from playwright.sync_api import sync_playwright
import json
B = "http://127.0.0.1:8129"
IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
IPAD_UA = "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    for name, ua, vp, dsf in (("iPhone-profile (Chromium engine)", IPHONE_UA, {"width": 390, "height": 844}, 3),
                              ("iPad-profile (Chromium engine)", IPAD_UA, {"width": 820, "height": 1180}, 2)):
        c = b.new_context(viewport=vp, device_scale_factor=dsf, is_mobile=True, has_touch=True, user_agent=ua)
        pg = c.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:100]))
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true,reciter:123}));localStorage.removeItem('quran-repeat')}catch(e){}")
        pg.goto(B + "/quran/surah/94/?cb=sc1", wait_until="load", timeout=60000)
        pg.wait_for_timeout(2200)
        pg.click("#repBtn"); pg.wait_for_timeout(400)
        pg.fill("#rpCount", "3"); pg.dispatch_event("#rpCount", "change")
        pg.click("#rpStart")
        seen = []
        for i in range(45):
            pg.wait_for_timeout(1000)
            s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
                const cur=document.querySelector('.ayah.playing');
                return {t:a?+a.currentTime.toFixed(1):null,paused:a?a.paused:null,
                        ind:(ind&&!ind.hidden)?ind.textContent:null,key:cur?cur.dataset.k:null,path:location.pathname}}""")
            if not seen or seen[-1]["ind"] != s["ind"]:
                seen.append(s)
            if s["paused"] and s["ind"] is None:
                seen.append(s)
                break
        print(name, json.dumps(seen, ensure_ascii=False))
        print(name, "errors:", errs)
        pg.screenshot(path="/downloads/scenario_%s.png" % ("ipad" if "iPad" in name else "iphone"))
        c.close()
    b.close()
