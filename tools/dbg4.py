from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8129"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    c = b.new_context(viewport={"width": 360, "height": 900}, is_mobile=True, has_touch=True)
    pg = c.new_page()
    pg.on("console", lambda m: print("C:", m.text[:200]))
    pg.on("pageerror", lambda e: print("ERR:", str(e)[:200]))
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true,reciter:123}));window.QDBG=1}catch(e){}")
    pg.goto(B + "/quran/surah/1/?cb=dbg4", wait_until="load", timeout=60000)
    pg.wait_for_timeout(1800)
    pg.click("#repBtn"); pg.wait_for_timeout(300)
    pg.click('#repPanel .rp-b[data-v="range"]')
    pg.fill("#rpFrom", "2"); pg.dispatch_event("#rpFrom", "change")
    pg.fill("#rpTo", "4"); pg.dispatch_event("#rpTo", "change")
    pg.fill("#rpCount", "2"); pg.dispatch_event("#rpCount", "change")
    pg.click("#rpStart")
    for i in range(6):
        pg.wait_for_timeout(500)
        print(i, pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            return {t:a?+a.currentTime.toFixed(2):null,p:a?a.paused:null,dur:a?+a.duration.toFixed(1):null,
                    src:(a&&a.src||'').split('/').pop(), ind:(ind&&!ind.hidden)?ind.textContent:null,
                    ayahsPlaying:document.querySelectorAll('.ayah.playing').length}}"""))
    c.close(); b.close()
