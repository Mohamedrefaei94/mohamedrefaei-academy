#!/usr/bin/env python3
"""Capture many local HTML pages in one headless Chrome session.

  python3 tools/batch-shots.py jobs.json

jobs.json: [{"html": path, "out": path, "w": 1080, "h": 1080}, ...]
"""
import base64, json, subprocess, sys, time, urllib.request
import websocket


def main():
    jobs = json.load(open(sys.argv[1]))
    prof = "/tmp/cdp-b-%d" % int(time.time() * 1000)
    chrome = subprocess.Popen(
        ["google-chrome", "--headless=new", "--remote-debugging-port=10195",
         "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
         "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(80):
            try:
                d = json.load(urllib.request.urlopen("http://127.0.0.1:10195/json/list"))
                pages = [x for x in d if x["type"] == "page"]
                if pages:
                    ws_url = pages[0]["webSocketDebuggerUrl"]
                    break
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
        for j in jobs:
            cmd("Emulation.setDeviceMetricsOverride",
                {"width": j["w"], "height": j["h"], "deviceScaleFactor": 1, "mobile": False})
            cmd("Page.navigate", {"url": "file://" + j["html"]})
            time.sleep(0.9)
            res = cmd("Page.captureScreenshot",
                      {"format": "jpeg", "quality": 84,
                       "clip": {"x": 0, "y": 0, "width": j["w"], "height": j["h"], "scale": 1}})
            open(j["out"], "wb").write(base64.b64decode(res["data"]))
            print("saved", j["out"])
    finally:
        chrome.terminate()


if __name__ == "__main__":
    main()
