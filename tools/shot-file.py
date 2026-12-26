#!/usr/bin/env python3
"""Render a local HTML file to an image at an exact pixel size (headless Chrome).

  python3 tools/shot-file.py page.html out.jpg 1080 1350
"""
import base64, json, subprocess, sys, time, urllib.request
import websocket


def main():
    path, out, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    prof = "/tmp/cdp-f-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(
        ["google-chrome", "--headless=new", "--remote-debugging-port=10194",
         "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
         "--window-size=%d,%d" % (w, h), "about:blank"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10194/json/list"))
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
        cmd("Emulation.setDeviceMetricsOverride",
            {"width": w, "height": h, "deviceScaleFactor": 1, "mobile": False})
        cmd("Page.navigate", {"url": "file://" + path})
        time.sleep(2.5)
        res = cmd("Page.captureScreenshot",
                  {"format": "jpeg", "quality": 92, "clip": {"x": 0, "y": 0, "width": w, "height": h, "scale": 1}})
        open(out, "wb").write(base64.b64decode(res["data"]))
        print("saved", out)
    finally:
        chrome.terminate()


if __name__ == "__main__":
    main()
