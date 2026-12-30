#!/bin/zsh
set -e
cd "$(dirname "$0")/site"
exec python3 - <<'PY'
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import errno
import http.client
import subprocess
import webbrowser

host = '127.0.0.1'
port = 8464

def launch(port):
    url = f'http://{host}:{port}/'
    print('CTRL//R · 失控键  ·  完整展厅', url, flush=True)
    if subprocess.call(['open', '-a', 'Google Chrome', url]) != 0:
        webbrowser.open(url)

def already_running():
    # Reuse a preview only if this project's entry page matches.
    connection = http.client.HTTPConnection(host, port, timeout=1)
    try:
        page = Path('index.html').read_bytes()
        connection.request('GET', '/index.html')
        response = connection.getresponse()
        return response.status == 200 and response.read(len(page)+1) == page
    except (OSError, http.client.HTTPException):
        return False
    finally:
        connection.close()

class Garage(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mjs':'text/javascript'}
    def log_message(self, fmt, *args):
        pass

try:
    server = ThreadingHTTPServer((host, port), Garage)
except OSError as error:
    if error.errno != errno.EADDRINUSE:
        raise
    if already_running():
        launch(port)
        raise SystemExit
    server = ThreadingHTTPServer((host, 0), Garage)

with server:
    launch(server.server_port)
    print('请保留这个窗口。退出游戏后可按 Control+C 停止本地服务。', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
