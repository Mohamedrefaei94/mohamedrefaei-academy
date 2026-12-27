import subprocess, time, sys, json
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8129", "--bind", "127.0.0.1"],
                       cwd="/workspace/site5", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)

def run(b, lang, w, h, shot):
    c = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:100]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:100]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
    pg.goto("http://127.0.0.1:8129/quran/surah/3/?cb=pop%s" % lang, wait_until="load", timeout=60000)
    pg.wait_for_timeout(1800)
    pg.wait_for_selector('.ayah[data-k="3:1"] .ay-more', state="attached", timeout=8000)
    ay = pg.locator('.ayah[data-k="3:1"]').first
    ay.scroll_into_view_if_needed()
    before = pg.evaluate("""()=>{const a=document.querySelector('.ayah[data-k="3:1"] .ay-more');
        return a?{hidden:a.hidden,disp:getComputedStyle(a).display}:null}""")
    ay.locator('.ay-tools .tool.more').click()
    pg.wait_for_timeout(600)
    opened = pg.evaluate("""()=>{const a=document.querySelector('.ayah[data-k="3:1"] .ay-more');
        const r=a.getBoundingClientRect();const tools=document.querySelector('.ayah[data-k="3:1"] .ay-tools').getBoundingClientRect();
        return {hidden:a.hidden,disp:getComputedStyle(a).display,w:Math.round(r.width),h:Math.round(r.height),
                top:Math.round(r.top),bottom:Math.round(r.bottom),toolsTop:Math.round(tools.top),
                items:Array.from(a.querySelectorAll('[data-t],[data-act]')).map(e=>e.getAttribute('data-t')||e.getAttribute('data-act')),
                icon:!!a.querySelector('svg')};}""")
    pg.screenshot(path=shot)
    # pick a panel
    ay.locator('.ay-more [data-t="ahkam"]').click(); pg.wait_for_timeout(1600)
    picked = pg.evaluate("""()=>{const a=document.querySelector('.ayah[data-k="3:1"] .ay-more');
        const p=document.querySelector('.ayah[data-k="3:1"] .ay-panel');
        return {hidden:a.hidden,panel:(p&&!p.hidden)?p.innerText.slice(0,60):null};}""")
    # open again then click outside
    ay.locator('.ay-tools .tool.more').click(); pg.wait_for_timeout(400)
    pg.mouse.click(w / 2, h * 0.55); pg.wait_for_timeout(400)
    outside = pg.evaluate("""()=>{const a=document.querySelector('.ayah[data-k="3:1"] .ay-more');return a?a.hidden:null}""")
    c.close()
    return {"lang": lang, "w": w, "before": before, "opened": opened, "picked": picked, "closed_on_outside": outside, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    print(json.dumps(run(b, "ar", 390, 844, "/downloads/popover_ar.png"), ensure_ascii=False)[:1200])
    print(json.dumps(run(b, "en", 390, 844, "/downloads/popover_en.png"), ensure_ascii=False)[:1200])
    b.close()
srv.terminate()
