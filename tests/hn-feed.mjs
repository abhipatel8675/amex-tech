import assert from "node:assert/strict";
import {fetchHn} from "../src/lib/prospects/sources.ts";
const original=globalThis.fetch;
try {
  globalThis.fetch=async()=>Response.json({hits:[]},{status:429});
  await assert.rejects(fetchHn(0),/429/);
  globalThis.fetch=async()=>Response.json({});
  await assert.rejects(fetchHn(0),/Invalid Hacker News/);
  globalThis.fetch=async url=>Response.json({hits:url.includes("author_whoishiring")?
    [{title:"Ask HN: Who is hiring? (December)",objectID:"2"}]:
    [{objectID:"3",parent_id:2,comment_text:"Freelance designer"},{objectID:"4",parent_id:3,comment_text:"contract reply"}]});
  const rows=await fetchHn(0);
  assert.deepEqual(rows.map(r=>r.url),["https://news.ycombinator.com/item?id=3"]);
} finally {globalThis.fetch=original;}
