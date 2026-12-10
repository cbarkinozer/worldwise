"""Tiny local receiver for the Street View checker: GET /results returns tools/sv/results.json,
POST /results merges a {key: result} JSON body into it. Usage: python tools/sv/receive.py  (port 8766)
"""
import http.server, json, pathlib, threading

PATH = pathlib.Path(__file__).resolve().parent / "results.json"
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
        with LOCK:
            self._send(200, json.loads(PATH.read_text(encoding="utf-8")) if PATH.exists() else {})

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        with LOCK:
            cur = json.loads(PATH.read_text(encoding="utf-8")) if PATH.exists() else {}
            cur.update(body)
            PATH.write_text(json.dumps(cur, ensure_ascii=False, indent=1), encoding="utf-8")
        self._send(200, {"n": len(cur)})

    def log_message(self, *a):
        pass


http.server.ThreadingHTTPServer(("127.0.0.1", 8766), H).serve_forever()
