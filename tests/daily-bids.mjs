import assert from "node:assert/strict";
import {
  countDays,
  dayKey,
} from "../src/app/dashboard/dev/pipeline/review/daily.ts";
assert.equal(dayKey("2026-12-25T07:59:59Z"), "2026-12-24");
assert.equal(dayKey("2026-12-25T08:00:00Z"), "2026-12-25");
assert.equal(dayKey("2026-07-25T07:00:00Z"), "2026-07-25");
const bid = { stage: "Submitted", submittedAt: "2026-12-24T23:20:00Z" };
assert.deepEqual(
  countDays([
    bid,
    bid,
    { ...bid, stage: "Draft" },
    { ...bid, stage: "Unconfirmed" },
    { stage: "Submitted" },
    { ...bid, submittedAt: "bad" },
  ]),
  { "2026-12-24": 2 }
);
