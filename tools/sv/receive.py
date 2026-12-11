"""Tiny local receiver for the Street View checker (port 8767; 8766 is often taken by a second preview server): GET /results returns results.json, POST /results merges
a {key: result} JSON body into it, GET /spots and /candidates serve the inputs. Files live in tools/sv/ (us) or
tools/<country>/sv/. Usage: python tools/sv/receive.py [country]  (tools/sv/check.js uses the same port)
"""
import http.server, json, pathlib, sys, threading

CODE = sys.argv[1] if len(sys.argv) > 1 else "us"
HERE = pathlib.Path(__file__).resolve().parent if CODE == "us" else pathlib.Path(__file__).resolve().parents[1] / CODE / "sv"
PATH = HERE / "results.json"
LOCK = threading.Lock()


class H(http.server.BaseHTTPRequestHandler):
    def _send(self, code, body):
        data = json.dumps(body, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        f = HERE / (self.path.strip("/") + ".json")
        if f.name not in ("results.json", "spots.json", "candidates.json"):
            return self._send(404, {})
        with LOCK:
            self._send(200, json.loads(f.read_text(encoding="utf-8")) if f.exists() else {})

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        with LOCK:
            cur = json.loads(PATH.read_text(encoding="utf-8")) if PATH.exists() else {}
            cur.update(body)
            PATH.write_text(json.dumps(cur, ensure_ascii=False, indent=1), encoding="utf-8")
        self._send(200, {"n": len(cur)})

    def log_message(self, *a):
        pass


http.server.ThreadingHTTPServer(("127.0.0.1", 8767), H).serve_forever()
