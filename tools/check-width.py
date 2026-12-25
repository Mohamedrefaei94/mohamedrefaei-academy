#!/usr/bin/env python3
"""Report horizontal overflow on a live page at phone widths.

  python3 tools/check-width.py https://mohamedrefaei.com/islamic/sira/lesson-03/ 390 320
"""
import json, subprocess, sys, time, urllib.request
import websocket

def run(url, widths):
    prof = "/tmp/cdp-w-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(["google-chrome", "--headless=new", "--remote-debugging-port=10191",
                               "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu",
                               "--hide-scrollbars", "about:blank"],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10191/json/list"))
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
        for w in widths:
            cmd("Emulation.setDeviceMetricsOverride",
                {"width": w, "height": 844, "deviceScaleFactor": 2, "mobile": True})
            cmd("Page.navigate", {"url": url + ("&" if "?" in url else "?") + "cb=%d" % int(time.time() * 1000)})
            time.sleep(5)
            out = ev("""(function(){
              var iw=window.innerWidth, sw=document.documentElement.scrollWidth;
              var bad=[];
              document.querySelectorAll('body *').forEach(function(e){
                var r=e.getBoundingClientRect();
                if(r.width>0 && (r.right>iw+1 || r.left<-1)){
                  bad.push(e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:'')+
                    ' ['+Math.round(r.left)+'..'+Math.round(r.right)+'] w='+Math.round(r.width));
                }
              });
              return {innerWidth:iw, scrollWidth:sw, overflow:sw-iw, offenders:bad.slice(0,12)};
            })()""")
            print(json.dumps({"width": w, **out}, ensure_ascii=False))
    finally:
        chrome.kill()

if __name__ == "__main__":
    run(sys.argv[1], [int(x) for x in sys.argv[2:]] or [390, 320])
