import json, random
from playwright.sync_api import sync_playwright

B = "https://mohamedrefaei.com"

def run(b, w, h, shot):
    c = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, is_mobile=True, has_touch=True,
                      user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:100]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:100]) if m.type == "error" else None)
    pg.goto(B + "/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg.wait_for_timeout(3000)
    info = pg.evaluate("""()=>{
      const q=document.querySelector('.soc-quran-top');
      const seal=document.querySelector('.hero-seal');
      const cs=e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);
        return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.left),y:Math.round(r.top),d:c.display}};
      return {
        quran: q?cs(q):null, quranHref: q?q.getAttribute('href'):null,
        seal: seal?cs(seal):null, sealComplete: seal?seal.complete:null, sealNatural: seal?seal.naturalWidth:null,
        swReg: Array.from(document.querySelectorAll('script')).map(s=>s.textContent||'').join(' ').match(/sw[-0-9a-z]*\\.js/)?.[0] || null
      };}""")
    pg.screenshot(path=shot, clip={"x": 0, "y": 0, "width": w, "height": 340})
    c.close()
    return {"w": w, "info": info, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    print(json.dumps(run(b, 390, 844, "/downloads/live_header_390.png"), ensure_ascii=False))
    print(json.dumps(run(b, 375, 667, "/downloads/live_header_375.png"), ensure_ascii=False))
    b.close()
