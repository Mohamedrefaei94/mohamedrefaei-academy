#!/usr/bin/env python3
"""Make a lesson's share card: 1200x630 JPEG (q90) with the lesson's own cover.

  python3 tools/share-card.py 27 30 31

Reads the lesson page for its Arabic title, English title and cover, draws the card
(cover, gold ELREFAEI ACADEMY line, lesson number, both titles) and writes
islamic/sira/lesson-NN/card.jpg. Nothing is cropped off: the text block shrinks to
fit and sits on a dark band over the lower half of the cover.
"""
import base64, io, json, os, re, subprocess, sys, time, urllib.request
import websocket

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")

TEMPLATE = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>
@font-face{font-family:'Scheherazade New';src:url('file://%(sira)s/fonts/scheherazade-new-700.woff2') format('woff2');font-weight:700;font-display:block}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#092b24}
.card{position:relative;width:1200px;height:630px;overflow:hidden}
.cover{position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;object-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(9,43,36,.96) 0%%,rgba(9,43,36,.88) 30%%,rgba(9,43,36,.34) 60%%,rgba(9,43,36,.12) 100%%)}
.topshade{position:absolute;top:0;right:0;left:0;height:190px;background:linear-gradient(to bottom,rgba(9,43,36,.92) 0%%,rgba(9,43,36,.62) 45%%,rgba(9,43,36,0) 100%%)}
.top{position:absolute;top:44px;right:56px;left:56px;display:flex;align-items:flex-end;justify-content:space-between}
.brand{font:700 24px/1 Arial,sans-serif;letter-spacing:5px;color:#d6ad58}
.brand small{display:block;font:400 15px/1.6 Arial,sans-serif;letter-spacing:2px;color:#faf8f1;opacity:.85;margin-top:8px}
.site{font:700 17px/1 Arial,sans-serif;letter-spacing:1px;color:#faf8f1;opacity:.8}
.rule{position:absolute;top:126px;right:56px;width:210px;height:3px;background:#d6ad58;border-radius:2px}
.body{position:absolute;right:56px;left:56px;bottom:48px}
.kicker{font:700 19px/1 Arial,sans-serif;letter-spacing:4px;color:#e8c274;margin-bottom:14px;text-shadow:0 2px 12px rgba(0,0,0,.8)}
.ar{font-family:'Scheherazade New',serif;font-weight:700;color:#faf8f1;font-size:64px;line-height:1.28;padding-bottom:10px;
    text-shadow:0 2px 20px rgba(0,0,0,.75),0 0 3px rgba(0,0,0,.35);overflow-wrap:anywhere}
.en{font:400 27px/1.35 Arial,sans-serif;color:#f6ecd6;direction:ltr;text-align:right;margin-top:22px;text-shadow:0 2px 16px rgba(0,0,0,.8)}
</style></head><body>
<div class="card">
  <img class="cover" src="file://%(cover)s">
  <div class="shade"></div>
  <div class="topshade"></div>
  <div class="top"><div class="brand">ELREFAEI ACADEMY<small>THE PROPHET'S LIFE</small></div>
    <div class="site">mohamedrefaei.com</div></div>
  <div class="rule"></div>
  <div class="body">
    <div class="kicker">LESSON %(n)d</div>
    <div class="ar" id="ar">%(ar)s</div>
    <div class="en" id="en">%(en)s</div>
  </div>
</div>
<script>
document.fonts.ready.then(function(){
  var ar=document.getElementById('ar'), en=document.getElementById('en');
  var box=document.querySelector('.body'), card=document.querySelector('.card');
  var size=64;
  while((box.getBoundingClientRect().top < 150 || card.scrollHeight>630) && size>34){
    size-=2; ar.style.fontSize=size+'px';
  }
  document.title='ready';
});
</script></body></html>"""


def read_lesson(n):
    p = os.path.join(SIRA, "lesson-%02d" % n, "index.html")
    s = io.open(p, encoding="utf-8").read()
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    ar = re.sub(r"<[^>]+>", "", h1.group(1)).strip() if h1 else ""
    ar = re.sub(r"^[\u0660-\u0669\u06F0-\u06F9\d]+\s*[.\u00B7\u060C]?\s*", "", ar).strip()
    en = re.search(r'<p class="en-title"[^>]*>(.*?)</p>', s, re.S)
    en = re.sub(r"<[^>]+>", "", en.group(1)).strip() if en else ""
    hero = re.search(r'<img class="hero"[^>]*src="\.\./(images/[^"]+)"', s)
    cover = os.path.join(SIRA, hero.group(1)) if hero else ""
    return ar, en, cover


def render(html, out, port=10193):
    tmp = "/tmp/card-%d.html" % int(time.time() * 1000)
    io.open(tmp, "w", encoding="utf-8").write(html)
    prof = "/tmp/cdp-card-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(["google-chrome", "--headless=new", "--remote-debugging-port=%d" % port,
                               "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu",
                               "--hide-scrollbars", "--allow-file-access-from-files", "about:blank"],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/list" % port))
                pages = [x for x in d if x["type"] == "page"]
                if pages:
                    ws_url = pages[0]["webSocketDebuggerUrl"]; break
            except Exception:
                pass
            time.sleep(0.3)
        ws = websocket.create_connection(ws_url, timeout=60); mid = [0]

        def cmd(m, p=None):
            mid[0] += 1
            ws.send(json.dumps({"id": mid[0], "method": m, "params": p or {}}))
            while True:
                r = json.loads(ws.recv())
                if r.get("id") == mid[0]:
                    return r.get("result", {})

        cmd("Page.enable"); cmd("Runtime.enable")
        cmd("Emulation.setDeviceMetricsOverride",
            {"width": 1200, "height": 630, "deviceScaleFactor": 1, "mobile": False})
        cmd("Page.navigate", {"url": "file://" + tmp})
        time.sleep(4)
        r = cmd("Page.captureScreenshot", {"format": "jpeg", "quality": 90})
        with open(out, "wb") as f:
            f.write(base64.b64decode(r["data"]))
        os.remove(tmp)
        return out
    finally:
        chrome.kill()


def card(n):
    ar, en, cover = read_lesson(n)
    if not cover or not os.path.exists(cover):
        return "lesson %d: no cover at %s" % (n, cover)
    html = TEMPLATE % {"sira": SIRA, "cover": cover, "ar": ar, "en": en, "n": n}
    out = os.path.join(SIRA, "lesson-%02d" % n, "card.jpg")
    render(html, out)
    return "lesson %d: %s (%d bytes)" % (n, out, os.path.getsize(out))


if __name__ == "__main__":
    for a in sys.argv[1:]:
        print(card(int(a)))
