#!/usr/bin/env python3
"""Tiny dev server that mimics Netlify's pretty URLs for local development.

Usage: python3 dev-server.py [port]   (default port: 8000)

Serves the site directory. Requests for extensionless paths that match an
.html file (e.g. /zines) are served as that file, like Netlify does in
production. Plain `python3 -m http.server` cannot do this and 404s.

POST requests are simulated: form submissions (e.g. from the booking page)
are printed to the console and answered with 200, so the full flow can be
tested locally without Netlify.
"""
import http.server
import os
import sys
from urllib.parse import parse_qs, urlparse

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT = os.path.dirname(os.path.abspath(__file__))


class PrettyURLHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        # Netlify pretty URLs: /zines -> zines.html when no real file matches.
        parsed = urlparse(self.path)
        path = self.translate_path(parsed.path)
        if not os.path.splitext(path)[1] and not os.path.exists(path):
            if os.path.exists(path + ".html"):
                self.path = parsed.path + ".html"
                if parsed.query:
                    self.path += "?" + parsed.query
        return super().send_head()

    def end_headers(self):
        # Never cache while developing: edits must show up immediately.
        # (Production caching is handled by netlify.toml.)
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_POST(self):
        # Simulate Netlify Forms: log the submission, always answer 200.
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length).decode("utf-8", "replace")
        fields = parse_qs(body)
        print(f"\n[dev] POST {self.path} - simulated form submission:", flush=True)
        for name, values in fields.items():
            print(f"[dev]   {name}: {values[0]!r}", flush=True)
        payload = b'{"ok": true}'
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    with http.server.ThreadingHTTPServer(
        ("127.0.0.1", PORT), PrettyURLHandler
    ) as httpd:
        print(f"Serving {ROOT} at http://127.0.0.1:{PORT} (pretty URLs enabled)", flush=True)
        print("POST returns a simulated success - submissions are printed here", flush=True)
        httpd.serve_forever()