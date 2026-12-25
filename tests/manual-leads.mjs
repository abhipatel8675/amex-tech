import assert from "node:assert/strict";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import ts from "typescript";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const dir = mkdtempSync(path.join(tmpdir(), "manual-lead-test-"));
const api = {};
let role = "dev";
const mocks = {
  "@/lib/access": { currentUser: async () => ({ role }) },
  "@/lib/localOutreach": { localReview: true },
  "../hosted": {
    hosted: true,
    workspace: async (fn, scope) => {
      assert.equal(scope, "manual");
      return fn({ dir });
    },
  },
};
const src = readFileSync(
  "src/app/dashboard/dev/pipeline/craigslist/actions.ts",
  "utf8"
);
new Function(
  "require",
  "exports",
  ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText
)((id) => mocks[id] ?? require(id), api);
const original = await api.saveNote({
  id: "",
  revision: "",
  label: "Example",
  stage: "New",
  due: "",
  notes: "Test",
  person: "Personal draft",
  company: "Company draft",
  city: "Other",
  category: "Software",
});
assert.deepEqual(await api.readNotes(), [original]);
const revised = await api.saveNote({
  ...original,
  stage: "Contacted",
  due: "2027-01-04",
});
await assert.rejects(api.saveNote(original));
assert.deepEqual(await api.readNotes(), [revised]);
role = "client";
await assert.rejects(api.readNotes());
await assert.rejects(api.saveNote(revised));
console.log(
  "Private manual lead drafts, status, stale edits and access checks passed"
);
