import assert from "node:assert/strict";
import {parseShortlist,audienceFor} from "../src/lib/prospects/shortlist.ts";
const line="https://www.linkedin.com/posts/example-activity-1234567890123456789-abcd?ref=test | Both | CRM | Custom development | What tools do you use?";
assert.equal(parseShortlist(line)[0].url,line.split("?")[0]);
for (const invalid of [line.replace("www.linkedin.com","evil.invalid"),line.replace("Both","none"),line+"|bad",Array(26).fill(line).join("\n")])assert.throws(()=>parseShortlist(invalid));
assert.equal(audienceFor("Looking for freelancers or agencies"),"Both");
assert.equal(audienceFor("freelancer, no agencies"),"Individual");
assert.equal(audienceFor("Seeking an agency"),"Agency");
assert.equal(audienceFor("Hiring"),"Check post");
