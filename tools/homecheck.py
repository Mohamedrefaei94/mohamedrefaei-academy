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
    pg.wait_for_timeout(2500)
    info = pg.evaluate("""()=>{
      const pick = sel => { const e = document.querySelector(sel); if (!e) return null;
        const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
        return {text:(e.textContent||'').trim().slice(0,60), color:cs.color, bg:cs.backgroundColor,
                op:cs.opacity, fs:cs.fontSize, vis:cs.visibility, disp:cs.display,
                w:Math.round(r.width), h:Math.round(r.height), y:Math.round(r.top)}; };
      const hero = document.querySelector('.hero, #hero, .hero-in, header + section');
      const heroBg = hero ? getComputedStyle(hero).backgroundImage.slice(0,120) + ' | ' + getComputedStyle(hero).backgroundColor : null;
      return {
        heroBg,
        h1: pick('h1'),
        sub: pick('.hero p, .hero-sub, h1 + p, .lead'),
        play: pick('.hero button, .hero a, .play, [aria-label*="play" i]'),
        navItems: document.querySelectorAll('header nav a').length,
        bodyClass: document.body.className,
        css: Array.from(document.querySelectorAll('link[rel=stylesheet]')).map(l=>l.getAttribute('href')),
        docH: document.documentElement.scrollHeight
      };}""")
    pg.screenshot(path=shot, full_page=False)
    c.close()
    return {"w": w, "info": info, "errs": errs}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    for w, h, shot in ((375, 667, "/downloads/home_375_before.png"), (390, 844, "/downloads/home_390_before.png")):
        print(json.dumps(run(b, w, h, shot), ensure_ascii=False, indent=1)[:1800])
    b.close()
