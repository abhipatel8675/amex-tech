import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {heroSystems} from "../src/data/heroSystems.ts";

const source=readFileSync(new URL("../src/data/projects.ts",import.meta.url),"utf8");
const record=slug=>{const start=source.indexOf(`slug: "${slug}"`);assert.ok(start>0,slug);const end=source.indexOf("\n    slug:",start+10);return source.slice(start,end<0?undefined:end);};

// Phrases each published case study must keep for the hero wording to stay true.
const evidence={
  "ultra-windows":["live 3D previews","customer-specific pricing","production scheduling","driver app"],
  "cypress-bridge":["CMS","on a schedule","State and national comparisons","trend charts"],
  "wavv-ghl-integration":["only in the Wavv dialer","15 Wavv automations and 15 GoHighLevel workflows","checked directly in GoHighLevel"],
  "nexus-by-aps":["eight-step guide","supporting documents","live status tracking","cost savings and supplier performance"],
  "moja-platform":["Two ways for clinics to send scans","secure link","SMS and WhatsApp notifications","no app and no login"],
};
test("every hero system is backed by its published case study",()=>{
  assert.deepEqual(heroSystems.map(system=>system.slug).sort(),Object.keys(evidence).sort());
  for(const system of heroSystems){
    assert.equal(system.steps.length,4,system.slug);
    for(const phrase of evidence[system.slug])assert.ok(record(system.slug).includes(phrase),`${system.slug}: ${phrase}`);
  }
});
