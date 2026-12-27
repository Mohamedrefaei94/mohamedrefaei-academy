from playwright.sync_api import sync_playwright
import json
B = "http://127.0.0.1:8129"
IPHONE_S = dict(viewport={"width": 375, "height": 667}, device_scale_factor=2, is_mobile=True, has_touch=True,
                user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
IPHONE_L = dict(viewport={"width": 430, "height": 932}, device_scale_factor=3, is_mobile=True, has_touch=True,
                user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
IPAD = dict(viewport={"width": 820, "height": 1180}, device_scale_factor=2, is_mobile=True, has_touch=True,
            user_agent="Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
ANDROID_P = dict(viewport={"width": 393, "height": 851}, device_scale_factor=2.75, is_mobile=True, has_touch=True,
                 user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36")
ANDROID_T = dict(viewport={"width": 800, "height": 1280}, device_scale_factor=2, is_mobile=True, has_touch=True,
                 user_agent="Mozilla/5.0 (Linux; Android 13; SM-X700) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36")
DESKTOP = dict(viewport={"width": 1280, "height": 900})


def one(b, name, opts, frm, to, times, surah=1):
    c = b.new_context(**opts)
    pg = c.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:80]))
    pg.add_init_script("try{localStorage.clear();localStorage.setItem('quran-settings',JSON.stringify({lang:'en',langChosen:true,reciter:123}))}catch(e){}")
    pg.goto(B + "/quran/surah/%d/?cb=mx%s" % (surah, name.replace(" ", "")), wait_until="load", timeout=60000)
    pg.wait_for_timeout(1600)
    pg.click("#repBtn"); pg.wait_for_timeout(250)
    if frm != to:
        pg.click('#repPanel .rp-b[data-v="range"]')
    pg.fill("#rpFrom", str(frm)); pg.dispatch_event("#rpFrom", "change")
    pg.fill("#rpTo", str(to)); pg.dispatch_event("#rpTo", "change")
    pg.fill("#rpCount", str(times)); pg.dispatch_event("#rpCount", "change")
    pg.click("#rpStart")
    seen = []
    for i in range(16):
        pg.wait_for_timeout(450)
        s = pg.evaluate("""()=>{const a=document.querySelector('audio');const ind=document.getElementById('repInd');
            return {t:a?+a.currentTime.toFixed(1):null,p:a?a.paused:null,ind:(ind&&!ind.hidden)?ind.textContent:null}}""")
        if not seen or seen[-1]["ind"] != s["ind"]:
            seen.append(s)
        if s["p"] and s["ind"] is None:
            break
    seq = [x["ind"] for x in seen if x["ind"]]
    stopped = seen[-1]["p"] if seen else None
    print(json.dumps({"device": name, "range": "%d-%d" % (frm, to), "times": times,
                      "sequence": seq, "stopped": stopped, "errors": errs}, ensure_ascii=False))
    c.close()


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                          args=["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"])
    import sys
    which = sys.argv[1] if len(sys.argv) > 1 else "a"
    groups = {"a": (("iPhone small", IPHONE_S), ("iPhone large", IPHONE_L), ("iPad", IPAD)),
              "b": (("Android phone", ANDROID_P), ("Android tablet", ANDROID_T), ("Desktop", DESKTOP))}
    for name, opts in groups[which]:
        one(b, name, opts, 2, 4, 2)
    b.close()
