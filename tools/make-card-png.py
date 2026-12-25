#!/usr/bin/env python3
"""Render a lesson's parent card to a 1080px-wide PNG for sharing in WhatsApp.

  python3 tools/make-card-png.py https://mohamedrefaei.com/islamic/sira/lesson-01/ islamic/sira/lesson-01/card.png

The card is screenshotted from the live page: the share buttons are hidden and a
domain line is added, so the image stands on its own when a parent forwards it.
"""
import base64, json, subprocess, sys, time, urllib.request, os
import websocket

def render(url, out, width=1080, port=10190):
    prof = "/tmp/cdp-card-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(["google-chrome", "--headless=new", "--remote-debugging-port=%d" % port,
                               "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                               "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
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
        def ev(e):
            r = cmd("Runtime.evaluate", {"expression": e, "returnByValue": True})
            return r.get("result", {}).get("value")
        cmd("Page.enable"); cmd("Runtime.enable")
        cmd("Emulation.setDeviceMetricsOverride", {"width": 430, "height": 900, "deviceScaleFactor": 2, "mobile": True})
        cmd("Page.navigate", {"url": url + ("&" if "?" in url else "?") + "cb=%d" % int(time.time() * 1000)})
        time.sleep(6)
        info = ev("""(function(){
          var card=document.querySelector('.pcard'); if(!card) return 'no .pcard';
          var hide=card.querySelectorAll('.pcshareline,.pcshare');
          for(var i=0;i<hide.length;i++) hide[i].style.display='none';
          if(!card.querySelector('.card-foot')){
            var f=document.createElement('div'); f.className='card-foot';
            f.style.cssText='margin:16px 0 4px;text-align:center;font:700 15px Arial,sans-serif;color:#092b24;letter-spacing:.02em';
            f.textContent='ELREFAEI ACADEMY \\u00b7 mohamedrefaei.com';
            card.appendChild(f);
          }
          var keep=card;
          document.body.innerHTML='';
          document.body.appendChild(keep);
          document.body.style.margin='0';
          document.body.style.padding='10px 10px 14px';
          keep.style.margin='0';
          window.scrollTo(0,0);
          var r=keep.getBoundingClientRect();
          return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)};
        })()""")
        if not isinstance(info, dict):
            raise SystemExit("card not found: %r" % (info,))
        # the lesson pages are RTL, and CDP reads a clip's x from the page's own origin,
        # which lands off the card there. So capture the whole page and cut the card out.
        shot = cmd("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": True,
                                              "clip": {"x": max(0, info["x"] - 8), "y": max(0, info["y"] - 8),
                                                       "width": info["w"] + 16, "height": info["h"] + 22,
                                                       "scale": 1}})
        data = base64.b64decode(shot["data"])
        from PIL import Image
        import io as _io
        im = Image.open(_io.BytesIO(data))
        if im.width != width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        buf = _io.BytesIO(); im.save(buf, "PNG"); data = buf.getvalue()
        os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
        open(out, "wb").write(data)
        print("wrote %s (%d bytes, card %dx%d css)" % (out, len(data), info["w"], info["h"]))
    finally:
        chrome.kill()

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(2)
    render(sys.argv[1], sys.argv[2])
