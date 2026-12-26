#!/usr/bin/env python3
"""Rebuild every lesson's two cards as captures of the page's own blocks.

  python3 tools/batch-card-images.py 1 2 3 ...   (one Chrome for the whole list)

card.jpg        = title block (h1 + lesson line + English title + cover), 1080x1080
parent-card.jpg = title block above #parent-card (share buttons removed), 1080 x >=1350
"""
import base64, json, os, subprocess, sys, time, urllib.request
import websocket
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
PAPER = (250, 248, 241)

HIDE_CSS = """
.back{display:none !important}
button.pcshare{display:none !important}
.pcshareline{display:none !important}
.pcid svg{display:none !important}
.pcid > *:not(.pcsig){display:none !important}
.pcsig::before,.pcsig::after{display:none !important}
.pcsig{border:0 !important}
.pcid{border:0 !important}
.pcphoto{border:0 !important}
.pcsig span,.pcsig i,.pcsig em,.pcsig b{display:none !important}
.pcfoot::before,.pcfoot::after,.pcid::before,.pcid::after{display:none !important}
"""


def main():
    nums = [int(x) for x in sys.argv[1:]]
    prof = "/tmp/cdp-cards-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(
        ["google-chrome", "--headless=new", "--remote-debugging-port=10197",
         "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
         "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10197/json/list"))
                pages = [x for x in d if x["type"] == "page"]
                if pages:
                    ws_url = pages[0]["webSocketDebuggerUrl"]; break
            except Exception:
                pass
            time.sleep(0.3)
        ws = websocket.create_connection(ws_url, timeout=120)
        mid = [0]

        def cmd(m, p=None):
            mid[0] += 1
            ws.send(json.dumps({"id": mid[0], "method": m, "params": p or {}}))
            while True:
                r = json.loads(ws.recv())
                if r.get("id") == mid[0]:
                    return r.get("result", {})

        cmd("Page.enable")
        for n in nums:
            nn = "%02d" % n
            page = os.path.join(SIRA, "lesson-%s" % nn, "index.html")
            if not os.path.exists(page):
                print("skip", n, "(no page)"); continue
            cmd("Emulation.setDeviceMetricsOverride",
                {"width": 1200, "height": 2400, "deviceScaleFactor": 2, "mobile": False})
            cmd("Page.navigate", {"url": "file://" + page})
            time.sleep(1.2)
            cmd("Runtime.evaluate", {"expression":
                "var st=document.createElement('style');st.textContent=%s;document.head.appendChild(st);'ok'" % json.dumps(HIDE_CSS)})
            cmd("Runtime.evaluate", {"expression": """(() => {
              document.querySelectorAll('.pcid > *:not(.pcsig)').forEach(e=>e.remove());
              document.querySelectorAll('.pcsig').forEach(e=>{e.textContent=e.textContent.replace(/\\|/g,'').trim();});
              var st=document.createElement('style');
              st.textContent='.pcid::before,.pcid::after,.pcsig::before,.pcsig::after,.pcfoot::before,.pcfoot::after{content:none !important;display:none !important;border:0 !important}';
              document.head.appendChild(st); return 'ok'; })()"""})
            time.sleep(0.2)

            box = cmd("Runtime.evaluate", {"expression": """(() => {
              const a=document.querySelector('.wrap'); const b=document.querySelector('.en-title');
              if(!a||!b) return null; const r=a.getBoundingClientRect(), q=b.getBoundingClientRect();
              return {x:r.left, y:r.top, w:r.width, h:q.bottom-r.top};
            })()""", "returnByValue": True})["result"].get("value")
            if not box:
                print("skip", n, "(no title block)"); continue
            pbox = cmd("Runtime.evaluate", {"expression": """(() => {
              const a=document.querySelector('#parent-card'); if(!a) return null;
              const r=a.getBoundingClientRect(); return {x:r.left, y:r.top, w:r.width, h:r.height};
            })()""", "returnByValue": True})["result"].get("value")
            if not pbox:
                print("skip parent", n); continue
            cover = cmd("Runtime.evaluate", {"expression":
                "var h=document.querySelector('img.hero'); h? h.getBoundingClientRect().bottom : 0", "returnByValue": True})["result"].get("value") or 0
            def shot(y_top, y_bot):
                clip = {"x": box["x"], "y": y_top, "width": box["w"],
                        "height": max(1, y_bot - y_top), "scale": 2}
                cap = cmd("Page.captureScreenshot", {"format": "jpeg", "quality": 90,
                                                    "captureBeyondViewport": True, "clip": clip})
                if "data" not in cap:
                    raise RuntimeError("capture failed %s: %s" % (n, cap.get("error")))
                raw = base64.b64decode(cap["data"])
                return Image.open(__import__("io").BytesIO(raw)).convert("RGB")

            def fit(im):
                return im.resize((1080, max(1, int(im.height * 1080 / im.width))), Image.LANCZOS)

            title = fit(shot(box["y"], box["y"] + box["h"]))
            block = fit(shot(box["y"], cover if cover > box["y"] else box["y"] + box["h"]))
            sq = Image.new("RGB", (1080, 1080), PAPER)
            hh = min(block.height, 1080)
            sq.paste(block.crop((0, 0, 1080, hh)), (0, (1080 - hh) // 2))
            sq.save(os.path.join(SIRA, "lesson-%s" % nn, "card.jpg"), quality=86, optimize=True)

            pc = fit(shot(pbox["y"], pbox["y"] + pbox["h"]))
            gap = 28
            total = title.height + gap + pc.height + 48
            H = max(total, 1350)
            canvas = Image.new("RGB", (1080, H), PAPER)
            y = (H - (title.height + gap + pc.height)) // 2
            canvas.paste(title, (0, y))
            canvas.paste(pc, (0, y + title.height + gap))
            canvas.save(os.path.join(SIRA, "lesson-%s" % nn, "parent-card.jpg"), quality=86, optimize=True)
            print("done", n, canvas.size, os.path.getsize(os.path.join(SIRA, "lesson-%s" % nn, "parent-card.jpg")))
    finally:
        chrome.terminate()


if __name__ == "__main__":
    main()
