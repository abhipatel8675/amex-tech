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
    if (service==="website" && !/\b(website|wordpress|web design|landing page|webflow|wix|storefront)\b/i.test(labels+" "+shortDesc)) continue;
    if (service==="website" && /security audit|admin permission/i.test(text) && !/security|permission/i.test(summary))continue;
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

// Keep the proposed work independent of the case study so both voices get a full reply.
type Approach = [RegExp,string,string,string];
const approaches: Approach[] = [
  [/album (cover|packaging|artwork|art)|record sleeve/i,"Cover art and packaging for your album",
    "I’d like to design the artwork for your release. One direction I’d explore is a single image that reads clearly as a streaming thumbnail, with details from the image carried onto the spine and back cover. I’d show you the cover at both sizes before laying out the track list and credits.",
    "Could you send one track and let me know whether you’re releasing digitally, on CD or on vinyl?"],
  [/poster (revision|layout|design)|graphic design[^.]{0,30}poster/i,"Revising your poster for print",
    "I can revise your poster while keeping the parts of the design you like. I’d check what catches the eye from a distance, then adjust type size, spacing and contrast so the key details are easy to find. I’d send a side-by-side proof before preparing the print file.",
    "Could you share the current poster and the final print size so I can estimate the work?"],
  [/streetwear/i,"Streetwear graphics and a first garment mockup",
    "I’d like to work on the graphics for your streetwear line. I’d try a small chest mark paired with a larger back graphic, then show both on a mockup in the actual garment color. Once you choose a direction, I’d prepare the artwork to your printer’s specifications.",
    "Which garment are you starting with, and will the design be printed or embroidered?"],
  [/vector (art|illustration|graphic)|vectoriz/i,"A clean, scalable version of your artwork",
    "I can redraw the artwork as editable vector paths, keeping the original proportions and cleaning up the edges. I’d overlay the drawing on the original for comparison and check the smallest details at print size. I can deliver an editable SVG and a print PDF.",
    "Could you share the clearest copy you have and tell me where the artwork will be used?"],
  [/non[- ]?profit (site|website)|website for (a |our )?nonprofit/i,"A clearer homepage for your nonprofit",
    "I’d design the homepage around one story that shows who you help. A visitor on a phone should be able to go straight from that story to volunteering, donating or finding a service. I’d mock up that path first and show your staff how to update the page themselves.",
    "Which action matters most to your organization right now?"],
  [/interactive (website|web design)(?!.*3d)/i,"An interactive homepage you can try on a phone",
    "I’d like to build a short, working preview of your homepage. For example, visitors could tap an image to reveal the story behind it, with the same content accessible by keyboard. I’d test the interaction on a phone and include a reduced-motion version before building out the remaining pages.",
    "Is there a site you like for its interactions, or a particular moment you want visitors to remember?"],
  [/zoho crm/i,"Zoho CRM setup and follow-up checks",
    "I can help keep your Zoho CRM records and follow-ups in sync. I’d trace a test lead from entry to assignment, check for duplicate records and verify that the right person gets a reminder. I’d document the changes so your team can adjust the rules later.",
    "Which part of Zoho takes the most time right now, entering leads, assigning them or chasing follow-ups?"],
  [/ai agents? and workflow automation|python.{0,35}ai integration/i,"A practical test for your AI workflow",
    "I’d start with one task your team repeats every day. For example, an agent could read a request, check for missing details and prepare an entry for someone to approve. I’d test incomplete and duplicate requests alongside routine ones and show you how to review exceptions.",
    "Which two tools should the first workflow connect?"],

  [/security audit|admin permission/i,"Reviewing WordPress access","I’d first review the current roles and recent account changes with you. I’d document any unexpected access, agree on the intended permissions and test changes on a staging copy. The handover would include a before-and-after access list and a checklist for future reviews.","Do you have a list of who should have administrator access?"],
  [/software engineer|java developer|python developer|full[- ]stack|frontend/i,"A first change your team can review","I’d start with a small change from your backlog, trace how the feature works today and agree on a test that shows the expected result. I’d send a focused code change with tests and a short walkthrough so your team can review it in context.","Which part of the application would I work on first?"],

  [/\b3d\b(?=[\s\S]*(?:product|shopping|store|commerce|payment))|(?:commerce|shopping|store)[\s\S]*\b3d\b/i,"A 3D product preview that works on phones","I’d prototype one product so shoppers can rotate it, choose an option and carry that exact choice through checkout. I’d test payment on a phone and include a lightweight image fallback for slower connections. That lets you see how the experience feels before producing the rest of the catalog.","Do you already have a 3D model for the first product?"],
  [/\bangular\b/i,"A first Angular change for your team","I’d start with a small change in an existing Angular screen and trace how it gets and saves data. I’d add tests for the expected result and an unsuccessful save, then share a focused change your team can review against its coding standards.","Which Angular version and testing tools does the team use?"],
  [/\b(?:aeo|geo expert|ai answers)\b/i,"Measuring search traffic and AI visibility","I’d start with a set of questions customers ask and record which pages appear in search results and AI answers. I’d revise one page, then compare clicks and inquiries against its starting numbers. I’d track AI mentions separately so they don’t get counted as visits.","Which product or service should the comparison focus on?"],
  [/\b(?:b2b|client acquisition)\b/i,"Measuring qualified sales conversations","I’d start with one type of customer and agree with sales on what makes an inquiry worth pursuing. I’d test a focused offer, then trace responses through to booked calls and accepted opportunities. My report would show the cost per qualified conversation and why other leads were declined.","What makes a lead a good fit for your sales team?"],
  [/\b(?:paid social|google ads|paid search)\b(?=[\s\S]*\b(?:bids?|registration|proposals due)\b)/i,"Registration for your paid search and social brief","I’m interested in your paid search and social brief. I’d separate searches from people ready to buy from social campaigns reaching new audiences, then compare both using the same sales measure. I can outline the budget split, reporting and first tests in a proposal.","Is registration still open, and where should I submit the proposal?"],
  [/\bgoogle ads\b(?=[\s\S]*\bmeta ads\b)/i,"Comparing Google and Meta campaign results","I’d check whether Google and Meta are taking credit for the same leads, then compare both channels against actual sales or bookings. I can put that into a weekly report your account managers can share with clients, including the next creative or budget test.","Which client account or campaign needs attention first?"],
  [/personal (?:site|website)/i,"A mobile layout for your personal website","I’d start by reviewing the current homepage and choosing the work you most want visitors to see. I’d mock up the introduction, project examples and contact section at phone and desktop sizes, then build the approved layout while preserving links to existing pages.","Which page best represents the style you want to keep?"],
  [/\b(?:ui\/ux|ux\/ui|user interface)\b/i,"From visual direction to a usable screen","I’d take one important screen and show how the typography, illustration and controls work together. I’d test the layout at phone and desktop sizes, then prepare the components and interaction notes so the developer can reproduce the design.","Is there an existing design system I should work from?"],

  [/\b(go\s*high\s*level|ghl)\b/i,"From inquiry to booked call in GoHighLevel","I’d put a test inquiry through the form and follow it into the pipeline. Then I’d check who gets notified, when reminders go out and whether they stop after a booking. I can show you that path with a sample contact before anything goes to customers.","Which form or calendar should I start with?"],
  [/\b(crm|customer management)\b/i,"A working first version of your CRM","I’d take one real customer request and map who owns it, what happens next and when it needs attention. I can turn that into a working screen where your team can see overdue tasks and hand work to a colleague without losing the history.","Where do you track those requests today?"],
  [/\b(shopify|e-?commerce|woocommerce|online store)\b/i,"A simpler path from product to checkout","I’d build out one product first, including options, delivery costs and payment. Then I’d place a test order on a phone and check the confirmation your customer receives. That gives you a complete buying experience to review before applying it to the whole catalog.","Which product has the most options or delivery rules?"],
  [/\b(seo|aeo|geo expert|search visibility)\b/i,"Finding search traffic that leads to inquiries","I’d compare what customers search for with the pages that already get impressions. I’d pick one promising page, make its answer clearer and track whether the change brings in qualified inquiries. You’d get a short list of fixes ranked by likely impact.","Which service or product would you most like people to find?"],
  [/email marketing|email campaign/i,"A first email sequence for your audience","I’d map what a subscriber sees from signup through the first offer, then draft a welcome email and one follow-up. I’d test the links, replies and opt-out flow before launch and measure which messages lead to conversations.","What do subscribers sign up to receive?"],
  [/\b(ads|ppc|paid (social|search|media)|media buyer|programmatic|digital marketing|social media|performance marketing)\b/i,"Which campaigns bring in customers?","I’d start with one offer and match the message to the page people see after clicking. I’d compare two versions using actual bookings or sales, then show you where people drop off and what I’d change before increasing spend.","What counts as a successful conversion for you?"],
  [/\b(chatbots?|ai agents?|automation|ai assistants?|zapier|n8n)\b/i,"Testing one automated workflow","I’d build a small demo around one common request and run it through a few realistic examples. I’d include a case where information is missing so you can see when the system asks for clarification or hands the request to a person.","Which request does your team handle most often?"],
  [/graphic design|visual design|brand identity|illustrat|logo|album cover|motion design|ui\/ux|ux design|product design/i,"Two design directions for your brief","I’d use one piece from the brief to show two different visual directions. Once you pick a direction, I’d test the layout at the sizes your audience will see and hand over editable files alongside the finished versions.","Where will the first design be used?"],
  [/mobile app|app developer|flutter|\bios\b|android|react native|\ban app\b/i,"A first working version of your app","I’d start with a clickable phone prototype of the main task. Once the steps feel right, I’d build that flow on a device and test what happens if the connection drops midway. You’d have a working example to try before committing to the remaining screens.","Which task should a first-time user be able to finish?"],
  [/investment calculator|property calculator/i,"A calculator your clients can check","I’d put the purchase price, financing and recurring costs on one screen so buyers can compare two scenarios. I’d show how the totals are calculated and test them against an example you already trust before building the rest of the portal.","Which figures do your clients compare most often?"],
  [/property|real estate|realtor/i,"From a property search to a viewing","I’d start with one listing that puts photos, key details and the viewing request together. I’d test the page on a phone and make sure the inquiry reaches the right person with the property details already attached.","How does your team handle viewing requests today?"],
  [/food manufacturing|food manufacturer/i,"A quote request for wholesale buyers","I’d build one sample product page with pack sizes, minimum quantities and a short quote form. I’d then test the inquiry from a phone and check that your sales team receives the product and volume details together, ready to price.","Which product line should the first quote form cover?"],
  [/website|wordpress|web design|web dev|webflow|landing page|redesign/i,"A first page for your website","I’d sketch the page a new visitor lands on and make it easy to understand the offer, see examples and get in touch. I’d build that page for mobile first and check that a test inquiry reaches the right inbox before rolling out the rest.","What should a visitor do first when they arrive?"],
  [/code review|evaluate code|code evaluation|ai training/i,"A review you can check and repeat","I’d take one example, run it against the requirements and check edge cases the original solution may have missed. I’d explain each finding with a small test and a proposed correction so another reviewer can reproduce the result.","Do you have a sample task and scoring guide?"],
];
export function buyerReply(text:string, rows:PortfolioEntry[], individual:boolean) {
  if (/\b(no pitches|no dms?|do not contact|position filled|role filled|no longer hiring|not looking for|applications closed)\b/i.test(text)) return;
  const repair=/\b(app|flutter|android|ios|react native)\b/i.test(text)&&/debug|crash|repair|bug\b|fix|issue|not working|fail/i.test(text);
  const app=/flutter/i.test(text)?"Flutter app":/android/i.test(text)?"Android app":/\bios\b/i.test(text)?"iOS app":"app";
  const topic=text.match(/\b(React Native|React|Angular|Python|SaaS|front[- ]?end|back[- ]?end|full[- ]?stack|software|development|design|marketing)\b/i)?.[0]??"project";
  const bookingIssue=repair && /login|sign[- ]?in/i.test(text) && /booking/i.test(text);
  const plan:Approach=bookingIssue?[/./,"Fixing login and booking crashes in your "+app,
    "I’d start by reproducing the login and booking problems in your "+app+". I’d compare the crash reports with "+(/node\.?js/i.test(text)?"the Node.js server logs":"the server responses")+" to see where each step breaks. After the fix I’d test a fresh login and a repeat booking, checking that a retry doesn’t create two reservations.",
    "Does the app crash before the booking is confirmed or after you see the confirmation?"]:repair?[/./,"Tracking down the issue in your "+app,
    "I can help debug your "+app+". I’d first reproduce the problem on the affected device and compare what happens with the last working build. Once I’ve isolated the cause, I’d make a small fix and test the same steps again. I can send a short recording of the result.",
    "Which device and app version were you using, and what happened just before the problem started?"]:
    approaches.find(([pattern])=>pattern.test(text))??[/./,"A first milestone for your "+topic+" work",
    "I can help with the "+topic+" work. I’d start by agreeing on one concrete result and what you’ll use to check it. I’d put together a working example, walk you through it and use your feedback to plan the remaining work and handover.",
    "What would you like to review at the first milestone?"];
  const intro=individual?"Hi, I’m Abhi Patel.":"Hi, I’m Abhi Patel from Amex Technology.";
  const links=!/\b(no (?:external |portfolio |website |sample )?(?:links?|urls?|portfolios?)|without links|(?:do not|don.t) (?:include|send|add|share) (?:any |external |portfolio )?(?:links?|urls?|portfolios?))\b/i.test(text);
  const example=links&&!individual&&!repair&&!/\b3d\b/i.test(text)?proposal(text,rows):undefined;
  const references:[RegExp,string,string,string][]=[
    [/shopify|online store|e-?commerce/i,"aquamarise","Aquamarise","https://aquamarise.com"],
    [/food|bakery|restaurant/i,"buttercream-bus","Buttercream Bus","https://thebuttercreambus.shop"],
    [/ai agent|sales automation|chatbot/i,"dialogix","Dialogix","https://mydialogix.com"],
    [/directory|supplier search/i,"firmsledger","FirmsLedger","https://www.firmsledger.com"],
    [/website|web design|landing page/i,"zenscroll","ZenScroll","https://www.zenscrollapp.com"],
  ];
  const ref=links&&!repair&&!example?references.find(([re,slug])=>re.test(text)&&rows.some(r=>r.slug===slug)):undefined;
  const url=example?.url??ref?.[3]??(links&&!individual&&rows.length?"https://amextechnology.com/portfolio":"");
  const name=example?.name??ref?.[2]??(url?"Amex Technology portfolio":"");
  const details:Record<string,string>={
    aquamarise:"Aquamarise shows how shoppers can explore a jewelry collection and compare product options.",
    "buttercream-bus":"On Buttercream Bus, customers can find the mobile bakery and pre-order before they visit.",
    dialogix:"Dialogix is a related example of handling customer conversations across calls, email and text.",
    firmsledger:"FirmsLedger lets buyers narrow a supplier search by category and location.",
    zenscroll:"For a web design example, ZenScroll shows how a single page can introduce an app and explain how it works."
  };
  // Personal applications may describe relevant published work without linking to an agency.
  const sample=links && individual && !url ? [
    {test:/crm|gohighlevel|ghl/i,slug:"wavv-ghl-integration",copy:"On a related CRM project, I connected the Wavv dialer to GoHighLevel so a sales rep could update a deal without entering it twice."},
    {test:/\b(seo|search visibility)\b/i,slug:"we-are-tag-group",copy:"On a WordPress project, I corrected a search result that showed a bare web address in place of the page title."},
    {test:/\b(app|flutter|android|ios)\b/i,slug:"robin-cut-scorer",copy:"On a live cricket scoring app, I fixed an issue where tournaments disappeared after a refresh."},
  ].find(item=>item.test.test(text)&&rows.some(row=>row.slug===item.slug)) : undefined;
  const proof=example?.proof??(ref?details[ref[1]]:"You can see a selection of our work here.");
  const evidence=url?"\n\n"+proof+"\n"+url:sample?"\n\n"+sample.copy:"";
  const core=plan[2]+evidence+"\n\n"+plan[3];
  const email=intro.replace("Hi, ","Hi,\n\n")+" "+core+"\n\nBest,\nAbhi Patel";
  return {subject:example?.subject??plan[1],name,url,body:intro+" "+core,email,links,hasSample:!!(ref||example||sample)};
}
