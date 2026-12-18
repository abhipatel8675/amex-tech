import assert from "node:assert/strict";
import {alertsDue,alertTimes} from "../src/lib/prospects/alerts.ts";
const now=Date.parse("2026-05-08T12:00:00Z");
assert.ok(alertsDue("",now));
assert.ok(!alertsDue("2026-05-08T10:01:00Z",now));
assert.ok(alertsDue("2026-05-08T10:00:00Z",now));
const mock={
  mailboxOpen(folder,opts){assert.equal(folder,"INBOX");assert.equal(opts.readOnly,true);},
  search(q){assert.equal(q.from,"@craigslist.org");assert.ok(q.or.length);return [1,2];},
  fetchAll(ids,fields){assert.deepEqual(fields,{internalDate:true});return ids.map(i=>({internalDate:new Date(now-i*1000)}));}
};
assert.deepEqual(await alertTimes(mock,now),[now-1000,now-2000]);
assert.deepEqual(await alertTimes({...mock,search:()=>[]},now),[]);
await assert.rejects(alertTimes({...mock,search:()=>false},now));
