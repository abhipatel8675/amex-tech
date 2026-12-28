import assert from "node:assert/strict";
import {
  bidPage,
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

assert.deepEqual(bidPage(1,0), {current:1,pages:1,start:0,end:0});
assert.deepEqual(bidPage(2,21), {current:2,pages:3,start:10,end:20});
assert.deepEqual(bidPage(3,21), {current:3,pages:3,start:20,end:21});
assert.equal(bidPage(3,10).current,1);
