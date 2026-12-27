from playwright.sync_api import sync_playwright
import json
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-gpu"])
    for lang in ("en", "ar"):
        c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = c.new_page()
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}));localStorage.removeItem('quran-repeat')}catch(e){}" % lang)
        pg.goto(B + "/quran/surah/94/?cb=rp" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2200)
        pg.click("#repBtn"); pg.wait_for_timeout(600)
        info = pg.evaluate("""()=>{
          const p=document.getElementById('repPanel');
          const chips=[...p.querySelectorAll('.rp-b')].map(e=>e.textContent.trim());
          const f=document.getElementById('rpFrom'), t=document.getElementById('rpTo'), c=document.getElementById('rpCount');
          const box=e=>{const r=e.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),v:e.value,type:e.type}};
          return {chips, from:box(f), to:box(t), count:box(c), labels:[...p.querySelectorAll('.rp-l')].map(e=>e.textContent.trim())};
        }""")
        print(lang, json.dumps(info, ensure_ascii=False))
        pg.locator("#repPanel").screenshot(path="/downloads/reppanel_%s.png" % lang)
        c.close()
    b.close()
