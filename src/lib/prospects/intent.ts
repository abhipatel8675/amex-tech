export const REQUESTS = [
  ["Graphic design", /\b(graphics? design\w*|visual designer|motion design\w*|ui\/ux|ux designer|ui designer|product designer|figma|brand designer|logo designer|illustrator|brand identity)\b/i, "Which designs do you need first, and do you already have brand guidelines?"],
  ["GoHighLevel", /\b(go\s*high\s*level|ghl)\b/i, "I’d start by tracing one new inquiry from the form to a booked call. Do you need help setting up GoHighLevel or fixing a step that already exists?"],
  ["Online store", /\b(shopify|woocommerce|e-?commerce|online store)\b/i, "I’d check the steps between choosing a product and paying on a phone. Are you setting up a new store or changing an existing one?"],
  ["Apps", /\b(mobile apps?|an app|ios|android|flutter|react native|app developers?)\b/i, "I’d start with one task someone should be able to finish on their phone. What’s the most important thing the first version needs to do?"],
  ["AI and automation", /\b(ai agents?|chatbots?|ai assistants?|automating|automate|automation|zapier|n8n)\b/i, "I’d start with one task your team repeats and let someone check the result before it goes out. Which step takes up the most time today?"],
  ["Marketing", /\b(seo|geo expert|aeo|generative engine optimi[sz]ation|answer engine optimi[sz]ation|social media|paid media|paid social|performance marketing|media buyer|paid search|ppc|google ads|meta ads|facebook ads|email marketing|digital marketing|local search)\b/i, "I’d start by checking which visits actually turn into calls or quote requests. Which service would you most like to get more inquiries for?"],
  ["Websites", /\b(web ?sites?|website developer|web (?:design\w*|dev\w*)|wordpress|webflow|wix|landing pages?|site redesign)\b/i, "I’d start with the page your customers see first and make the next step easy on a phone. Do you want more calls, bookings or quote requests?"],
  ["Hosting", /\b(vps|web hosting|hostinger|devops|server (?:setup|migration|deployment)|linux server)\b/i, "Which application should be deployed first, and what downtime is acceptable for the move?"],
  ["Software", /\b(developers?|engineers?|programmers?|full[- ]?stack|software|crm|web apps?|web applications?|saas|react|next\.js|python|mvp)\b/i, "I’d break the work into a small first version you can try before adding more. Which part needs to work first?"]
] as const;

export const SEARCHES = [
  "looking for a development agency","need a chatbot","looking for an automation expert","looking for a UI/UX designer",
  "looking for a website developer","looking for an app developer","looking for a web developer",
  "hiring a web developer","hiring an app developer","need an app built","seeking a website designer",
  "looking for someone to build an app","website redesign needed","hiring a graphic designer",
  "hiring a software developer","seeking an SEO specialist","looking for a media buyer",
  "hiring a GoHighLevel specialist","looking for a Facebook Ads specialist","need a mobile app",
  "GoHighLevel", "GHL expert", "need a website", "looking for a web designer", "need a Shopify developer", "looking for an SEO expert", "need an AI agent", "need a chatbot", "looking for a mobile app developer", "looking for a graphic designer", "need a logo designer", "looking for a Google Ads specialist", "need help with Meta Ads", "looking for an email marketing specialist", "need a custom CRM", "looking for a software developer", "looking for a GoHighLevel expert", "looking for an automation specialist", "looking for an AEO expert", "looking for a GEO expert"];
const ask = /\b(?:looking (?:for|to hire)|seeking|hiring|hire|recommend(?:ations?)?|in search of|anyone know|can someone|wanted|request for proposals|seeking freelancer|need(?:s)? (?:an? |someone |help |to hire |to build |to fix ))\b/i;
const seller = /\b(?:is anyone looking for (?:a |an )?(?:freelancer|designer|developer)|i(?:['’]m| am) (?:a |an )?freelance [^.?!\n]{1,65}[.?!]\s*(?:is anyone|anyone looking|i can)|for hire|hire me|available for (?:work|hire|projects)|looking for (?:a )?(?:job|work|clients)|seeking work|my portfolio|i (?:build|offer|sell|design)|we (?:offer|sell)|do (?:you|i) need|are you looking for|you need|don.t need|doesn.t need|maybe we need|need a website (?:to|where|that|for your)|looking for (?:my|our) next|looking for a new job|no agencies|no longer (?:hiring|looking)|position filled|role filled|unpaid|equity.only|no budget|not hiring)\b/i;
export function analyzeRequest(text: string, listing=false) {
  const service = REQUESTS.find(([,pattern])=>pattern.test(text));
  const blocked = seller.test(text) || (!listing && /\b(?:when did you last need|how much does it cost to hire|book your free|use coupon code|price.beat promise|need a therapist|need a new website moments|website to stare at|need a website or want to learn|they need a mobile app|we can build your|save \d+ percent)\b|(?:^|\s)#ad\b/i.test(text));
  const explicit = !!service && !blocked && (listing || text.split(/[.!?\n]/).some(line=>{
    const cue=line.match(ask);
    if (cue && service[1].test(line.slice(cue.index, (cue.index??0)+90))) return true;
    const hit = line.match(service[1]);
    if (!hit) return false;
    const after = line.slice((hit.index??0)+hit[0].length);
    return /^\s+(?:(?:developer|expert|specialist|designer|help|contractor)\s+)?(?:needed|wanted)\b/i.test(after) ||
      /^\s*(?:\[?hiring\]?|seeking freelancer|paid gig)\b/i.test(line);
  }));
  const price = text.match(/(?:[$€£]\s?\d[\d,.]*[kK]?|\b\d[\d,.]*\s?(?:USD|EUR|GBP)\b)/)?.[0];
  const urgent = /\b(asap|urgent|this week|immediately|today)\b/i.test(text);
  const score = explicit ? 6+Number(!!price)*2+Number(urgent)+Number(/\b(paid|contract|freelance|budget)\b/i.test(text)) : 0;
  return {service:service?.[0]??"Other", blocked, explicit, score, price, urgent, draft:explicit?service?.[2]:undefined};
}

export function initialReview(title:string|null, body:string|null, platform:string) {
  const r=analyzeRequest([title,body].join("\n"),platform==="jobboard");
  return r.explicit ? {score:r.score, draft:r.draft, ai:{category:r.service, reason:"Matched a project request. Confirm scope and availability in the original post.", urgency:r.urgent?"high":"medium"}} : {score:0,ai:{},draft:null};
}
