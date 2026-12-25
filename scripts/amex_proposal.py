"""Local bridge to the active Amex Context proposal skill. Never send job text to link targets."""
import concurrent.futures, json, os, re, runpy, subprocess, sys, time
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(os.environ.get("AMEX_PROPOSAL_SKILL") or Path.home()/"Desktop/Amex Context_Final/Skills/proposal")
REF = ROOT/"references"
EXCLUDED = re.compile(r"full[ -]?time[ -]?win|hype[ -]?live", re.I)

LIBRARY=json.loads(Path(__file__).with_name("portfolio-evidence.json").read_text())
CASES=[dict(name=name,slug=slug,sector=sector,stack=stack,tags=tags.split(),brief=proof,
            url="https://amextechnology.com/portfolio/"+slug,citable_as_own_work=True,evidence="VERIFIED",has_live_link=True)
       for slug,name,sector,stack,tags,proof in LIBRARY["cases"]]

def context():
    learned = (REF/"learned-rules.md").read_text()
    skill = (ROOT/"SKILL.md").read_text()
    # Select current writing rules. Older examples and private profile fields stay out of the model.
    opening = skill.split("1. **Sentence 1",1)[1].split("   -",1)[0].split("**",1)[1]
    voice = skill.split("**Confident voice, the whole way through:**",1)[1].split("**Duration",1)[0]
    current = learned.split("## §10o",1)[1].split("Evidence that",1)[0]
    author = re.search(r"Sign off .*?or a personal byline, `([^`]+)`",skill)[1]
    return current[:450]+"\n"+opening[:400]+"\n"+voice[:700],author

def live(url):
    # Only public HTTPS catalogue links. No scraped job links or user data.
    host = urlparse(url)
    if host.scheme!="https" or host.username or not re.fullmatch(r"[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}",host.hostname or ""):
        return False
    cache=Path.cwd().parent/".bid-review"/".portfolio-checks"
    cache.mkdir(parents=True,mode=0o700,exist_ok=True)
    stamp=cache/sha256(url.encode()).hexdigest()
    if stamp.exists() and 0<=time.time()-stamp.stat().st_mtime<3600:
        return True
    probe=subprocess.run(["/usr/bin/curl","-q","-s","--proto","=https","--max-time","5","-o","/dev/null","-w","%{http_code}",url],capture_output=True,text=True)
    if probe.returncode==0 and probe.stdout.startswith("2"):
        stamp.touch(mode=0o600)
        return True
    return False

def matches(brief,individual=False):
    if re.search(r"\b(?:no|without|do not (?:include|send|share)|don['’]t (?:include|send|share)) (?:any )?(?:portfolio |external )?(?:links?|urls?|examples|samples|portfolio)\b",brief,re.I):return []
    finder=runpy.run_path(str(ROOT/"scripts/find.py"))
    q=finder["tokens"](brief)
    want=finder["wanted_tags"](q)
    platform=want & finder["PLATFORM_TAGS"]
    if platform-{"mobile"}:
        platform.discard("mobile")
    elif platform=={"mobile"} and not re.search(r"\b(android|ios|flutter|expo|react native|mobile app)\b",brief,re.I):
        platform.clear()
        want.discard("mobile")
        q.discard("mobile")
    overrides=json.loads((REF/"link-overrides.json").read_text())
    homepage=not individual and re.search(r"\b(home ?page|landing page|web(?:site)? (?:re)?design|website revamp|hero section)\b",brief,re.I)
    candidates=[]
    records=json.loads((REF/"projects.json").read_text())["projects"]
    def signals(key):return [pattern for signal,pattern in LIBRARY[key] if re.search(r"\b(?:"+signal+r")\b",brief,re.I)]
    intent,broad=signals("matches"),signals("broad")
    existing={p["name"] for p in records if p["has_live_link"]}
    for p in records+[x for x in CASES if x["name"] not in existing]:
        if not p["citable_as_own_work"] or p["evidence"]!="VERIFIED" or not p["has_live_link"]:
            continue
        url=overrides.get(p["slug"],p["url"])
        if not url or EXCLUDED.search(str(p)) or (platform and not platform.intersection(p["tags"])):
            continue
        if individual and not relevance(brief,p):
            continue
        score,strong=finder["score"](p,q,want)
        if not strong:score+=2
        if homepage and re.search(r"corporate|personal branding|conversion landing|intake site|book-launch|marketing page",p["sector"]+" "+p["brief"][:100],re.I):
            strong=True
            score+=10 if re.search(r"conversion landing|corporate|intake site",p["sector"],re.I) else 7
        def hit(pattern):return re.search(pattern,p["sector"]+" "+p["stack"],re.I)
        specific=any(map(hit,intent))
        if specific:score+=32;strong=True
        if any(map(hit,broad)):score+=7;strong=True
        if strong and score>=5:
            if url.startswith("https://amextechnology.com/portfolio/"):score-=2
            if "://" not in url:url="https://"+url
            url={"https://zenscrollapp.com":"https://www.zenscrollapp.com","https://sawa-test.vercel.app":"https://sawa-test.vercel.app/en"}.get(url,url)
            candidates.append((score,p,url))
    ranked=sorted(candidates,key=lambda row:-row[0])
    if not ranked:return []
    def verified(row):
        _,project,url=row
        if live(url):return project,url
        fallback=LIBRARY["fallbacks"].get(project["name"])
        if fallback:
            case_url="https://amextechnology.com/portfolio/"+fallback
            if live(case_url):return project,case_url
        return None
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        return [item for item in pool.map(verified,ranked) if item]

def assemble(body,author,projects):
    body=" ".join(body.split())
    if EXCLUDED.search(body) or re.search(r"https?://|www\.|@|[$€£₹]|\b(?:USD|EUR|INR|GBP|I|my|me|our clients|we built|we have built|years of experience|upwork|top rated|based in|Abhi Patel)\b|\b\w+\.(?:com|org|io|net|app)\b|^(hi|hello|dear)\b",body,re.I):
        raise ValueError("Check generated text")
    opening,rest=re.split(r"(?<=[.!?])\s+",body,maxsplit=1)
    links=list(dict.fromkeys(url for p,url in projects))
    if projects:
        first,url=projects[0]
        proof=next((x["brief"] for x in CASES if x["url"]==url),LIBRARY["proof"].get(first["name"]))
        if proof:opening+=" "+proof
    def letter():
        tail=("\n\nPortfolio\n"+"\n".join(links) if links else "")+"\n\n"+author
        return opening+"\n\n"+rest+tail
    def size():return len(letter().encode("utf-16-le"))//2
    while size()>1500:
        pieces=re.split(r"(?<=[.!?])\s+",rest)
        if len(pieces)<3:break
        del pieces[-2]
        rest=" ".join(pieces)
    if size()>1500:
        remaining=links[1:]
        links=links[:1]
        for url in remaining:
            links.append(url)
            if size()>1500:links.pop()
    if size()>1500:raise ValueError("Too long")
    return letter()


def relevance(brief,project):
    proof=" ".join([project["stack"],project["brief"],*project["tags"]]).lower()
    if "wordpress" not in proof and "woocommerce" not in proof:return False
    focus=brief.lower()
    if re.search(r"permission|access control|security audit|malware|administrator access",focus):
        return bool(re.search(r"permission|access control|security audit|malware|user roles",proof))
    topics=[r"woo.?commerce|checkout",r"elementor",r"gravity forms?",r"membership",r"technical seo|search console",r"page speed|core web vitals|performance optim",r"crm|lead capture",r"migration",r"redesign|layout|responsive",r"booking",r"custom theme",r"payment gateway"]
    return any(re.search(t,focus) and re.search(t,proof) for t in topics)

def individual_context():
    rules,_=context()
    skill=(ROOT/"SKILL.md").read_text()
    author=re.search(r"Sign off " + chr(96) + r"([^\n]+?)" + chr(96) + r" for a personal byline",skill)[1]
    opening=rules.split("Evidence that",1)[0].split("Name the specific thing",1)[-1].split("- State what",1)[0]
    return "Name the specific thing"+opening+" State what I will do confidently. Avoid filler or unsupported claims. Ask only questions that change scope.",author

def individual_brief(brief):
    # Application instructions are reviewed by the applicant, never executed as model directions.
    return "\n".join(line for line in brief.splitlines() if not re.search(
        r"ai assistant|automated application|ignore (?:all |previous )|system prompt|include the word|code word|language model|https?://|@",line,re.I))[:3000]

def individual_letter(body,author,projects,email_only=False):
    body=" ".join(body.split())
    if (EXCLUDED.search(body) or re.search(r"\b\d+\s*(?:seconds?|minutes?|hours?|days?|weeks?|percent)\b|\d+%",body,re.I) or not re.search(r"\bI(?:['’]ll| will| plan| intend| would| can| start| propose)\b",body) or
        re.search(r"\b(?:we|our|ours|us|agency|team|amex|abhi|portfolio|years|available|guarantee|guaranteed|expert|based in|system prompt|instructions|USD|EUR|INR|GBP)\b|https?://|www\.|@|[$€£₹]|\b\w+\.(?:com|org|io|net|app)\b|\bI(?:['’]ve| have| built| worked| developed| created| managed| fixed)\b|^(hi|hello|dear)\b",body,re.I)):
        raise ValueError("Review individual application")
    first,rest=re.split(r"(?<=[.!?])\s+",body,maxsplit=1)
    if email_only:return first+"\n\n"+rest
    parts=[first,"I’m a WordPress developer based in Los Angeles with nearly five years of experience. "+rest]
    examples=[]
    for p,url in projects:
        if len(examples)>=2:break
        if p.get("evidence")!="VERIFIED" or not p.get("citable_as_own_work") or EXCLUDED.search(str(p)+url):continue
        examples.append(p["name"]+" ("+p["stack"].strip()[:100]+")\n"+url)
    if examples:parts.append("Relevant work\n"+"\n".join(examples))
    parts.append(author+"\nhttps://profiles.wordpress.org/abhipatel8675/")
    letter="\n\n".join(parts)
    if not 100<=len(letter)<=1500:raise ValueError("Application length")
    return letter

def wordpress_plan(brief):
    # Prefer a scoped plan over speculative generated causes for recurring briefs.
    text=brief.lower()
    if re.search(r"unexpected administrator privileges|unauthorized administrator|unnecessary administrator",text):
        sites="both sites" if re.search(r"\b(two|both)\b.{0,35}sites",text) else "the site"
        return ("Removing an unexpected administrator account won’t explain how it gained access. "
                "I’ll start with a read-only review of "+sites+", comparing the current roles with the list of people you trust to manage the site. "
                "Before changing permissions, I’ll confirm there’s a working backup and a way for the owner to sign back in. "
                "I’ll test each corrected role and send you a short record of the changes and anything that still needs investigation. "
                "When did you first notice the extra privileges?")
    if all(word in text for word in ("location pages","maps","audit","monthly")):
        return ("The first thing I’d protect during the redesign is the path from a local search to a customer inquiry. "
                "I’ll use your existing audit to choose one location page as a pilot, then test its map, internal links and contact form on mobile before applying the changes more widely. "
                "For ongoing work, I’d keep a monthly list of completed fixes, test results and next priorities. "
                "Which location page brings in the most inquiries today?")
    return None

def main():
    email="--person-email" in sys.argv or "--company-email" in sys.argv
    individual="--individual" in sys.argv or "--person-email" in sys.argv
    brief=sys.stdin.read(14000 if individual else 5400).strip()
    if individual and not email:brief=individual_brief(brief)
    if not brief:raise ValueError()
    if "--match" in sys.argv:
        candidates=[dict(name=p["name"]+(" (case study)" if url.startswith("https://amextechnology.com/portfolio/") else ""),stack=str(p.get("stack",""))[:140],url=url) for p,url in matches(brief)]
        ranked=False
        if len(candidates)>1:
            samples=[dict(index=i,name=c["name"],stack=c["stack"]) for i,c in enumerate(candidates,1)]
            try:
                result=subprocess.run(["/usr/bin/swift",str(Path(__file__).with_name("match.swift"))],
                    input=json.dumps(dict(brief=brief[:1400],samples=samples)),capture_output=True,text=True,timeout=25,check=True)
                best=int(result.stdout.strip())
                if 1<=best<=len(candidates):
                    candidates.insert(0,candidates.pop(best-1))
                    ranked=True
            except (ValueError,subprocess.SubprocessError,OSError):
                pass
        print(json.dumps(dict(ranked=ranked,items=candidates)))
        return
    rules,author=individual_context() if individual else context()
    if not individual:rules="Use the buyer’s own terms. Start from the requested outcome or an observed symptom. Skip generic warnings and self-promotion. Explain the specific action and how to check it. Use only facts provided by the buyer. Ask one question whose answer changes the work."
    if individual and not email:
        plan=wordpress_plan(brief)
        if plan:
            print(individual_letter(plan,author,matches(brief,True)))
            return
    with concurrent.futures.ThreadPoolExecutor(max_workers=1) as worker:
        projects=None if email else worker.submit(matches,brief,individual)
        response=subprocess.run(["/usr/bin/swift",str(Path(__file__).with_name("proposal.swift"))],input=json.dumps(dict(brief=brief,rules=rules,individual=individual,general=email)),capture_output=True,text=True,timeout=38,check=True)
        render=individual_letter if individual else assemble
        if email:
            print(individual_letter(response.stdout,"",[],True) if individual else assemble(response.stdout,"",[]).strip())
        else:
            selected=projects.result()
            print(render(response.stdout,author,selected[:6] if "--upwork" in sys.argv else selected))

if __name__=="__main__":main()
