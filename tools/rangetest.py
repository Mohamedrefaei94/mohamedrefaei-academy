from playwright.sync_api import sync_playwright
import json
B = "http://127.0.0.1:8129"

def run(p, label, surah, frm, to, times, ua=None, vp=None):
    c = b.new_context(viewport=vp or {"width": 360, "height": 900}, device_scale_factor=2,
                      is_mobile=True, has_touch=True, user_agent=ua) if ua else \
        b.new_context(viewport=vp or {"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:90]))
    pg.add_init_script("try{if(!localStorage.getItem('quran-settings'))localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true,reciter:123}))}catch(e){}")
    pg.goto(B + "/quran/surah/%d/?cb=%s" % (surah, label), wait_until="load", timeout=60000)
    pg.wait_for_timeout(2000)
    pg.evaluate("()=>localStorage.removeItem('quran-repeat')")
    pg.reload(wait_until="load"); pg.wait_for_timeout(1800)
    pg.click("#repBtn"); pg.wait_for_timeout(300)
    pg.click('#repPanel .rp-b[data-v="range"]')
    pg.fill("#rpFrom", str(frm)); pg.dispatch_event("#rpFrom", "change")
    pg.fill("#rpTo", str(to)); pg.dispatch_event("#rpTo", "change")
    pg.fill("#rpCount", str(times)); pg.dispatch_event("#rpCount", "change")
    pg.click("#rpStart")
    seen = []
    for i in range(60):
        pg.wait_for_timeout(700)
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            const cur=document.querySelector('.ayah.playing');
            return {t:a?+a.currentTime.toFixed(1):null,paused:a?a.paused:null,
                    ind:(ind&&!ind.hidden)?ind.textContent:null,key:cur?cur.dataset.k:null}}""")
        if not seen or seen[-1]["ind"] != s["ind"]:
            seen.append(s)
        if s["paused"] and s["ind"] is None:
            seen.append(s); break
    print(label, json.dumps(seen, ensure_ascii=False))
    print(label, "errors", errs)
    c.close()

IPAD_UA = "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    run(p, "fatiha-ayah1-x3", 1, 1, 1, 3)
    run(p, "fatiha-2to4-x2", 1, 2, 4, 2)
    run(p, "ipad-fatiha-2to4-x2", 1, 2, 4, 2, IPAD_UA, {"width": 820, "height": 1180})
    b.close()
