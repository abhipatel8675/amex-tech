import assert from "node:assert/strict";
import { projectFit } from "../src/lib/prospects/projectFit.ts";
for (const sample of [
  "Need a website? DM me",
  "They need an app",
  "Most businesses need a website",
  "We need a developer. No agencies.",
])
  assert.equal(projectFit(sample, "Bluesky"), false);
assert.equal(
  projectFit("We're looking for a Shopify developer", "Bluesky"),
  true
);
assert.equal(projectFit("Staff Software Engineer (contract)", "Jobicy"), false);
assert.equal(projectFit("Project-based WordPress repair", "Jobicy"), true);
assert.equal(
  projectFit("Looking for an independent web developer", "WordPress Jobs"),
  false
);
assert.equal(
  projectFit("Commission-Based Website Sales Closer", "Freelancer projects"),
  false
);
assert.equal(
  projectFit(
    "Mini CRM in Google Sheets with website lead capture",
    "Freelancer projects"
  ),
  true
);
