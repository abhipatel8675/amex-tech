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
  list: async (folder) => ({
    data: [...data.keys()]
      .filter((k) => k.startsWith(folder + "/"))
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
const core = load(base + "skillCore", {
  "../../../../../scripts/portfolio-evidence.json": require("../scripts/portfolio-evidence.json"),
});
const sample = {
  name: "Example",
  tags: ["wordpress"],
  stack: "WordPress",
  brief: "Checkout",
  sector: "Retail",
  url: "https://example.org",
};
const skill = {
  agency: "agency",
  individual: "personal",
  author: "Agency",
  byline: "— Abhi Patel",
  projects: [sample],
  stop: [],
  platforms: ["wordpress", "shopify"],
  synonyms: { wordpress: ["wordpress"], shopify: ["shopify"] },
  plans: [],
};
assert.equal(core.candidates("WordPress checkout", skill).length, 1);
assert.equal(core.candidates("Shopify checkout", skill).length, 0);
const originalFetch = globalThis.fetch;
try {
  const visited = [];
  globalThis.fetch = async (u) => {
    visited.push(String(u));
    return new Response("", {
      status: String(u).includes("amextechnology.com/portfolio/") ? 200 : 301,
    });
  };
  const fallback = await core.liveMatches("WordPress Elementor", {
    ...skill,
    projects: [{ ...sample, name: "Wide Eyed Giant" }],
  });
  assert.equal(
    fallback[0].url,
    "https://amextechnology.com/portfolio/wide-eyed-giant"
  );
  assert.equal(visited.length, 2);
} finally {
  globalThis.fetch = originalFetch;
}
const prompts = [];
const hostedDraft = load(base + "hostedDraft", {
  "server-only": {},
  "./skillCore": {
    ...core,
    loadSkill: () => skill,
    liveMatches: async () => [sample],
  },
  ai: {
    ...require("ai"),
    generateText: async (options) => {
      prompts.push(options);
      return {
        finishReason: "stop",
        output: {
          opening: "Checkout freezes on mobile.",
          firstStep: options.system.startsWith("personal")
            ? "I’ll check the staging site."
            : "We will check the staging site.",
          secondStep: "The next step is a test order.",
          verification: "The payment receipt should show one order.",
          question: "Which gateway is affected?",
        },
      };
    },
  },
}).hostedDraft;
const brief = "WordPress checkout contact user@example.org";
assert.match(await hostedDraft(brief, false), /Portfolio/);
assert.doesNotMatch(await hostedDraft(brief + " no links", false), /https/);
assert.equal(await hostedDraft("position filled", false), "");
assert.match(
  await hostedDraft("WordPress WooCommerce checkout", true),
  /— Abhi Patel/
);
assert.equal(prompts.length, 3);
assert.deepEqual(
  prompts.map((p) => p.system),
  [skill.agency, skill.agency, skill.individual]
);
assert.ok(prompts.every((p) => p.output));
for (const options of prompts) {
  assert.equal(options.maxRetries, 0);
  assert.equal(options.model, "openai/gpt-5-mini");
  assert.doesNotMatch(options.prompt, /user@example|https|Abhi Patel/);
}
console.log(
  "Hosted storage, duplicate prevention and both proposal modes passed"
);
let role = "sales";
const upwork = load(base + "upwork/actions", {
  "../hosted": host,
  "./model": load(base + "upwork/model"),
  "@/lib/localOutreach": { localReview: false },
  "@/lib/access": { currentUser: async () => ({ role }) },
});
const example = {
  title: "Sample",
  id: "",
  version: 0,
  url: "https://www.upwork.com/jobs/~012345",
  brief: "Private sample listing",
  notes: "private test note",
  letter: "",
};
await assert.rejects(upwork.drafts());
await assert.rejects(upwork.save(example));
role = "dev";
assert.deepEqual(await upwork.drafts(), []);
const saved = (await upwork.save(example)).rows[0];
assert.deepEqual(await upwork.drafts(), [saved]);
assert.ok((await upwork.save(example)).error);
assert.equal(
  (await upwork.save({ ...saved, letter: "Draft" })).rows[0].version,
  2
);
await assert.rejects(upwork.save(saved));
assert.ok([...data.values()].every((v) => !v.includes(example.notes)));
console.log(
  "Upwork authorization, draft storage, isolation and stale edits passed"
);
