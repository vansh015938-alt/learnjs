"""
Local development server for the Expense Tracker.

Why this is needed:
Browsers block ES module imports (`<script type="module">`) when opening
index.html directly from disk (`file://`) due to CORS security rules.
Serving the folder over HTTP (`http://localhost:8000`) lets ES modules work.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path

HOST = "127.0.0.1"
PORT = 8000


class DevRequestHandler(SimpleHTTPRequestHandler):
    # Ensure .js and .mjs always get a standard JS MIME type across all OS setups
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
    }

    def end_headers(self):
        # Prevent stale caching so edits to app.js/storage.js show up on refresh
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    directory = Path(__file__).resolve().parent
    handler = partial(DevRequestHandler, directory=str(directory))
    server = ThreadingHTTPServer((HOST, PORT), handler)
    print(f"Serving {directory} at http://localhost:{PORT}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
