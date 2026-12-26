#!/usr/bin/env python3
"""Screenshot a live page scrolled to a given element (phone width).

  python3 tools/shot-el.py URL OUT.png 390 "ul.vocab"
"""
import base64
import json
import subprocess
import sys
import time
import urllib.request

import websocket


def main():
    url, out = sys.argv[1], sys.argv[2]
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 390
    sel = sys.argv[4] if len(sys.argv) > 4 else "ul.vocab"
    prof = "/tmp/cdp-e-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(
        ["google-chrome", "--headless=new", "--remote-debugging-port=10193",
         "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
         "about:blank"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10193/json/list"))
                pages = [x for x in d if x["type"] == "page"]
                if pages:
                    ws_url = pages[0]["webSocketDebuggerUrl"]
                    break
            except Exception:
                pass
            time.sleep(0.3)
        ws = websocket.create_connection(ws_url, timeout=60)
        mid = [0]

        def cmd(m, p=None):
            mid[0] += 1
            ws.send(json.dumps({"id": mid[0], "method": m, "params": p or {}}))
            while True:
                r = json.loads(ws.recv())
                if r.get("id") == mid[0]:
                    return r.get("result", {})

        cmd("Page.enable")
        cmd("Runtime.enable")
        cmd("Emulation.setDeviceMetricsOverride",
            {"width": width, "height": 900, "deviceScaleFactor": 2, "mobile": True})
        cmd("Page.navigate", {"url": url + ("&" if "?" in url else "?") + "cb=%d" % int(time.time() * 1000)})
        time.sleep(5)
        click_sel = sys.argv[5] if len(sys.argv) > 5 else '.burger, #burger, .menu-btn, .nav-toggle'
        cmd("Runtime.evaluate", {"expression":
            "var b=document.querySelector(%r); if(b){b.click();} 'ok'" % click_sel})
        time.sleep(1)
        cmd("Runtime.evaluate", {"expression":
            "var e=document.querySelector(%r); if(e){var r=e.getBoundingClientRect();"
            "window.scrollBy(0, r.top - 40);} 'ok'" % sel})
        time.sleep(2)
        res = cmd("Page.captureScreenshot", {"format": "png"})
        open(out, "wb").write(base64.b64decode(res["data"]))
        print("saved", out)
    finally:
        chrome.terminate()


if __name__ == "__main__":
    main()
