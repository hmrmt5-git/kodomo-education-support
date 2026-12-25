"""Smoke test the Windows-compatible, localhost-only full-site preview server."""
import importlib.util
from pathlib import Path
from threading import Thread
from urllib.request import urlopen
from http.server import ThreadingHTTPServer
root=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location("local_preview",root/"scripts"/"local-preview.py")
mod=importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
server=ThreadingHTTPServer(("127.0.0.1",0),mod.PreviewHandler)
thread=Thread(target=server.serve_forever,daemon=True);thread.start()
prefix="http://127.0.0.1:"+str(server.server_address[1])
try:
    for path,needle in [
        ("/kodomo-education-support/","子ども教育支援センター"),
        ("/kodomo-education-support/booking/","booking-calendar"),
        ("/kodomo-education-support/ai-guide/","nav-log"),
        ("/kodomo-education-support/chat-preview.html","ここからナビ"),
        ("/review/qa-pilot-500.js","window.KOK_QA_PILOT"),
        ("/kodomo-education-support/assets/chat-widget.js","kok-panel"),
    ]:
        with urlopen(prefix+path,timeout=4) as r:
            body=r.read().decode("utf-8")
            assert r.status==200 and needle in body, (path,r.status)
    print("PASS local preview serves 6 expected real-site/demo assets")
finally:
    server.shutdown()
    server.server_close()
