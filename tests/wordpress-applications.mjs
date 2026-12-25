import assert from "node:assert/strict";
import {
  destination,
  validJob,
  applicationChecks,
} from "../src/app/dashboard/dev/pipeline/wordpress/listing.ts";
const html = (href) =>
  '<aside class="job-sidebar"><div class="job-sidebar__card"><div class="job-sidebar__apply"><a href="' +
  href +
  '">Apply</a></div></div></aside>';
assert(
  validJob("https://jobs.wordpress.net/job/website-developer-freelancer/")
);
assert(!validJob("https://jobs.wordpress.net.bad.example/job/test/"));
assert.equal(
  destination(html("mailto:person@example.org")).to,
  "person@example.org"
);
assert.equal(destination(html("https://example.org/form")).kind, "form");
for (const invalid of [
  "javascript:alert(1)",
  "mailto:one@example.org?bcc=other@example.org",
  "http://example.org",
  "mailto:foo%0a@example.org",
])
  assert.equal(destination(html(invalid)), null);
assert.equal(
  destination('<a href="mailto:other@example.org">Apply via email</a>'),
  null
);
assert.equal(
  applicationChecks(
    "Please include your hourly rate, availability and a subject line"
  ).length,
  3
);
assert.deepEqual(applicationChecks("Fix a checkout page"), []);
