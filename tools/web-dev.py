"""Runs the web version on this computer, with the real voice function. Used by `npm run web`."""
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "web"
sys.path.insert(0, str(ROOT / "api"))
from speak import handler as voice  # noqa: E402

os.environ.setdefault("PILOT_CODE", "pilot-test")
PORT = int(os.environ.get("PORT", 4700))


class Handler(voice, SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".mjs": "text/javascript", ".js": "text/javascript"}

    def __init__(self, *args, **kwargs):
        SimpleHTTPRequestHandler.__init__(self, *args, directory=str(ROOT / "public"), **kwargs)

    def do_POST(self):
        return voice.do_POST(self) if self.path == "/api/speak" else self.send_error(404)

    def log_message(self, *args):
        pass


print(f"Open http://localhost:{PORT}  (pilot code: {os.environ['PILOT_CODE']})", flush=True)
ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
