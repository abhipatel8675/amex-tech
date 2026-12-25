"""Export only the proposal rules and citable portfolio metadata to private server configuration."""
import base64, json, re, runpy, sys, zlib
from pathlib import Path
from urllib.parse import urlparse

skill=runpy.run_path(str(Path(__file__).with_name("amex_proposal.py")))
finder=runpy.run_path(str(skill["ROOT"]/"scripts/find.py"))
ref=skill["REF"]
overrides=json.loads((ref/"link-overrides.json").read_text())
rules,author=skill["context"]()
rows=[]
for p in json.loads((ref/"projects.json").read_text())["projects"]:
    if not p["citable_as_own_work"] or p["evidence"]!="VERIFIED" or not p["has_live_link"] or skill["EXCLUDED"].search(str(p)):
        continue
    url=overrides.get(p["slug"],p["url"])
    if not url:continue
    if "://" not in url:url="https://"+url
    host=urlparse(url)
    if host.scheme!="https" or host.username or (host.query and not (host.hostname=="play.google.com" and re.fullmatch(r"id=[a-zA-Z0-9_.]+",host.query))) or not re.fullmatch(r"[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}",host.hostname or ""):continue
    rows.append({k:p[k] for k in ("name","stack","sector","tags","brief")}|{"url":url})
payload=dict(rules=rules,author=author,projects=rows,synonyms=finder["SYNONYMS"],platforms=sorted(finder["PLATFORM_TAGS"]),stop=sorted(finder["STOP"]))
personal,byline=skill["individual_context"]()
swift=Path(__file__).with_name("proposal.swift").read_text()
direction=swift.split('let direction = input.individual == true ? """\n',1)[1].split('\nlet session',1)[0]
solo,agency=direction.split('\n""" : "')
template=swift.split('LanguageModelSession(instructions: """\n',1)[1].split('\n"""',1)[0]
def prompt(rule,voice):
    return template.replace(r"\(input.rules)",rule).replace(r"\(direction)",voice)
payload.update(agency=prompt(rules,agency.rstrip('"')),individual=prompt(personal,solo),byline=byline,
  plans=[skill["wordpress_plan"](b) for b in ("unexpected administrator privileges","unexpected administrator privileges both sites","monthly location pages maps audit")])
raw=json.dumps(payload,separators=(",",":")).encode()
if re.search(rb"(?:sk_live_|ghp_|BEGIN PRIVATE KEY|@[\w.-]+\.\w+)",raw):
    raise ValueError("Review catalogue before export")
if "--summary" in sys.argv:
    print(len(rows),"eligible projects")
else:
    sys.stdout.write(base64.b64encode(zlib.compress(raw,9)).decode())
