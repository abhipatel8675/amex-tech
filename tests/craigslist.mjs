import assert from "node:assert/strict";
import {bookmarks,inArea} from "../src/lib/prospects/craigslist.ts";
const row="https://losangeles.craigslist.org/lac/crg/d/los-angeles-test/1234567890.html|Los Angeles, CA|Website|Review scope";
assert.equal(bookmarks(row)[0].posted_at,null);
assert.equal(bookmarks(row+"|2025-01-02T10:00-08:00")[0].posted_at,"2025-01-02T18:00:00.000Z");
assert.throws(()=>bookmarks(row.replace(".org",".org.bad.test")));
assert.throws(()=>bookmarks(row+"|bad"));
assert.ok(inArea("Los Angeles, CA","la")&&inArea("Berkeley, CA","ca")&&!inArea("Miami, FL","ca"));
