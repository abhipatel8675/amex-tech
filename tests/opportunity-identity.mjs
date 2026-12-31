import test from "node:test";
import assert from "node:assert/strict";
import {canonicalOpportunity,opportunityMatch} from "../src/lib/prospects/opportunityIdentity.ts";
test("tracking-only URL variants represent the same request; actual listing IDs remain different",()=>{
 const a={platform:"jobboard",url:"https://www.example.com/jobs?id=123&utm_source=twitter#card"};
 const b={platform:"linkedin",url:"https://example.com/jobs?id=123&fbclid=abc"};
 assert.equal(canonicalOpportunity(a.url),"example.com/jobs?id=123");
 assert.equal(opportunityMatch(a,b),"confirmed");
 assert.equal(opportunityMatch(a,{...b,url:"https://example.com/jobs?id=124"}),null);
 assert.equal(opportunityMatch({...a,external_id:"123"},{...b,url:"https://example.com/jobs?id=124",external_id:"123"}),null);
});
test("same source IDs survive URL changes but cross-source text is only a possible match",()=>{
 const a={platform:"linkedin",external_id:"124",url:"https://linkedin.com/posts/one",body:"We are looking for a freelance developer to build a Next.js website for our company and want a paid proposal with a fixed milestone."};
 assert.equal(opportunityMatch(a,{...a,url:"https://linkedin.com/posts/two"}),"confirmed");
 assert.equal(opportunityMatch(a,{...a,platform:"x",url:"https://x.com/post/124"}),"ambiguous");
 assert.equal(opportunityMatch({...a,body:null,title:"developer wanted"},{platform:"x",url:"https://x.com/post/124",title:"developer wanted"}),null);
});

import {feedPage} from "../src/lib/prospects/feedPagination.ts";
test("saved-feed pages have inclusive nonoverlapping ranges beyond the old 150 cutoff",()=>{
 const fixture=Array.from({length:325},(_,i)=>({id:i}));
 const page=n=>{const r=feedPage(n);return fixture.slice(r.from,r.to+1);};
 assert.equal(page(0).length,150);assert.equal(page(1).length,150);assert.equal(page(2).length,25);
 assert.equal(new Set([...page(0),...page(1),...page(2)].map(r=>r.id)).size,325);
 assert.deepEqual(feedPage(-2),{page:0,from:0,to:149});assert.equal(feedPage(Infinity).page,0);
});
