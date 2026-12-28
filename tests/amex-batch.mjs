import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import ts from "typescript";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const root = mkdtempSync(path.join(tmpdir(), "amex-batch-"));
const load = (name, deps = {}) => {
  const js = ts.transpileModule(
    readFileSync("src/app/dashboard/dev/pipeline/" + name + ".ts", "utf8"),
    {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
        esModuleInterop: true,
      },
    }
  ).outputText;
  const exports = {};
  new Function("require", "exports", "process", js)(
    (key) => deps[key] ?? require(key),
    exports,
    { cwd: () => path.join(root, "Website") }
  );
  return exports;
};
const terms = load("batchTerms");assert.equal(terms.batchTerms("15–25 USD / hour",null).amount,15);
const budget = "250–750 EUR",
  now = Date.now(),
  snapshot = { checked: now, currency: "EUR", days: 2, count: 5, budget };
assert.deepEqual(terms.batchTerms(budget, snapshot, now), {
  amount: 250,
  currency: "EUR",
  period: 2,
});
for (const invalid of [
  null,
  { ...snapshot, checked: now - 900000 },
  { ...snapshot, days: 0 },
  { ...snapshot, currency: "USD" },
  { ...snapshot, count: 0 },
])
  assert.equal(terms.batchTerms(budget, invalid, now).period, 0);
for (const invalid of ["15–25 USD / week", "0–100 INR", "40–30 EUR", ""])
  assert.equal(terms.batchTerms(invalid, null), null);
const api = load("review/actions", {
  "../hosted":{hosted:false,workspace:fn=>fn({dir:path.join(root,".bid-review"),commit:async()=>{}})},
  "./records": load("review/records"),
  "../batchTerms": terms,
  "@/lib/access": {
    currentUser: async () => ({ role: "dev", email: "dev@example.org" }),
  },
  "@/lib/localOutreach": { localReview: true },
});
const item = {
  id: 12,
  title: "Example",
  url: "https://www.freelancer.com/projects/test/Example",
  brief: "Example project",
  description: "Local example for the batch test. ".repeat(5),
  snapshot,
  budget,
};
assert.equal(await api.storePreparedDraft(item), true);
assert.equal(await api.storePreparedDraft(item), false);
assert.equal(
  await api.storePreparedDraft({ ...item, id: 13, snapshot: null }),
  true
);
const { drafts } = await api.listDrafts();
assert.equal(drafts.length, 2);
assert.equal(drafts.find((d) => d.id === 12).period, 0);
const missing = drafts.find((d) => d.id === 13);
assert.equal(missing.period, 0);
await assert.rejects(api.saveDraft({ ...missing, stage: "Reviewed" }));
assert.ok(drafts.every((d) => d.stage === "Draft" && d.amount === 250));
assert.equal(readdirSync(path.join(root, ".bid-review")).length, 2);

// Separate account drafts for the same project can be saved independently.
const shared = { ...item, id: 88 };
for (const account of [11, 22]) {
  assert.equal(await api.storePreparedDraft({ ...shared, account }), true);
  assert.equal(await api.storePreparedDraft({ ...shared, account }), false);
}
assert.equal(await api.storePreparedDraft(shared), false);
const read = async () => (await api.listDrafts()).drafts.filter(d => d.id === 88);
const pair = await read();
assert.equal(pair.length, 2);
const left = pair.find(d => d.account === 11);
const right = pair.find(d => d.account === 22);
await api.saveDraft({ ...left, period: 4, amount: 300 });
await assert.rejects(api.saveDraft({...left, period: 4}));
assert.deepEqual((await read()).find(d => d.account === 22), right);
