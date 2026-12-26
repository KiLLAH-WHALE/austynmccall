#!/usr/bin/env python3
"""Repo guardrails for the austynmccall site.

Checks, in order:
1. JS syntax (node --check on every js file)
2. CSS brace balance
3. Local assets referenced by html/css actually exist
4. Asset version queries (?v=N) consistent across pages per asset
5. Structure: corner nav on every page, no references to deleted files

Exit 0 and print a summary when clean; exit 1 listing every failure.
Run via tools/check.py directly, the pre-commit hook, or CI.
"""
import glob
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
failures = []


def fail(msg):
    failures.append(msg)


# 1. JS syntax
node = "node"
if subprocess.run(["node", "--version"], capture_output=True).returncode != 0:
    node = os.path.expanduser("~/.local/bin/node")
js_files = sorted(glob.glob(os.path.join(ROOT, "js", "*.js")))
for js in js_files:
    r = subprocess.run([node, "--check", js], capture_output=True, text=True)
    if r.returncode != 0:
        tail = r.stderr.strip().splitlines()[-1] if r.stderr.strip() else "unknown error"
        fail(f"js syntax {os.path.basename(js)}: {tail}")

# 2. CSS brace balance
for css in sorted(glob.glob(os.path.join(ROOT, "css", "*.css"))):
    t = open(css, encoding="utf-8").read()
    if t.count("{") != t.count("}"):
        fail(f"css braces unbalanced {os.path.basename(css)}: "
             f"{t.count('{')} open vs {t.count('}')} close")

# 3. referenced local assets exist (comments stripped; extensionless
#    hrefs are page links, not assets, so only dotted refs are checked)
html_files = sorted(glob.glob(os.path.join(ROOT, "*.html")))
for html in html_files:
    t = re.sub(r"<!--.*?-->", "", open(html, encoding="utf-8").read(), flags=re.S)
    for ref in re.findall(r'(?:src|href)="([^"#?]+)"', t):
        if ref.startswith(("http", "mailto:", "data:")):
            continue
        if "." not in ref.rsplit("/", 1)[-1]:
            continue  # extensionless page link (e.g. zines/p/<slug>)
        if not os.path.exists(os.path.join(ROOT, ref)):
            fail(f"{os.path.basename(html)}: missing asset {ref}")
for css in sorted(glob.glob(os.path.join(ROOT, "css", "*.css"))):
    t = open(css, encoding="utf-8").read()
    for ref in re.findall(r"url\(([^'\")]+)\)", t):
        ref = ref.strip("'\"")
        if ref.startswith(("http", "data:")):
            continue
        resolved = os.path.normpath(os.path.join(ROOT, "css", ref))
        if not os.path.exists(resolved):
            fail(f"{os.path.basename(css)}: missing asset {ref}")

# 4. version consistency per asset
ASSETS = ("css/styles.css", "js/main.js", "js/booking.js", "js/film-images.js",
          "js/film-gallery.js", "js/hero-carousel.js")
for asset in ASSETS:
    vers = set()
    for html in html_files:
        t = open(html, encoding="utf-8").read()
        for m in re.finditer(re.escape(asset) + r"\?v=(\d+)", t):
            vers.add(m.group(1))
    if len(vers) > 1:
        fail(f"{asset}: version queries disagree across pages: {sorted(vers)}")

# 5. structure
for html in html_files:
    t = open(html, encoding="utf-8").read()
    base = os.path.basename(html)
    if 'class="corner-nav"' not in t:
        fail(f"{base}: missing corner nav")
    if "booking.html" in t:
        fail(f"{base}: references deleted booking.html")

if failures:
    print("CHECK FAILED:")
    for f in failures:
        print("  -", f)
    sys.exit(1)
print(f"check passed: {len(html_files)} pages, {len(js_files)} js files")