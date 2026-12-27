import json, random
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/opt/google/chrome/chrome")
    c = b.new_context(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append("page:" + str(e)[:120]))
    pg.on("console", lambda m: errs.append("con:" + m.text[:120]) if m.type == "error" else None)
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true}))}catch(e){}")
    pg.goto("https://mohamedrefaei.com/quran/surah/1/?cb=%d" % random.randint(1, 999999), wait_until="load", timeout=90000)
    pg.wait_for_timeout(2500)
    out = pg.evaluate("""()=>{
      const ay = document.querySelector('.ayah[data-k="1:1"]');
      const tabs = ay.querySelector('.ay-tabs');
      const more = ay.nextElementSibling && ay.nextElementSibling.classList.contains('ay-more') ? ay.nextElementSibling : document.querySelector('.ay-more');
      const cs = el => el ? {display:getComputedStyle(el).display, vis:getComputedStyle(el).visibility, h:el.getBoundingClientRect().height, w:el.getBoundingClientRect().width} : null;
      return {
        tabsHTML: tabs ? tabs.outerHTML.slice(0,1200) : null,
        moreExists: !!more,
        moreHTML: more ? more.outerHTML.slice(0,800) : null,
        moreStyle: cs(more),
        moreHidden: more ? more.hidden : null,
        built: tabs ? tabs.dataset.built : null,
        allTabs: Array.from(document.querySelectorAll('.ayah[data-k="1:1"] .tab[data-t]')).map(e=>e.getAttribute('data-t')),
        moreChildren: more ? Array.from(more.children).map(e=>e.getAttribute('data-t')) : [],
        pageMoreBtns: document.querySelectorAll('.tab-more').length,
        vh: innerHeight, vw: innerWidth
      };
    }""")
    pg.screenshot(path="/downloads/repro_820_en.png", full_page=False)
    print(json.dumps({"out": out, "errs": errs}, ensure_ascii=False, indent=1)[:3000])
    b.close()
