import subprocess, time, sys, json
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8129", "--bind", "127.0.0.1"],
                       cwd="/workspace/site5", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
B = "http://127.0.0.1:8129"
DEV = {
 "iphone": dict(viewport={"width": 375, "height": 667}, device_scale_factor=2, is_mobile=True, has_touch=True),
 "ipad": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True),
 "android": dict(viewport={"width": 393, "height": 851}, device_scale_factor=2.75, is_mobile=True, has_touch=True),
}

def run(b, name, opts, lang, shot):
    c = b.new_context(**opts)
    pg = c.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:90]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:90]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
    pg.goto(B + "/quran/surah/4/?cb=dv" + name, wait_until="load", timeout=60000)
    pg.wait_for_timeout(1600)
    ay = pg.locator('.ayah[data-k="4:11"]').first
    ay.scroll_into_view_if_needed()
    ay.locator('[data-t="more"]').click(); pg.wait_for_timeout(250)
    ay.locator('.ay-more [data-t="ahkam"]').click(); pg.wait_for_timeout(1300)
    hdr = ay.locator('.gh h4').first.inner_text()
    src = ay.locator('.st-src').first.inner_text()
    # overflow check
    ofl = pg.evaluate("()=>{const d=document.documentElement;return [d.scrollWidth, d.clientWidth]}")
    ay.scroll_into_view_if_needed(); pg.wait_for_timeout(250)
    pg.screenshot(path=shot)
    # now asbab header digits
    ay.locator('.ay-more [data-t="asbab"]').click(); pg.wait_for_timeout(1200)
    hdr2 = ay.locator('.gh h4').first.inner_text()
    c.close()
    return {"dev": name, "lang": lang, "hdr": hdr, "src": src, "asbab_hdr": hdr2, "scroll": ofl, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    out = []
    for name, lang in (("iphone", "ar"), ("ipad", "en"), ("android", "ar")):
        out.append(run(b, name, DEV[name], lang, "/downloads/ahkam_%s_%s.png" % (name, lang)))
    b.close()
srv.terminate()
print(json.dumps(out, ensure_ascii=False, indent=1))
