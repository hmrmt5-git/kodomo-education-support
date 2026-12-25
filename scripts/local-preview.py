#!/usr/bin/env python3
"""Local-only preview of the actual Ver.10.6 site with floating chat.
Run from the repository root: py scripts/local-preview.py
Open http://127.0.0.1:8765/kodomo-education-support/
This never changes GitHub Pages or contacts an external API.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import os
import sys

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
REVIEW = ROOT / "review"
PREFIX = "/kodomo-education-support/"
PORT = int(os.environ.get("KOK_PREVIEW_PORT", "8765"))

class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DOCS), **kwargs)

    def do_GET(self):
        """Inject provisional answers into real HTML only on this loopback test server."""
        pathname = unquote(urlsplit(self.path).path)
        if pathname.startswith(PREFIX) and (pathname.endswith("/") or pathname.endswith(".html")):
            file_path = Path(self.translate_path(self.path))
            if file_path.is_dir():
                file_path = file_path / "index.html"
            if file_path.is_file() and file_path.suffix == ".html":
                html = file_path.read_text(encoding="utf-8")
                if pathname != PREFIX + "chat-preview.html":
                    inject = ('<script src="/review/qa-pilot-500.js"></script>'
                              '<script>window.KOK_ENABLE_LOCAL_PILOT=true;</script>')
                    if "</head>" not in html:
                        self.send_error(500, "Cannot locate HTML head for preview")
                        return
                    html = html.replace("</head>", inject + "</head>", 1)
                data = html.encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(data)
                return
        super().do_GET()

    def translate_path(self, path):
        pathname = unquote(urlsplit(path).path)
        if pathname == "/review/qa-pilot-500.js":
            return str(REVIEW / "qa-pilot-500.js")
        if not pathname.startswith(PREFIX):
            return str(DOCS / "__not_found__")
        rel = pathname[len(PREFIX):]
        if rel == "review/qa-pilot-500.js":
            return str(REVIEW / "qa-pilot-500.js")
        parts = Path(rel).parts
        if ".." in parts or "\x00" in rel:
            return str(DOCS / "__blocked__")
        target = (DOCS / rel).resolve()
        if not target.is_relative_to(DOCS.resolve()):
            return str(DOCS / "__blocked__")
        return str(target)

if __name__ == "__main__":
    if sys.version_info < (3, 9):
        sys.exit("Python 3.9以上が必要です。")
    try:
        with ThreadingHTTPServer(("127.0.0.1", PORT), PreviewHandler) as server:
            print(f"Ver.10.6 ローカル試験サイト（500件の暫定回答付き）： http://127.0.0.1:{PORT}{PREFIX}")
            print(f"500件暫定回答の試験ページ： http://127.0.0.1:{PORT}{PREFIX}chat-preview.html")
            print("暫定回答は専門家監修前です。終了は Ctrl+C。本番サイトには影響しません。")
            server.serve_forever()
    except OSError as err:
        sys.exit(f"起動できません：{err}。ポートを変更するには KOK_PREVIEW_PORT を設定してください。")
