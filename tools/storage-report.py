#!/usr/bin/env python3
"""Report how much of the Cloudflare Pages allowance the site uses.

Counts what a deploy actually uploads: every file in the repo except .git.
Limits that matter for Pages: 20,000 files per site, 25 MiB per file.
Run after each publish batch; the numbers are appended to tools/storage-log.md.
"""
import collections, datetime, os, sys

FILE_LIMIT = 20000
FILE_BYTES_LIMIT = 25 * 1024 * 1024

def measure(root="."):
    total = files = 0
    by = collections.Counter(); cnt = collections.Counter(); biggest = (0, "")
    for base, dirs, fs in os.walk(root):
        dirs[:] = [d for d in dirs if d not in (".git", "node_modules")]
        for f in fs:
            p = os.path.join(base, f)
            try: sz = os.path.getsize(p)
            except OSError: continue
            total += sz; files += 1
            ext = os.path.splitext(f)[1].lower() or "(none)"
            by[ext] += sz; cnt[ext] += 1
            if sz > biggest[0]: biggest = (sz, p)
    return files, total, by, cnt, biggest

def main(log=True):
    files, total, by, cnt, biggest = measure()
    pct = files / FILE_LIMIT * 100
    print("files %d / %d (%.1f%%)" % (files, FILE_LIMIT, pct))
    print("total %.1f MB | largest file %.2f MB (limit %.0f MB)" % (total / 1048576, biggest[0] / 1048576, FILE_BYTES_LIMIT / 1048576))
    print("files left before the limit: %d" % (FILE_LIMIT - files))
    for ext, sz in by.most_common(5):
        print("  %-6s %7.1f MB  %5d files" % (ext, sz / 1048576, cnt[ext]))
    if pct >= 75:
        print("WARNING: %.1f%% of the file allowance is used — tell main before publishing again" % pct)
    if log:
        line = "| %s | %d | %.1f%% | %.1f MB | %.2f MB |\n" % (
            datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), files, pct, total / 1048576, biggest[0] / 1048576)
        path = os.path.join("tools", "storage-log.md")
        if not os.path.exists(path):
            open(path, "w", encoding="utf-8").write(
                "# Cloudflare Pages space, after each publish\n\n| when | files | of 20,000 | total | largest file |\n|---|---|---|---|---|\n")
        open(path, "a", encoding="utf-8").write(line)
    return 0

if __name__ == "__main__":
    sys.exit(main("--no-log" not in sys.argv))
