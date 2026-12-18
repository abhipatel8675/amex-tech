// Only reviewed claims, and only when the case is still in the published portfolio.
type Case = [RegExp, string, string, string, string, string];
const cases: Case[] = [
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

export function proposal(text: string, published: string[]) {
  if (/\b(no links|no pitches|no agencies|no dms?|do not contact|position filled|no longer hiring|not looking for)\b/i.test(text)) return;
  const site = /\b(website|web site|web design|web dev\w*|wordpress|landing page|online store|ecommerce|e-commerce|shopify|ordering site)\b/i.test(text);
  const app = /\b(apps?|ios|android|flutter|mobile)\b/i.test(text);
  const manufacturing = /\b(manufactur\w*|wholesale|distributor\w*)\b/i.test(text);
  const fit = cases.find(([pattern,slug]) => {
    if (!published.includes(slug) || !pattern.test(text)) return false;
    switch (slug) {
      case "buttercream-bus": return site && !/\b(recipe app|crm|erp)\b/i.test(text);
      case "fine-eat-ap": case "herruby-app": return app;
      case "whartoncarpetcleaning": case "aquamarise": return site;
      case "divine-reach": return /\b(funnel|calendar|ghl|gohighlevel|clickfunnels)\b/i.test(text);
      case "molar-ai": return /\b(social media|social posts|instagram|content creation)\b/i.test(text);
      case "firmsledger": return site || app || manufacturing;
      default: return true;
    }
  });
  if (!fit) return;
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
  return {name, url, subject, proof, ask, body: "Hi, I’m with Amex Technology. " + proof + "\n" + url + "\n\n" + next};
}
