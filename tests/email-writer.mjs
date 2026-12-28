import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import * as sender from "../src/app/dashboard/dev/pipeline/email-feed/sender.ts";
import * as listing from "../src/app/dashboard/dev/pipeline/wordpress/listing.ts";
const src = readFileSync(
  "src/app/dashboard/dev/pipeline/email-feed/writer.ts",
  "utf8"
);
const js = ts.transpileModule(src, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const api = {};
let mode = "",
  matches = 0;
const item = { name: "Example site", url: "https://example.org/" };
const compose = {
  compose: async (brief, s) => {
    mode = s;
    assert(!brief.includes("@"));
    return "Draft text";
  },
  portfolioMatch: async () => {
    matches++;
    return { items: [item, item] };
  },
};
new Function("require", "exports", js)(
  (id) =>
    ({
      "../compose": compose,
      "./sender": sender,
      "../wordpress/listing": listing,
    }[id]),
  api
);
const wp = await api.writeEmail(
  "WordPress website support email hiring@example.org",
  "person",
  true
);
assert.equal(mode, "person-email");
assert(wp.includes("Example site\nhttps://example.org/"));
assert.equal(wp.split(item.url).length, 2);
assert(wp.endsWith(sender.signatures.person + "\n" + listing.profile));
assert(
  !/https/.test(await api.writeEmail("No portfolio links", "person", true))
);
assert.equal(matches, 1);
const personal = sender.signed("Sample", "person");
assert.match(personal, /abhi@amextech\.org/);
assert.ok(personal.includes("+1 (623) 301-2035"));
assert.equal(sender.signed(personal, "person"), personal);
assert.equal(sender.signed(personal, "company"), sender.signed("Sample", "company"));
const company = sender.signed(
  await api.writeEmail("web design", "company"),
  "company"
);
assert.equal(mode, "company-email");
assert.equal(sender.signed(company, "company"), company);
assert(company.endsWith(sender.signatures.company));
assert(
  sender
    .portfolio("website", [])
    .includes("https://amextechnology.com/portfolio")
);
console.log(
  "Email Writer modes, URL rendering, deduplication, redaction and no-link handling passed"
);
