import subprocess, time, sys, json
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8129", "--bind", "127.0.0.1"],
                       cwd="/workspace/site5", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
B = "http://127.0.0.1:8129"

def run(b, lang, surah, key, panel, shot):
    c = b.new_context(viewport={"width": 390, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:100]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:100]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
    pg.goto(B + "/quran/surah/%d/?cb=pn%s%s" % (surah, panel, lang), wait_until="load", timeout=60000)
    pg.wait_for_timeout(1600)
    ay = pg.locator('.ayah[data-k="%s"]' % key).first
    ay.scroll_into_view_if_needed()
    ay.locator('.ay-more [data-t="%s"]' % panel).click()
    pg.wait_for_timeout(2500)
    txt = ay.locator('.ay-panel').first.inner_text()
    src = ay.locator('.st-src').first.inner_text() if ay.locator('.st-src').count() else "(none)"
    ay.scroll_into_view_if_needed(); pg.wait_for_timeout(300)
    pg.screenshot(path=shot)
    c.close()
    return {"lang": lang, "panel": panel, "key": key, "chars": len(txt), "src": src[:160],
            "head": txt[:260].replace("\n", " | "), "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    out = []
    out.append(run(b, "ar", 2, "2:17", "amthal", "/downloads/panel_amthal_ar.png"))
    out.append(run(b, "en", 2, "2:17", "amthal", "/downloads/panel_amthal_en.png"))
    out.append(run(b, "ar", 2, "2:18", "amthal", "/downloads/panel_amthal_not.png"))
    out.append(run(b, "ar", 2, "2:17", "topics", "/downloads/panel_topics_ar.png"))
    out.append(run(b, "en", 2, "2:17", "topics", "/downloads/panel_topics_en.png"))
    b.close()
srv.terminate()
print(json.dumps(out, ensure_ascii=False, indent=1)[:3500])
