import json, random, sys
from playwright.sync_api import sync_playwright

B = "https://mohamedrefaei.com"
DEV = {
    "iPhone 375": dict(viewport={"width": 375, "height": 667}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "iPad 820": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "Android 393": dict(viewport={"width": 393, "height": 851}, device_scale_factor=2.75, is_mobile=True, has_touch=True),
    "Mac Chrome 1280": dict(viewport={"width": 1280, "height": 900}),
}

def run(b, name, opts, secs=28):
    c = b.new_context(**opts)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:90]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:90]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'ar',langChosen:true,reciter:123}))}catch(e){}")
    pg.goto(B + "/quran/surah/1/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg.wait_for_timeout(2000)
    ok_btn = pg.locator("#repKidsBtn").is_visible()
    pg.click("#repKidsBtn"); pg.wait_for_timeout(300)
    ok_panel = pg.locator("#repKidsPanel").is_visible()
    pg.fill("#kpFrom", "1"); pg.dispatch_event("#kpFrom", "change")
    pg.fill("#kpTo", "2"); pg.dispatch_event("#kpTo", "change")
    pg.fill("#kpCount", "2"); pg.dispatch_event("#kpCount", "change")
    pg.click("#kpStart")
    steps = []
    stopped = False
    t = 0
    while t < secs * 1000:
        pg.wait_for_timeout(500); t += 500
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            return {src:(a&&a.currentSrc||'').split('/').pop(), p:a?a.paused:null, ind:(ind&&!ind.hidden)?ind.textContent:null}}""")
        tag = (s["ind"] or "—") + " / " + s["src"]
        if not steps or steps[-1] != tag:
            steps.append(tag)
        if t > 8000 and s["p"] and s["ind"] is None:
            stopped = True
            break
    c.close()
    return {"device": name, "button": ok_btn, "panel": ok_panel, "steps": steps, "stopped": stopped, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome", args=["--autoplay-policy=no-user-gesture-required"])
    for name in sys.argv[1:]:
        r = run(b, name, DEV[name])
        print(json.dumps(r, ensure_ascii=False), flush=True)
    b.close()
