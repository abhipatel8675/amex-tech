import assert from "node:assert/strict";
import {
  cover,
  validate,
  jobUrl,
} from "../src/app/dashboard/dev/pipeline/upwork/model.ts";
const url = "https://www.upwork.com/jobs/Mobile-App_~012345";
const draft = {
  id: "",
  version: 0,
  title: "App",
  brief: "iOS",
  letter: "",
  url,
  notes: "",
};
assert.equal(jobUrl(url + "?tracking=abc#test"), url);
assert.ok(validate(draft));
for (const bad of [
  { url: "https://upwork.com.evil.invalid/jobs/~123" },
  { url: "javascript:alert(1)" },
  { version: 1 },
  { brief: " " },
  { brief: "a".repeat(3001) },
  { id: "../drafts.json" },
  { title: 3 },
]) {
  assert.ok(!validate({ ...draft, ...bad }));
}
assert.equal(
  cover(
    "A solution.\n\nPortfolio\nhttps://example.com\n\nAbhi Patel · Amex Technology"
  ),
  "A solution.\n\nPortfolio\nhttps://example.com"
);
assert.equal(
  cover("A solution.\n\nAbhi Patel · Amex Technology"),
  "A solution."
);
console.log(
  "Upwork draft validation, portfolio retention and letter checks passed"
);
