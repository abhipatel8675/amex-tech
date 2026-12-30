import assert from "node:assert/strict";
import test from "node:test";
import { activeCompanyLead, companyFit } from "../src/lib/prospects/companyFit.mjs";

const buyer = "Looking for a freelance WordPress developer to build a website.";
const now = Date.UTC(2026, 11, 18);
for (const [body, expected] of [
  [buyer + " This project has been cancelled.", false],
  ["We need a WordPress developer. This job is closed.", false],
  ["We need a website developer to rebuild our website. Remote work is not permitted.", false],
  [buyer + " We are not an agency. Agencies welcome.", true],
  [buyer + " Project canceled.", false],
  [buyer + " This role was withdrawn.", false],
  [buyer + " Remote is not allowed.", false],
  [buyer + " Not an agency.", false],
  [buyer + " We need an individual, not an agency.", false],
  [buyer + " We are not an agency. No agencies please.", false],
  [buyer + " We’re not an agency. Fully remote.", true],
  [buyer + " Remote work is permitted.", true],
  [buyer + " The project is not cancelled.", true],
  [buyer + " The website should show cancelled orders.", true],
  [buyer, true],
]) {
  test(body, () => {
    const post = { platform: "linkedin", origin: "auto", status: "new", posted_at: now, body };
    assert.equal(companyFit(body), expected);
    assert.equal(activeCompanyLead({ ...post, ai: { is_buyer: true } }, now), expected);
    assert.equal(activeCompanyLead({ ...post, ai: { is_buyer: false } }, now), false);
  });
}
