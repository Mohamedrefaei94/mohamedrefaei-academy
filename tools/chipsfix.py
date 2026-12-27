import subprocess, time, sys, json
from playwright.sync_api import sync_playwright

srv = subprocess.Popen([sys.executable, "-m", "http.server", "8129", "--bind", "127.0.0.1"],
                       cwd="/workspace/site5", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
B = "http://127.0.0.1:8129"

def run(b, w, h, lang, surah, key, shot, tap=True):
    c = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:110]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:110]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
    pg.goto(B + "/quran/surah/%d/?cb=fix%s%d" % (surah, lang, w), wait_until="load", timeout=60000)
    pg.wait_for_timeout(1800)
    info = pg.evaluate("""(key)=>{
      const ay = document.querySelector('.ayah[data-k="'+key+'"]');
      const more = ay.querySelector('.ay-tabs').nextElementSibling;
      const cs = e => e ? getComputedStyle(e).display : null;
      const kids = more ? Array.from(more.children).map(e=>e.getAttribute('data-t')) : [];
      const tools = ay.querySelector('.ay-tools'), panel = ay.querySelector('.ay-panel');
      const order = Array.from(ay.children).map(e=>e.className.split(' ')[0]);
      return {moreDisplay: cs(more), chips: kids, moreH: more ? Math.round(more.getBoundingClientRect().height) : 0,
              order: order, moreBtn: !!ay.querySelector('.tab-more')};
    }""", key)
    if tap:
        ay = pg.locator('.ayah[data-k="%s"]' % key).first
        ay.scroll_into_view_if_needed()
        ay.locator('.ay-more [data-t="ahkam"]').click()
        pg.wait_for_timeout(1400)
        info["panel"] = ay.locator('.ay-panel').first.inner_text()[:120].replace("\n", " | ")
    ay = pg.locator('.ayah[data-k="%s"]' % key).first
    ay.scroll_into_view_if_needed(); pg.wait_for_timeout(300)
    pg.screenshot(path=shot)
    info["errs"] = errs
    c.close()
    return info

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    out = {}
    out["ipad820_en_1:1"] = run(b, 820, 1180, "en", 1, "1:1", "/downloads/fix_820_en.png", tap=False)
    out["ipad820_en_4:11"] = run(b, 820, 1180, "en", 4, "4:11", "/downloads/fix_820_en_panel.png")
    out["iphone375_ar_1:1"] = run(b, 375, 667, "ar", 1, "1:1", "/downloads/fix_375_ar.png", tap=False)
    b.close()
srv.terminate()
print(json.dumps(out, ensure_ascii=False, indent=1))
