import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
import * as jose from "jose";
const require = createRequire(import.meta.url);
const env = {
  NODE_ENV: "production",
  DEVELOPER_EMAIL: "dev@example.org",
  SUPABASE_SERVICE_ROLE_KEY: crypto.randomUUID(),
};
function load(file, imports = {}) {
  const code = ts.transpileModule(readFileSync("src/" + file + ".ts", "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const out = {};
  new Function("exports", "require", "process", code)(
    out,
    (k) => imports[k] ?? require(k),
    { env }
  );
  return out;
}
const data = new Map();
let publicBucket = false;
const bucket = {
  list: async () => ({
    data: [...data.keys()]
      .sort()
      .reverse()
      .slice(0, 1)
      .map((k) => ({ name: k.split("/").at(-1) })),
  }),
  download: async (k) => ({ data: new Blob([data.get(k)]) }),
  upload: async (k, v, opts) => {
    assert.equal(opts.upsert, false);
    if (data.has(k)) return { error: true };
    data.set(k, v);
    return {};
  },
};
const storage = {
  getBucket: async () => ({ data: { public: publicBucket } }),
  from: () => bucket,
};
const base = "app/dashboard/dev/pipeline/";
const host = load(base + "hosted", {
  "server-only": {},
  jose,
  "@/lib/leads": { leadsDb: () => ({ storage }) },
});
const sealed = await host.seal("connection", { token: "private-test-value" });
assert.equal(sealed.includes("private-test-value"), false);
assert.equal(
  (await host.open("connection", sealed)).token,
  "private-test-value"
);
await assert.rejects(host.open("revision/1", sealed));
publicBucket = true;
await assert.rejects(host.workspace(async () => {}));
publicBucket = false;
let sends = 0;
async function attempt({ dir, commit }) {
  writeFileSync(dir + "/attempt-1-2", "private-example", { flag: "wx" });
  await commit();
  sends++;
}
const attempts = await Promise.allSettled([
  host.workspace(attempt),
  host.workspace(attempt),
]);
assert.equal(sends, 1);
assert.equal(attempts.filter((a) => a.status === "fulfilled").length, 1);
assert.equal(data.size, 1);
assert.equal([...data.values()][0].includes("private-example"), false);
await host.workspace(async ({ dir }) =>
  assert.equal(readFileSync(dir + "/attempt-1-2", "utf8"), "private-example")
);
assert.equal(data.size, 1);
const skill = load(base + "proposalSkill", {
  "@/lib/prospects/proposal": load("lib/prospects/proposal"),
});
const sample = {
  title: "Demo",
  tags: ["WordPress"],
  technologies: ["WooCommerce"],
  shortDesc: "Ecommerce demo",
  category: "Web",
  slug: "demo",
};
const brief = "Fix my WooCommerce checkout on WordPress";
assert.equal(skill.shortlist(brief, [sample]).length, 1);
assert.equal(skill.shortlist("Shopify checkout", [sample]).length, 0);
assert.match(skill.draftProposal(brief, [sample], false), /portfolio\/demo/);
assert.doesNotMatch(
  skill.draftProposal(brief + " no links", [sample], false),
  /https/
);
assert.equal(skill.draftProposal("position filled", [sample], false), "");
console.log(
  "Hosted bid reservation, storage, session protection and proposal matches passed"
);
