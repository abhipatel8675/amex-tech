import assert from "node:assert/strict";
import {
  invitation,
  select,
} from "../src/app/dashboard/dev/pipeline/email-feed/selection.ts";
const to = "jobs+test@example.org";
for (const s of ["Apply at ", "Send your CV to ", "Email: ", "Reach out to "])
  assert.equal(invitation(s + to + "."), to);
for (const s of [
  "Contact info: ",
  "Email us for questions: ",
  "Don't email ",
  "No agencies. Apply at ",
  "Applications closed. Email ",
  "Email hr@example.org or ",
  "Apply online. Email ",
  "Do not contact us. Email ",
  "Email https://",
])
  assert.equal(invitation(s + to), "", s);
const hn = {
  url: "https://news.ycombinator.com/item?id=42",
  platform: "hn",
  posted_at: new Date().toISOString(),
  body: "Contract developer. Apply at " + to,
};
const b = {
  ...hn,
  url: "https://bsky.app/profile/example.org/post/test",
  platform: "bluesky",
  body: "Hiring a designer. Email " + to,
};
for (const [name, row] of [
  ["hacker-news", hn],
  ["bluesky", b],
]) {
  assert.equal(
    select(name, [row, row, { ...row, url: "https://fake.example.org/" }], 0)
      .length,
    1
  );
  assert.equal(select(name, [row], Date.now() + 5000).length, 0);
}
assert.equal(
  select("bluesky", [{ ...b, body: "Looking for work. Email " + to }, hn], 0)
    .length,
  0
);
console.log("Email-only feed filters passed");

assert.equal(invitation("Apply by 22 Dec: " + to), "");
assert.equal(invitation("I can see how to help out. Email me at " + to), "");
assert.equal(invitation("Apply by email: " + to), to);
assert.equal(invitation(`Location: Example City
Willing to relocate: Yes
Résumé/CV: sample
Email: candidate@example.org
Portfolio: example
Available immediately, full-time or contract.`), "");
