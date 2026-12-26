#!/usr/bin/env python3
"""Screenshot a live page at phone width.

  python3 tools/shot.py https://mohamedrefaei.com/islamic/sira/lesson-27/ /downloads/lesson27-390.png 390 [scroll]

Headless Chrome, 390 wide, captures the viewport (or the full page with `scroll`).
"""
import base64, json, subprocess, sys, time, urllib.request
import websocket


def shot(url, out, width=390, full=False):
    prof = "/tmp/cdp-s-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(["google-chrome", "--headless=new", "--remote-debugging-port=10192",
                               "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu",
                               "--hide-scrollbars", "about:blank"],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10192/json/list"))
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
            {"width": width, "height": 844, "deviceScaleFactor": 2, "mobile": True})
        cmd("Page.navigate", {"url": url + ("&" if "?" in url else "?") + "cb=%d" % int(time.time() * 1000)})
        time.sleep(5)
        params = {"format": "png"}
        if full:
            params["captureBeyondViewport"] = True
        r = cmd("Page.captureScreenshot", params)
        with open(out, "wb") as f:
            f.write(base64.b64decode(r["data"]))
        print("saved", out)
    finally:
        chrome.kill()


if __name__ == "__main__":
    shot(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 390,
         len(sys.argv) > 4 and sys.argv[4] == "scroll")
