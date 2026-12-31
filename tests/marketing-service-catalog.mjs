import test from "node:test";
import assert from "node:assert/strict";
import {services} from "../src/data/services.ts";
import {serviceGroups} from "../src/data/serviceCatalog.ts";
import {solutions} from "../src/data/solutions.ts";

test("the public grouped service directory covers every existing service route",()=>{
  const urls=serviceGroups.flatMap(group=>group.links.map(link=>link.href));
  assert.equal(serviceGroups.length,8);
  for(const service of services)assert.ok(urls.includes("/services/"+service.slug),service.slug);
  assert.ok(urls.includes("/hire-developers"));
  assert.equal(new Set(urls).size,urls.length);
});
test("solutions showcase contains the seven approved products with public destinations only",()=>{
  assert.deepEqual(solutions.map(product=>product.name),["IPO Sky","FirmsLedger","Get Salon","AttestBook","FairPour","Reel Agent","Lead Gen"]);
  for(const product of solutions){assert.match(product.href,/^\//);assert.doesNotMatch(product.href,/dashboard|workers\.dev|admin|login/);}
  for(const product of solutions.filter(p=>p.status.includes("demo on request")))assert.match(product.href,/^\/contact\?message=/);
});
