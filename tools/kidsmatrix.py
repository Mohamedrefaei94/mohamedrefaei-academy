import json, random
from playwright.sync_api import sync_playwright

B = "https://mohamedrefaei.com"
DEV = {
    "iPhone 375": dict(viewport={"width": 375, "height": 667}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "iPhone 430": dict(viewport={"width": 430, "height": 932}, device_scale_factor=3, is_mobile=True, has_touch=True),
    "iPad 820": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "Android 393": dict(viewport={"width": 393, "height": 851}, device_scale_factor=2.75, is_mobile=True, has_touch=True),
    "Mac Chrome 1280": dict(viewport={"width": 1280, "height": 900}),
}

def run(b, name, opts):
    c = b.new_context(**opts)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:90]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:90]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'ar',langChosen:true,reciter:123}))}catch(e){}")
    pg.goto(B + "/quran/surah/1/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg.wait_for_timeout(2200)
    btn = pg.locator("#repKidsBtn")
    visible = btn.is_visible() if btn.count() else False
    btn.click(); pg.wait_for_timeout(350)
    panel = pg.locator("#repKidsPanel").is_visible()
    pg.fill("#kpFrom", "1"); pg.dispatch_event("#kpFrom", "change")
    pg.fill("#kpTo", "2"); pg.dispatch_event("#kpTo", "change")
    pg.fill("#kpCount", "2"); pg.dispatch_event("#kpCount", "change")
    shown = pg.locator("#kpFrom").input_value() + "-" + pg.locator("#kpTo").input_value() + " x" + pg.locator("#kpCount").input_value()
    pg.click("#kpStart")
    inds = []
    stopped = False
    for i in range(22):
        pg.wait_for_timeout(700)
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            return {src:(a&&a.currentSrc||'').split('/').pop(), p:a?a.paused:null, ind:(ind&&!ind.hidden)?ind.textContent:null}}""")
        if s["ind"] and (not inds or inds[-1] != s["ind"]):
            inds.append(s["ind"])
        if i > 6 and s["p"] and s["ind"] is None:
            stopped = True
            break
    last_src = s["src"]
    # unavailable path
    c2 = b.new_context(**opts)
    pg2 = c2.new_page()
    pg2.route("**/Husary_Muallim_128kbps/**", lambda r: r.abort())
    pg2.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'ar',langChosen:true}))}catch(e){}")
    pg2.goto(B + "/quran/surah/1/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg2.wait_for_timeout(2000)
    pg2.click("#repKidsBtn"); pg2.wait_for_timeout(300)
    pg2.click("#kpStart"); pg2.wait_for_timeout(6000)
    toast = pg2.evaluate("()=>{const t=document.getElementById('toast');return t&&!t.hidden?t.textContent:null}")
    still_playing = pg2.evaluate("()=>{const a=document.querySelector('audio');return a?(!a.paused && /Husary_Muallim/.test(a.currentSrc)):null}")
    c2.close()
    c.close()
    return {"device": name, "button": visible, "panel": panel, "range": shown, "indicator": inds,
            "last_src": last_src, "stopped": stopped, "unavailable_toast": toast,
            "fell_back_to_other_reciter": still_playing, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome", args=["--autoplay-policy=no-user-gesture-required"])
    out = []
    for name, opts in DEV.items():
        out.append(run(b, name, opts))
        print(json.dumps(out[-1], ensure_ascii=False), flush=True)
    b.close()
json.dump(out, open('/tmp/kids_matrix.json', 'w'), ensure_ascii=False, indent=1)
