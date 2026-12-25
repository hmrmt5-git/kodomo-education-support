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
            print(f"Ver.10.6 ローカル試験サイト： http://127.0.0.1:{PORT}{PREFIX}")
            print(f"500件暫定回答の試験ページ： http://127.0.0.1:{PORT}{PREFIX}chat-preview.html")
            print("終了するには Ctrl+C を押してください。本番サイトには影響しません。")
            server.serve_forever()
    except OSError as err:
        sys.exit(f"起動できません：{err}。ポートを変更するには KOK_PREVIEW_PORT を設定してください。")
