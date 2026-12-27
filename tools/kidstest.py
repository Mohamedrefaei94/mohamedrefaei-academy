import subprocess, time, sys, json
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8129", "--bind", "127.0.0.1"],
                       cwd="/workspace/site5", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
B = "http://127.0.0.1:8129"

def run(b, lang, surah, frm, to, times, shot):
    c = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:110]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:110]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true,reciter:123}))}catch(e){}" % lang)
    pg.goto(B + "/quran/surah/%d/?cb=kids%s" % (surah, lang), wait_until="load", timeout=60000)
    pg.wait_for_timeout(1600)
    btns = pg.evaluate("()=>Array.from(document.querySelectorAll('#rrange .rr-b')).map(e=>e.textContent.trim())")
    pg.click("#repKidsBtn"); pg.wait_for_timeout(300)
    note = pg.locator("#repKidsPanel .rp-note").inner_text()
    pg.fill("#kpFrom", str(frm)); pg.dispatch_event("#kpFrom", "change")
    pg.fill("#kpTo", str(to)); pg.dispatch_event("#kpTo", "change")
    pg.fill("#kpCount", str(times)); pg.dispatch_event("#kpCount", "change")
    pg.screenshot(path=shot)
    pg.click("#kpStart")
    seen = []
    for i in range(30):
        pg.wait_for_timeout(600)
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');
           const ind=document.getElementById('repInd');
           return {src:(a&&a.currentSrc||'').split('/').slice(-2).join('/'), t:a?+a.currentTime.toFixed(1):null,
                   p:a?a.paused:null, ind:(ind&&!ind.hidden)?ind.textContent:null}}""")
        if not seen or seen[-1]["ind"] != s["ind"] or seen[-1]["src"] != s["src"]:
            seen.append(s)
        if s["p"] and s["ind"] is None and i > 2:
            break
    c.close()
    return {"lang": lang, "buttons": btns, "note": note, "steps": seen, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome", args=["--autoplay-policy=no-user-gesture-required"])
    out = []
    out.append(run(b, "ar", 1, 1, 2, 2, "/downloads/kids_panel_ar.png"))
    out.append(run(b, "en", 1, 1, 2, 2, "/downloads/kids_panel_en.png"))
    b.close()
srv.terminate()
print(json.dumps(out, ensure_ascii=False, indent=1)[:3000])
