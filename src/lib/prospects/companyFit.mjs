// Match what the buyer is commissioning, regardless of who authored the post.
const service = /\b(?:web(?:sites?| apps?| design\w*| dev\w*| agency)|landing page|wordpress|woocommerce|shopify|wix|kajabi|e-?commerce|mobile|android|ios|apps?|react|flutter|full[- ]?stack|mern|next\.js|node\.js|python|java|front[- ]?end|back[- ]?end|software|developers?|development (?:partner|team|agency)|saas|mvp|apis?|crm|go\s*high\s*level|ghl|ai (?:agents?|assistants?|bots?|chatbots?|automation|integration|solution|development|workflow)|llms?|chatbots?|automat\w*|zapier|n8n|ui|ux|figma|product design\w*|brand(?:ing| identity| designer)|graphic design\w*|logo|seo|aeo|geo specialist|digital (?:agency|marketing)|email marketing|(?:google|meta|facebook) ads|devops|vps|hosting|microsoft 365|webflow|dashboard|authentication|social login)\b/i;
const excluded = /\b(?:no (?:recruiters? (?:or |and )?)?(?:agenc(?:y|ies)|teams?|companies|outsourcing|vendors?|c2c)|(?:agencies|companies|teams) (?:please )?(?:do not apply|not (?:allowed|accepted|eligible))|only (?:individuals?|freelancers?)|(?:individuals?|individual freelancers?|freelancers?|w-?2) only|individual applicants only|individual contributors? only|no agency applications|direct hire|in[- ]house only|unpaid|volunteer|equity[- ]only|commission[- ]only|internship|position filled|role filled|applications closed|no longer hiring|not hiring|open to work|opentowork|(?:i|we) need (?:a )?(?:job|clients)|no remote|remote (?:not allowed|unavailable)|individual rather than|staff augmentation|independent (?:web )?(?:developer|freelancer)|seeking work|hire me|for hire|available for (?:work|hire|projects)|looking for (?:a |my next )?(?:job|work|clients|opportunities)|my (?:portfolio|resume|cv)|willing to relocate|book a (?:free )?(?:call|demo)|are you looking for|do you need|we (?:build|offer|provide|specialize in)|i (?:offer|specialize in)|we can help you|i can help you|looking for leads|we are a (?:digital|web|software) agency offering|case study|how we built|we helped|join our team|employee benefits|annual salary|salaried|permanent (?:position|role|job)|send (?:your )?(?:resume|cv)|job opening|hiring alert)\b/i;
const closedRequest = /\b(?:project|job|role|position|opening|applications?)\s+(?:(?:is|are|was|were|has been|have been)\s+)?(?:now\s+)?(?:closed|cancelled|canceled|withdrawn|filled)\b/i;
const remoteProhibited = /\bremote(?: work| working)? (?:is )?(?:not (?:permitted|allowed|available|possible)|prohibited)\b/i;
// "Not an agency" can describe the buyer or restrict who may apply.
function excludesAgency(text) {
  const requirements = text.replace(/\b(?:we(?: are|['’]re)|i(?: am|['’]m)) not an agency\b/gi, "");
  return /\bnot an agency\b/i.test(requirements);
}

const scope = /\b(?:build|develop|fix|redesign|design|implement|integrate|launch|automate|migrate|create|rebuild|set up|setup|update|repair|maintain|deploy|deliver|project[- ]based|fixed[- ](?:price|budget)|outsourc\w*|rfp|quote|proposal|agency|agencies|vendor|studio|development partner|freelance|consultancy)\b/i;
const ask = /\b(?:(?:i|we|our (?:team|company|client|business)|my client)\s*(?:['’]m|['’]re|am|are)?\s*(?:need|needs|want|looking for|looking to hire|seeking|hiring)|(?:can (?:anyone|someone)|please) recommend|does anyone know|^\s*(?:help with|redesign our|looking for|seeking|need|hiring|request for proposals?|rfp|wanted))\b/i;

export function companyFit(raw, marketplace = false) {
  const text = (raw || "").normalize("NFKC").replace(/https?:\/\/\S+|\S+@\S+/gi," ").replace(/#(\w+)/g,"$1").replace(/[ \t]+/g," ").trim();
  if (!service.test(text) || excluded.test(text) || excludesAgency(text) ||
      closedRequest.test(text) || remoteProhibited.test(text)) return false;
  if (/\b(?:on[- ]?site|in[- ]office|hybrid|office[- ]based|relocation required)\b/i.test(text) &&
      !/\b(?:or remote|remote (?:is )?(?:ok|available|possible)|fully remote|remote or hybrid)\b/i.test(text)) return false;
  if (/\b(?:full[- ]?time|permanent|part[- ]?time|40 hours (?:a|per) week)\b/i.test(text) &&
      !/\b(?:agencies (?:welcome|accepted)|agency partner|or (?:freelance|contract)|project[- ]based)\b/i.test(text)) return false;
  if (marketplace) return true;
  if (/\b(?:job description|apply now|benefits package|join our growing team|years (?:of )?experience required|salary range|hiring (?:for )?(?:a |an )?(?:sdr|sales rep|recruiter)|we are hiring for)\b/i.test(text) && !/\b(?:agency partner|agencies welcome|request for proposals)\b/i.test(text)) return false;
  return text.split(/[!?\n]|\.\s+/).some(line=>{
    const cue = ask.exec(line.trimStart());
    const request = line.trimStart().slice(cue?.index ?? 0, (cue?.index ?? 0)+175);
    if (/^(?:help with|redesign our) /i.test(request) && service.test(request)) return true;
    if (!service.test(request) || /\b(?:you need|we needed|if you|when you|why you|no longer need|want to (?:share|learn|show|teach|explain)|needed to|don.t need|looking for inspiration)\b/i.test(line)) return false;
    if (/\bhiring\b/i.test(request) && !scope.test(request)) return false;
    if (!cue && /\b(?:i|we|they|client|he|she|you) (?:needed|wanted)\b/i.test(request)) return false;
    if (!cue && !/\b(?:needed|wanted|rfp|seeking proposals)\b/i.test(request)) return false;
    return scope.test(request) || /\b(?:needed|wanted|rfp|seeking proposals)\b/i.test(request) || /\b(?:need|looking for|seeking|want|hiring|recommend) (?:an? |our )?(?:[\w/-]+ ){0,3}(?:developers?|designers?|website|app|chatbots?|ai agents?|specialist|expert|team|help|partner|agency|developer)\b/i.test(request);
  });
}

export function freshPost(date, now=Date.now()) {
  const t = typeof date==="number" ? date : Date.parse(date || "");
  return t <= now && t >= now-86400000;
}

export function rejectedPost(p) {
  return p.status === "filtered" || p.ai?.is_buyer === false || Boolean(p.ai?.error);
}

export function activeCompanyLead(p, now=Date.now()) {
  if (p.status !== "new" || rejectedPost(p)) return false;
  if (p.origin === "manual") return true;
  return freshPost(p.posted_at,now) && companyFit([p.title,p.body].join("\n"),p.community==="Freelancer Contests");
}
