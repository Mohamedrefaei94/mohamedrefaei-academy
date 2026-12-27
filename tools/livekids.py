import json, random
from playwright.sync_api import sync_playwright

B = "https://mohamedrefaei.com"

def run(b, lang, block):
    c = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:110]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:110]) if m.type == "error" else None)
    if block:
        pg.route("**/Husary_Muallim_128kbps/**", lambda r: r.abort())
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true,reciter:123}))}catch(e){}" % lang)
    pg.goto(B + "/quran/surah/1/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg.wait_for_timeout(2500)
    has = pg.evaluate("()=>!!document.getElementById('repKidsBtn') && document.getElementById('repKidsBtn').textContent.trim()")
    pg.click("#repKidsBtn"); pg.wait_for_timeout(400)
    note = pg.locator("#repKidsPanel .rp-note").inner_text()
    pg.fill("#kpFrom", "1"); pg.dispatch_event("#kpFrom", "change")
    pg.fill("#kpTo", "2"); pg.dispatch_event("#kpTo", "change")
    pg.fill("#kpCount", "2"); pg.dispatch_event("#kpCount", "change")
    pg.click("#kpStart")
    steps = []
    for i in range(26):
        pg.wait_for_timeout(700)
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            const to=document.getElementById('toast');
            return {src:(a&&a.currentSrc||'').split('/').slice(-1)[0], p:a?a.paused:null,
                    ind:(ind&&!ind.hidden)?ind.textContent:null, toast:to&&!to.hidden?to.textContent:null}}""")
        if not steps or steps[-1] != s:
            steps.append(s)
        if s["p"] and s["ind"] is None and i > 3:
            break
    pg.screenshot(path="/downloads/live_kids_%s%s.png" % (lang, "_block" if block else ""))
    c.close()
    return {"lang": lang, "blocked": block, "button": has, "note": note, "steps": steps[:8], "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome", args=["--autoplay-policy=no-user-gesture-required"])
    print(json.dumps(run(b, "ar", False), ensure_ascii=False, indent=1)[:2200])
    print(json.dumps(run(b, "ar", True), ensure_ascii=False, indent=1)[:1200])
    b.close()
