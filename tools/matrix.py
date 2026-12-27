from playwright.sync_api import sync_playwright
import json, sys
B = "http://127.0.0.1:8129"
RESULT = []

def run(p, engine, device_name, ctx_opts, extra_args=None):
    try:
        launch_kw = {"args": extra_args} if extra_args else {}
        if engine == "chromium":
            launch_kw["executable_path"] = "/usr/bin/google-chrome"
        b = getattr(p, engine).launch(**launch_kw)
    except Exception as e:
        RESULT.append({"device": device_name, "engine": engine, "error": "launch failed: " + str(e)[:80]})
        return
    try:
        ctx = b.new_context(**ctx_opts)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:100]))
        pg.add_init_script("try{localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true,reciter:123}));localStorage.removeItem('quran-repeat')}catch(e){}")
        pg.goto(B + "/quran/surah/94/?cb=m" + device_name, wait_until="load", timeout=45000)
        pg.wait_for_timeout(2000)
        # audio state after a real tap on the play button
        pg.click("#playSurah")
        pg.wait_for_timeout(3000)
        st = pg.evaluate("""()=>{const a=document.querySelector('audio');
            return {playing:a?(!a.paused):null, t:a?+a.currentTime.toFixed(1):null, ready:a?a.readyState:null, err:a&&a.error?a.error.code:null}}""")
        # repeat: one verse, 2 times
        pg.click("#repBtn"); pg.wait_for_timeout(400)
        pg.fill("#rpCount", "2"); pg.dispatch_event("#rpCount", "change")
        pg.click("#rpStart")
        seen = []
        for i in range(18):
            pg.wait_for_timeout(1000)
            seen.append(pg.evaluate("""()=>{const ind=document.getElementById('repInd');
                return (ind&&!ind.hidden)?ind.textContent:null}"""))
        inds = [s for s in seen if s]
        repeated = any("2 of" in (s or "") or "٢ من" in (s or "") for s in inds)
        RESULT.append({"device": device_name, "engine": engine, "audio_playing": st["playing"], "audio_t": st["t"],
                       "readyState": st["ready"], "media_error": st["err"], "indicator_seen": bool(inds),
                       "repeat_advanced": repeated, "console_errors": errs[:3]})
        ctx.close()
    except Exception as e:
        RESULT.append({"device": device_name, "engine": engine, "error": str(e)[:120]})
    finally:
        try: b.close()
        except Exception: pass


IPHONE = dict(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True, has_touch=True,
              user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
IPAD = dict(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True,
            user_agent="Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
ANDROID_PHONE = dict(viewport={"width": 393, "height": 851}, device_scale_factor=2.75, is_mobile=True, has_touch=True,
                     user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36")
ANDROID_TAB = dict(viewport={"width": 800, "height": 1280}, device_scale_factor=2, is_mobile=True, has_touch=True,
                   user_agent="Mozilla/5.0 (Linux; Android 13; SM-X700) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36")
DESKTOP = dict(viewport={"width": 1280, "height": 900})

with sync_playwright() as p:
    run(p, "webkit", "iPhone (WebKit engine)", IPHONE)
    run(p, "webkit", "iPad (WebKit engine)", IPAD)
    run(p, "chromium", "Android phone", ANDROID_PHONE,
        ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    run(p, "chromium", "Android tablet", ANDROID_TAB,
        ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    run(p, "chromium", "Desktop Chrome", DESKTOP,
        ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    try:
        run(p, "firefox", "Desktop Firefox", DESKTOP)
    except Exception as e:
        RESULT.append({"device": "Desktop Firefox", "engine": "firefox", "error": str(e)[:80]})

for r in RESULT:
    print(json.dumps(r, ensure_ascii=False))
