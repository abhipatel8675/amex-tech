import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { normalizeApifyItem, normalizeLinkedInReaction } from "../src/lib/prospects/sources.ts";

const posted = "2026-12-18T12:34:56.000Z";
const ms = Date.parse(posted);
const linkedin = { linkedinUrl: "https://www.linkedin.com/posts/synthetic-123", content: "Need a developer" };
const dateOf = fields => normalizeApifyItem("linkedin", { ...linkedin, ...fields }).posted_at;

test("LinkedIn epoch strings preserve the same instant as numbers", () => {
  for (const timestamp of [ms, ms / 1000, String(ms), String(ms / 1000)]) {
    assert.equal(dateOf({ postedAt: { timestamp } }), posted);
  }
});

test("LinkedIn falls back to an explicit date when the first field is invalid", () => {
  assert.equal(dateOf({ postedAt: { timestamp: "unknown", date: posted } }), posted);
  assert.equal(dateOf({ postedAt: {}, postedDate: posted }), posted);
});

test("X epoch strings retain millisecond precision", () => {
  const post = normalizeApifyItem("x", {
    url: "https://x.com/synthetic/status/123", text: "Hiring a designer", timestamp: String(ms + 123),
  });
  assert.equal(post.posted_at, new Date(ms + 123).toISOString());
});

test("a valid older post timestamp wins over a later alternative", () => {
  const earlier = ms - 48 * 3600000;
  assert.equal(dateOf({ postedAt: { timestamp: String(earlier) }, createdAt: posted }), new Date(earlier).toISOString());
});

test("missing or unusable dates stay unknown", () => {
  for (const postedAt of [undefined, "unknown", {}, { timestamp: "invalid" }]) {
    assert.equal(dateOf({ postedAt }), null);
  }
});

test("fractional Unix seconds outrank a newer fallback on LinkedIn and X", () => {
  const old = ms - 72 * 3600000;
  for (const platform of ["linkedin", "x"]) {
    const post = normalizeApifyItem(platform, {
      ...linkedin, url: "https://x.com/synthetic/status/123",
      postedAt: { timestamp: `${old / 1000}.123456` }, createdAt: posted,
    });
    assert.equal(post.posted_at, new Date(old + 123).toISOString());
  }
});

test("malformed dates cannot mask an explicit fallback", () => {
  for (const timestamp of [0, 12, "0", "12", "2026-02-30", "2025-02-29T01:00:00Z"]) {
    assert.equal(dateOf({ postedAt: { timestamp }, createdAt: posted }), posted);
    assert.equal(dateOf({ postedAt: { timestamp } }), null);
  }
});

test("impossible named-month dates cannot roll forward and mask a fallback", () => {
  for (const timestamp of ["Mon Feb 30 12:00:00 +0000 2026", "29 Feb 2025 12:00:00 GMT", "Apr 31, 2026"]) {
    assert.equal(dateOf({ postedAt: { timestamp }, createdAt: posted }), posted);
    assert.equal(dateOf({ postedAt: { timestamp } }), null);
  }
});

test("valid calendar dates, offsets and X timestamps retain precedence", () => {
  for (const [timestamp, expected] of [
    ["2024-02-29", "2024-02-29T00:00:00.000Z"],
    ["2026-12-18T00:30:00+02:00", "2026-12-17T22:30:00.000Z"],
    ["Fri Dec 18 12:34:56 +0000 2026", posted],
    ["Thu Feb 29 00:30:00 +0200 2024", "2024-02-28T22:30:00.000Z"],
    ["29 Feb 2024 23:30:00 -0200", "2024-03-01T01:30:00.000Z"],
  ]) assert.equal(dateOf({ postedAt: { timestamp }, createdAt: "2027-01-01" }), expected);
});

test("reactions use the original post date, not the reaction date", () => {
  const post = { ...linkedin, postedAt: { timestamp: String(ms) } };
  assert.equal(normalizeLinkedInReaction({ post, createdAt: ms + 5000 }).posted_at, posted);
});

test("social imports enforce the current inclusive 24-hour window", async t => {
  // Load the real storage and qualification logic without AI or network access.
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (context.parentURL?.endsWith("/prospects/engine.ts")) {
        if (specifier === "./ai") return { shortCircuit: true, url:
          "data:text/javascript,export const aiConfigured=()=>false,classifyProspect=()=>{throw Error()},ScreeningUnavailable=Error" };
        if (["./intent", "./types", "./sources", "./opportunityIdentity"].includes(specifier)) return next(specifier + ".ts", context);
      }
      return next(specifier, context);
    },
  });
  t.after(() => hooks.deregister());
  const { storePosts } = await import("../src/lib/prospects/engine.ts");
  t.mock.method(Date, "now", () => ms);
  const db = { from: () => ({ upsert: rows => ({ select: () => ({ data: rows }) }) }) };
  const buyer = "Looking for a freelance WordPress developer to build a website.";
  for (const platform of ["x", "linkedin"]) {
    const count = (fields, content = buyer) => {
      const post = normalizeApifyItem(platform, {
        ...linkedin, url: "https://x.com/synthetic/status/123", content, ...fields,
      });
      return storePosts(db, [post], { exclude: [], keywords: [] });
    };
    const cutoff = ms - 86400000;
    for (const timestamp of [ms, cutoff, String(cutoff)]) {
      assert.equal(await count({ timestamp }), 1, platform + " " + timestamp);
    }
    for (const timestamp of [null, "bad", ms + 1, cutoff - 1]) {
      assert.equal(await count({ timestamp }), 0, platform + " " + timestamp);
    }
    for (const timestamp of [cutoff - 1, String(cutoff - 1), (cutoff - 1) + ".9999", String(ms + 1)]) {
      assert.equal(await count({ postedAt: { timestamp }, createdAt: posted }), 0);
    }
    assert.equal(await count({ postedAt: String(cutoff - 1), createdAt: posted }), 0);
    assert.equal(await count({ postedDate: new Date(cutoff - 1).toISOString(), createdAt: posted }), 0);
    assert.equal(await count({ timestamp: ms }, buyer + " This project has been cancelled."), 0);
    assert.equal(await count({ timestamp: ms }, buyer + " This job is closed."), 0);
    assert.equal(await count({ timestamp: ms }, buyer + " Remote work is not permitted."), 0);
    assert.equal(await count({ timestamp: ms }, buyer + " We are not an agency. Agencies welcome."), 1);
    assert.equal(await count({ postedAt: { timestamp: "bad" }, createdAt: posted }), 1);
  }
});
