import subprocess, time, sys, json
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8129", "--bind", "127.0.0.1"],
                       cwd="/workspace/site5", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
B = "http://127.0.0.1:8129"

def open_panel(pg, key):
    ay = pg.locator('.ayah[data-k="%s"]' % key).first
    ay.scroll_into_view_if_needed()
    if not ay.locator('.ay-more').is_visible():
        ay.locator('[data-t="more"]').click()
        pg.wait_for_timeout(250)
    ay.locator('.ay-more [data-t="ahkam"]').click()
    pg.wait_for_timeout(1200)
    return ay

def snap(ay):
    panel = ay.locator('.ay-panel').first
    txt = panel.inner_text()
    chips = ay.locator('.gh-bk').evaluate_all("els=>els.map(e=>e.textContent+(e.classList.contains('on')?'*':''))")
    src = ay.locator('.st-src').first.inner_text() if ay.locator('.st-src').count() else "(none)"
    return {"chips": chips, "src": src, "chars": len(txt), "head": txt[:220].replace("\n", " | ")}

def run(b, lang, key, shot):
    c = b.new_context(viewport={"width": 390, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:100]))
    pg.on("console", lambda m: errs.append("console:" + m.text[:100]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
    pg.goto(B + "/quran/surah/%s/?cb=ahk2%s" % (key.split(":")[0], lang), wait_until="load", timeout=60000)
    pg.wait_for_timeout(1800)
    ay = open_panel(pg, key)
    out = {"lang": lang, "key": key, "default": snap(ay)}
    ay.locator('.gh-bk[data-b="al-jassas"]').click(); pg.wait_for_timeout(1400)
    out["jassas"] = snap(ay)
    ay.locator('.gh-bk[data-b="ibn-al-faras"]').click(); pg.wait_for_timeout(1400)
    out["faras"] = snap(ay)
    ay.scroll_into_view_if_needed(); pg.wait_for_timeout(300)
    pg.screenshot(path=shot, full_page=False)
    out["errs"] = errs
    c.close()
    return out

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    res = []
    res.append(run(b, "ar", "4:11", "/downloads/ahkam_ar.png"))
    res.append(run(b, "en", "4:11", "/downloads/ahkam_en.png"))
    res.append(run(b, "ar", "4:10", "/downloads/ahkam_empty.png"))
    b.close()
srv.terminate()
print(json.dumps(res, ensure_ascii=False, indent=1))
