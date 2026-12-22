"""Every page and file the browser asks for is served, and nothing private is.
Needs no database or keys: only static routes are requested."""
import os
import re
import sys
import threading
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "api"))
import main  # noqa: E402
import paths  # noqa: E402


class Routes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._init = main._ensure_initialized
        main._ensure_initialized = lambda: None
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), main.handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        main._ensure_initialized = cls._init

    def get(self, path):
        url = f"http://127.0.0.1:{self.server.server_port}{path}"
        try:
            with urllib.request.urlopen(url, timeout=10) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, b""

    def test_pages_and_everything_they_link(self):
        for page in ("/icongen.html", "/generate.html"):
            status, body = self.get(page)
            self.assertEqual(status, 200, page)
            links = set(re.findall(r'(?:src|href)="(/(?:icongen|Skills)/[^"]+)"', body.decode()))
            self.assertTrue(links, f"no local files found in {page}")
            for link in links:
                with self.subTest(page=page, link=link):
                    self.assertEqual(self.get(link)[0], 200)

    def test_data_files(self):
        for url, file in paths.DATA_FILES.items():
            with self.subTest(url=url), open(file, "rb") as f:
                self.assertEqual(self.get(url), (200, f.read()))

    def test_vehicle_reference_image_loads(self):
        self.assertTrue(main.get_vehicle_reference_image())

    def test_private_files_are_not_served(self):
        for url in ("/.env", "/icongen/../../.env", "/Skills/../.env", "/web/generate.html"):
            with self.subTest(url=url):
                self.assertNotEqual(self.get(url)[0], 200)


if __name__ == "__main__":
    unittest.main()
