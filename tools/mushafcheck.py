import json, random
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    c = b.new_context(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:100]))
    pg.goto("https://mohamedrefaei.com/quran/mushaf/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg.wait_for_timeout(3000)
    info = pg.evaluate("""()=>({
      tabs: document.querySelectorAll('.ay-tabs').length,
      ayah: document.querySelectorAll('.ayah').length,
      more: document.querySelectorAll('.ay-more').length,
      btns: Array.from(document.querySelectorAll('button')).slice(0,25).map(e=>(e.id||e.className||e.textContent).toString().slice(0,28)),
      title: document.title
    })""")
    pg.screenshot(path="/downloads/live_mushaf.png")
    print(json.dumps({"info": info, "errs": errs}, ensure_ascii=False)[:1600])
    b.close()
