// Only reviewed claims, and only when the case is still in the published portfolio.
type Case = [RegExp, string, string, string, string, string];
const cases: Case[] = [
  [/\b(portal|calculator|investment dashboard)\b/i, "wolfe-property", "Wolfe Property Portal", "A property calculator your clients can use", "Our Wolfe Property Portal combines a private client area with a property investment calculator.", "Would you like a sketch showing how clients could compare two properties?"],
  [/\b(real[ -]estate|proptech|realtors?|property|properties)\b/i, "tiancheng-development-group", "TianCheng Development Group", "A property page that leads to an inquiry", "For TianCheng Development Group, we built a real estate website showcasing their development work.", "Would it help to see a property page with photos, key details and a viewing request together?"],
  [/\b(seo|aeo|geo expert|search visibility)\b/i, "we-are-tag-group", "The TAG Group", "A search visibility check", "We helped The TAG Group correct a Google result that showed a bare address instead of the page title.", "Would a sample audit separating search clicks from AI citations help?"],
  [/\b(food|bakery|restaurant|catering|beverage|foodservice)\b/i, "buttercream-bus", "Buttercream Bus", "A simpler way to order from your website", "For Buttercream Bus, a mobile bakery, we built a site where customers can find the truck and pre-order.", "Would a quick sketch of the ordering page help?"],
  [/\b(recipe|kitchen|meal planning)\b/i, "fine-eat-ap", "Fina Eat", "From ingredients to a shopping list", "Our Fina Eat project turns ingredients into recipes and shopping lists.", "Would a sketch of the first three screens help?"],
  [/\b(booking|appointments?|clickfunnels)\b/i, "divine-reach", "Divine Reach", "Getting bookings onto customers’ calendars", "For Divine Reach, we traced why confirmed bookings were missing from calendars and designed a one-click fix.", "Would a quick check of your booking flow help?"],
  [/\b(lead capture|web forms?|contact forms?)\b/i, "portland-self-defense-crm", "Portland Academy", "Getting website leads into your CRM", "We repaired Portland Academy’s website connection to GoHighLevel so staff could see each inquiry and where it came from.", "Would a sample showing how a form reaches the right person help?"],
  [/\b(crm|go\s*high\s*level|ghl|wavv|sales pipeline)\b/i, "wavv-ghl-integration", "Wavv and GoHighLevel", "One update for your sales team", "We connected a real estate team’s phone system to GoHighLevel so reps could update a deal without entering it twice.", "Would it help if I sketched how one inquiry could move from first contact to a follow-up in your CRM?"],
  [/\b(quoting|production scheduling|manufacturing software|window manufacturer)\b/i, "ultra-windows", "Ultra Windows", "From quote to production", "For Ultra Windows, we connected custom quotes to orders and production scheduling.", "Would a sample order flow for your team help?"],
  [/\b(dental|dentist)\b/i, "molar-ai", "Molar AI", "Social posts for your dental practice", "Our Molar AI project prepares social posts for dental practices.", "Would a sample post for one of your services be useful?"],
  [/\b(email outreach|cold email|email marketing|outbound email)\b/i, "periscope-email", "Periscope Email", "A first email based on company news", "We built Periscope Email to turn company news into tailored sales emails.", "Would you like to see an example for one kind of buyer?"],
  [/\b(ai (sales|voice|calling)|voice agents?|ai agents?|chatbots?)\b/i, "dialogix", "Dialogix", "How your assistant could handle an inquiry", "Our Dialogix project handles sales conversations across calls, email and text.", "Would a sample conversation showing when a person takes over help?"],
  [/\b(shopify|jewel(?:lery|ry))\b/i, "aquamarise", "Aquamarise", "A simpler product page for your store", "We built a Shopify store for Aquamarise, a jewelry brand.", "Would a sketch of how shoppers could compare options on mobile help?"],
  [/\b(wellness|menopause|women.s health)\b/i, "herruby-app", "Herruby", "A first look at your wellness app", "We worked on Herruby, a mobile wellness app for women in midlife.", "Would a short outline of the first visit help?"],
  [/\b(plumb\w*|roof\w*|carpet|cleaning|hvac|home services?)\b/i, "whartoncarpetcleaning", "Wharton Carpet Cleaning", "Turning service visits into quote requests", "We built a site for Wharton Carpet Cleaning that helps customers request service.", "Would you like a sample quote form for your business?"],
  [/\b(directory|manufacturer search|supplier search)\b/i, "firmsledger", "FirmsLedger", "Helping buyers find the right supplier", "We built FirmsLedger so buyers can find manufacturers by category and state.", "Would a sample search page for your directory help?"],
];

export function proposal(text: string, rows: PortfolioEntry[]) {
  if (/\b(no links|no pitches|no agencies|no dms?|do not contact|position filled|no longer hiring|not looking for)\b/i.test(text)) return;
  const published = rows.map(row => row.slug);
  const site = /\b(website|web site|web design|web dev\w*|wordpress|landing page|online store|ecommerce|e-commerce|shopify|ordering site)\b/i.test(text);
  const app = /\b(apps?|ios|android|flutter|mobile)\b/i.test(text);
  const manufacturing = /\b(manufactur\w*|wholesale|distributor\w*)\b/i.test(text);
  const property = /\b(real[ -]estate|proptech|realtors?|property|properties)\b/i.test(text);
  const portal = /\b(portal|calculator|investment dashboard)\b/i.test(text);
  const fit = cases.find(([pattern,slug]) => {
    if (!published.includes(slug) || !pattern.test(text)) return false;
    switch (slug) {
      case "wolfe-property": return property && portal;
      case "tiancheng-development-group": return site && !portal && !/\b(crm|ghl|gohighlevel|chatbot|automation|seo|ads)\b/i.test(text);
      case "buttercream-bus": return site && !/\b(recipe app|crm|erp)\b/i.test(text);
      case "fine-eat-ap": case "herruby-app": return app;
      case "whartoncarpetcleaning": case "aquamarise": return site;
      case "divine-reach": return /\b(funnel|calendar|ghl|gohighlevel|clickfunnels)\b/i.test(text);
      case "molar-ai": return /\b(social media|social posts|instagram|content creation)\b/i.test(text);
      case "firmsledger": return site || app || manufacturing;
      default: return true;
    }
  });
  if (/\b(flutter|android|ios)\b/i.test(text) && /\b(repair|fix|crash\w*|debug\w*)\b/i.test(text)) return;
  const alternative = related(text, rows);
  if (!fit) return alternative;
  // Prefer a new industry-specific project over a general service example.
  if (alternative && !property && alternative.url !== "https://amextechnology.com/portfolio/" + fit[1] &&
      !/\b(crm|gohighlevel|ghl|food|bakery|restaurant|catering|beverage)\b/i.test(text)) return alternative;
  const [,slug,name,headline,proof,ask] = fit;
  let subject = headline, next = ask;
  if (slug === "buttercream-bus" && manufacturing) {
    subject = "A sample request page for wholesale buyers";
    next = "For your food manufacturing site, I’d let buyers choose a product, pack size and quantity before requesting a quote. Would a sample page help?";
  }
  if (slug === "wavv-ghl-integration" && /\b(operations?|custom|inventory|orders?|quot\w*)\b/i.test(text)) {
    subject = "A first workflow for your custom CRM";
    next = "For your CRM, I’d put the owner, next task and due date on each customer record. Would you like a mockup using one of your workflows?";
  }
  const url = "https://amextechnology.com/portfolio/" + slug;
  return {name, url, subject, proof, ask, body: "Hi, I’m Abhi Patel from Amex Technology. " + proof + "\n" + url + "\n\n" + next};
}

export type PortfolioEntry = {
  slug: string; title: string; category: string; tags: string[]; shortDesc: string;
};
export function portfolioIndex(rows: PortfolioEntry[]) {
  return rows.map(({slug,title,category,tags,shortDesc}) => ({slug,title,category,tags,shortDesc}));
}

const tasks: [RegExp,string,string][] = [
  [/\b(crm|ghl|gohighlevel|sales pipeline)\b/i,"CRM","a sample customer record"],
  [/\b(portal|dashboard|calculator)\b/i,"client portal","a sketch of the main screen"],
  [/\b(shopify|woocommerce|e-?commerce|online store)\b/i,"online store","a sample product page"],
  [/\b(android|ios|mobile|flutter|apps?)\b/i,"app","a sketch of the first two screens"],
  [/\b(email marketing|newsletters?|outreach email)\b/i,"email campaign","a sample opening email"],
  [/\b(seo|search rankings?|organic search)\b/i,"search visibility","a short list of pages to improve first"],
  [/\b(ppc|paid media|google ads|facebook ads|meta ads)\b/i,"ad campaign","a sample ad and matching landing page"],
  [/\b(graphic design|brand identity|logo design)\b/i,"design","a sample visual direction"],
  [/\b(ai|chatbots?|automation|automated)\b/i,"automation","a sample workflow"],
  [/\b(web|websites?|wordpress|landing page|webflow|wix|web design|web development|web developer)\b/i,"website","a homepage outline"],
  [/\b(software|saas|platform|system)\b/i,"software","a sample workflow"],
];
const common = new Set(("looking someone wanted seeking hiring help need team freelance freelancer agency company custom business client project developer expert building build design designer development service platform work online brand first with from have that this your into which their other will full stack using create front backend user site redesign small professional experience responsive want make existing based").split(" "));
function terms(s: string) {
  return new Set(s.toLowerCase().replace(/real[ -]estate|realtors?|properties|proptech/g,"property")
    .replace(/healthcare|health care/g,"medical").replace(/e-commerce/g,"ecommerce")
    .split(/[^a-z0-9]+/).map(w=>w.length>5?w.replace(/s$/,""):w)
    .filter(w=>w.length>=4 && !common.has(w) && !tasks.some(([re])=>re.test(w))));
}

function related(text:string, rows: PortfolioEntry[]) {
  const task = tasks.find(([re])=>re.test(text));
  if (!task) return;
  const [pattern,service,offer]=task;
  const wants=terms(text);
  let best: PortfolioEntry | undefined;
  let high=0;
  for (const row of rows) {
    const {title,slug,shortDesc,category,tags}=row;
    if (!/^[a-z0-9-]+$/i.test(slug) || !shortDesc || !title || shortDesc.length>270 ||
      /https?:|www\.|@|\n|in progress|unfinished|coming soon/i.test(title+" "+shortDesc)) continue;
    const labels=title+" "+tags.join(" ");
    const summary=labels+" "+category+" "+shortDesc;
    if (!pattern.test(summary)) continue;
    if (service==="website" && !/\b(website|wordpress|web design|landing page|webflow|wix|site|storefront)\b/i.test(summary)) continue;
    if (service==="app" && /\b(mobile|ios|android)\b/i.test(text) && !/\b(mobile|ios|android|flutter|react native)\b/i.test(summary)) continue;
    const important=terms(labels);
    const matches=[...terms(summary)].filter(w=>wants.has(w));
    const score=matches.reduce((sum,w)=>sum+(important.has(w)?3:1),0);
    if (score>high && (score>=2 || matches.includes("property"))) {best=row; high=score;}
  }
  if (!best) return;
  const name=best.title.split(/ — | - /)[0];
  const url="https://amextechnology.com/portfolio/"+best.slug;
  const proof=name+" — "+best.shortDesc;
  const subject="An example for your "+service+" project";
  const ask="Would "+offer+" for your project be useful?";
  return {name,url,subject,proof,ask,body:"Hi, I’m Abhi Patel from Amex Technology. Your "+service+" request reminded me of this project.\n\n"+proof+"\n"+url+"\n\n"+ask};
}

// Provide a useful first step even when there is no case study to cite.
const outlines: [RegExp,string,string,string][] = [
  [/\b(flutter|app repair|app crashes)\b/i, "Tracking down the app failure", "I’d reproduce the failure on a test account, compare the app and server logs, then add a regression test before releasing the fix.", "Could you share the affected app version?"],
  [/\b(google ads|meta ads|paid search|paid social|ppc)\b/i, "Measuring paid campaigns by qualified leads", "I’d separate search and social leads, then trace each one through to a booking or sale. That shows where to move budget even when a cheaper click looks tempting.", "Would a one-page sample report help?"],
  [/\b(b2b|client acquisition|digital marketing)\b/i, "A small test for qualified leads", "I’d test one customer segment with a single offer and track which conversations become qualified opportunities.", "Would you like to see the qualification criteria I’d start with?"],
  [/\b(graphic design\w*|brand identity|illustrator|ui\/ux)\b/i,"Two directions for your design brief","I’d start with two visual directions using the same brief, then test the stronger one at phone and desktop sizes before producing the full set.","Would a quick outline of the first design review help?"],
  [/\b(angular|software developer)\b/i,"A first milestone for your software project","I’d take one user workflow and deliver it with tests and a short handover so your team can review the code early.","Would a sample milestone plan help?"],
  [/\b(website|web design|wordpress)\b/i,"A first page for your website","I’d sketch the main page around the action you want visitors to take and test it on a phone before building the rest.","Would you like a sample page outline?"],
];
export function pitch(text:string, rows:PortfolioEntry[]) {
  if (/\b(no links|no pitches|no agencies|no dms?|do not contact|position filled|no longer hiring|not looking for)\b/i.test(text)) return;
  const project=proposal(text,rows);
  if(project)return project;
  const outline=outlines.find(([re])=>re.test(text));
  if(!outline)return;
  const [,subject,idea,ask]=outline;
  const deadline=/\b(registration|deadline|bids close)\b/i.test(text);
  return {subject,name:"",url:"",body:deadline
    ? "Hi, is registration still open for your project? "+idea+" I can share a short approach if you’re still accepting proposals."
    : "Hi, I’m Abhi Patel from Amex Technology. "+idea+"\n\n"+ask};
}
