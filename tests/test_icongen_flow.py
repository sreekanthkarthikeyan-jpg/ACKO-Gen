"""The approval flow, through the real routes and a real Postgres."""
import json
import threading
import unittest

from icongen_base import DESIGNER, OTHER, REVIEWER, SECOND, ADMIN, NOBODY, DETAILS, FORM, STORE, IconGenCase  # first: it finds the app
import blob_store
import history_store
import icongen_cleanup


class Flow(IconGenCase):
    def test_send_and_approve_with_corrected_details(self):
        item, v = self.sent()
        self.assertEqual(self.in_library(), [])
        self.ok(self.act(REVIEWER, item, "decide", v, decision="approve", **{**DETAILS, "name": "Suitcase"}), "approved")
        self.assertEqual(self.in_library(), [item])
        shown = self.items(OTHER, "/api/icongen/approved")[0]
        self.assertEqual((shown["name"], shown["category"], shown["words"]), ("Suitcase", "Travel", "cabin, bag"))
        self.assertNotIn("secret", json.dumps(shown))
        self.assertNotIn(DESIGNER, json.dumps(shown))
        self.assertEqual(self.mine()[item]["status"], "approved")
        # Today's page sees the same approval and name.
        row = history_store.get_history_row(item)
        self.assertEqual((row["approved"], row["approvedBy"], row["title"]), (True, REVIEWER, "Suitcase"))

    def test_changes_need_a_reason_a_note_and_then_a_new_image(self):
        item, v = self.sent()
        self.refused(self.act(REVIEWER, item, "decide", v, decision="changes", reason="Off style", note=" "), 400, field="note")
        self.refused(self.act(REVIEWER, item, "decide", v, decision="changes", reason="Ugly", note="x"), 400, field="reason")
        older = self.icon()
        v = self.ok(self.act(REVIEWER, item, "decide", v, decision="changes", reason="Off style", note="Fewer ridges"), "changes_needed")
        self.assertEqual(self.mine()[item]["note"], "Fewer ridges")
        self.assertNotIn("decidedBy", self.mine()[item])
        self.refused(self.act(DESIGNER, item, "submit", v, **FORM), 400, field="imageId")
        self.refused(self.act(DESIGNER, item, "submit", v, imageId=older, **FORM), 400, field="imageId")
        self.refused(self.act(DESIGNER, item, "submit", v, imageId=self.icon(OTHER), **FORM), 400, field="imageId")
        new = self.icon()
        v = self.ok(self.act(DESIGNER, item, "submit", v, imageId=new, **FORM), "in_review")
        mine = self.mine()
        self.assertEqual(set(mine), {item, older})  # the replaced image isn't listed as a draft
        self.assertEqual(mine[item]["imageId"], new)
        self.ok(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), "approved")
        self.assertEqual(self.in_library(), [new])

    def test_already_exists_needs_a_library_icon(self):
        item, v = self.sent()
        self.refused(self.act(REVIEWER, item, "decide", v, decision="exists"), 400, field="useInstead")
        for wrong in ("Nope", "h:" + item, "h:" + self.icon()):
            self.refused(self.act(REVIEWER, item, "decide", v, decision="exists", useInstead=wrong), 400, field="useInstead")
        self.ok(self.act(REVIEWER, item, "decide", v, decision="exists", useInstead="Canonical_Car_hatchback"), "already_exists")
        self.assertEqual(self.mine()[item]["useInstead"], "Canonical_Car_hatchback")

    def test_withdraw_only_before_a_decision(self):
        item, v = self.sent()
        self.refused(self.act(OTHER, item, "withdraw", v), 404)
        v = self.ok(self.act(DESIGNER, item, "withdraw", v), "draft")
        self.refused(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), 409, status="draft")
        v = self.ok(self.act(DESIGNER, item, "submit", v, **FORM), "in_review")
        v = self.ok(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), "approved")
        self.refused(self.act(DESIGNER, item, "withdraw", v), 409, status="approved")

    def test_reviewer_publishes_own_icon_only(self):
        item = self.icon(REVIEWER)
        v = self.ok(self.act(REVIEWER, item, "publish", 0, **DETAILS), "approved")
        self.assertEqual(self.in_library(), [item])
        self.ok(self.act(REVIEWER, item, "undo", v), "draft")
        self.assertEqual(self.in_library(), [])
        self.refused(self.act(REVIEWER, self.icon(), "publish", 0, **FORM), 404)

    def test_remove_returns_to_review_and_can_be_undone(self):
        item, v = self.sent()
        v = self.ok(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), "approved")
        v = self.ok(self.act(SECOND, item, "remove", v), "in_review")
        self.assertEqual(self.in_library(), [])
        self.assertEqual([i["id"] for i in self.items(REVIEWER, "/api/icongen/queue")], [item])
        self.refused(self.act(REVIEWER, item, "undo", v), 403)
        self.ok(self.act(SECOND, item, "undo", v), "approved")
        self.assertEqual(self.in_library(), [item])

    def test_every_decision_can_be_undone_once(self):
        for decision in ({"decision": "approve", **DETAILS}, {"decision": "changes", "reason": "Off style", "note": "x"},
                         {"decision": "exists", "useInstead": "Canonical_Car_hatchback"}):
            with self.subTest(decision["decision"]):
                item, v = self.sent()
                before = self.mine()[item]
                v = self.act(REVIEWER, item, "decide", v, **decision)[1]["version"]
                v = self.ok(self.act(REVIEWER, item, "undo", v), "in_review")
                self.assertEqual({**self.mine()[item], "version": 1}, before)
                self.assertNotIn(item, self.in_library())
                self.refused(self.act(REVIEWER, item, "undo", v), 409)

    def test_undo_stops_once_the_designer_has_moved_on(self):
        item, v = self.sent()
        v = self.ok(self.act(REVIEWER, item, "decide", v, decision="changes", reason="Off style", note="x"), "changes_needed")
        self.ok(self.act(DESIGNER, item, "submit", v, imageId=self.icon(), **FORM), "in_review")
        self.refused(self.act(REVIEWER, item, "undo", v), 409)

    # ---------- two reviewers at once ----------

    def test_first_decision_counts(self):
        for _ in range(8):
            item, v = self.sent()
            start, answers = threading.Barrier(2), {}

            def go(who, body):
                start.wait()
                answers[who] = self.act(who, item, "decide", v, **body)
            threads = [threading.Thread(target=go, args=a) for a in (
                (REVIEWER, {"decision": "approve", **DETAILS}),
                (SECOND, {"decision": "changes", "reason": "Off style", "note": "x"}))]
            [t.start() for t in threads]
            [t.join() for t in threads]
            winner, loser = sorted(answers, key=lambda who: answers[who][0])
            self.assertEqual(answers[winner][0], 200, answers)
            self.refused(answers[loser], 409, status=answers[winner][1]["status"], decidedBy=winner)
            self.assertEqual(item in self.in_library(), winner == REVIEWER)
            kinds = self.sql("SELECT kind FROM icongen_event WHERE item_id = %s", (item,))
            self.assertEqual(len(kinds), 2)

    def test_a_stale_screen_cannot_decide(self):
        item, v = self.sent()
        self.act(DESIGNER, item, "withdraw", v)
        self.act(DESIGNER, item, "submit", v + 1, **FORM)
        self.refused(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), 409, status="in_review")

    # ---------- roles and privacy ----------

    def test_roles_are_checked_on_the_server(self):
        item, v = self.sent()
        for action in ("publish", "decide", "remove", "undo"):
            self.refused(self.act(DESIGNER, item, action, v, decision="approve", **FORM), 403)
        self.refused(self.call(DESIGNER, "/api/icongen/queue"), 403)
        self.refused(self.call(None, "/api/icongen/mine"), 401)
        self.refused(self.act(None, item, "submit", 0, **FORM), 401)
        self.refused(self.act(OTHER, self.icon(), "submit", 0, **FORM), 404)
        for email, reviewer in ((DESIGNER, False), (REVIEWER, True), (ADMIN, True), (NOBODY, False)):
            self.assertEqual(self.call(email, "/api/icongen/me"), (200, {
                "email": email, "access": email != NOBODY, "requested": False, "reviewer": reviewer, "samples": False}))
        self.items(NOBODY, "/api/icongen/approved")
        self.assertEqual(self.sql("SELECT request_pending FROM users WHERE email = %s", (NOBODY,))[0]["request_pending"], 0)
        self.refused(self.call(NOBODY, "/api/icongen/mine"), 403)

    def test_people_without_access_can_ask_for_it(self):
        pending = lambda: [u["email"] for u in self.call(ADMIN, "/admin/pending")[1]["pending"]]
        self.refused(self.call(None, "/api/icongen/access", {}), 401)
        self.assertEqual(pending(), [])
        for _ in range(2):  # Asking again changes nothing.
            self.assertEqual(self.call(NOBODY, "/api/icongen/access", {}), (200, {"access": False, "requested": True}))
        self.assertEqual(pending(), [NOBODY])
        self.assertTrue(self.call(NOBODY, "/api/icongen/me")[1]["requested"])
        self.assertEqual(self.call(DESIGNER, "/api/icongen/access", {}), (200, {"access": True, "requested": False}))
        self.assertEqual(pending(), [NOBODY])
        self.call(ADMIN, "/admin/users/update", {"email": NOBODY, "permission": "Icongen access"})
        self.assertEqual(self.call(NOBODY, "/api/icongen/access", {}), (200, {"access": True, "requested": False}))
        self.assertEqual(self.call(NOBODY, "/api/icongen/mine")[0], 200)

    def test_only_admins_name_reviewers(self):
        path = "/admin/icongen/reviewers"
        self.refused(self.call(REVIEWER, path), 403)
        self.refused(self.call(REVIEWER, path, {"email": DESIGNER, "reviewer": True}), 403)
        self.refused(self.call(ADMIN, path, {"email": NOBODY, "reviewer": True}), 400)
        self.assertEqual(self.call(ADMIN, path, {"email": DESIGNER, "reviewer": True})[0], 200)
        self.assertTrue(self.call(DESIGNER, "/api/icongen/me")[1]["reviewer"])
        self.call(ADMIN, path, {"email": DESIGNER, "reviewer": False, "samples": False})
        self.assertFalse(self.call(DESIGNER, "/api/icongen/me")[1]["reviewer"])
        # Losing access to the tool ends reviewing too.
        self.sql("UPDATE users SET permission = 'No access' WHERE email = %s", (REVIEWER,))
        self.assertFalse(self.call(REVIEWER, "/api/icongen/me")[1]["reviewer"])

    def test_my_works_and_queue_show_only_what_they_should(self):
        draft, theirs = self.icon(), self.icon(OTHER)
        self.icon(kind="generate")
        first, second = self.sent()[0], self.sent(OTHER)[0]
        self.assertEqual(set(self.mine()), {draft, first})
        self.assertEqual(set(self.mine(OTHER)), {theirs, second})
        waiting = self.items(REVIEWER, "/api/icongen/queue")
        self.assertEqual([(i["id"], i["owner"]) for i in waiting], [(first, DESIGNER), (second, OTHER)])

    def test_downloads_can_be_square(self):
        import io
        from PIL import Image
        wide = io.BytesIO()
        Image.new("RGBA", (1200, 600), (255, 0, 0, 255)).save(wide, "PNG")
        self.storage.get_object.side_effect = lambda **k: {"Body": io.BytesIO(wide.getvalue())}
        url = f"{STORE}/storage/v1/object/public/Icongen/generated/icon-1"
        for square, size in ((True, (500, 500)), (False, (500, 250))):
            im = Image.open(io.BytesIO(blob_store.icongen_download_png(url, 500, "png", square=square)))
            self.assertEqual(im.size, size)
        im = Image.open(io.BytesIO(blob_store.icongen_download_png(url, 500, "webp", square=True)))
        self.assertEqual((im.getpixel((250, 5))[3], im.getpixel((250, 250))[3]), (0, 255))

    # ---------- the form, today's page, cleanup ----------

    def test_the_form_is_checked(self):
        item = self.icon()
        for field in ("name", "category", "words", "usedFor"):
            self.refused(self.act(DESIGNER, item, "submit", 0, **{**FORM, field: ""}), 400, field=field)
        self.refused(self.act(DESIGNER, item, "submit", 0, **{**FORM, "category": "Vehicles"}), 400, field="category")
        self.refused(self.act(DESIGNER, item, "submit", None, **FORM), 400)
        self.refused(self.call(DESIGNER, f"/api/icongen/items/{item}/submit", []), 400)
        self.refused(self.act(DESIGNER, "nope", "submit", 0, **FORM), 404)
        self.assertEqual(self.mine()[item]["status"], "draft")

    def test_todays_page_and_the_new_flow_agree(self):
        item, v = self.sent()
        self.assertEqual(self.call(ADMIN, "/admin/history/approve", {"id": item, "approved": True, "title": "Bag"})[0], 200)
        self.assertEqual(self.mine()[item]["status"], "approved")
        self.assertEqual(self.items(REVIEWER, "/api/icongen/queue"), [])
        self.refused(self.act(REVIEWER, item, "decide", v, decision="changes", reason="Off style", note="x"), 409,
                     status="approved", decidedBy=ADMIN)
        v = self.ok(self.act(REVIEWER, item, "remove", v), "in_review")
        v = self.ok(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), "approved")
        self.call(ADMIN, "/admin/history/approve", {"id": item, "approved": False})
        self.assertEqual(self.mine()[item]["status"], "in_review")
        self.refused(self.act(REVIEWER, item, "undo", v), 409)
        self.ok(self.act(REVIEWER, item, "decide", v, decision="approve", **DETAILS), "approved")

    def test_waiting_icons_cannot_be_deleted(self):
        item, v = self.sent()
        self.refused(self.call(DESIGNER, "/api/history/delete", {"id": item}), 409)
        self.act(DESIGNER, item, "withdraw", v)
        self.assertEqual(self.call(DESIGNER, "/api/history/delete", {"id": item})[0], 200)

    def test_cleanup_keeps_waiting_icons(self):
        waiting, _ = self.sent()
        back, v = self.sent()
        self.act(REVIEWER, back, "decide", v, decision="changes", reason="Off style", note="x")
        removed, v = self.sent()
        self.act(REVIEWER, removed, "decide", v, decision="approve", **DETAILS)
        self.call(ADMIN, "/admin/history/approve", {"id": removed, "approved": False})
        withdrawn, v = self.sent()
        self.act(DESIGNER, withdrawn, "withdraw", v)
        draft = self.icon()
        self.sql("UPDATE history SET created_at = 1")
        icongen_cleanup._launch_ms(record=True)
        self.sql("UPDATE icongen_cleanup_state SET started_at = 1")
        self.assertEqual(icongen_cleanup.run()["deleted"], 2)
        left = {r["id"] for r in self.sql("SELECT id FROM history")}
        self.assertEqual(left, {waiting, back, removed})
        self.assertFalse({withdrawn, draft} & left)


if __name__ == "__main__":
    unittest.main()
