from playwright.sync_api import sync_playwright
import json, collections
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-gpu"])
    for lang in ("ar", "en"):
        c = b.new_context(viewport={"width": 360, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = c.new_page()
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'%s',langChosen:true}))}catch(e){}" % lang)
        pg.goto(B + "/quran/surah/1/?cb=dup" + lang, wait_until="load", timeout=60000)
        pg.wait_for_timeout(2500)
        info = pg.evaluate("""()=>{
          const a=document.querySelector('.ayah');
          const row=[...a.querySelectorAll('.ay-tabs .tab')].map(e=>e.textContent.trim());
          const more=[...a.querySelectorAll('.ay-more .tab')].map(e=>e.textContent.trim());
          // duplicate ids in the document
          const ids={}, dupIds=[];
          document.querySelectorAll('[id]').forEach(e=>{ids[e.id]=(ids[e.id]||0)+1;});
          Object.keys(ids).forEach(k=>{if(ids[k]>1)dupIds.push(k+'x'+ids[k]);});
          // tabs count per ayah
          const perAyah=[...document.querySelectorAll('.ayah')].map(x=>x.querySelectorAll('.ay-tabs .tab').length);
          // any text repeated inside the bar
          const cnt={}, rep=[];
          row.concat(more).forEach(t=>{cnt[t]=(cnt[t]||0)+1;});
          Object.keys(cnt).forEach(k=>{if(cnt[k]>1)rep.push(k+'x'+cnt[k]);});
          // visible "…" buttons on screen
          const dots=[...document.querySelectorAll('button')].filter(e=>e.textContent.trim()==='\\u2026' && e.checkVisibility()).length;
          return {row, more, dupIds:dupIds.slice(0,8), perAyah:perAyah.slice(0,6), repeatedInBar:rep, dotsVisible:dots};
        }""")
        print(lang, json.dumps(info, ensure_ascii=False)[:800])
        c.close()
    b.close()
