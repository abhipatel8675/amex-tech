import assert from "node:assert/strict";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import ts from "typescript";
import { createRequire } from "node:module";
import * as fit from "../src/lib/prospects/companyFit.mjs";
import * as listing from "../src/app/dashboard/dev/pipeline/wordpress/listing.ts";
import * as sender from "../src/app/dashboard/dev/pipeline/email-feed/sender.ts";
const require = createRequire(import.meta.url);
assert(listing.manualReason("professionals based in Latin America"));
assert(listing.manualReason("Submit your CV"));
assert(!listing.manualReason("Remote website developer"));
assert(!listing.eligibleForReview("Sent"));
assert(!listing.eligibleForReview("Check sent mail"));
assert(!listing.eligibleForReview("", true));
assert(listing.eligibleForReview(""));
const root = mkdtempSync(path.join(tmpdir(), "wp-direct-"));
const source = readFileSync(
  "src/app/dashboard/dev/pipeline/wordpress/actions.ts",
  "utf8"
);
const js = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    esModuleInterop: true,
  },
}).outputText;
const url = "https://jobs.wordpress.net/job/sample/";
const other = "https://jobs.wordpress.net/job/another/";
let email = "user@example.org",
  value = "",
  fail = false;
const sent = [];
const post = {
  url: "https://news.ycombinator.com/item?id=42",
  title: "Example",
  brief: "Apply via email to client@example.org",
  to: "client@example.org",
};
const mocks = {
  "@/lib/prospects/companyFit.mjs": fit,
  "../email-feed/sender": sender,
  "../email-feed/source": { listings: async () => [post] },
  "../hosted": { hosted: false },
  "next/headers": {
    headers: () => ({ get: () => "localhost:3000" }),
    cookies: () => ({
      get: () => ({ value }),
      set: (_, id, opts) => {
        assert(opts.httpOnly);
        value = id;
      },
    }),
  },
  "@/lib/access": { currentUser: () => ({ role: "dev", email }) },
  "@/lib/localOutreach": { localReview: true },
  "@/lib/prospects/sources": {
    wordpressJobs: async () => [
      {url, posted_at:new Date().toISOString(), title:"Need a WordPress developer to build our website"},
      {url:other, posted_at:new Date().toISOString(), title:"Need a WordPress developer. Not an agency."}
    ],
  },
  "./listing": listing,
  nodemailer: {
    createTransport: (opts) => ({
      verify: async () => {
        assert.equal(opts.auth.user, listing.mailbox);
        if (opts.auth.pass !== "mock") throw Error();
      },
      sendMail: async (msg) => {
        sent.push(msg);
        if (fail) throw Error();
        return { accepted: [msg.to.address], messageId: "<mock@example.org>" };
      },
    }),
  },
};
const api = {};
new Function("require", "exports", "process", "fetch", js)(
  (name) => mocks[name] ?? require(name),
  api,
  { cwd: () => path.join(root, "web") },
  async () => ({
    ok: true,
    text: async () =>
      '<aside class="job-sidebar"><div class="card"><div class="job-sidebar__apply"><a href="mailto:client@example.org">Apply</a></div></div></aside>',
  })
);
const submit = (job = url, to = "client@example.org") =>
  api.sendApplication(job, to, "Application", "Mock proposal ".repeat(10));
assert.equal(await api.connectMailbox("invalid"), false);
assert.equal(await api.connectMailbox("mock"), true);
assert.equal((await api.jobBoard()).direct, true);
assert.deepEqual((await api.jobBoard()).jobs.map(j => j.companyEligible), [true, false]);
email = "other@example.org";
assert.equal((await api.jobBoard()).direct, false);
email = "user@example.org";
assert.match(await submit(url, "changed@example.org"), /Listing changed/);
assert.equal(sent.length, 0);
assert.equal(await submit(), "Sent");
assert.equal(sent[0].from.address, "abhi@amextech.org");
assert.equal(await submit(), "Check sent mail");
assert.equal(sent.length, 1);
fail = true;
assert.equal(await submit(other), "Check sent mail");
assert.equal(await submit(other), "Check sent mail");
assert.equal(sent.length, 2);
await api.disconnectMailbox();
assert.equal((await api.jobBoard()).direct, false);
assert.match(await submit(), /Reconnect/);

fail = false;
await api.connectMailbox("mock");
const feed = "hacker-news";
const job = (await api.emailBoard(feed)).jobs[0];
const send = (recipient = job.to, subject = "Test", identity = "company") =>
  api.sendPost(
    feed,
    job.url,
    job.version,
    recipient,
    subject,
    "Example application ".repeat(6) + "\nhttps://amextechnology.com/portfolio",
    identity
  );
assert.match(await send(job.to, "Test", "spoof"), /Choose/);
assert.match(await send("other@example.org"), /changed/);
assert.match(
  await send(job.to, "Test\nBcc: other@example.org"),
  /Check the subject/
);
post.brief += " updated";
assert.match(await send(), /changed/);
post.brief = job.brief;
assert.equal(sent.length, 2);
assert.deepEqual((await Promise.all([send(), send()])).sort(), [
  "Check sent mail",
  "Sent",
]);
assert.equal(sent.length, 3);
assert.ok(sent[2].text.endsWith("https://amextechnology.com/portfolio"));
assert.equal(sent[2].from.name, "Amex Technology");
assert.equal(await send(job.to, "Test", "person"), "Check sent mail");
post.url = "https://news.ycombinator.com/item?id=45";
assert.equal(
  await api.sendPost(
    feed,
    post.url,
    job.version,
    job.to,
    "Example",
    "A test message ".repeat(8),
    "person"
  ),
  "Sent"
);
assert.equal(sent[3].from.name, "Abhi Patel");
assert.equal(sent[2].from.address, sent[3].from.address);
assert.equal((await api.emailBoard(feed)).jobs[0].status, "Sent");
const stored = (await api.emailBoard(feed)).records;
assert.equal(stored.length,2);
assert.ok(stored.every(r=>r.sent));
assert.equal((await api.emailBoard("bluesky")).records.length,0);
assert.ok(stored.some(r=>r.url===job.url && r.body===sent[2].text));
await api.saveFollowUp(feed,job.url,"2027-01-04","Followed up");
await assert.rejects(api.saveFollowUp("bluesky",job.url,"","Closed"));
await assert.rejects(api.saveFollowUp(feed,job.url,"2027-02-31","Replied"));
assert.equal((await api.emailBoard(feed)).records.find(r=>r.url===job.url).due,"2027-01-04");
post.url = job.url;
assert.equal(await send(),"Check sent mail");
assert.equal(sent.length,4);
post.url = "https://news.ycombinator.com/item?id=46";
fail = true;
assert.equal(await api.sendPost(feed,post.url,job.version,job.to,"Test","Example ".repeat(20),"person"),"Check sent mail");
await assert.rejects(api.saveFollowUp(feed,post.url,"","Replied"));
const follow = (url, source=feed) => api.sendFollowUp(source,url,"Checking in on my application.");
assert.ok((await follow(post.url)).error);
assert.ok((await follow(job.url)).error);
assert.ok((await follow(job.url,"bluesky")).error);
assert.equal(sent.length,5);
fail=false;
await api.saveFollowUp(feed,job.url,"2027-01-04","Waiting");
const results=await Promise.all([follow(job.url),follow(job.url)]);
assert.ok(results.some(r=>r.followUp.sent));
assert.equal(sent.length,6);
assert.equal(sent[5].from.name,"Amex Technology");
assert.equal(sent[5].to.address,job.to);
assert.equal(sent[5].inReplyTo,"<mock@example.org>");
assert.equal(sent[5].subject,"Re: Test");
const updated=(await api.emailBoard(feed)).records.find(r=>r.url===job.url);
assert.equal(updated.stage,"Followed up");
assert.equal(updated.due,"");
assert.equal(updated.body,sent[2].text);
assert.equal(updated.followUp.body,sent[5].text);
await follow(job.url);
assert.equal(sent.length,6);
post.url="https://bsky.app/profile/example.org/post/abc";
assert.equal(await api.sendPost("bluesky",post.url,job.version,job.to,"Test","Example ".repeat(20),"person"),"Sent");
fail=true;
assert.equal((await follow(post.url,"bluesky")).followUp.sent,false);
fail=false;
assert.equal((await follow(post.url,"bluesky")).followUp.sent,false);
assert.equal(sent.length,8);
assert.equal((await api.emailBoard("bluesky")).records[0].followUp.sent,false);
mocks["../email-feed/source"].listings = async () => { throw Error("offline"); };
const offline = await api.emailBoard(feed);
assert.ok(offline.records.some(r=>r.followUp?.sent));
assert.equal(offline.unavailable,true);
assert.equal(offline.records.filter(r=>r.sent).length,2);
assert.equal(offline.records.filter(r=>!r.sent).length,1);
await api.disconnectMailbox();
assert.match(await send(), /Reconnect/);
assert.match((await follow(job.url)).error,/Connect Zoho/);
assert.equal(sent.length,8);
console.log(
  "Zoho simulated delivery, changed posts, recipient checks and duplicate protection passed"
);
