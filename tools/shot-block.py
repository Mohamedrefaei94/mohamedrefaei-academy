#!/usr/bin/env python3
"""Screenshot one block of a lesson page exactly as the browser draws it.

  python3 tools/shot-block.py PAGE.html "#parent-card" out.jpg 1080 --min-height 1350
  python3 tools/shot-block.py PAGE.html "h1" out.jpg 1080 --square --to "#hero-end"

The page is laid out at the given CSS width; the block's own box is captured
(no scaling), then padded with the page's paper colour to reach the minimum
height or, with --square, a 1080x1080 canvas. Nothing is cropped.
"""
import base64, json, subprocess, sys, time, urllib.request
import websocket


def main():
    import os
    path, sel, out, width = os.path.abspath(sys.argv[1]), sys.argv[2], os.path.abspath(sys.argv[3]), int(sys.argv[4])
    min_h = 0
    square = False
    end_sel = None
    hide_sel = None
    args = sys.argv[5:]
    i = 0
    while i < len(args):
        if args[i] == "--min-height":
            min_h = int(args[i + 1]); i += 2
        elif args[i] == "--square":
            square = True; i += 1
        elif args[i] == "--hide":
            hide_sel = args[i + 1]; i += 2
        elif args[i] == "--to":
            end_sel = args[i + 1]; i += 2
        else:
            i += 1
    prof = "/tmp/cdp-blk-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(
        ["google-chrome", "--headless=new", "--remote-debugging-port=10196",
         "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
         "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10196/json/list"))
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
        cmd("Emulation.setDeviceMetricsOverride",
            {"width": 1200, "height": 2200, "deviceScaleFactor": 2, "mobile": False})
        cmd("Page.navigate", {"url": "file://" + path})
        time.sleep(2.0)
        cmd("Runtime.evaluate", {"expression":
            "var a=document.querySelector(%r); if(a){a.scrollIntoView({block:'start'});} 'ok'" % sel})
        time.sleep(0.6)
        expr = """(() => {
          const a = document.querySelector(%r);
          if (!a) return null;
          const r = a.getBoundingClientRect();
          let bottom = r.bottom, left = r.left, right = r.right;
          %s
          return {x: left, y: r.top, w: right - left, h: bottom - r.top};
        })()""" % (sel, ("const e=document.querySelector(%r); if(e){const b=e.getBoundingClientRect(); bottom=Math.max(bottom,b.bottom); left=Math.min(left,b.left); right=Math.max(right,b.right);}" % end_sel) if end_sel else "")
        res = cmd("Runtime.evaluate", {"expression": expr, "returnByValue": True})
        box = res.get("result", {}).get("value")
        if not box or box["h"] < 5:
            print("selector not found:", sel); sys.exit(1)
        cmd("Emulation.setDeviceMetricsOverride",
            {"width": 1200, "height": int(box["h"]) + 60, "deviceScaleFactor": 2, "mobile": False})
        time.sleep(0.8)
        hide_js = """var a=document.querySelector(%r);
          var b=%s;
          if(a){
            var k=new Set(); var e=a; while(e){k.add(e); e=e.parentElement;}
            if(b){var f=b; while(f){k.add(f); f=f.parentElement;}}
            document.querySelectorAll('body *').forEach(function(n){
              var inKeep=k.has(n)||(b?false:a.contains(n));
              var after=b && (b.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) && !b.contains(n) && !n.contains(b);
              if(!inKeep && after){ n.style.display='none'; }
              else if(!inKeep && !b){ n.style.display='none'; }
            });
            var hs=%r; if(hs){var st=document.createElement('style'); st.textContent=hs+'{display:none !important}'; document.head.appendChild(st);}
            window.scrollTo(0,0);
          } 'ok'""" % (sel, ("document.querySelector(%r)" % end_sel) if end_sel else "null", hide_sel or ".none-none")
        cmd("Runtime.evaluate", {"expression": hide_js})
        time.sleep(0.6)
        res = cmd("Runtime.evaluate", {"expression": expr, "returnByValue": True})
        box = res.get("result", {}).get("value")
        print('box', box)
        cap = cmd("Page.captureScreenshot", {"format": "jpeg", "quality": 88})
        raw = base64.b64decode(cap["data"])
        open(out + ".raw.jpg", "wb").write(raw)
        from PIL import Image
        im = Image.open(out + ".raw.jpg").convert("RGB")
        sc = im.width / 1200.0
        x0 = max(0, int(box["x"] * sc)); y0 = max(0, int(box["y"] * sc))
        im = im.crop((x0, y0, min(im.width, x0 + int(box["w"] * sc)), min(im.height, y0 + int(box["h"] * sc))))
        if im.width != width:
            im = im.resize((width, max(1, int(im.height * width / im.width))), Image.LANCZOS)
        if square:
            canvas = Image.new("RGB", (width, width), (250, 248, 241))
            im = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
            h = min(im.height, width)
            canvas.paste(im.crop((0, 0, width, h)), (0, max(0, (width - h) // 2)))
            im = canvas
        elif min_h and im.height < min_h:
            canvas = Image.new("RGB", (im.width, min_h), (250, 248, 241))
            canvas.paste(im, (0, (min_h - im.height) // 2))
            im = canvas
        im.save(out, quality=88, optimize=True)
        print("saved", out, im.size)
    finally:
        chrome.terminate()


if __name__ == "__main__":
    main()
