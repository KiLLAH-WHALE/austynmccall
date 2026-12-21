#!/usr/bin/env python3
"""Tiny dev server that mimics Netlify's pretty URLs for local development.

Usage: python3 dev-server.py [port]   (default port: 8000)

Serves the site directory. Requests for extensionless paths that match an
.html file (e.g. /zines) are served as that file, like Netlify does in
production. Plain `python3 -m http.server` cannot do this and 404s.
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT = os.path.dirname(os.path.abspath(__file__))


class PrettyURLHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        path = self.translate_path(self.path)
        # Netlify pretty URLs: /zines -> zines.html when no real file matches.
        if not os.path.splitext(path)[1] and not os.path.exists(path):
            if os.path.exists(path + ".html"):
                self.path = self.path + ".html"
        return super().send_head()


if __name__ == "__main__":
    with http.server.ThreadingHTTPServer(
        ("127.0.0.1", PORT), PrettyURLHandler
    ) as httpd:
        print(f"Serving {ROOT} at http://127.0.0.1:{PORT} (pretty URLs enabled)")
        httpd.serve_forever()