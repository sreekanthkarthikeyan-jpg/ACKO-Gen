"""Making icons: through the real routes and a real Postgres, with a pretend image service.
Skipped when the local database isn't running (npm start)."""
import base64
import io
import json
import os
import threading
import time
import unittest
import urllib.error
import urllib.request
from unittest import mock

from PIL import Image

from icongen_base import DESIGNER, FORM, NOBODY, OTHER, REVIEWER, STORE, IconGenCase  # first: it finds the app
import icongen_generate as generate
import main

CAR, HOUSE = {"key": "Canonical_Car_hatchback", "name": "Car"}, {"key": "Canonical_House_Home", "name": "House"}


def picture(fmt="PNG"):
    out = io.BytesIO()
    Image.new("RGB", (8, 8), "purple").save(out, fmt)
    return out.getvalue()


class Generate(IconGenCase):
    def setUp(self):
        super().setUp()
        generate.init_db()
        self.sql("TRUNCATE icongen_request CASCADE")
        self.drawn = []
        for patch in (mock.patch.object(generate, "_draw", self.draw), mock.patch.object(generate, "_fetch", lambda url: url.encode()),
                      mock.patch.dict(os.environ, {"OPENAI_API_KEY": "test", "DAILY_GENERATION_LIMIT": "100"})):
            patch.start()
            self.addCleanup(patch.stop)
        self.hold = None

    def draw(self, key, prompt, images):
        self.drawn.append((prompt, images))
        if self.hold:
            self.hold.wait(10)
        if "broken" in prompt:
            raise generate.DrawError("The image service had a problem. Try again.")
        return picture()

    def ask(self, email=DESIGNER, views=2, refs=(CAR, HOUSE), prompt="car and house", **extra):
        order = list(range(len(refs)))
        body = {"prompt": prompt, "refs": list(refs), "settings": {"count": views},
                "views": [{"label": f"v{i}", "prompt": f"full  {i}\n", "images": order[::-1] if i else order} for i in range(views)], **extra}
        return self.call(email, "/api/icongen/requests", body)

    def asked(self, **kw):
        status, body = self.ask(**kw)
        self.assertEqual(status, 200, body)
        return body["id"]

    def step(self, rid, tail, email=DESIGNER, **body):
        return self.call(email, f"/api/icongen/requests/{rid}/{tail}", body)

    def states(self, rid):
        return [v["state"] for v in self.call(DESIGNER, f"/api/icongen/requests/{rid}")[1]["views"]]

    def test_two_views_become_drafts(self):
        rid = self.asked()
        self.assertEqual(self.states(rid), ["queued", "queued"])
        self.assertEqual(self.drawn, [])
        self.step(rid, "views/1/run")
        self.assertEqual(self.states(rid), ["done", "queued"])
        self.step(rid, "views/2/run")
        views = self.call(DESIGNER, f"/api/icongen/requests/{rid}")[1]["views"]
        self.assertTrue(all(v["image"].startswith(STORE) for v in views))
        mine = self.mine().values()
        self.assertEqual({m["imageId"] for m in mine}, {v["imageId"] for v in views})
        self.assertEqual({m["status"] for m in mine}, {"draft"})
        # Each view gets both references, in its own order, and the browser's prompt untouched.
        self.assertEqual([p for p, _ in self.drawn], ["full  0\n", "full  1\n"])
        self.assertIn(b"Car_hatchback", self.drawn[0][1][0])
        self.assertIn(b"House", self.drawn[1][1][0])

    def test_running_twice_makes_one_image(self):
        rid, self.hold = self.asked(views=1), threading.Event()
        first = threading.Thread(target=self.step, args=(rid, "views/1/run"))
        first.start()
        while not self.drawn:
            time.sleep(0.01)
        self.assertEqual(self.step(rid, "views/1/run")[1]["views"][0]["state"], "generating")
        self.hold.set()
        first.join()
        self.assertEqual((len(self.drawn), self.states(rid)), (1, ["done"]))

    def test_finishes_after_the_browser_leaves(self):
        import http.client
        rid, self.hold = self.asked(views=1), threading.Event()
        conn = http.client.HTTPConnection("127.0.0.1", self.server.server_port)
        conn.request("POST", f"/api/icongen/requests/{rid}/views/1/run", "{}", {"x-session-token": main.make_session(DESIGNER)})
        while not self.drawn:
            time.sleep(0.01)
        conn.close()
        self.hold.set()
        for _ in range(200):
            if self.states(rid) == ["done"]:
                break
            time.sleep(0.02)
        self.assertEqual(self.states(rid), ["done"])
        self.assertEqual(len(self.mine()), 1)

    def test_one_fails_and_is_retried(self):
        rid = self.asked()
        self.sql("UPDATE icongen_view SET full_prompt = 'broken' WHERE n = 2")
        self.step(rid, "views/1/run")
        view = self.step(rid, "views/2/run")[1]["views"][1]
        self.assertEqual((view["state"], bool(view["error"])), ("failed", True))
        self.sql("UPDATE icongen_view SET full_prompt = 'fine' WHERE n = 2")
        self.assertEqual(self.step(rid, "views/2/retry")[1]["views"][1]["state"], "queued")
        self.step(rid, "views/2/run")
        self.assertEqual(self.states(rid), ["done", "done"])
        # Retrying a finished view changes nothing.
        self.step(rid, "views/1/retry")
        self.assertEqual(self.states(rid), ["done", "done"])

    def test_cancelled_image_is_thrown_away(self):
        rid, self.hold = self.asked(views=1), threading.Event()
        going = threading.Thread(target=self.step, args=(rid, "views/1/run"))
        going.start()
        while not self.drawn:
            time.sleep(0.01)
        self.step(rid, "cancel")
        self.hold.set()
        going.join()
        self.assertEqual((self.states(rid), self.mine()), (["cancelled"], {}))
        self.assertTrue(self.storage.delete_object.called)

    def test_cut_off_view_can_be_retried(self):
        rid = self.asked(views=1)
        self.sql("UPDATE icongen_view SET state = 'generating', started_at = 0")
        self.assertEqual(self.states(rid), ["failed"])
        self.assertEqual(self.step(rid, "views/1/retry")[1]["views"][0]["state"], "queued")

    def test_refine_adds_a_view(self):
        rid = self.asked()
        self.refused(self.step(rid, "refine", view=1, change="fewer windows", prompt="p"), 400)
        self.step(rid, "views/1/run")
        self.refused(self.step(rid, "refine", view=1, change=" ", prompt="p"), 400, field="change")
        views = self.step(rid, "refine", view=1, change="fewer windows", prompt="rework")[1]["views"]
        self.assertEqual((views[2]["state"], views[2]["basedOn"]), ("queued", 1))
        self.step(rid, "views/3/run")
        self.assertEqual(self.states(rid), ["done", "queued", "done"])
        self.assertEqual(self.drawn[-1][0], "rework")
        row = self.sql("SELECT prompt, variant_of FROM history WHERE full_prompt = 'rework'")[0]
        self.assertEqual((row["prompt"], row["variant_of"]), ("car and house — fewer windows", views[0]["imageId"]))

    def test_uploads(self):
        def upload(raw, kind="png"):
            return {"name": "photo", "data": f"data:image/{kind};base64," + base64.b64encode(raw).decode()}
        rid = self.asked(refs=[upload(picture("WEBP"), "webp")], views=1)
        self.step(rid, "views/1/run")
        self.assertEqual(self.drawn[0][1], [picture("WEBP")])
        for bad in (upload(b"not an image"), {"name": "x", "data": "https://example.com/a.png"}, upload(picture("GIF"))):
            self.refused(self.ask(refs=[bad]), 400)

    def test_refusals(self):
        self.refused(self.ask(prompt=" ", refs=[]), 400)
        self.refused(self.ask(refs=[CAR, HOUSE, CAR]), 400, field="refs")
        self.refused(self.ask(refs=[{"key": "http://169.254.169.254/", "name": "x"}]), 400, field="refs")
        self.refused(self.ask(refs=[{"key": "h:" + self.icon(OTHER), "name": "someone's draft"}]), 400, field="refs")
        self.refused(self.ask(prompt="x" * 301), 400)
        self.refused(self.ask(views=3), 400)
        self.refused(self.ask(email=None), 401)
        self.assertEqual(self.ask(email=NOBODY)[0], 403)

    def test_requests_are_private(self):
        rid = self.asked()
        self.refused(self.call(OTHER, f"/api/icongen/requests/{rid}"), 404)
        for tail in ("cancel", "views/1/run", "views/1/retry"):
            self.refused(self.step(rid, tail, email=OTHER), 404)
        self.assertEqual(self.drawn, [])
        self.assertIsNone(self.call(OTHER, "/api/icongen/requests/latest")[1]["request"])
        self.assertEqual(self.call(DESIGNER, "/api/icongen/requests/latest")[1]["request"]["id"], rid)

    def test_daily_limit_counts_images_being_made(self):
        with mock.patch.dict(os.environ, {"DAILY_GENERATION_LIMIT": "3"}):
            self.asked()
            self.refused(self.ask(), 429, used=2, limit=3)
            self.asked(views=1)
            self.refused(self.ask(views=1), 429)

    def test_old_requests_go(self):
        rid = self.asked()
        self.assertEqual(generate.delete_old(), 0)
        self.sql("UPDATE icongen_request SET created_at = 0")
        self.assertEqual(generate.delete_old(), 1)
        self.refused(self.call(DESIGNER, f"/api/icongen/requests/{rid}"), 404)
        self.assertEqual(self.sql("SELECT * FROM icongen_view"), [])

    def test_samples_never_run_with_a_key_or_on_vercel(self):
        on = {"ICONGEN_SAMPLE_IMAGES": "1", "OPENAI_API_KEY": "", "VERCEL": ""}
        for extra, expected in (({}, True), ({"OPENAI_API_KEY": "k"}, False), ({"VERCEL": "1"}, False), ({"ICONGEN_SAMPLE_IMAGES": ""}, False)):
            with mock.patch.dict(os.environ, {**on, **extra}):
                self.assertEqual(generate.samples(), expected)
                self.assertEqual(self.call(DESIGNER, "/api/icongen/me")[1]["samples"], expected)


    # ---------- My works, sending and fixing from Create ----------

    def finished(self, prompt="car and house", views=2):
        rid = self.asked(prompt=prompt, views=views)
        for n in range(1, views + 1):
            self.step(rid, f"views/{n}/run")
        return rid, self.views(rid)

    def views(self, rid, email=DESIGNER):
        return self.call(email, f"/api/icongen/requests/{rid}")[1]["views"]

    def works(self, email=DESIGNER):
        status, body = self.call(email, "/api/icongen/mine")
        self.assertEqual(status, 200, body)
        return body

    def test_my_works_says_where_each_icon_came_from(self):
        rid, _ = self.finished()
        broken = self.ask(prompt="lighthouse")[1]["id"]
        self.sql("UPDATE icongen_view SET full_prompt = 'broken' WHERE request_id = %s AND n = 1", (broken,))
        self.step(broken, "views/1/run")
        works = self.works()
        self.assertEqual({(i["requestId"], i["view"], i["views"], i["title"]) for i in works["items"]},
                         {(rid, 1, 2, "car and house"), (rid, 2, 2, "car and house")})
        self.assertEqual([(f["requestId"], f["view"], f["title"]) for f in works["failed"]], [(broken, 1, "lighthouse")])
        self.assertEqual(works["making"], [{"id": broken, "title": "lighthouse", "count": 1}])
        self.assertEqual(self.works(OTHER), {"items": [], "failed": [], "making": []})

    def test_reviewers_see_what_an_icon_was_made_from(self):
        _, views = self.finished()
        icon = views[0]["icon"]
        self.ok(self.act(DESIGNER, icon["id"], "submit", icon["version"], **FORM), "in_review")
        older, _ = self.sent()
        shown = {i["id"]: i for i in self.items(REVIEWER, "/api/icongen/queue")}
        self.assertEqual(len(shown[icon["id"]]["madeFrom"]), 2)
        self.assertEqual(shown[older]["madeFrom"], [])
        self.assertEqual(shown[icon["id"]]["prompt"], "car and house")

    def test_a_view_cut_off_shows_as_failed_in_my_works(self):
        rid = self.asked(views=1)
        self.sql("UPDATE icongen_view SET state = 'generating', started_at = 1 WHERE request_id = %s", (rid,))
        works = self.works()
        self.assertEqual((len(works["failed"]), works["making"]), (1, []))

    def test_fix_and_send_again_from_the_same_request(self):
        rid, views = self.finished()
        icon = views[0]["icon"]
        self.assertEqual((icon["status"], icon["version"]), ("draft", 0))
        version = self.ok(self.act(DESIGNER, icon["id"], "submit", 0, **FORM), "in_review")
        self.ok(self.act(REVIEWER, icon["id"], "decide", version, decision="changes", reason="Wrong object", note="Fewer windows"), "changes_needed")
        icon = self.views(rid)[0]["icon"]
        self.assertEqual((icon["status"], icon["note"], icon["name"]), ("changes_needed", "Fewer windows", FORM["name"]))
        # The other view is older than the note.
        self.refused(self.act(DESIGNER, icon["id"], "submit", icon["version"], imageId=views[1]["imageId"], **FORM), 400, field="imageId")
        time.sleep(0.005)
        self.step(rid, "refine", view=1, change="fewer windows", prompt="full")
        self.step(rid, "views/3/run")
        new = self.views(rid)[2]
        self.ok(self.act(DESIGNER, icon["id"], "submit", icon["version"], imageId=new["imageId"], **FORM), "in_review")
        self.assertEqual([v["icon"]["status"] for v in self.views(rid)], ["replaced", "draft", "in_review"])
        self.assertEqual(self.views(rid)[2]["icon"]["id"], icon["id"])
        self.assertEqual({i["view"]: i["status"] for i in self.works()["items"]}, {3: "in_review", 2: "draft"})

    def test_an_older_icon_opens_in_create(self):
        item, version = self.sent()
        self.sql("UPDATE history SET prompt = %s WHERE id = %s", ("a cabin bag — taller handle", item))
        self.ok(self.act(REVIEWER, item, "decide", version, decision="changes", reason="Bad edges", note="Smooth them"), "changes_needed")
        status, opened = self.call(DESIGNER, f"/api/icongen/items/{item}/open", {})
        self.assertEqual((status, opened["view"]), (200, 1))
        self.assertEqual(self.call(DESIGNER, f"/api/icongen/items/{item}/open", {})[1], opened)
        request = self.call(DESIGNER, f"/api/icongen/requests/{opened['id']}")[1]
        self.assertEqual((request["prompt"], request["views"][0]["icon"]["status"]), ("a cabin bag", "changes_needed"))
        time.sleep(0.005)
        self.step(opened["id"], "refine", view=1, change="smoother", prompt="full")
        self.step(opened["id"], "views/2/run")
        new = self.views(opened["id"])[1]["imageId"]
        self.ok(self.act(DESIGNER, item, "submit", version + 1, imageId=new, **FORM), "in_review")
        self.refused(self.call(OTHER, f"/api/icongen/items/{item}/open", {}), 404)

    def draft(self, email, image_id):
        url = f"http://127.0.0.1:{self.server.server_port}/api/icongen/drafts/{image_id}"
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"x-session-token": main.make_session(email)}), timeout=20) as r:
                return r.status, r.headers["Content-Type"], r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.headers["Content-Type"], e.read()

    def test_drafts_download_with_a_mark_and_only_for_their_maker(self):
        item = self.icon()
        clean = io.BytesIO()
        Image.new("RGBA", (1024, 800), (200, 200, 255, 255)).save(clean, "PNG")
        with mock.patch.object(generate, "_fetch", lambda url: clean.getvalue()):
            status, kind, body = self.draft(DESIGNER, item)
            self.assertEqual((status, kind), (200, "image/png"))
            with Image.open(io.BytesIO(body)) as file:
                self.assertEqual((file.size, file.format), ((500, 500), "PNG"))
                self.assertEqual(file.getpixel((5, 5))[3], 0)  # still see-through around the icon
                self.assertGreater(len(file.crop((100, 100, 400, 400)).getcolors(100_000)), 5)  # the mark
            self.assertEqual(self.draft(REVIEWER, item)[0], 200)
            self.assertEqual(self.draft(OTHER, item)[0], 404)
            self.assertEqual(self.draft(NOBODY, item)[0], 403)
            self.sql("UPDATE history SET approved = TRUE WHERE id = %s", (item,))
            self.assertEqual(self.draft(DESIGNER, item)[0], 409)
        self.assertEqual(self.draft(DESIGNER, "nothing")[0], 404)


class ImageService(unittest.TestCase):
    """What goes to the image service, and what its refusals turn into."""

    def test_references_go_as_files_in_order(self):
        sent = []

        def answer(request, timeout):
            sent.append(request)
            return io.BytesIO(json.dumps({"data": [{"b64_json": base64.b64encode(b"png").decode()}]}).encode())
        with mock.patch("urllib.request.urlopen", answer):
            self.assertEqual(generate._draw("k", "a car", [b"first", b"second"]), b"png")
            generate._draw("k", "a car", [])
        self.assertTrue(sent[0].full_url.endswith("/edits"))
        self.assertLess(sent[0].data.index(b"first"), sent[0].data.index(b"second"))
        self.assertIn(b'name="background"\r\n\r\ntransparent', sent[0].data)
        self.assertTrue(sent[1].full_url.endswith("/generations"))
        self.assertEqual({k: v for k, v in json.loads(sent[1].data).items() if k in ("n", "quality", "prompt")},
                         {"n": 1, "quality": "high", "prompt": "a car"})

    def test_failures_say_what_to_do(self):
        for code in (400, 401, 429, 500):
            error = urllib.error.HTTPError("u", code, "", {}, io.BytesIO(b"secret detail"))
            with mock.patch("urllib.request.urlopen", side_effect=error), self.assertRaises(generate.DrawError) as said:
                generate._draw("k", "p", [])
            self.assertNotIn("secret", str(said.exception))
        with mock.patch("urllib.request.urlopen", side_effect=TimeoutError()), self.assertRaises(generate.DrawError):
            generate._draw("k", "p", [])


if __name__ == "__main__":
    unittest.main()
