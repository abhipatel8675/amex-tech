export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  readTime: string;
  publishedAt: string;
  gradientFrom: string;
  gradientTo: string;
  featured: boolean;
  image?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  author?: { name: string; url?: string };
  updatedAt?: string;
  faq?: { question: string; answer: string }[];
  imagePosition?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "website-redesign-ahmedabad-checklist",
    title: "Planning a Website Redesign in Ahmedabad? What to Prepare Before You Hire",
    excerpt: "Planning a website redesign in Ahmedabad? Learn what to fix, which pages to protect, and what to share with your web developer. Includes a copyable brief.",
    category: "Business",
    tags: ["Web Design", "Ahmedabad", "SEO"],
    readTime: "5 min read",
    publishedAt: "2026-11-24",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    image: "/images/blog/website-redesign-ahmedabad-checklist/cover.webp",
    metaTitle: "Website Redesign in Ahmedabad | What to Prepare",
    metaDescription: "Planning a website redesign in Ahmedabad? Learn what to fix, which pages to protect, and what to share with your web developer. Includes a copyable brief.",
    keywords: ["website redesign services in Ahmedabad", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
Your website looks dated on a phone, your team struggles to update it, or customers keep calling to ask questions the site should answer. If you’re comparing website redesign services in Ahmedabad, start by identifying where customers get stuck and what you want them to do next. That gives your developer something concrete to assess in the first conversation.

Bring your website URL, two or three examples of problems you’ve noticed, and one business goal. “Help customers find the right service and send an enquiry from their phone” is a useful starting point because you can test it before and after launch.

## Do you need a full redesign or a few targeted fixes?

**Improve a few pages** if the site is easy to update and the problems are concentrated. A confusing homepage, outdated service descriptions, or a contact form that’s awkward on mobile can often be tackled directly. Start with the pages customers use to decide whether to call, book, or send an enquiry.

**Consider a full redesign** if the same problems repeat throughout the site. Your mobile navigation may be difficult to use, your services may need a new page structure, or your team may depend on a developer for every routine edit. Review the page structure, design, and editing tools together. Ask the developer to show how your team would update a service page after launch. [Amex website and web app development](/services/web-development)

## Walk through your website like a customer

Open the site on your phone and start on a service page. Customers who find you through Google, Maps, or a shared link can land deep inside your site. Try to work out what the business offers, where it operates, and how to get in touch. Then submit a test enquiry. Note the page, what happened, and what you expected.

| Check | What to record |
|---|---|
| Important pages | List your homepage, main service pages, contact page, and any pages staff regularly share. Add pages that bring visitors from Google if you have Search Console access. |
| Enquiry channels | List forms, phone buttons, WhatsApp links, and booking tools. Record who receives each enquiry and what happens next. |
| Mobile problems | Capture screenshots of text that’s hard to read, buttons that are difficult to tap, or forms that are awkward to complete. |
| Routine edits | List what staff need to change, such as service descriptions, opening hours, and photos. |

**Hypothetical example.** An Ahmedabad interior design studio finds that visitors can browse its gallery on a phone, then have to open the menu to find the enquiry form. The form asks for a long description before the visitor has spoken with anyone. The studio could add a visible **Request a consultation** button to project pages, shorten the form, and route replies to the person who handles new enquiries. Amex used a similar principle for Portland Web Designing Studio by making consultation booking available from every page. [Portland Web Designing Studio case study](/portfolio/portland-web-designing-studio)

## Gather what your developer will need

- **Website and account ownership.** Bring your live URL and identify who controls the domain, hosting, website editor, and enquiry inbox. Share access through account invitations when needed. Keep passwords out of the brief.
- **Brand assets and service information.** Gather logo files, recent photos, and current service descriptions. Include the areas you actually serve across Ahmedabad, Gujarat, or elsewhere in India.
- **A snapshot of performance.** If you have Analytics or Search Console, bring a recent view of your most visited pages and the enquiries you already track. Record observations from your own walkthrough as well. [Amex Website Grader](/tools/website-grader)
- **Your enquiry process.** Write down where each form, call, or message goes, who responds, and what information they need. Decide who will approve content and test the new site.

## Protect your Google visibility and enquiries at launch

**Keep important page addresses where practical.** A URL is a page’s web address. If a page needs a new address, match its old URL to its closest new equivalent and set up a permanent redirect. Test important URLs from Google, your Business Profile, and links your team shares. [Google’s guide to site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Google’s redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

**Check that Google can find the public pages.** If the preview was hidden from search, confirm those restrictions have been removed from pages you want indexed. Submit the updated sitemap, which lists your pages, and use Search Console to spot unexpected errors. Search visibility can fluctuate while Google processes changed URLs. [Google’s guide to site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

**Follow a test enquiry all the way through.** Submit the live form on a phone. Confirm that the visitor sees a success message, the right person receives it, and the submission appears in analytics if you track it. Repeat the test for booking and WhatsApp links your customers rely on.

## Copy this one-page redesign brief

- Business name and current website URL —
- Main services and areas we serve —
- What we want more visitors to do —
- Three problems we can show on the current site —
- Pages or links customers already rely on —
- Where enquiries go today and who responds —
- What our team needs to edit after launch —
- Available brand assets, website access, and analytics —
- Who will approve the site and test enquiries —
- How we’ll tell whether the redesign helped —

## Discuss your redesign with Amex Technology

**Send us your current website URL and tell us what you want to improve.** A screenshot or a short description is enough to start. We can discuss whether a few targeted changes would solve it or whether it’s worth reviewing the whole site. Contact our Ahmedabad office or work with us remotely from anywhere in India. [Contact Amex Technology](/contact)
`,
  },
  {
    slug: "ahmedabad-business-google-maps-visibility",
    title: "Why Your Ahmedabad Business Isn’t Showing Up on Google Maps",
    excerpt: "Can’t find your Ahmedabad business on Google Maps? Check verification, eligibility, profile details, and local ranking before deciding what to fix.",
    category: "Marketing",
    tags: ["Local SEO", "Ahmedabad", "Google Business Profile"],
    readTime: "4 min read",
    publishedAt: "2026-11-24",
    gradientFrom: "#047857",
    gradientTo: "#111827",
    featured: false,
    image: "/images/blog/ahmedabad-business-google-maps-visibility/cover.webp",
    metaTitle: "Why Your Ahmedabad Business Is Missing From Google Maps",
    metaDescription: "Can’t find your Ahmedabad business on Google Maps? Check verification, eligibility, profile details, and local ranking before deciding what to fix.",
    keywords: ["why is my business not showing up on Google Maps", "Ahmedabad business technology", "local SEO services Ahmedabad"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
Search for your Ahmedabad business by its exact name first. Then try the service a customer would search for, such as “physiotherapist near Navrangpura.” Those searches help distinguish two problems. Your profile may be missing altogether, or it may be visible by name and appear less often for searches by service.

Write down what you searched, roughly where you searched from, and what appeared. A customer near your office and someone across the city can see different results. One search from your own phone is a starting point.

## Check whether your profile is verified and visible

Open the Google account that manages your Business Profile and check its status. If Google asks for verification, follow the method shown in your account. If the profile is suspended or disabled, read the notice and check which details may conflict with Google’s rules before trying to create a replacement. If someone else manages the profile, ask them to invite you with the appropriate role. [Google’s profile visibility guidance](https://support.google.com/business/answer/145585)

If you can find two profiles for the same business, record both Maps links and see which one carries the correct contact details and reviews. A former address on a second listing can send customers to the wrong place. Google has a process for duplicate profiles and ownership issues. [Google’s duplicate-profile guidance](https://support.google.com/business/answer/12756178)

## Make the profile match the way customers reach you

Use the name you use in the real world. Choose a primary category that describes the main business, and fill in contact details, opening hours, and services accurately. Check the phone number by calling it and open the website link on a phone. If customers visit an office, verify that the map pin leads them to the entrance they use.

If your team travels to customers and has no staffed location where it serves them, check Google’s service-area rules. Configure the profile around how you actually deliver the service. Adding Ahmedabad neighbourhood names to the business name or listing locations you don’t operate can create problems with the profile. [Google’s Business Profile guidelines](https://support.google.com/business/answer/3038177)

## If customers can find you by name, check searches by service

Google says local results primarily depend on relevance, distance, and prominence. You can clarify which services you provide and keep the profile accurate. The searcher’s location also matters. For an Ahmedabad business, that can affect whether someone near the office sees the same results as a customer in another part of the city. [Google’s local ranking guidance](https://support.google.com/business/answer/7091)

Start with service pages customers can understand. A dedicated page should explain who the service is for, where you provide it, and how someone can enquire. Keep your website’s contact information consistent with your profile. Ask customers for honest reviews through Google’s review link and respond professionally where appropriate. [Google’s business details guide](https://developers.google.com/search/docs/appearance/establish-business-details) · [Google’s review guidance](https://support.google.com/business/answer/3474122)

**Hypothetical example.** An Ahmedabad repair business appears for its name, but customers frequently ask whether it serves their neighbourhood. The owner can check that its service area is accurate and publish a clear service page explaining where technicians can visit. The next useful measure is whether the business receives more enquiries it can actually handle.

## Keep a simple record of what changed

- Record the profile link, search terms you tried, and date of the check.
- Save the current profile details and the website page it links to.
- Record the changes you made and recheck after they appear publicly.
- Look at profile interactions alongside website enquiries and notes from staff. A call-button click shows interest. Your team can confirm whether it led to a conversation.

If one service is hard to find and another brings steady enquiries, start by checking whether customers can understand the weaker service from your listing and website. Give each change enough time to become visible before comparing results.

## Ask Amex for a local search review

Send us your Google Maps listing link, your website URL, and one service you want more people to find. Our Ahmedabad office can help you identify whether the next step is fixing profile details, improving a service page, or making enquiries easier to track. [Contact Amex Technology](/contact) · [SEO services](/services/seo-services)
`,
  },
  {
    "slug": "hire-nextjs-developer-india-cost",
    "title": "Cost to Hire a Next.js Developer in India (2026)",
    "excerpt": "What a Next.js developer in India costs in 2026: hourly rates by level, monthly budgets, the costs the rate leaves out and how to check a developer before you hire.",
    "content": "\nHiring a Next.js developer in India in 2026 typically costs about $15 to $25 an hour for a junior, $21 to $54 an hour for a mid-level developer and $31 to $75 an hour for a senior one, according to Second Talent's observed-rate tables. Indian agencies typically charge about $25 to $49 an hour (Clutch data reported by IndiaNIC). For a full-time dedicated developer working about 160 hours a month, that works out to roughly $2,400 to $12,000 a month depending on seniority and whether you hire a freelancer or an agency. The same skills in the United States cost $70 to $178 an hour for a freelancer.\n\nThose are market figures, not a price list. Most of the published numbers come from recruiting platforms and agencies that sell this service, so treat them as a planning range and get a written quote for your own scope. The rest of this guide explains what moves the price, what the hourly rate leaves out, and how to hire someone who can actually ship.\n\n## What a Next.js developer costs in India\n\nHere are the 2026 ranges, with the arithmetic shown so you can check it. The monthly column is our own calculation: hourly rate times 160 hours, the hours in a typical full-time month.\n\n| Level | Hourly rate (India) | About per month (160 hours) |\n|---|---|---|\n| Junior (1 to 3 years) | $15 to $25 | $2,400 to $4,000 |\n| Mid-level (3 to 6 years) | $21 to $54 | $3,400 to $8,600 |\n| Senior (7 to 10 years) | $31 to $75 | $5,000 to $12,000 |\n| Indian agency (blended team rate) | $25 to $49 | $4,000 to $7,800 |\n\nThe first three rows come from [Second Talent's Next.js rate tables](https://www.secondtalent.com/cost-to-hire/nextjs-developer/), which list them as observed rates. The same page's regional table shows a lower South Asia mid-level range of $19 to $31, so read the India figures as a range, not a fixed price. The agency row comes from [IndiaNIC's 2026 agency pricing guide](https://www.indianic.com/resources/cost-to-hire-a-dev-agency-2026), which credits Clutch's 2026 software development pricing data. Both sources note that rates move with experience, project size and engagement length.\n\nFor comparison, the same Second Talent page puts US freelance Next.js developers at $70 to $108 an hour for juniors and $115 to $178 for seniors. IndiaNIC, citing Clutch, puts agencies in the US, Canada and Australia at roughly $100 to $150 an hour.\n\n## What actually sets the price\n\n### Seniority\n\nThis is the biggest lever, and it is not linear. A senior developer costs two to three times a junior's hourly rate, but may finish a feature in a third of the time and make fewer mistakes that you pay to fix later. For a first version of a product, where architecture decisions stick, a senior or a strong mid-level developer is usually better value than a cheap junior.\n\n### Hiring route\n\nYou can hire in four main ways:\n\n1. **A freelancer** on a marketplace or through a referral. Lowest hourly rate, highest variance. You manage the work yourself and carry the risk that they disappear or take on other clients.\n2. **A recruiting or staffing platform** that screens developers and places them with you. Higher rate than a freelancer because the platform takes a margin, but screening is done for you.\n3. **A dedicated developer from an agency.** You get one or more developers who work only on your project, with the agency handling payroll, equipment, backup if someone is sick and some project management. This costs more per hour than a freelancer and less management time from you.\n4. **A fixed-scope project with an agency.** You pay for the outcome, not the hours. Good when you can write down exactly what you want.\n\n### Engagement length\n\nMonthly dedicated contracts are often cheaper per hour than hourly work, because the developer has steady income, and some agencies discount longer commitments. Ask what notice period applies if you need to scale down.\n\n### Stack depth\n\n\"Next.js developer\" covers a wide range. Building marketing pages with a CMS is different from building an authenticated SaaS app with server components, caching, payments, a database and background jobs. If your project needs Supabase or another backend, row-level security, Stripe webhooks, or complex data fetching, you want someone who has done it before. Our guide to [connecting Next.js with Supabase](/blog/connect-nextjs-react-with-supabase) shows what a clean setup involves.\n\n## What the hourly rate leaves out\n\nThe rate is not the total cost. Budget for these as well.\n\n**Your own management time.** A freelancer needs a clear brief, regular feedback and someone to test the work. If you do not have a technical person, that time has a cost. An agency or dedicated team with a project lead reduces it.\n\n**Rework.** Cheap work that has to be redone is expensive. Ask to see past Next.js projects that are live, and check how they perform. You can run a live site through our free [website grader](/tools/website-grader) for a quick look at speed and SEO basics.\n\n**Hosting and services.** The developer's fee is separate from running the app. A typical small Next.js and Supabase app on Vercel costs a few tens of dollars a month at launch, and more as traffic grows. We break this down in our [web app cost guide](/blog/web-app-development-cost).\n\n**Tooling and accounts.** Some agencies include GitHub, project tools and test environments; some bill them separately. Confirm that the code, hosting and domain will be in accounts you own.\n\n**Turnover.** The lowest rates can come with a higher chance of the developer leaving mid-project. With an agency, ask who replaces the developer if they leave and how long handover takes.\n\n**Currency and payment costs.** Paying in US dollars to India usually means international transfer fees. Small, but on a monthly contract it adds up.\n\n## India versus the US for Next.js\n\nOn rate alone, hiring in India is cheaper by a wide margin. Using the figures above, a mid-level developer at $21 to $54 an hour costs a fraction of a US freelancer at $89 to $140 an hour (Second Talent's headline US mid-level range).\n\nThe honest comparison is on total cost and fit, not rate:\n\n- **Time zones.** India is about 9.5 to 13.5 hours ahead of mainland US time zones, depending on the region and the time of year. For US clients this means work often happens while you sleep, which can speed up projects with clear tasks but makes live conversation harder. You need an agreed overlap window for calls.\n- **Communication.** Written specs, short daily updates and recorded demos matter more across time zones. A team that does this well removes most of the friction.\n- **Quality varies in both countries.** There are excellent and poor developers everywhere. The rate does not tell you which you are getting. Judge the individual, not the country.\n\n## Three example budgets\n\nThese use the rates above and our own arithmetic. They are illustrations, not quotes.\n\n**A small marketing site, about 60 hours.** A mid-level developer at $21 to $54 an hour comes to roughly $1,300 to $3,200. A US freelancer at the $89 to $140 mid-level range would be about $5,300 to $8,400 for the same hours.\n\n**A three-month product build with one dedicated mid-level developer.** Three months at about 160 hours is 480 hours. At $21 to $54 an hour that is roughly $10,100 to $25,900. This covers the developer's time only. Design, testing, a project lead and hosting are extra unless the agency includes them.\n\n**Ongoing support after launch.** A common pattern is 20 to 40 hours a month for fixes and small improvements. At the same mid-level rates that is about $420 to $2,200 a month. Compare that with the 15 to 20 percent of build cost per year that we suggest budgeting for maintenance in our [web app cost guide](/blog/web-app-development-cost).\n\nThe takeaway: the rate matters less than the number of hours your scope needs. Tighten the scope first, then compare quotes.\n\n## How to check a Next.js developer before you hire\n\nRate cards will not tell you whether someone is good. Ask for these:\n\n1. **Live projects built with Next.js.** Open them. Check that they load fast, work on mobile and have sensible metadata.\n2. **Their approach to the App Router.** They should be able to explain when they use server components versus client components, and how they handle caching and revalidation.\n3. **A short paid trial task.** A few days of real work on a small part of your project shows more than any interview.\n4. **How they handle auth and data security.** If your app uses Supabase, ask how they set up row-level security. Weak answers here lead to expensive problems later, like the ones in our guide to the [row-level security error in Supabase](/blog/fix-new-row-violates-row-level-security-policy-supabase).\n5. **Code ownership.** Everything goes into a GitHub repository in your account from day one.\n6. **Communication.** How fast do they reply? Do they ask good questions before starting? Do they flag problems early?\n\n## Red flags\n\n- A rate far below every other quote, with no explanation\n- Unwillingness to show live projects or talk to past clients\n- No written scope, or a scope that says only \"build the website\"\n- Code kept on their machine or in their account\n- Pressure to pay a large amount upfront before any working feature exists\n- No plan for what happens if the developer is unavailable\n\n## Fixed price, monthly or hourly?\n\n**Hourly** suits small fixes and uncertain work. You pay for what you use, but costs can drift without a cap.\n\n**A monthly dedicated developer** suits ongoing product work. You get predictable cost and a person who learns your codebase. Revisit the arrangement every few months.\n\n**Fixed price** suits clearly defined projects. You know the cost, and any change becomes a change request.\n\nMany teams start with a short fixed-price discovery or trial period, then move to a monthly arrangement once they are confident in the fit.\n\n## Working with Amex Technology\n\nAmex Technology builds websites, apps and AI tools for businesses worldwide. Our founder, Abhi Patel, is your direct contact and arranges calls in your time zone while the development team builds. You can see the results in our [portfolio](/portfolio).\n\nIf you want to hire developers for a project or as an extension of your team, see how it works on our [hire developers](/hire-developers) page, then [contact us](/contact) with what you are building. We will reply with questions and a written quote before any work starts.\n",
    "category": "Business",
    "tags": [
      "Hiring",
      "Next.js",
      "India",
      "Pricing"
    ],
    "readTime": "8 min read",
    "publishedAt": "2026-11-20",
    "updatedAt": "2026-11-25",
    "gradientFrom": "#B8860B",
    "gradientTo": "#111827",
    "featured": false,
    "image": "/images/blog/hire-nextjs-developer-india-cost/cover-v4.webp",
    "author": {
      "name": "Abhi Patel",
      "url": "https://amextechnology.com/about"
    },
    "keywords": [
      "cost to hire nextjs developer india",
      "hire next.js developer india",
      "nextjs developer hourly rate india",
      "dedicated next.js developer cost",
      "hire react nextjs developer india 2026"
    ],
    "metaTitle": "Cost to Hire a Next.js Developer in India (2026)",
    "metaDescription": "What it costs to hire a Next.js developer in India in 2026: hourly rates by level, monthly budgets, hidden costs and how to check a developer before you hire.",
    "faq": [
      {
        "question": "How much does it cost to hire a Next.js developer in India?",
        "answer": "In 2026, published rates run about $15 to $25 an hour for juniors, $21 to $54 for mid-level and $31 to $75 for senior developers, and about $25 to $49 an hour for an agency. At about 160 hours a month, that is roughly $2,400 to $12,000 a month depending on level and hiring route."
      },
      {
        "question": "Is it cheaper to hire a Next.js developer in India than in the US?",
        "answer": "Yes on hourly rate. US freelance Next.js developers are listed at $70 to $178 an hour, against $15 to $75 in India. Total cost depends on communication overhead, rework and how well the project is specified, so compare quotes by hours and scope, not rate alone."
      },
      {
        "question": "Should I hire a freelancer or an agency?",
        "answer": "A freelancer has the lowest rate but you manage the work and carry the risk if they become unavailable. An agency or dedicated-developer arrangement costs more per hour but includes backup, some project management and a replacement plan if someone leaves."
      },
      {
        "question": "How do I check that a Next.js developer is good?",
        "answer": "Open their live Next.js projects, ask how they use server and client components and caching, set a short paid trial task, and confirm that all code goes into a GitHub repository in your own account from day one."
      },
      {
        "question": "How does the time difference work with India?",
        "answer": "India is many hours ahead of US time zones. Work you approve in your afternoon is often built overnight. Agree a daily overlap window of 60 to 90 minutes for calls and rely on written updates for the rest."
      }
    ]
  },
  {
    "slug": "offshore-vs-local-web-agency",
    "title": "Offshore vs Local Web Agency: Real Cost Comparison",
    "excerpt": "Offshore or local web agency? Real 2026 hourly rates, a worked 400-hour example, the hidden costs of each option and when to choose which.",
    "content": "\nAn offshore web agency in India typically charges about $25 to $49 an hour, while an agency in the US, Canada or Australia charges roughly $100 to $150 an hour, according to Clutch's 2026 pricing data as reported by IndiaNIC. On a 400-hour project, that is about $10,000 to $19,600 offshore against $40,000 to $60,000 local. After you allow for the extra coordination an offshore team needs, the saving is real but smaller than the headline rate gap suggests. One offshore vendor's own estimate puts the realistic saving at 30 to 60 percent of total developer cost, not the 70 percent or more the rate card alone implies.\n\nCheaper is not automatically better, and local is not automatically safer. This guide compares the two on what matters to a buyer: the real cost, the risks, and the situations where each one wins.\n\n## What we mean by offshore and local\n\n**Local** means an agency in your own country and, often, your own city or time zone. You can meet in person, call during your working day, and sign a contract under your own laws.\n\n**Offshore** means an agency in another region, most commonly India, Eastern Europe, the Philippines or Latin America, working remotely. Nearshore is a middle option: a team in a nearby country and similar time zone.\n\nThis article focuses on India versus the US because that is the comparison most of our clients are weighing, but the logic applies elsewhere.\n\n## The rate gap in numbers\n\nPublished 2026 hourly rates differ by source, but they point the same way:\n\n| Source | India / offshore | US or Western agency |\n|---|---|---|\n| Clutch 2026, via [IndiaNIC](https://www.indianic.com/resources/cost-to-hire-a-dev-agency-2026) | about $25 to $49 | about $100 to $150 (US, Canada, Australia) |\n| [Empiric Infotech](https://dev.to/empiricinfotechllp/the-real-cost-of-hiring-offshore-vs-onshore-developers-in-2026-54kk) | $18 to $45 | $75 to $150+ |\n| [Edesy](https://edesy.in/services/vs/india-vs-us-development) | $15 to $50 | $100 to $250 |\n| [Second Talent](https://www.secondtalent.com/cost-to-hire/nextjs-developer/) (Next.js freelancers) | $15 to $75 depending on level | $70 to $178 depending on level |\n\nTwo cautions. First, several of these sources are vendors that sell offshore development, so they have an interest in the comparison. Second, agency rates are usually higher than freelance rates in both regions, and the ranges overlap: a top Indian developer can cost more than a junior US one.\n\nThe savings claims also vary. Empiric says offshore rates run 40 to 70 percent below onshore, and Edesy claims 60 to 80 percent. Both are vendor statements, not audited figures.\n\n## A worked example\n\nSay your project needs about 400 hours of development: a small web app with a few user roles, a database and a payment integration. This is our own arithmetic using the Clutch-reported rates above.\n\n| | Rate | Development cost |\n|---|---|---|\n| Offshore agency (India) | $25 to $49 an hour | $10,000 to $19,600 |\n| Local agency (US) | $100 to $150 an hour | $40,000 to $60,000 |\n\nNow add an allowance for what offshore work tends to need more of: written specifications, project management, extra review and some rework. We will assume 25 percent on top of the offshore figure. That is our assumption for illustration, not a published number, and good teams spend less than this.\n\n| | With 25% coordination allowance |\n|---|---|\n| Offshore agency (India) | $12,500 to $24,500 |\n| Local agency (US) | $40,000 to $60,000 |\n\nEven with a generous allowance, the offshore project costs roughly 30 to 40 percent of the local one in this example (comparing the low ends and the high ends of each range). The gap is large enough that for most small and mid-sized projects, the question is not whether offshore is cheaper but whether it is a good fit.\n\nOne more point on hours. A cheaper hourly rate does not help if the team needs far more hours. Ask every agency for an estimate in hours per feature, not only a total price, and compare those. A more experienced team often takes fewer hours.\n\n## Costs that do not show up in the rate\n\n### Coordination and communication\n\nWorking across time zones means fewer live conversations and more written communication. Someone has to write clear tickets, answer questions in writing and review work asynchronously. With a good project lead on the agency side, this is manageable. Without one, it falls on you.\n\n### Time zones\n\nIndia is about 9.5 to 13.5 hours ahead of US time zones, depending on the region and the time of year. The upside is that work you approve in your afternoon can be built overnight and ready the next morning. The downside is that a quick question can take a full day to answer if there is no overlap. Agree a daily overlap window, even 60 to 90 minutes, before you start.\n\n### Rework\n\nIf requirements are vague, any team will build the wrong thing, and rework is expensive. This risk is slightly higher offshore because there are fewer chances to correct course in a hallway conversation. Written specs, clickable prototypes and weekly demos reduce it.\n\n### Contracts, payment and ownership\n\nWith a local agency, contract law and payments are straightforward. Offshore, check three things: that you own the code and all intellectual property on payment, that the code lives in your own GitHub account from day one, and how international payments and invoices are handled.\n\n### Turnover\n\nAgencies of any size lose people. Ask what happens if your developer leaves: who replaces them, and how quickly does the new person get up to speed?\n\n## Where a local agency wins\n\n- **In-person work matters.** On-site workshops, hardware, retail or field operations are easier with a nearby team.\n- **Strict regulation.** Some regulated industries have rules about where data and work can be handled. Check yours before you decide.\n- **You want live collaboration all day.** If your team prefers constant real-time conversation, same-time-zone teams are easier.\n- **A small, urgent change.** A local developer can sometimes jump on a quick call and fix something in an hour.\n\n## Where an offshore agency wins\n\n- **Budget.** The largest, most reliable advantage. The same budget buys more features or a longer runway.\n- **Well-defined projects.** Websites, web apps, integrations and automations that can be specified in writing suit offshore delivery well.\n- **Ongoing development.** A dedicated developer or small team working your backlog every day is much cheaper offshore.\n- **Overnight progress.** For US clients, the time difference can compress delivery when tasks are clear.\n\n## The hybrid option\n\nMany small businesses end up with a hybrid: a local point of contact for strategy, scoping and meetings, and an offshore team for the build. This is the model we use at Amex Technology. Our founder, Abhi Patel, is your direct contact and arranges calls in your time zone while our development team builds. It is not the only way to do it, but it covers the biggest weakness of pure offshore work, which is having nobody on your time zone who understands your business.\n\n## How to compare quotes fairly\n\n1. **Give every agency the same written brief.** If the briefs differ, the quotes cannot be compared.\n2. **Ask for a breakdown by feature or phase**, with hours. A single total tells you nothing.\n3. **Check what is included:** testing, deployment, handover, a warranty period for fixes and support after launch.\n4. **Look at real work.** Open live projects and read case studies. Our [portfolio](/portfolio) shows what we have built.\n5. **Ask who you will actually work with.** Meet the person who will manage the project, not only the salesperson.\n6. **Start small.** A short paid discovery phase or trial task shows how a team communicates before you commit a larger budget.\n7. **Be wary of extremes.** A price far below every other quote usually means a thin scope or missing parts. A price far above is not a guarantee of quality either.\n\n## Questions to ask an offshore agency before you sign\n\nThese separate teams that have done this many times from teams that have not.\n\n1. **Who owns the code and when?** The right answer: you, on payment, with the repository in your account from the first day.\n2. **What does a typical week look like?** You want to hear about a regular demo, a written update and a shared task board, not \"we will keep you posted\".\n3. **Which hours overlap with mine?** A concrete window, such as two hours each weekday, beats a vague promise to be flexible.\n4. **Who tests the work?** If the answer is \"you\", price in your own time or ask for testing to be included.\n5. **What happens after launch?** Ask about a warranty period for bugs, and what ongoing support costs per month.\n6. **Can I speak to a past client?** A confident agency will say yes. Our own case studies and live links are in the [portfolio](/portfolio).\n7. **What is not included?** Hosting, third-party subscriptions, stock images, paid plugins and app store fees are often outside the quote.\n\nIf an agency struggles with more than one or two of these, keep looking, whatever its rates.\n\n## A quick decision guide\n\n- **Choose local** if you need in-person collaboration, work in a tightly regulated area, or have a small job where speed of conversation matters more than cost.\n- **Choose offshore** if budget is the main constraint, your scope can be written down, and you are comfortable with written updates and an agreed overlap window.\n- **Choose hybrid** if you want the savings of offshore delivery but need someone on your time zone who understands your market.\n\n## Talk to us\n\nIf you are weighing offshore against local, the fastest way to compare is a real quote. Share what you are building and we will reply with questions and a written, itemized estimate. You can also read how our dedicated-developer arrangements work on the [hire developers](/hire-developers) page, or [contact us](/contact) directly.\n",
    "category": "Business",
    "tags": [
      "Outsourcing",
      "Web Development",
      "Pricing",
      "Agency"
    ],
    "readTime": "7 min read",
    "publishedAt": "2026-11-20",
    "updatedAt": "2026-11-20",
    "gradientFrom": "#B8860B",
    "gradientTo": "#111827",
    "featured": false,
    "image": "/images/blog/offshore-vs-local-web-agency/cover-v4.webp",
    "author": {
      "name": "Abhi Patel",
      "url": "https://amextechnology.com/about"
    },
    "keywords": [
      "offshore vs local web agency",
      "offshore web development cost",
      "india vs us web development cost",
      "outsource web development india cost",
      "offshore web agency pros and cons"
    ],
    "metaTitle": "Offshore vs Local Web Agency: Real Cost Comparison",
    "metaDescription": "Offshore vs local web agency in 2026: real hourly rates, a worked 400-hour example, hidden costs and when each option is the better choice.",
    "faq": [
      {
        "question": "How much cheaper is an offshore web agency?",
        "answer": "Published 2026 rates put Indian agencies at about $25 to $49 an hour and US, Canadian and Australian agencies at roughly $100 to $150. After coordination overhead, one offshore vendor estimates realistic savings of 30 to 60 percent of total developer cost, which is smaller than the rate gap alone suggests."
      },
      {
        "question": "What are the risks of hiring an offshore agency?",
        "answer": "The main risks are slower communication across time zones, rework from vague requirements, unclear code ownership and developer turnover. Written specs, weekly demos, an agreed overlap window and a repository in your own account reduce all of them."
      },
      {
        "question": "When is a local agency the better choice?",
        "answer": "When you need in-person workshops or on-site work, operate in a tightly regulated industry with rules about where work is handled, or want real-time collaboration all day."
      },
      {
        "question": "What is a hybrid web agency model?",
        "answer": "A local point of contact handles scoping, strategy and meetings, while a remote team does the build. It gives you most of the cost saving of offshore work with someone on your time zone who understands your market."
      },
      {
        "question": "How do I compare quotes from different agencies fairly?",
        "answer": "Give every agency the same written brief, ask for a breakdown by feature with hours, check what is included (testing, deployment, support), and look at real live projects. Be cautious of a price far below every other quote."
      }
    ]
  },
  {
    "slug": "mvp-development-cost",
    "title": "How Much Does an MVP Cost in 2026?",
    "excerpt": "MVP cost in 2026: price tiers from a simple build to a complex product, what drives the number, what to cut from version one and a first-year budget.",
    "content": "\nAn MVP (minimum viable product) in 2026 typically costs $5,000 to $15,000 for a simple single-workflow product, $15,000 to $50,000 for a standard build with a handful of features, and $50,000 to $135,000 for a complex product with several user roles or AI features, according to Tekrevol's 2026 MVP cost breakdown. Regulated or enterprise products go higher, from $135,000 to $200,000 or more. Plan on 6 to 12 weeks for a simple MVP and up to 6 months for a complex one. The single biggest factor is not the technology but how many separate things you ask version one to do.\n\nThose figures come from agency blogs, which have a stake in the numbers, so use them as a planning range and not a quote. This guide explains what drives the cost, what to leave out of version one, and what to budget for beyond the build.\n\n## What an MVP is, and what it is not\n\nAn MVP is the smallest version of your product that real users can use to do one valuable thing, so you can learn whether the idea works before you spend more. It is not a rough demo, and it is not a stripped-down copy of your full vision.\n\nA good MVP has one core workflow that works end to end. For a booking platform that might be \"a customer finds a time and books it, and the business is notified\". For a SaaS tool it might be \"a user signs up, connects their data and sees one useful report\". Everything else, such as team accounts, advanced reports, mobile apps and integrations, waits until you have evidence people want the first thing.\n\nIf your product is a software-as-a-service business, our [SaaS development service](/services/saas-development) covers this kind of first build. For a broader look at web app pricing beyond the MVP stage, see our guide to [web app development cost](/blog/web-app-development-cost).\n\n## MVP cost ranges in 2026\n\n[Tekrevol's 2026 breakdown](https://www.tekrevol.com/blogs/?p=30309) groups MVPs into four tiers:\n\n| Type of MVP | Typical cost | Typical timeline |\n|---|---|---|\n| Simple (one core workflow, basic login) | $5,000 to $15,000 | 6 to 12 weeks |\n| Standard (3 to 5 features, payments or integrations) | $15,000 to $50,000 | 10 to 16 weeks |\n| Complex (multiple user roles, AI features, heavy integrations) | $50,000 to $135,000 | 16 to 24 weeks |\n| Enterprise or regulated | $135,000 to $200,000+ | 20 to 30+ weeks |\n\nOther guides land in a similar place. [RaftLabs](https://www.raftlabs.com/blog/complete-mvp-development-cost), for example, puts a simple MVP at $10,000 to $20,000. Where the sources differ most is at the top end, where definitions of \"complex\" vary a lot.\n\nTreat the tiers as a map, not a menu. Most real MVPs for small businesses and founders fall in the first two rows.\n\n## What drives the cost of an MVP\n\n### 1. Number of user roles\n\nA product with one type of user is far cheaper than one with customers, staff and admins. Each role needs its own screens, permissions and testing. If you can launch with one role and handle the others manually, do it.\n\n### 2. Number of core workflows\n\nA workflow is one complete job a user does: sign up, book, pay, submit, approve. Each one needs screens, database tables, validation, emails and error handling. Two workflows are more than twice the work of one, because they interact.\n\n### 3. Integrations\n\nPayments (Stripe), email, maps, bank data, CRMs, accounting tools and AI services each add build time and ongoing failure modes. Integrate only what the first version cannot work without. Everything else can be a manual process or a \"coming soon\" note.\n\n### 4. Platform\n\nA responsive web app is cheaper than a web app plus native iOS and Android apps. For most MVPs, start with the web. If a mobile app is essential, a cross-platform framework such as React Native is usually cheaper than building two separate native apps.\n\n### 5. AI features\n\nAdding an AI feature does not have to be expensive, but doing it well takes care: prompt design, handling bad outputs, cost control, and testing. Budget more than you think for any feature where a wrong answer has consequences.\n\n### 6. Design\n\nUsing a good component library with your brand colors is fast and looks professional. A fully custom design system, designed screen by screen before development, adds significant cost. For an MVP, pick the first option.\n\n### 7. Security and compliance\n\nAnything involving payments, health or financial data needs more care than a simple tool. Row-level security, audit logs and careful handling of personal data add time, and formal compliance work adds more.\n\n### 8. Who builds it\n\nA freelancer, a small studio and a large agency price very differently, and so does location. We compare these options in our guide to [offshore versus local agencies](/blog/offshore-vs-local-web-agency), and cover hiring costs in [Cost to Hire a Next.js Developer in India](/blog/hire-nextjs-developer-india-cost).\n\n## What to cut from version one\n\nThe fastest way to lower the cost of an MVP is to build less. Use this as a filter for every feature:\n\n1. **Does a user need it to complete the one core workflow?** If not, cut it.\n2. **Could we do it by hand for the first 20 customers?** If yes, do it by hand. Manual onboarding, manual invoices and manual reports are cheap and teach you what to automate.\n3. **Could an existing tool do it?** Use a hosted login, Stripe Checkout, a form tool or a spreadsheet instead of building your own.\n4. **Will anyone notice if it is missing at launch?** If the honest answer is no, it goes on the version-two list.\n\nThe most common MVP mistake is not a technical one. It is a founder describing a 12-month roadmap and asking for all of it at once.\n\n## The AI builder route: prototype first\n\nTools like Lovable and Bolt can produce a working prototype in days for a small monthly fee. They are good for testing an idea with real users or showing investors something clickable. Our [Bolt.new review](/blog/bolt-new-review) covers where they work and where they fall short.\n\nThe catch is that a prototype is not a production system. Apps built this way often need work on security, reliability and hosting before real customers rely on them. If you have started this way, read [what it costs to take a Lovable app to production](/blog/lovable-app-to-production-cost) before you decide whether to repair or rebuild.\n\nA sensible path for many founders is: build a prototype yourself, test it with ten users, and only then pay a developer to build the real MVP, using what you learned as the specification.\n\n## What to budget beyond the build\n\nThe build is not the whole cost. For a standard MVP, use these rules of thumb, which we also use in our [web app cost guide](/blog/web-app-development-cost):\n\n- **Contingency:** 15 to 25 percent of the build. Every project finds something unexpected.\n- **Hosting and services:** about $50 to $300 a month at launch for a typical small app (hosting, database, email, monitoring), depending on traffic and tools.\n- **Maintenance:** 15 to 20 percent of the build cost per year for updates, fixes and small changes.\n\nHere is what that looks like for a standard MVP using Tekrevol's $15,000 to $50,000 range. This is our own arithmetic:\n\n| Item | Low | High |\n|---|---|---|\n| Build | $15,000 | $50,000 |\n| Contingency (15% to 25%) | $2,250 | $12,500 |\n| First-year hosting and services ($50 to $300 a month) | $600 | $3,600 |\n| First-year maintenance (15% to 20% of build) | $2,250 | $10,000 |\n| **First-year total** | **about $20,100** | **about $76,100** |\n\nThe point is not the exact figure. It is that the real first-year cost can be roughly 1.3 to 1.5 times the build quote, and it is far better to know that before you raise or commit the money.\n\n## Fixed price, hourly or discovery first?\n\n**Fixed price** works when the scope is clear and written down. You know the cost upfront, and any change becomes a change request.\n\n**Hourly or weekly billing** suits early products where the scope will move. You keep flexibility but need regular demos and a budget cap.\n\n**A paid discovery phase** is a short engagement, a few days to two weeks, that ends with a detailed scope, screen designs and a fixed price for the build. For founders who are not sure what they need, this is often the best way to start. It turns a vague idea into something you can price accurately.\n\n## How to read an MVP quote\n\n- Look for a **breakdown by feature or phase**, not a single number.\n- Confirm **what is in scope for version one** and what is explicitly out.\n- Check that **testing, deployment and a bug-fix period after launch** are included.\n- Confirm **you own the code**, with the repository, hosting and database in your own accounts.\n- Be cautious of a price far below the others. It usually means thin scope or missing parts.\n- Ask for **hours per feature**, so you can compare quotes on the same basis.\n\n## Get a scoped estimate\n\nAt Amex Technology we build first versions and early-stage products for founders and small businesses. If you have a feature list, [contact us](/contact) and we will reply with questions and a written, itemized estimate. You can see examples of what we have built in the [portfolio](/portfolio), and you can run an existing app through the free [app checker](/tools/app-checker) first.\n",
    "category": "Business",
    "tags": [
      "MVP",
      "Startups",
      "Pricing",
      "SaaS"
    ],
    "readTime": "7 min read",
    "publishedAt": "2026-11-20",
    "updatedAt": "2026-11-20",
    "gradientFrom": "#B8860B",
    "gradientTo": "#111827",
    "featured": false,
    "image": "/images/blog/mvp-development-cost/cover-v4.webp",
    "author": {
      "name": "Abhi Patel",
      "url": "https://amextechnology.com/about"
    },
    "keywords": [
      "mvp development cost",
      "how much does an mvp cost",
      "mvp cost 2026",
      "saas mvp cost",
      "cost to build an mvp"
    ],
    "metaTitle": "How Much Does an MVP Cost in 2026? Real Ranges",
    "metaDescription": "What an MVP costs in 2026: price tiers from simple to complex, what drives the cost, what to cut from version one and a first-year budget.",
    "faq": [
      {
        "question": "How much does it cost to build an MVP?",
        "answer": "In 2026 a simple MVP typically costs $5,000 to $15,000, a standard one $15,000 to $50,000 and a complex one $50,000 to $135,000, according to Tekrevol. Regulated or enterprise products can reach $135,000 to $200,000 or more."
      },
      {
        "question": "How long does it take to build an MVP?",
        "answer": "About 6 to 12 weeks for a simple MVP, 10 to 16 weeks for a standard one and 16 to 24 weeks for a complex one."
      },
      {
        "question": "What should I leave out of my MVP?",
        "answer": "Anything a user does not need to complete the one core workflow, anything you could do by hand for the first 20 customers, anything an existing tool can handle, and anything nobody would notice missing at launch."
      },
      {
        "question": "What does an MVP cost after launch?",
        "answer": "Plan for 15 to 25 percent contingency on the build, about $50 to $300 a month for hosting and services at launch, and 15 to 20 percent of the build cost per year for maintenance. Together the first year can cost roughly 1.3 to 1.5 times the build quote."
      },
      {
        "question": "Can I build an MVP with Lovable or Bolt first?",
        "answer": "Yes. AI builders can produce a clickable prototype in days, which is good for testing an idea with real users. Prototypes usually need security, reliability and hosting work before real customers rely on them, so budget for that before launch."
      }
    ]
  },
  {
    slug: "whatsapp-crm-integration-ahmedabad-india",
    title: "How Ahmedabad and Indian Businesses Can Connect WhatsApp Enquiries to a CRM",
    excerpt: "Design a WhatsApp-to-CRM workflow that captures enquiries, assigns an owner, and lets your team follow up without duplicate customer records.",
    image: "/images/blog/whatsapp-crm-integration-ahmedabad-india/cover.webp",
    category: "Business",
    tags: ["WhatsApp", "CRM", "Ahmedabad", "Automation"],
    readTime: "3 min read",
    publishedAt: "2026-11-26",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "WhatsApp CRM Integration for Ahmedabad and Indian Businesses",
    metaDescription: "Design a WhatsApp-to-CRM workflow that captures enquiries, assigns an owner, and lets your team follow up without duplicate customer records.",
    keywords: ["WhatsApp CRM integration India", "CRM integration", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A new customer messages your Ahmedabad office on WhatsApp asking about an appointment. One person answers, another opens a sales record, and a third follows up a day later without seeing the reply. The customer hears from three people, and nobody knows who owns the next action. A WhatsApp CRM integration is useful when it gives the whole team a shared record and a clear owner.

Start with one type of conversation and one team. Write down what happens from first message to confirmed booking. Then decide which steps an integration should perform and which a person should handle.

## Choose what the CRM should remember

A CRM is the shared record your team uses to track customers and enquiries. For a first integration, capture the customer’s number in a consistent format, the enquiry source, the service they asked about, the responsible person, and the next action. Link to the conversation if your setup supports it. Keep access limited to staff who need it.

Agree how to handle returning customers. A repeat message from the same number can belong to the existing enquiry or open a new one for a different service. Define that rule with the people who work the queue. Phone numbers can be shared or reassigned, so let staff correct a mistaken match.

## Route a real conversation from start to finish

**Hypothetical example.** An Ahmedabad tutoring centre receives a WhatsApp message about weekend classes. The integration finds or creates a contact and records the service as weekend tutoring. It assigns the enquiry to admissions and creates a task. A staff member confirms availability, offers a time, and marks the lead booked or awaiting a reply.

- **Incoming.** Save the message identifier and use it to prevent duplicate processing if the same event arrives twice.
- **Assigned.** Give the enquiry an owner and an agreed time for review. Send exceptions to a shared queue.
- **Waiting.** Record whether the team owes a reply or the customer does. A reminder can go to the owner when an enquiry sits too long.
- **Closed.** Record the outcome, such as booked, referred, or declined. Stop reminders when the case is closed.

## Decide how to send messages and hand off to staff

Use the official WhatsApp Business Platform or a supported CRM integration when you need programmatic messaging. Check Meta’s rules for opt-in, message templates, and when free-form replies are permitted. A customer providing a phone number on a website can be a useful contact record. Collect the appropriate permission before sending follow-ups on WhatsApp and respect requests to stop. [Meta WhatsApp Platform documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview) · [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy)

Give staff a way to take over when someone asks about an unusual appointment, an existing complaint, or a sensitive issue. Define who receives an unassigned enquiry after hours and what the customer will see if a reply has to wait. If you use an automated acknowledgement, make sure it reflects the service hours and expectations your team can meet.

## Test the workflow with a small set of enquiries

Send a first message, a second message from the same number, and a new enquiry from a returning customer. Test a staff handoff and an opted-out customer. Simulate a temporary CRM failure and confirm someone can retry safely without creating a duplicate. Before expanding the workflow, check how many enquiries have an owner and how many reach the right person on time.

If you want to connect WhatsApp to a CRM, show us your current enquiry process and where it breaks. Amex can help you design and implement a workflow with your Ahmedabad team or work remotely across India. [Amex CRM automation](/services/crm-automation) · [Discuss your enquiry workflow](/contact)
`,
  },
  {
    slug: "hubspot-lead-follow-up-website-forms",
    title: "HubSpot Lead Follow-Up: From Website Form to a Booked Call",
    excerpt: "Set up a clear HubSpot follow-up workflow for website enquiries, including acknowledgement, owner assignment, reminders, and booking outcomes.",
    image: "/images/blog/hubspot-lead-follow-up-website-forms/cover.webp",
    category: "Business",
    tags: ["HubSpot", "CRM", "Lead Follow-Up", "India"],
    readTime: "3 min read",
    publishedAt: "2026-11-26",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "HubSpot Lead Follow-Up for Website Forms",
    metaDescription: "Set up a clear HubSpot follow-up workflow for website enquiries, including acknowledgement, owner assignment, reminders, and booking outcomes.",
    keywords: ["HubSpot lead follow up", "CRM integration"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A visitor fills in your website form requesting a consultation. HubSpot records the form, but the notification goes to a shared inbox and nobody takes ownership. The fix starts with a clear agreement about who responds, what they can see, and when a lead moves to the next stage. Once those rules make sense, HubSpot can handle repetitive tasks.

For an Ahmedabad or India-wide service business, start with a single form for new enquiries. Keep jobs, vendor requests, and customer support on separate paths or give the enquiry form a clear service selector.

## Map the process before opening the workflow editor

Draw five steps on paper. Start with **received**, then **assigned**, **contacted**, **booked**, and **closed**. Give each step a condition. For example, “contacted” means someone sent a personal reply or recorded a call. “Booked” means the customer has accepted a meeting time.

Decide who covers each service or region. Pick a backup when the selected person is away. Add one shared queue for enquiries where the customer leaves the service blank or picks an option that needs a manual decision.

## Configure the first version in HubSpot

HubSpot supports simple actions after a form submission, including emails and tasks. The actions and workflow tools you can access depend on your subscription and permissions. Check your account before designing a handoff that depends on an action your plan may lack. [HubSpot form automation guide](https://knowledge.hubspot.com/forms/form-automations)

1. Capture a name, contact method, service interest, and a short project description. Ask for an optional company name if it helps qualify the enquiry.
2. Send an acknowledgement where your configuration and permissions allow it. State when the team usually replies and which details would help.
3. Notify or assign the right person. Put the service, source, and enquiry details in one place so staff can act from the record.
4. Create a follow-up task or reminder. Clear it when the lead receives a response or is closed.
5. Record the outcome. Use a booking or follow-up workflow your staff can reliably maintain.

**Hypothetical example.** A Gujarat design firm routes renovation enquiries to its project lead and general consultations to a shared queue. A scheduled report shows every open enquiry without an owner. The owner reviews that report at the start of each business day, with sales staff handling individual replies.

## Test forms embedded outside HubSpot

A custom website form may submit to its own server before it reaches HubSpot. Test the normal user flow from the live website. Confirm the submission shows up under the expected contact, preserves its service selection, and triggers the intended actions. Repeat with an existing email address and check what happens on a second submission. HubSpot’s form settings and contact matching can affect how details are recorded. [HubSpot forms documentation](https://knowledge.hubspot.com/forms/create-and-edit-forms)

Test a submission that arrives outside working hours and a lead without a clear owner. A successful form submission should produce a record the team can work, even when a calendar is full or a notification is missed.

## Review whether the automation is helping

Track three measures that people can verify. How many enquiries got an owner? How long did the first human response take? How many reached a booked call? Review them by service if volume permits. If people still chase leads in a separate spreadsheet, find out what’s missing from the HubSpot record before adding more workflow steps.

Share your current form URL, the services you route, and what happens after someone clicks Submit. Amex can help you connect the website to HubSpot and test a follow-up flow with your team in Ahmedabad or remotely across India. [Amex CRM automation](/services/crm-automation) · [Talk to Amex](/contact)
`,
  },
  {
    "slug": "lovable-app-to-production-cost",
    "title": "Lovable App to Production: What It Costs",
    "excerpt": "What it costs to take a Lovable app to production: audit, harden, port or rebuild price ranges, what usually breaks and how to decide repair or rebuild.",
    "content": "\nTaking a Lovable app to production usually costs $3,000 to $10,000 for a professional audit, $15,000 to $45,000 to harden the app in place, $25,000 to $70,000 to port it to Next.js and Supabase, and $40,000 to $120,000 for a full rebuild, according to Fora Soft's 2026 cost guide. A second guide, from DEV.co, puts the hardening phase at $8,000 to $45,000 and the whole journey from a B2B SaaS prototype to production at about $20,000 to $55,000. Many apps need only a small part of that, and the right first step is usually a short audit, not a rebuild.\n\nThose numbers come from agencies that sell this work, and agency rates vary a lot by country and team size, so read them as a ceiling for a complex app, not a fixed price. This guide explains what \"production\" actually means, what usually has to be fixed, and how to work out whether your app needs a small repair or a bigger job.\n\n## What \"production ready\" means\n\nA Lovable app that works on your screen is a prototype. It becomes a production app when real customers, real data and real money depend on it. At that point it needs:\n\n- **Secure login and permissions**, so users only see their own data\n- **A correctly configured database**, with row-level security rules that are not missing or too loose\n- **Secrets kept out of the browser**, such as API keys and service tokens\n- **Reliable payments**, with webhooks that handle failures and duplicates\n- **A real domain, hosting and email** that you control\n- **Error handling and monitoring**, so you hear about problems before your customers do\n- **Backups**, and a way to restore them\n- **Code in your own repository**, so you are not locked into one tool\n\nNone of this is glamorous, and most AI builders do not do it for you. That gap is where the cost comes from.\n\n## The four paths and what they cost\n\n[Fora Soft's 2026 cost table](https://www.forasoft.com/blog/article/lovable-app-bugs-fix-cost) splits the work into four options, with typical timelines:\n\n| Path | What it means | Typical cost | Typical time |\n|---|---|---|---|\n| Audit | A developer reviews the code, database and security, and gives you a written plan | $3,000 to $10,000 | 5 to 7 days |\n| Harden in place | Fix the problems inside the existing app and move it to proper hosting | $15,000 to $45,000 | 3 to 6 weeks |\n| Port | Move the app to a standard stack such as Next.js and Supabase | $25,000 to $70,000 | 6 to 10 weeks |\n| Rebuild | Start again, using the prototype as the specification | $40,000 to $120,000 | 10 to 16 weeks |\n\nThe same guide puts ongoing maintenance at $3,000 to $8,000 a month for a live app, which is a retainer-level figure. For a small app, our own rule of thumb is lower, around 15 to 20 percent of the build cost per year, as we explain in our [web app cost guide](/blog/web-app-development-cost).\n\n[DEV.co's guide](https://dev.co/ai-prototype-to-production-cost) gives a different set of ranges: hardening typically lands between $8,000 and $45,000 depending on scope, security fixes cost $6,000 to $20,000 on their own, and an app usually needs two to four weeks of focused work before it holds up to real users. The two guides agree on the shape, and the wide ranges are the honest answer: the cost depends on your app.\n\n## Why the price varies so much\n\n### The size and condition of the code\n\nA 10-screen app with one workflow is a short job. A 60-screen app with several user types, built over months of prompting, is a long one. AI-generated code can also be inconsistent, with the same thing done three different ways, which makes every change slower.\n\n### Security problems\n\nSecurity is usually the biggest variable. A common problem in AI-generated Supabase apps is missing or loose row-level security, which means one user can read another user's data. Fixing this properly takes care and testing. If you are seeing that kind of error, our guide to the [row-level security error in Supabase](/blog/fix-new-row-violates-row-level-security-policy-supabase) explains what it means.\n\n### How much is half-built\n\nPrompting often leaves features that look finished but are not. A form that appears to save but never reaches the database, a payment button with no webhook behind it, an email that is never sent. Finding these takes testing, and fixing them is real development work.\n\n### Hosting and environment\n\nMoving an app off the builder's own hosting onto Vercel or similar involves environment variables, a custom domain and build settings. Builds that pass in the builder and fail on Vercel are common. Our guide to [Vercel builds failing over Supabase environment variables](/blog/fix-vercel-build-fails-supabase-env-variables) covers one frequent cause, and the [white screen after publishing](/blog/fix-lovable-white-screen-build-failed-after-publish) is another.\n\n### Who does the work and where\n\nHourly rates differ widely. Clutch data reported in 2026 puts agencies in India at about $25 to $49 an hour and agencies in the US, Canada and Australia at roughly $100 to $150 an hour. DEV.co estimates, for example, 50 to 110 hours for authentication and 60 to 130 hours for tests on a full SaaS build. The same hours cost very different amounts depending on the team. We compare the two options in [offshore versus local agencies](/blog/offshore-vs-local-web-agency).\n\n## The cost of trying to fix it yourself\n\nMany founders first try to fix problems by prompting the builder again. For small visual changes this works. For deeper problems it often does not: each prompt can change other parts of the app, and the credits and hours add up. At some point you are paying in time and credits for something a developer could have fixed directly.\n\nA useful test: if you have asked the AI to fix the same bug three times and it keeps coming back or breaking something else, stop prompting and get the code looked at.\n\n## Repair or rebuild?\n\nMost apps do not need a rebuild. Use this as a rough guide.\n\n**Repair is usually right when:**\n- The app's main flow works end to end\n- The data model makes sense\n- The problems are concentrated in security, deployment or a few broken features\n- You are happy with how the app looks and behaves\n\n**A rebuild is usually right when:**\n- The data model is wrong and every feature depends on it\n- The code is so tangled that each fix breaks something else\n- You need a different architecture, for example multi-tenant accounts or a mobile app\n- The cost of repair approaches the cost of building it properly\n\nOnly a look at the code can tell you which one you are in, which is why an audit comes first.\n\n## An example budget\n\nSay you have a small Lovable app with login, one main workflow and Stripe payments, and the audit shows security and deployment problems but a sound structure. Using the published ranges above, our own arithmetic gives:\n\n- Audit: $3,000 to $10,000 (Fora Soft)\n- Security fixes: $6,000 to $20,000 (DEV.co)\n- Total to get to a safe launch: about $9,000 to $30,000\n\nThat is well below the $15,000 to $45,000 listed for a full hardening project, because this app does not need everything fixed. It is also not a quote: a smaller app, or a team with lower hourly rates, can come in under these figures, and a larger or messier app will cost more. The point is to see how an audit-first approach lets you pay only for what your app actually needs.\n\n## A sensible order of work\n\n1. **Get your code into your own GitHub account.** If you are on Lovable, our guide to [exporting code from Lovable](/blog/how-to-connect-github-with-lovable) shows how. This protects you whatever you decide next.\n2. **Run a quick automated check.** Our free [app checker](/tools/app-checker) scans a live app for exposed API keys, an exposed Supabase service key, SEO problems and slow loading, and gives a score in about 30 seconds. It is a first filter, not a full security audit.\n3. **Get a written audit.** A short review of security, database rules, hosting and code quality, with a prioritized list and a price for each item.\n4. **Fix the critical items first.** Security and data problems come before polish.\n5. **Move to proper hosting and a domain you own.**\n6. **Add monitoring and backups**, then launch to real users.\n\n## What it costs to run once it is live\n\nSeparate from fixing the app, a live app has monthly costs. A typical small app on Vercel and Supabase starts at a modest monthly amount for hosting and the database, plus email, a domain and any paid APIs, which we estimate at roughly $50 to $300 a month at launch depending on traffic and tools. Payment processors such as Stripe also take a percentage of each transaction. If you keep paying for the AI builder on top, include that too.\n\n## Red flags in a quote for fixing an AI-built app\n\n- A single number with no breakdown\n- No audit or code review before the price\n- A promise to \"just make it work\" with no mention of security\n- No plan for who owns the code, hosting and domain\n- No testing included\n- A rebuild proposed without explaining why repair will not work\n\n## Where we can help\n\nIf your Lovable, Bolt or Replit app is breaking, or you are not sure it is safe to put customers on it, we start with a free assessment before any work begins. Our bug fix service covers most fixes within 24 hours, with a short write-up of the root cause and what changed. Start at [Fix your app error in 24 hours](/fix), or run the [app checker](/tools/app-checker) first. For bigger jobs such as hardening or porting an app to Next.js and Supabase, [contact us](/contact) with a link and a short description, and we will tell you honestly whether it needs a repair or a rebuild.\n",
    "category": "Business",
    "tags": [
      "Lovable",
      "AI Apps",
      "Production",
      "Pricing"
    ],
    "readTime": "7 min read",
    "publishedAt": "2026-11-20",
    "updatedAt": "2026-11-20",
    "gradientFrom": "#B8860B",
    "gradientTo": "#111827",
    "featured": false,
    "image": "/images/blog/lovable-app-to-production-cost/cover-v4.webp",
    "author": {
      "name": "Abhi Patel",
      "url": "https://amextechnology.com/about"
    },
    "keywords": [
      "lovable app to production cost",
      "cost to fix lovable app",
      "vibe coded app to production",
      "lovable production ready",
      "fix lovable app developer cost"
    ],
    "metaTitle": "Lovable App to Production: What It Costs (2026)",
    "metaDescription": "What it costs to take a Lovable app to production: audit, harden, port or rebuild ranges, what usually breaks and when to repair vs rebuild.",
    "faq": [
      {
        "question": "How much does it cost to take a Lovable app to production?",
        "answer": "Fora Soft's 2026 guide lists a professional audit at $3,000 to $10,000, hardening in place at $15,000 to $45,000, porting to Next.js and Supabase at $25,000 to $70,000 and a full rebuild at $40,000 to $120,000. DEV.co puts hardening at $8,000 to $45,000. Many small apps need far less than the upper ranges."
      },
      {
        "question": "Should I repair or rebuild my Lovable app?",
        "answer": "Repair when the main flow works, the data model makes sense and problems are mostly security, hosting or a few broken features. Rebuild when the data model is wrong, the code is too tangled to change safely or you need a different architecture. An audit tells you which."
      },
      {
        "question": "What usually needs fixing in a Lovable app?",
        "answer": "Missing or loose row-level security in Supabase, secrets exposed in the browser, half-built features, payment webhooks, environment variables and hosting settings, and a lack of error monitoring and backups."
      },
      {
        "question": "Can I export my code from Lovable?",
        "answer": "Yes. Connect the project to GitHub or export the code so it lives in a repository you own. Do this before any other decision, so you are not locked into one tool."
      },
      {
        "question": "Is there a free way to check my app first?",
        "answer": "Our free app checker scans a live app for exposed API keys, an exposed Supabase service key, SEO problems and slow loading and gives a score in about 30 seconds. It is a quick first filter, not a full security audit."
      }
    ]
  },


  {
    "slug": "fix-stripe-webhook-no-signatures-found-matching-expected-signature",
    "title": "Fix: Stripe Webhook 'No Signatures Found Matching the Expected Signature'",
    "excerpt": "Why Stripe webhook signature verification fails in Next.js and how to fix it: raw body, the right whsec_ secret, Vercel env vars and middleware.",
    "content": "\n\"No signatures found matching the expected signature for payload\" means Stripe's library computed a signature from the body and secret you gave it, and that signature did not match the one in the `Stripe-Signature` header. In almost every case, either your code parsed the request body before verifying it, or you are using the wrong webhook signing secret. In a Next.js App Router route, the fix is to pass `await req.text()` (never `req.json()`) to `stripe.webhooks.constructEvent`, along with the `whsec_` secret that belongs to the exact endpoint or `stripe listen` session sending the event.\n\nThe full error usually looks like this in your logs:\n\n```\nWebhook signature verification failed. Err: No signatures found matching the expected signature for payload. Are you passing the raw request body you received from Stripe?\n```\n\nThe rest of this guide covers why it happens, the working code for the App Router and Pages Router, and a checklist for the less obvious causes that still trip people up after deploying to Vercel.\n\n## Why Stripe rejects the signature\n\nStripe signs every webhook it sends. It takes a timestamp and the exact bytes of the JSON body, runs them through HMAC-SHA256 using your endpoint's signing secret, and puts the result in the `Stripe-Signature` header in the form `t=...,v1=...`.\n\nWhen you call `constructEvent(body, signature, secret)`, the library repeats that calculation on your side. Three inputs have to be exactly right:\n\n1. **The body** must be the raw string Stripe sent, byte for byte. If anything parsed it into an object and turned it back into a string, the key order, spacing or escaping can change, and the hash will not match.\n2. **The signature** must be the full `Stripe-Signature` header value.\n3. **The secret** must be the signing secret of the endpoint that sent this particular event.\n\nIf any one of them is off, you get the same error. Stripe's own docs say the wrong secret is the most common cause. In Next.js projects, a parsed body is a close second.\n\n## Fix 1: Read the raw body in the App Router\n\nIn a route handler (`app/api/webhooks/stripe/route.ts`), the `Request` object gives you the raw body through `req.text()`. Use that and nothing else.\n\n```ts\n// app/api/webhooks/stripe/route.ts\nimport Stripe from \"stripe\";\nimport { NextResponse } from \"next/server\";\n\nconst stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);\n\nexport async function POST(req: Request) {\n  const body = await req.text(); // raw body, not req.json()\n  const signature = req.headers.get(\"stripe-signature\");\n  const secret = process.env.STRIPE_WEBHOOK_SECRET;\n\n  if (!signature || !secret) {\n    return NextResponse.json({ error: \"Missing signature or secret\" }, { status: 400 });\n  }\n\n  let event: Stripe.Event;\n  try {\n    event = stripe.webhooks.constructEvent(body, signature, secret);\n  } catch (err) {\n    const message = err instanceof Error ? err.message : \"Unknown error\";\n    console.error(\"Stripe webhook verification failed:\", message);\n    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });\n  }\n\n  switch (event.type) {\n    case \"checkout.session.completed\": {\n      const session = event.data.object as Stripe.Checkout.Session;\n      // fulfil the order, keyed on session.id so retries are safe\n      break;\n    }\n    default:\n      break;\n  }\n\n  return NextResponse.json({ received: true });\n}\n```\n\nThis matches the pattern in Stripe's official Next.js example in the `stripe-node` repository.\n\nCommon mistakes that cause the error in this file:\n\n- Calling `await req.json()` first, then `JSON.stringify()` on the result. The string looks the same, but it is not the same bytes.\n- Reading the body twice. A request body can only be consumed once, so if something else (a logger, a helper) calls `req.json()` before your code, `req.text()` will fail or return an empty string.\n- Calling `constructEvent` with `event.data` or another object instead of the string. That gives a different error, \"Webhook payload must be provided as a string or a Buffer\", but the cause is the same.\n\nYou do not need the old `export const config = { api: { bodyParser: false } }` in the App Router. That setting only applies to the Pages Router, and route handlers never parse the body for you.\n\n## Fix 2: Disable the body parser in the Pages Router\n\nIn `pages/api`, Next.js parses JSON bodies automatically, so by the time your handler runs, `req.body` is already an object. You have to turn that off for the webhook route and read the stream yourself.\n\n```ts\n// pages/api/webhooks/stripe.ts\nimport type { NextApiRequest, NextApiResponse } from \"next\";\nimport Stripe from \"stripe\";\n\nconst stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);\n\nexport const config = {\n  api: { bodyParser: false },\n};\n\nasync function readRawBody(req: NextApiRequest): Promise<Buffer> {\n  const chunks: Buffer[] = [];\n  for await (const chunk of req) {\n    chunks.push(typeof chunk === \"string\" ? Buffer.from(chunk) : chunk);\n  }\n  return Buffer.concat(chunks);\n}\n\nexport default async function handler(req: NextApiRequest, res: NextApiResponse) {\n  if (req.method !== \"POST\") {\n    res.setHeader(\"Allow\", \"POST\");\n    return res.status(405).end();\n  }\n\n  const body = await readRawBody(req);\n  const signature = req.headers[\"stripe-signature\"] as string;\n\n  try {\n    const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);\n    // handle event.type here\n    return res.status(200).json({ received: true });\n  } catch (err) {\n    const message = err instanceof Error ? err.message : \"Unknown error\";\n    return res.status(400).send(`Webhook Error: ${message}`);\n  }\n}\n```\n\nThe `config` export has to be in the same file as the webhook handler. Turning off the parser somewhere else does nothing for this route.\n\n## Fix 3: Use the right signing secret\n\nIf your body handling is correct and you still see the error, check the secret next. Stripe issues a different `whsec_` value in each of these places:\n\n- **Stripe CLI (`stripe listen`)**: prints a secret in the terminal when it starts, like `Your webhook signing secret is whsec_...`. This only verifies events forwarded by that CLI session.\n- **Dashboard endpoint, test mode**: open the endpoint under Developers, Webhooks (Workbench) and click Reveal secret.\n- **Dashboard endpoint, live mode**: a separate endpoint with its own secret, even if the URL is identical to the test one.\n\nTypical mix-ups:\n\n1. Using the CLI secret in production, or the dashboard secret while testing locally with `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.\n2. Using the test mode secret after switching to live keys.\n3. Having two endpoints pointing at the same URL (for example, an old one and a new one). Each sends its own signature, and only one matches your secret.\n4. Rolling the secret in the dashboard and not updating the environment variable.\n\nA quick way to confirm which secret your code is actually using is to log a short fragment of it, then compare it to the dashboard:\n\n```ts\nconsole.log(\"webhook secret starts with\", process.env.STRIPE_WEBHOOK_SECRET?.slice(0, 10));\n```\n\nRemove that line after you have checked.\n\n## Fix 4: Check the environment variable on Vercel\n\nA lot of \"it works locally but fails in production\" reports come down to how the secret was stored on Vercel:\n\n- **Wrong environment.** Vercel keeps separate values for Production, Preview and Development. If you added `STRIPE_WEBHOOK_SECRET` only to Preview, production reads `undefined` or an old value.\n- **No redeploy.** Changing an environment variable does not affect deployments that are already live. Redeploy after editing it.\n- **Hidden whitespace.** Piping a value into `vercel env add` with `echo` adds a trailing newline. Pasting from some password managers adds a space. Either one breaks the HMAC. Re-enter the value by hand, or trim it in code with `process.env.STRIPE_WEBHOOK_SECRET?.trim()`.\n- **Quotes.** In a local `.env.local` file, quotes are fine. In the Vercel dashboard, quotes become part of the value.\n\nIf your build itself is failing after adding secrets, see [how to fix Vercel builds that fail after adding env variables](/blog/fix-vercel-build-fails-supabase-env-variables). The same rules about scopes and redeploys apply to Stripe keys.\n\n## Fix 5: Make sure nothing touches the request before your handler\n\nEven with perfect code, something in front of the route can change or block the request:\n\n- **Middleware or proxy.** If your `middleware.ts` (renamed `proxy.ts` in Next.js 16) runs auth checks, rewrites or locale redirects on every path, exclude the webhook path in the `matcher`. A redirect also breaks delivery, because Stripe treats any 3xx response as a failure.\n- **Domain redirects.** If the endpoint URL in Stripe uses `example.com` but Vercel redirects to `www.example.com`, the webhook never reaches your code. Use the final URL in the Stripe dashboard. Our [guide to Vercel 404 errors after deploy](/blog/fix-vercel-404-not-found-after-deploy) covers how to check what a route actually returns.\n- **Deployment Protection.** Preview deployments on Vercel are often protected and return 401 to Stripe. Test webhooks against production, a protection bypass, or the Stripe CLI.\n- **Proxies and CDNs.** Some security tools rewrite or re-encode bodies. If you route traffic through one, make sure it passes the webhook path through unchanged.\n\n## Related error: timestamp outside the tolerance zone\n\nIf the message says \"Timestamp outside the tolerance zone\" instead, the signature may be correct but the event is too old. By default the library rejects events signed more than 300 seconds ago. This shows up when you replay an old event by hand, or when the server clock is wrong. Resend the event from the dashboard or with `stripe events resend evt_...` rather than replaying a saved payload.\n\n## Running on the Edge runtime or Cloudflare Workers\n\n`constructEvent` uses Node's crypto module. If your route runs on the Edge runtime (`export const runtime = \"edge\"`) or on Cloudflare Workers, use the async version with the Web Crypto provider:\n\n```ts\nconst event = await stripe.webhooks.constructEventAsync(\n  body,\n  signature,\n  secret,\n  undefined,\n  Stripe.createSubtleCryptoProvider()\n);\n```\n\nThe raw body rule still applies: `body` must come from `await req.text()`. For most Next.js apps on Vercel, the simplest choice is to keep the webhook route on the default Node.js runtime.\n\n## Test the fix end to end\n\n1. Install the Stripe CLI and run `stripe login`.\n2. Start your dev server, then run `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.\n3. Copy the `whsec_` secret it prints into `.env.local` as `STRIPE_WEBHOOK_SECRET` and restart the dev server.\n4. In another terminal, run `stripe trigger checkout.session.completed`.\n5. The CLI should show `[200]` next to each event. A `[400]` means verification is still failing, and your server log will say why.\n6. After deploying, open the production endpoint in the Stripe dashboard and check the event deliveries list. Resend a failed event to confirm it now returns 200.\n\nOnce verification passes, make the handler idempotent. Stripe can send the same event more than once, so record the event ID (or the session ID) in your database before fulfilling. If you store orders in Supabase, the patterns in [connecting Next.js with Supabase](/blog/connect-nextjs-react-with-supabase) work well for this.\n\n## Need a hand with Stripe or your Next.js app?\n\nAmex Technology builds and fixes Next.js, Supabase and Stripe apps for founders and small teams, including payment flows that have to work every time. See what we do on our [services page](/services), look at past work in our [portfolio](/portfolio), or [get in touch](/contact) if your webhooks or checkout are failing. You can also run your site through our free [app checker](/tools/app-checker) to spot other problems before your customers do.\n",
    "category": "Tutorial",
    "tags": [
      "Stripe",
      "Next.js",
      "Webhooks",
      "Vercel"
    ],
    "readTime": "8 min read",
    "publishedAt": "2026-10-19",
    "updatedAt": "2026-10-19",
    "gradientFrom": "#B8860B",
    "gradientTo": "#111827",
    "featured": false,
    "image": "/images/blog/fix-stripe-webhook-no-signatures-found-matching-expected-signature/cover-v4.webp",
    "author": {
      "name": "Abhi Patel",
      "url": "https://amextechnology.com/about"
    },
    "keywords": [
      "no signatures found matching the expected signature for payload",
      "stripe webhook signature verification failed",
      "stripe webhook next.js app router",
      "stripe constructEvent raw body",
      "stripe webhook secret vercel"
    ],
    "metaTitle": "Fix Stripe 'No Signatures Found Matching' in Next.js",
    "metaDescription": "Fix the Stripe webhook error 'No signatures found matching the expected signature for payload' in Next.js: use the raw body and the correct whsec_ secret.",
    "faq": [
      {
        "question": "What does 'No signatures found matching the expected signature for payload' mean?",
        "answer": "It means the signature Stripe's library calculated from your request body and signing secret did not match the Stripe-Signature header. Either the body was changed before verification, usually by parsing it as JSON, or the secret belongs to a different endpoint or mode. The event itself is usually fine."
      },
      {
        "question": "Why does my Stripe webhook work locally but fail on Vercel?",
        "answer": "Locally you are probably using the secret printed by stripe listen, while production needs the secret from the dashboard endpoint. Also check that STRIPE_WEBHOOK_SECRET is set for the Production environment on Vercel, has no trailing newline or quotes, and that you redeployed after adding it."
      },
      {
        "question": "Should I use req.json() or req.text() for Stripe webhooks in Next.js?",
        "answer": "Use req.text(). Stripe signs the exact bytes it sends, and req.json() followed by JSON.stringify can produce a slightly different string. Verify first with the raw text, then use the parsed event object that constructEvent returns."
      },
      {
        "question": "Do I need bodyParser: false in the Next.js App Router?",
        "answer": "No. The api.bodyParser config only applies to API routes in the Pages Router. App Router route handlers never parse the body automatically, so you only need to read it with req.text()."
      },
      {
        "question": "Is the Stripe CLI webhook secret the same as the dashboard secret?",
        "answer": "No. Each stripe listen session prints its own whsec_ secret, and each dashboard endpoint has a separate secret for test mode and live mode. Use the secret that matches whatever is actually sending the events to your route."
      }
    ]
  },

  {
    "slug": "web-app-development-cost",
    "title": "How Much Does It Cost to Build a Web App in 2026?",
    "excerpt": "Typical 2026 price ranges for a custom web app, what drives the cost, the costs most quotes leave out, and how to keep your budget under control.",
    "content": "\nA custom web app in 2026 typically costs $5,000 to $40,000 for a focused MVP built by a freelancer or small studio, $25,000 to $80,000 for an MVP from a mid-size agency, and $80,000 to $250,000 or more for a full product with many user roles and integrations. Expect to pay another 15 to 20 percent of the build cost each year to keep the app maintained, and a monthly bill for hosting and services. The biggest single factor is not the technology but how many separate workflows you ask for in version one.\n\nThose ranges are wide because \"web app\" covers everything from a booking form with a login to a multi-tenant SaaS platform. The rest of this guide explains what moves the number, so you can read a quote and know whether it is fair.\n\n## Typical cost ranges by type of web app\n\nThese are market ranges pulled from published 2026 agency and freelancer data (Clutch, Arc.dev and agency price guides), not a price list. Treat them as a starting point for a conversation.\n\n| What you are building | Typical range | Typical timeline |\n|---|---|---|\n| Internal tool or simple portal (login, a few forms, one dashboard) | $5,000 to $20,000 | 3 to 8 weeks |\n| MVP with one core workflow, payments and email | $10,000 to $40,000 | 6 to 12 weeks |\n| Launch-ready product with several user roles and integrations | $40,000 to $120,000 | 3 to 6 months |\n| Multi-tenant SaaS, marketplace or fintech platform | $100,000 to $250,000+ | 6 to 12 months |\n\nClutch's review data has put the average web app project in the tens of thousands of dollars with timelines of most of a year, but many real projects land under $10,000 because they are small and well scoped.\n\n## What actually drives the cost\n\nA quote is roughly hours times rate. Hours come from the features. Here is where the hours go.\n\n### 1. Number of workflows and user roles\n\nA \"workflow\" is one complete job a user does: book an appointment, submit an application, approve a request, check out. Each one needs screens, database tables, validation, emails and error states. One workflow for one type of user is cheap. Three workflows across customers, staff and admins is several times the work, because every role needs its own permissions and views.\n\n### 2. Integrations\n\nEvery outside system adds work: Stripe for payments, Plaid for bank data, QuickBooks for accounting, a shipping API, a CRM like GoHighLevel. Agency guides commonly price each third-party integration at $2,000 to $5,000, more if the other system's API is poorly documented. Integrations also fail in ways your own code does not, so they need retries, logging and testing.\n\n### 3. Authentication and permissions\n\nBasic email and password login with a provider like Supabase Auth or Clerk is a small line item. Social login, magic links, team accounts, invitations and role-based permissions add up. Enterprise single sign-on (SAML) can cost more than the rest of a small MVP.\n\n### 4. Design\n\nUsing a well-built component library with your brand colors is fast. A fully custom design system, designed in Figma screen by screen before any code is written, can add $5,000 to $25,000. For an MVP, the first option is usually the right call.\n\n### 5. Who builds it and where\n\nPublished 2026 hourly rates look roughly like this:\n\n- Freelance developers: about $50 to $150 per hour\n- Eastern European agencies: about $48 to $86 per hour\n- Western European agencies: about $78 to $173 per hour\n- US agencies: about $101 to $225 per hour\n\nA higher rate does not always mean a higher total. An experienced developer who has built the same kind of app before can finish in half the hours.\n\n### 6. Data, security and compliance\n\nHandling payments, health data or financial data means more care: row-level security in the database, audit logs, encryption, and sometimes formal compliance work. Importing data from an old system also takes time that many quotes leave out.\n\n## The costs most quotes leave out\n\nThe build is only part of what you will spend. Ask about each of these before you sign.\n\n**Hosting and services.** A typical modern stack for a small app, such as Next.js on Vercel with a Supabase database, starts cheap. As of October 2026, Vercel Pro is $20 per month per seat (the free Hobby plan is for non-commercial use only) and Supabase Pro starts at $25 per month (free Supabase projects pause after a week of inactivity, which is not acceptable for a live business app). Add email sending, a domain, error monitoring and any paid APIs, and a small app often runs in the range of $50 to $300 per month at launch, depending on traffic and which services it uses.\n\n**Payment fees.** Stripe charges a percentage of every transaction. That is not a development cost, but it belongs in your budget.\n\n**Maintenance.** Frameworks release updates, libraries get security patches, APIs you depend on change. Budget 15 to 20 percent of the build cost per year, or a monthly retainer, for fixes and small changes.\n\n**Testing and QA.** Some quotes include testing time; some assume you will do it. Find out which.\n\n**Contingency.** Add 15 to 25 percent. Every project discovers something during the build.\n\n## How to keep the cost down without cutting corners\n\n1. **Write down one core workflow.** Describe the single thing a user must be able to do for the app to be worth using. Build that first. Everything else goes on a \"version two\" list.\n2. **Use proven building blocks.** Hosted auth, a managed database and Stripe Checkout save weeks compared with custom versions. A good developer will suggest these.\n3. **Start with a prototype if you are unsure.** AI builders like Lovable and Bolt can produce a clickable prototype in days. They are good for testing an idea with real users. Our [Bolt.new review](/blog/bolt-new-review) covers where they work and where they fall short.\n4. **Make sure you own the code.** Ask for the code in your own GitHub account from day one, and the hosting and database in accounts you control. If you start in an AI builder, you can [export the code from Lovable](/blog/how-to-connect-github-with-lovable) and hand it to a developer later.\n5. **Pay in milestones.** Tie payments to working features you can click through, not to calendar dates.\n\n## Fixed price or hourly?\n\n**Fixed price** works when the scope is clear and written down: screens, user roles, integrations and what \"done\" means. You know the cost up front, but any change becomes a change request.\n\n**Hourly or weekly billing** works when you expect the scope to move, which is common for early-stage products. You keep flexibility, but you need regular demos and a weekly budget cap to stay in control.\n\nA common middle ground is a fixed-price discovery phase (a few days to two weeks) that produces a detailed scope, followed by a fixed price for the build.\n\n## What about apps already built with Lovable, Bolt or Replit?\n\nMany founders now arrive with an app that mostly works, built with an AI tool. Fixing and finishing one is often far cheaper than starting over, but not always. The cost depends on:\n\n- Whether the database and security rules are set up correctly (missing or loose row-level security is a frequent problem in AI-generated Supabase apps)\n- How tangled the generated code is\n- Which features are half-built versus missing\n- Whether it needs to move to its own hosting\n\nA short code review before any quote will tell you whether to repair or rebuild. If the app runs on Supabase, our guide to [connecting Next.js with Supabase](/blog/connect-nextjs-react-with-supabase) shows what a clean setup looks like.\n\n## Red flags in a web app quote\n\n- A single number with no breakdown by feature or phase\n- No mention of who owns the code, hosting accounts and domain\n- No testing, deployment or post-launch support in the scope\n- A price far below every other quote, with no explanation\n- No written definition of what is included in version one\n\nA good quote reads like a plan: what will be built, in what order, what is out of scope, and what happens after launch.\n\n## Get a real number for your app\n\nAt Amex Technology we build and fix web apps for small businesses and founders, mostly on Next.js, Supabase and Vercel. That includes ground-up builds like a fintech funding marketplace with bank-data integration, takeovers of existing platforms that needed checkout and integration fixes, and deployment work on apps a client already had. You can see the work on our [portfolio](/portfolio) and what we offer on our [services](/services) page. If you already have an app, run it through our free [app checker](/tools/app-checker) first, then [contact us](/contact) with your feature list for a scoped estimate.\n",
    "category": "Business",
    "tags": [
      "Web App Development",
      "Pricing",
      "MVP",
      "Small Business"
    ],
    "readTime": "7 min read",
    "publishedAt": "2026-10-18",
    "updatedAt": "2026-10-18",
    "gradientFrom": "#B8860B",
    "gradientTo": "#111827",
    "featured": false,
    "image": "/images/blog/web-app-development-cost/cover-v4.webp",
    "author": {
      "name": "Abhi Patel",
      "url": "https://amextechnology.com/about"
    },
    "keywords": [
      "web app development cost",
      "how much does it cost to build a web app",
      "cost to build a web app",
      "web app MVP cost",
      "web application development pricing"
    ],
    "metaTitle": "Web App Development Cost in 2026: Real Price Ranges",
    "metaDescription": "What a custom web app costs in 2026: typical ranges from MVP to SaaS, what drives the price, hidden running costs, and how to read a developer quote.",
    "faq": [
      {
        "question": "How much does a simple web app cost in 2026?",
        "answer": "A simple web app with a login, a few forms and one dashboard typically costs $5,000 to $20,000 from a freelancer or small studio. The price rises with each extra user role, integration and custom design element. Hosting for an app this size usually starts at under $100 per month."
      },
      {
        "question": "How long does it take to build a web app?",
        "answer": "A focused MVP with one core workflow usually takes 6 to 12 weeks. A launch-ready product with several user roles and integrations commonly takes 3 to 6 months, and a full SaaS or marketplace platform 6 to 12 months. Slow feedback and changing scope add more time than anything technical."
      },
      {
        "question": "Is it cheaper to use a freelancer or an agency?",
        "answer": "Freelancers usually charge less per hour, roughly $50 to $150, while US agencies often charge $100 to $225 per hour. Agencies tend to include project management, QA and post-launch support, which a freelancer may not. Compare total cost for the same written scope, not hourly rates."
      },
      {
        "question": "What are the ongoing costs of running a web app?",
        "answer": "Plan for hosting, database, email and API fees, which for a small app often total $50 to $300 per month at launch. On top of that, budget about 15 to 20 percent of the build cost per year for maintenance, security updates and small changes. Payment processing fees from Stripe or similar are separate."
      },
      {
        "question": "Can I build my web app with Lovable or Bolt instead of hiring a developer?",
        "answer": "AI builders are a good way to make a prototype and test an idea quickly and cheaply. Many apps built this way need a developer before launch to fix database security, payments, error handling and hosting. A code review will tell you whether to finish the existing app or rebuild it."
      }
    ]
  },

  {
    slug: "lovable-app-launch-checklist",
    title: "The Lovable App Launch Checklist Before Your First Paying Customer",
    excerpt: "Test authentication, account access, payments, backups, and rollback before launching a Lovable app to paying customers.",
    image: "/images/blog/lovable-app-launch-checklist/cover.webp",
    category: "Tutorial",
    tags: ["Lovable", "SaaS", "App Launch", "India"],
    readTime: "3 min read",
    publishedAt: "2026-11-27",
    gradientFrom: "#0F766E",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Lovable App Launch Checklist for First Customers",
    metaDescription: "Test authentication, account access, payments, backups, and rollback before launching a Lovable app to paying customers.",
    keywords: ["Lovable app launch checklist", "app launch checklist"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
The first time a customer relies on your Lovable app is a good test of everything the preview skipped. Can they reset a password? Can their teammate see the right account? What happens when a payment succeeds but the confirmation callback takes longer than expected? Run through these questions before opening the app to paying customers.

Write down the path you’re promising a customer. An illustrative subscription app might require signing up, confirming an email address, starting a plan, inviting a colleague, and downloading a report. Use that path to organise your launch tests.

## Separate test work from the live customer experience

Lovable introduced Drafts for exploring changes while a published app stays live. Confirm which backend, email sender, payment account, and external integrations the version you are testing points to. Pay particular attention when a copy shares any resources with production. Use test data and test payment modes for checks that would otherwise affect real accounts. [Lovable Drafts announcement](https://lovable.dev/blog/introducing-drafts)

Record which project, database, and payment configuration you plan to ship. A developer joining the project should be able to see what is used in development and production and who owns the accounts.

## Test account access with two customers

Create two sample accounts. One should represent a normal customer and the other should own separate records. Sign in as each user on an actual device and confirm they only see the data and actions you intend. Repeat with a teammate or administrator if your app supports role differences.

Check account signup, sign-in, password reset, and any invitation flow. Test an expired invitation and a fresh one. Confirm email links land on the expected live domain. If you use Supabase, verify access controls at the data layer as well as what the interface displays. [Supabase production checklist](https://supabase.com/docs/guides/platform/going-into-prod)

## Rehearse payments and recovery

Test a successful payment, a failed or cancelled payment, and a delayed confirmation. Confirm the customer only receives paid access after your server has checked payment status. If a notification can be delivered twice, access should still be granted once. Check what the customer sees when payment has completed but access is still pending.

Open your backup settings and choose a safe place to practise restoring sample data. Document a recovery owner and record which changes can be rolled back independently. Reverting an app deployment can restore code while leaving a database change in place. Test both sides if the release changes the schema.

## Set a pass condition for launch

- A new customer can sign up, reset their password, and complete the main task from a phone.
- Two separate accounts see only the data and settings they should have access to.
- A successful test payment unlocks access once, and failed or cancelled payments leave access unchanged.
- The team knows where to look when the live site reports an error and who owns the first response.
- Someone can explain how to restore data or return to an earlier working version.

Pick a small group for the first rollout. Send them a link, make clear where to report trouble, and watch how they move through the workflow. Use their questions to improve onboarding before inviting more people.

If your prototype works but a launch check fails, share the app URL and the step that breaks. Amex helps founders in Ahmedabad and across India diagnose and repair existing apps. [Amex app fixes](/fix) · [Share your app with Amex](/contact)
`,
  },
  {
    slug: "supabase-permission-denied-for-table",
    title: "Supabase “Permission Denied for Table”: How to Diagnose It",
    excerpt: "Diagnose Supabase table permission errors by checking the Data API, the request role, table grants, and row-level security separately.",
    image: "/images/blog/supabase-permission-denied-for-table/cover.webp",
    category: "Engineering",
    tags: ["Supabase", "PostgreSQL", "Data API", "RLS"],
    readTime: "3 min read",
    publishedAt: "2026-11-27",
    gradientFrom: "#4F46E5",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Fix Supabase “Permission Denied for Table”",
    metaDescription: "Diagnose Supabase table permission errors by checking the Data API, the request role, table grants, and row-level security separately.",
    keywords: ["Supabase permission denied for table"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
If your app can read older Supabase tables and gets “permission denied for table” on a new one, check the table’s privileges first. Supabase changed how newly created tables are exposed to the hosted Data API. The change was enforced on existing projects from October 30, 2026, and new tables in the public schema need explicit grants for the roles that use them. [Supabase changelog](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically)

Start with the exact error text and the operation that failed. PostgreSQL error code 42501 can also appear in row-level security errors. The wording helps you decide which check to run first.

## Identify the request, role, and table

Reproduce the failure in a test environment with an account like the one seeing the problem. Record the table, action, and whether the request ran before or after sign-in. A browser request without a valid user session normally runs with the anonymous role. An authenticated client request normally uses the authenticated role.

Confirm the app is connected to the expected Supabase project. Preview and production may use separate environments and migrations. A SQL editor query as an administrator can succeed even when the regular app role lacks access. The app request is the test that matters.

## Check the grant and the row policy separately

A **grant** controls which operations a database role can attempt on a table. A **row-level security policy**, or RLS policy, controls which rows that role can see or change. Check both layers for the same request. [Supabase API security guidance](https://supabase.com/docs/guides/api/securing-your-api) · [Supabase row-level security documentation](https://supabase.com/docs/guides/database/postgres/row-level-security)

- If the error says **permission denied for table**, check that the role has the grant for the exact operation.
- If the error says **new row violates row-level security policy**, review the policy for the write and the row’s ownership fields. [Amex RLS troubleshooting guide](/blog/fix-new-row-violates-row-level-security-policy-supabase)
- If an insert requests the inserted row back or uses an upsert, review the permissions required by the full operation.

**Example.** Suppose authenticated customers should read their own documents from a new public.documents table. Confirm that the authenticated role has SELECT permission and that a read policy limits results to documents the signed-in customer owns. Keep writes and anonymous access unavailable unless the product specifically needs them. Put the required grant and policy in the same reviewed migration.

## Retest like the customer

Apply the migration to a test project, sign in with one sample account, and read a record that belongs to it. Then sign in as a second account and confirm it cannot see the first account’s record. Sign out and check the anonymous behaviour. Repeat the original failure through the application so your test covers its environment and session handling.

Keep secret keys on the server. A service-role credential can bypass row-level security and gives a misleading result when you’re trying to test a customer’s actual permissions. [Supabase API keys guide](https://supabase.com/docs/guides/api/api-keys)

## Prevent the next table from breaking

Include the required role, operations, and RLS policies in each table’s migration. Document which actions use the browser client and which are handled by a trusted server. When you review a new migration, test one allowed operation and one operation that should be denied using sample accounts.

If a Lovable or Next.js app is blocked by a permissions error, share the exact message and the action that triggers it. Amex can help diagnose the data and authentication flow with teams in Ahmedabad or remotely across India. [Amex app fixes](/fix) · [Contact Amex Technology](/contact)
`,
  },
{
    slug: "fix-supabase-invalid-api-key",
    title: "Fix: Invalid API Key Error in Supabase",
    excerpt:
      "Seeing 'Invalid API key' from Supabase? Here's exactly why it happens and how to get your keys and env vars right.",
    content: `
## The Problem

The "Invalid API key" error means Supabase rejected the \`apikey\` header on your request because it doesn't match a valid key for your project. This is a client-side configuration issue, not a Supabase outage: the wrong key, a key from another project, or a malformed environment variable are the usual suspects.

## Why It Happens

Every Supabase project has a key you can ship to the browser and a key that must stay on your server. Newer projects use a **publishable key** (\`sb_publishable_...\`) and a **secret key** (\`sb_secret_...\`). Older projects also have the legacy JWT-based \`anon\` and \`service_role\` keys, which keep working alongside the new ones until Supabase retires them in early 2027. Only the publishable (or legacy \`anon\`) key is meant to be public. The error shows up when your app sends a key that Supabase can't validate for the project it's pointed at.

![Broken or missing Supabase API key causing "Database Access Denied"](/images/blog/fix-supabase-invalid-api-key/3.webp)

Common causes:

- **Secret key in the browser** - a secret key (\`sb_secret_...\`) is rejected when it's sent from a browser. Client-side code must use the publishable key.
- **Legacy keys turned off** - if someone disabled the project's legacy \`anon\`/\`service_role\` keys, any app still using them gets this error until it switches to the publishable and secret keys.
- **Key from a different project** - copy-pasted from an old project or a teammate's \`.env\` file.
- **Env var not loaded or typo'd** - the variable name is misspelled, or the file isn't picked up by your build tool.
- **Using the JWT secret instead of an API key** - the JWT secret is a signing secret, not an API key, and Supabase will reject it outright.
- **Extra whitespace or a trailing newline** - pasting a key from a password manager or terminal often adds an invisible character that breaks the string.

## The Fix

### 1. Get the correct keys from the dashboard

In the Supabase dashboard, open your project and go to **Settings > API Keys** (the **Connect** button at the top of the project also shows the URL and publishable key). Copy the **publishable key** for anything that runs in the browser. If your app still uses the legacy \`anon\` key, you'll find it on the legacy keys tab of the same page.

![Before and after: missing keys in .env.local versus active keys in the Supabase API console](/images/blog/fix-supabase-invalid-api-key/4.webp)

### 2. Set your environment variables correctly

In a Next.js project, set both values in \`.env.local\`:

\`\`\`bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-key-here
\`\`\`

Make sure there are no quotes, no trailing spaces, and no line breaks inside the key value. Then initialize the client with those variables:

\`\`\`ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
\`\`\`

Older projects and tutorials name this variable \`NEXT_PUBLIC_SUPABASE_ANON_KEY\`. The name doesn't matter to Supabase, but it must match exactly between \`.env.local\`, your hosting provider and your code.

\`\`\`ts
// That's it: the variable names above are the ones Supabase's own Next.js guide uses.

\`\`\`

![.env.local file open in the editor with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY flagged as missing](/images/blog/fix-supabase-invalid-api-key/2.webp)

### 3. Restart the dev server

Next.js only reads \`.env.local\` on startup. If you edited the file while the server was running, stop it and run \`npm run dev\` again - a hot reload is not enough.

### 4. Keep the secret key on the server

The publishable key (or legacy \`anon\` key) is safe to expose in the browser and respects Row Level Security. The secret key (or legacy \`service_role\` key) bypasses RLS entirely and must only be used in server-side code (API routes, Edge Functions, cron jobs) - never in client components, and never prefixed with \`NEXT_PUBLIC_\`.

### 5. Check for hidden whitespace

If you copied the key from a terminal or a shared doc, log its length to check for stray characters:

\`\`\`ts
console.log(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.length);
\`\`\`

A publishable key starts with \`sb_publishable_\`; a legacy \`anon\` key is a long JWT. Either way it must be a single continuous string with no spaces or line breaks.

## How to Prevent It

- Keep a single source of truth for keys in your team's password manager, tagged by project name.
- Add a startup check that throws a clear error if required env vars are missing.
- Never commit \`.env.local\` - use \`.env.example\` with placeholder values instead.
- Re-copy keys directly from the dashboard rather than reusing ones from memory or old notes.

## Frequently Asked Questions

**Why does my key work locally but not in production?**
Your production environment (Vercel, Netlify, etc.) has its own environment variable settings that are separate from your local \`.env.local\` file - double-check they're set there too.

**Is it safe to expose the publishable key in my frontend code?**
Yes. The publishable key (and the legacy anon key) is designed to be public and is protected by Row Level Security policies on your tables. The secret key (and the legacy service_role key) is the one that must stay on your server.

**Can rotating my Supabase keys fix this error?**
Creating new keys in Settings > API Keys gives you new values, which helps if a key was leaked or corrupted, but you must update every place that key is used or the error will return.

**Does an expired session cause 'Invalid API key' too?**
No - an expired session produces a "JWT expired" error, not "Invalid API key"; the two errors point to different problems.

## Need Help With Supabase?

If your Supabase setup keeps throwing configuration errors, we can help you get authentication and environment variables set up correctly the first time. Explore our [development services](/services) or [get in touch](/contact). If you're wiring Supabase into a new app, see our guide on [connecting Next.js and React with Supabase](/blog/connect-nextjs-react-with-supabase).
    `,
    category: "Engineering",
    tags: ["Supabase", "API Keys", "Environment Variables", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-08",
    gradientFrom: "#ef4444",
    gradientTo: "#f97316",
    featured: false,
    image: "/images/blog/fix-supabase-invalid-api-key/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-08",
    keywords: ["supabase invalid api key", "invalid api key supabase", "supabase anon key error"],
    metaTitle: "Fix: Invalid API Key Error in Supabase",
    metaDescription: "Fix the Supabase 'Invalid API key' error by identifying the wrong key, bad env vars, or anon vs service_role mix-ups.",
    faq: [
      {
        question: "Why does my key work locally but not in production?",
        answer: "Your production environment (Vercel, Netlify, etc.) has its own environment variable settings that are separate from your local .env.local file - double-check they're set there too.",
      },
      {
        question: "Is it safe to expose the publishable key in my frontend code?",
        answer: "Yes. The publishable key (and the legacy anon key) is designed to be public and is protected by Row Level Security policies on your tables. The secret key (and the legacy service_role key) is the one that must stay on your server.",
      },
      {
        question: "Can rotating my Supabase keys fix this error?",
        answer: "Creating new keys in Settings > API Keys gives you new values, which helps if a key was leaked or corrupted, but you must update every place that key is used or the error will return.",
      },
      {
        question: "Does an expired session cause 'Invalid API key' too?",
        answer: "No - an expired session produces a 'JWT expired' error, not 'Invalid API key'; the two errors point to different problems.",
      },
    ],
  },
  {
    slug: "fix-supabase-jwt-expired",
    title: "Fix: JWT Expired Error in Supabase Auth",
    excerpt:
      "Getting a 'JWT expired' error from Supabase Auth? Here's why sessions expire and how to make refresh actually work.",
    content: `
## The Problem

"JWT expired" means the access token your app sent with a request has passed its expiry time and Supabase rejected it. It's not a bug in your database or RLS policies - it's a session management issue, and it's almost always fixable by making sure tokens get refreshed correctly.

## Why It Happens

Supabase access tokens are short-lived JWTs (by default valid for one hour) paired with a longer-lived refresh token. The client library is supposed to refresh the access token automatically before it expires, but that only works under the right conditions.

![Expired access token being renewed into a fresh, valid access and refresh token pair](/images/blog/fix-supabase-jwt-expired/1.webp)

Common causes:

- **Session not auto-refreshed** - the Supabase client was created without \`autoRefreshToken\` enabled, or the tab was inactive long enough that the refresh timer never fired.
- **Using a stale token server-side** - a token was captured once and reused in later server requests instead of being re-read from the current session.
- **Clock skew** - the server or client's system clock is off, so a still-valid token looks expired (or vice versa).
- **Not using the SSR client for cookie-based sessions** - in Next.js, using the browser-only \`supabase-js\` client for server-rendered pages means cookies never get refreshed by the server.

## The Fix

### 1. Let supabase-js handle auto refresh

By default, \`createClient\` from \`@supabase/supabase-js\` refreshes tokens automatically as long as the client stays alive. Make sure you haven't disabled it:

\`\`\`ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
  },
});
\`\`\`

### 2. Use @supabase/ssr in Next.js

For server components, route handlers, and middleware, use \`@supabase/ssr\` so the session lives in cookies and gets refreshed on the server, not just in the browser:

\`\`\`ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}
\`\`\`

Pair this with middleware that calls \`supabase.auth.getUser()\` on every request so expired cookies get refreshed before they reach your pages.

![Client-side and server-side session handling split, showing an expired client token blocking access until the server renews it](/images/blog/fix-supabase-jwt-expired/4.webp)

### 3. Call getSession or refreshSession explicitly

If you're managing a long-running server process (a cron job, a worker) rather than a request/response cycle, refresh the session manually before using it:

\`\`\`ts
const { data, error } = await supabase.auth.refreshSession();
\`\`\`

![Supabase Auth regenerating a new access token and refresh token after the old session expired](/images/blog/fix-supabase-jwt-expired/3.webp)

### 4. Handle a 401 by refreshing and retrying once

For any code path that calls the Supabase REST or Storage API directly (not through supabase-js), catch a 401 with a "JWT expired" message, refresh the session, and retry the request a single time before failing.

## How to Prevent It

- Always create the Supabase client through \`@supabase/ssr\` in server contexts, not the plain browser client.
- Keep the Supabase auth middleware running on every route so tokens refresh proactively.
- Sync system clocks (NTP) on any custom server infrastructure to avoid false expirations.
- Avoid caching a token value outside of the Supabase client's own session storage.

## Frequently Asked Questions

**How long does a Supabase access token last by default?**
One hour by default, though this is configurable in Project Settings > Auth; the refresh token lasts much longer and is used to silently obtain new access tokens.

**Why does the error appear after the browser tab was idle for a while?**
Inactive tabs can miss the refresh timer, so the token expires before the app requests a new one; calling \`getSession()\` on page focus forces a check and refresh if needed.

**Does logging the user out and back in fix it permanently?**
It fixes the immediate error, but if auto-refresh isn't configured correctly the same expiration will recur - fix the client setup rather than relying on re-logins.

**Is 'JWT expired' the same as 'Invalid API key'?**
No - "Invalid API key" is about the project's apikey header being wrong, while "JWT expired" is about a valid but time-expired user session token.

## Need Help With Supabase?

If session expiration keeps breaking your app's auth flow, we can help you set up a reliable Supabase Auth architecture in Next.js. Explore our [development services](/services) or [get in touch](/contact). For the full setup, see our guide on [connecting Next.js and React with Supabase](/blog/connect-nextjs-react-with-supabase).
    `,
    category: "Engineering",
    tags: ["Supabase", "Auth", "JWT", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-09",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
    featured: false,
    image: "/images/blog/fix-supabase-jwt-expired/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-09",
    keywords: ["supabase jwt expired", "jwt expired supabase", "supabase auth session refresh"],
    metaTitle: "Fix: JWT Expired Error in Supabase Auth",
    metaDescription: "Fix the Supabase 'JWT expired' error with proper session auto-refresh and the @supabase/ssr client for Next.js.",
    faq: [
      {
        question: "How long does a Supabase access token last by default?",
        answer: "One hour by default, though this is configurable in Project Settings > Auth; the refresh token lasts much longer and is used to silently obtain new access tokens.",
      },
      {
        question: "Why does the error appear after the browser tab was idle for a while?",
        answer: "Inactive tabs can miss the refresh timer, so the token expires before the app requests a new one; calling getSession() on page focus forces a check and refresh if needed.",
      },
      {
        question: "Does logging the user out and back in fix it permanently?",
        answer: "It fixes the immediate error, but if auto-refresh isn't configured correctly the same expiration will recur - fix the client setup rather than relying on re-logins.",
      },
      {
        question: "Is 'JWT expired' the same as 'Invalid API key'?",
        answer: "No - 'Invalid API key' is about the project's apikey header being wrong, while 'JWT expired' is about a valid but time-expired user session token.",
      },
    ],
  },
  {
    slug: "website-development-cost-india",
    title: "Website Development Cost in India: What Affects the Price in 2026",
    excerpt: "What a business website really costs in India depends on pages, content, features and handover. Here is how to scope it and compare quotes properly.",
    category: "Business",
    tags: ["Website Development", "Pricing", "India", "Small Business"],
    readTime: "7 min read",
    publishedAt: "2026-12-10",
    gradientFrom: "#0F766E",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Website Development Cost in India: What Affects Price",
    metaDescription: "What affects website development cost in India: pages, content, features, hosting and handover. Learn how to scope a site and compare quotes fairly.",
    keywords: ["website development cost in india", "how much does a website cost in india", "business website cost", "web design cost in india"],
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    image: "/images/blog/website-development-cost-india/cover.webp",
    content: `
Ask five agencies what a website costs and you may get five very different answers. That is not always because someone is overcharging. Each team may be picturing a different website.

This guide explains what actually changes the price of a business website in India, how to write a brief that gets comparable quotes, and what to watch for in the details. It is written for owners planning a first site or a rebuild, based on how we scope projects at Amex Technology in Ahmedabad.

## The short answer

Website cost depends on four things: how many pages you need, how much of the content someone else must write, which features go beyond reading pages, and how much support you want after launch. A short brochure site is a small project. A site with online booking, customer accounts or a catalogue of hundreds of products is a larger one.

Because of that, any price quoted before someone has asked about your pages and features is a guess.

## What changes the price

### Number and type of pages

Start with a list. For most service businesses it looks like this:

- Home
- A page for each main service
- About
- Contact
- A few supporting pages such as testimonials, FAQs or a blog

Each service page takes real work if it is going to rank and convince visitors. Ten thoughtful pages cost more than three thin ones, and they usually perform better.

### Design depth

You can build on a clean, proven layout or commission a fully custom design with original illustration, motion and a brand system. Custom work takes longer and needs more rounds of feedback. Decide how far you want to go before the project starts, because design changes during the build are expensive.

### Content

Content is the cost people forget. Who writes the page copy? Who takes photographs? Who translates into Gujarati or Hindi if your customers need it?

If the agency writes the content, the project grows. If you supply it, the project depends on how quickly you deliver it. Late content is the most common reason a site launches weeks behind schedule.

### Features beyond pages

Every feature adds design, build and testing time:

- Contact or enquiry forms that reach the right inbox
- Online booking or appointment scheduling
- A customer login area
- A product catalogue or online payments, which turn a website into an online store with its own cost drivers
- Integrations with a CRM, WhatsApp or accounting software
- Multi-language support

List only the features you will actually use in the first six months. The rest can come in a second release.

### Search and speed setup

A site that cannot be found or loads slowly does little for the business. Basic search setup means sensible page titles and descriptions, a sitemap, clean headings and correct redirects if you are replacing an old site. Google's own [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) lists the basics every site should cover.

Speed matters too. Google describes loading, interactivity and visual stability as the [Core Web Vitals](https://web.dev/articles/vitals) it uses to measure page experience. Ask how the agency tests these before launch. We cover what to fix first in our [Core Web Vitals audit guide](/blog/core-web-vitals-audit-business-website).

### The platform you build on

Your platform choice changes both the build and what you pay later.

| Option | Good for | Watch for |
|---|---|---|
| Website builder | Small, simple sites you will edit yourself | Limits on custom features and speed tuning |
| WordPress | Content-heavy sites with several editors | Plugin updates and security upkeep |
| Custom code (for example Next.js) | Unusual features, speed, or app-like behaviour | You need a team who can maintain it |

If you are weighing WordPress against a custom build, read [when a business website is ready to move from WordPress to Next.js](/blog/wordpress-to-nextjs-business-website).

### Handover and support

A website is not finished at launch. Ask what is included afterwards: a bug-fix period, training for your team, documentation, and a clear process for requesting changes. Our [website maintenance checklist](/blog/website-maintenance-checklist-ahmedabad) shows what a good plan covers.

## Costs that continue after launch

Separate these from the build quote.

- **Domain name:** renewed yearly.
- **Hosting:** monthly or yearly, depending on the platform.
- **Email and tools:** business email, analytics add-ons, booking or form tools.
- **Maintenance:** updates, backups, security checks and content changes.

Ask the agency to list each item and who pays the provider. Accounts should be in your name, so you keep access if you change agencies.

## How to build a brief that gets comparable quotes

Write one page that includes:

1. What your business does and who your customers are.
2. The pages you think you need, one line each.
3. The actions a visitor should take: call, book, enquire, buy.
4. Features you must have in the first release, and features that can wait.
5. Who will supply content and photos.
6. Two websites you like and what you like about each.
7. Your target launch date and your budget range.

Send the same brief to every team. Differences in the quotes then reflect real differences in approach, not different assumptions.

**Hypothetical example.** A physiotherapy clinic in Ahmedabad needs a home page, five treatment pages, a team page, a contact page, an online appointment request form and a Google Maps embed. It will supply its own photos but wants help writing the copy. With that list, each agency can say how many days of design, writing, development and testing it needs, and the clinic can see where one team has allowed for more review rounds or included search setup that another left out.

## Reading quotes

Look beyond the total. A good quote shows:

- What is included, page by page
- Who writes the content
- How many design review rounds are included
- How the site is tested on phones and different browsers
- Who owns the domain, hosting and code
- What support continues after launch and for how long

A very low total that leaves out testing, search setup and handover moves the work to later. Our guide to [choosing a website development company in Ahmedabad](/blog/choose-website-development-company-ahmedabad) lists questions to ask on every call.

## Ways to control the budget

- **Launch a focused first version.** Ship the pages and features customers need now. Add the rest after you see how visitors behave.
- **Prepare content before design starts.** It saves rounds of revision.
- **Pick the platform for the job.** Do not pay for custom engineering you do not need, and do not choose a builder that you will outgrow in a year.
- **Plan for maintenance.** A small monthly plan is cheaper than an emergency rebuild.

If you have a budget in mind, our [affordable web design](/affordable-web-design) page explains how we approach smaller projects.

## Frequently asked questions

**How much does a business website cost in India?**
There is no single price, because a five-page brochure site and a booking platform are different projects. Cost follows the number of pages, how much content must be written, the features you need and who maintains the site afterwards. Ask two or three teams to quote the same written page and feature list.

**Is a cheap website a bad idea?**
Not automatically, but check what the price includes. A low quote that leaves out mobile testing, basic search setup, form testing or handover often costs more later. Compare scope, not totals.

**What running costs does a website have after launch?**
A domain renewal, hosting, any paid tools such as email or analytics add-ons, and time for updates and fixes. Ask the agency to list each recurring item and who pays the provider directly.

**Do I own the website once it is built?**
You should. Confirm in writing that the domain, hosting account, code or editor access and analytics accounts are registered in your business name, with you as the owner.

**Should I choose WordPress, a website builder or custom code?**
Choose based on who will edit the site and what it needs to do. A builder or WordPress suits simple, editable sites. Custom code suits sites with unusual features, high performance needs or complex integrations. A good agency explains the trade-off for your case.

## Get a scoped quote for your website

Send us your one-page brief. We will reply with questions, a suggested first release and a clear list of what is included. See our [web development services](/services/web-development) or [contact our Ahmedabad team](/contact).
`,
    faq: [
      { question: "How much does a business website cost in India?", answer: "There is no single price, because a five-page brochure site and a booking platform are different projects. Cost follows the number of pages, how much content must be written, the features you need and who maintains the site afterwards. Ask two or three teams to quote the same written page and feature list." },
      { question: "Is a cheap website a bad idea?", answer: "Not automatically, but check what the price includes. A low quote that leaves out mobile testing, basic search setup, form testing or handover often costs more later. Compare scope, not totals." },
      { question: "What running costs does a website have after launch?", answer: "A domain renewal, hosting, any paid tools such as email or analytics add-ons, and time for updates and fixes. Ask the agency to list each recurring item and who pays the provider directly." },
      { question: "Do I own the website once it is built?", answer: "You should. Confirm in writing that the domain, hosting account, code or editor access and analytics accounts are registered in your business name, with you as the owner." },
      { question: "Should I choose WordPress, a website builder or custom code?", answer: "Choose based on who will edit the site and what it needs to do. A builder or WordPress suits simple, editable sites. Custom code suits sites with unusual features, high performance needs or complex integrations. A good agency explains the trade-off for your case." },
    ],
  },
  {
    slug: "fix-supabase-relation-does-not-exist",
    title: "Fix: relation does not exist in Supabase",
    excerpt:
      "Supabase or Postgres saying a table's relation does not exist? Here's how to find the real cause and fix it fast.",
    content: `
## The Problem

The error \`relation "table_name" does not exist\` is a Postgres error meaning the query referenced a table (or view) that Postgres can't find in the schema it's looking in. In Supabase this almost always comes down to a missing migration, a typo, or the table sitting in a schema that isn't exposed to the API.

![Broken database relation with a "does not exist" error blocking a Supabase auth query](/images/blog/fix-supabase-relation-does-not-exist/1.webp)

## Why It Happens

Postgres resolves table names against a specific schema search path, and Supabase's API only exposes schemas you've explicitly allowed. The error surfaces for a few distinct reasons that look identical on the surface.

![Terminal showing "relation posts does not exist" error 42P01 from a failed Supabase query](/images/blog/fix-supabase-relation-does-not-exist/3.webp)

Common causes:

- **Migration not run** - the table was defined in a migration file that was never applied to this database (common when working against a fresh branch or a different environment).
- **Typo in the table name** - a simple mismatch between the name in your query and the actual table name.
- **Table in a different schema** - the table exists, but in a schema other than \`public\`, and that schema hasn't been exposed through Supabase's API settings.
- **Case-sensitivity with quoted identifiers** - Postgres lowercases unquoted identifiers automatically; if the table was created with quotes and mixed case (e.g. \`"Users"\`), you must query it with the exact same quoting and case.
- **Querying before the table is created** - a race condition where application code runs against a database that hasn't finished migrating.

## The Fix

### 1. Confirm the migration actually ran

Check your migration history against the target database:

\`\`\`bash
supabase migration list
\`\`\`

If the table's migration isn't listed as applied, push it:

\`\`\`bash
supabase db push
\`\`\`

![VS Code showing a CREATE TABLE IF NOT EXISTS migration that resolves the missing relation](/images/blog/fix-supabase-relation-does-not-exist/2.webp)

### 2. Check the table name and schema in the Table Editor

Open the Supabase dashboard's **Table Editor** and confirm the table exists, its exact spelling, and which schema it lives in. If you expected \`public.orders\` but see it under a custom schema like \`app\`, that's your answer.

### 3. Expose the schema in API settings

By default, Supabase's REST and client libraries only expose the \`public\` schema. If your table lives elsewhere, go to **Project Settings > API > Exposed schemas** and add the schema name, then query it explicitly:

\`\`\`ts
const { data, error } = await supabase
  .schema('app')
  .from('orders')
  .select('*');
\`\`\`

### 4. Match case and quoting exactly

If a table was created with a quoted, mixed-case name, reference it the same way in raw SQL:

\`\`\`sql
SELECT * FROM "Orders";
\`\`\`

In general, prefer creating tables with lowercase, unquoted names to avoid this entirely.

### 5. Verify from the SQL editor directly

Run a quick check to see what actually exists before debugging application code further:

\`\`\`sql
SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_name = 'orders';
\`\`\`

This tells you definitively whether the table exists and in which schema, removing the guesswork.

## How to Prevent It

- Keep migrations under version control and run them as part of your deploy pipeline, not manually.
- Stick to lowercase, unquoted table names to avoid case-sensitivity surprises.
- Default new tables to the \`public\` schema unless you have a clear reason to isolate them, and document any schema you do expose.
- Add a startup or CI check that confirms expected tables exist before deploying application code that depends on them.

## Frequently Asked Questions

**Why does the table show up in the Table Editor but not in my API query?**
It's likely in a schema that isn't exposed to the API - check Project Settings > API > Exposed schemas and add it, or explicitly call \`.schema('your_schema')\` from the client.

**Why does this happen only in production and not locally?**
Your local database usually has migrations auto-applied, while production requires an explicit \`supabase db push\` or deploy step - confirm the migration actually ran against the production project.

**Does restarting Supabase or my app fix this error?**
No - this is a schema state issue, not a caching issue, so restarting won't help until the table is actually created or exposed correctly.

**Is this the same as a 'permission denied for table' error?**
No - "relation does not exist" means Postgres can't find the table at all, while "permission denied" means the table exists but your role or Row Level Security policy is blocking access.

## Need Help With Supabase?

If migrations and schema exposure keep tripping up your Supabase project, we can help you set up a clean, reliable database workflow. Explore our [development services](/services) or [get in touch](/contact). If you're just getting Supabase connected to your app, check out our guide on [connecting Next.js and React with Supabase](/blog/connect-nextjs-react-with-supabase).
    `,
    category: "Engineering",
    tags: ["Supabase", "Postgres", "Database", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-10",
    gradientFrom: "#0ea5e9",
    gradientTo: "#6366f1",
    featured: false,
    image: "/images/blog/fix-supabase-relation-does-not-exist/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-10",
    keywords: ["supabase relation does not exist", "relation does not exist postgres", "postgres table not found"],
    metaTitle: "Fix: relation does not exist in Supabase",
    metaDescription: "Fix Postgres 'relation does not exist' in Supabase by checking migrations, table names, and exposed schemas.",
    faq: [
      {
        question: "Why does the table show up in the Table Editor but not in my API query?",
        answer: "It's likely in a schema that isn't exposed to the API - check Project Settings > API > Exposed schemas and add it, or explicitly call .schema('your_schema') from the client.",
      },
      {
        question: "Why does this happen only in production and not locally?",
        answer: "Your local database usually has migrations auto-applied, while production requires an explicit supabase db push or deploy step - confirm the migration actually ran against the production project.",
      },
      {
        question: "Does restarting Supabase or my app fix this error?",
        answer: "No - this is a schema state issue, not a caching issue, so restarting won't help until the table is actually created or exposed correctly.",
      },
      {
        question: "Is this the same as a 'permission denied for table' error?",
        answer: "No - 'relation does not exist' means Postgres can't find the table at all, while 'permission denied' means the table exists but your role or Row Level Security policy is blocking access.",
      },
    ],
  },
  {
    slug: "saas-mvp-first-customers-india",
    title: "Building a SaaS MVP in Ahmedabad? What to Ship for Your First 10 Customers",
    excerpt: "Turn your prototype into one workflow real customers can complete. Plan onboarding, account access, support, and the handover to production.",
    image: "/images/blog/saas-mvp-first-customers-india/cover.webp",
    category: "Business",
    tags: ["SaaS", "MVP", "Ahmedabad", "India"],
    readTime: "3 min read",
    publishedAt: "2026-11-28",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "SaaS MVP Checklist for Ahmedabad and Indian Founders",
    metaDescription: "Turn your prototype into one workflow real customers can complete. Plan onboarding, account access, support, and the handover to production.",
    keywords: ["SaaS MVP development Ahmedabad", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A clickable prototype can show what your product might do. Your first customers need something narrower and sturdier. They need to sign in, complete one important job, and know where to turn when they get stuck. For a founder in Ahmedabad or elsewhere in India, the first SaaS MVP is a way to learn whether customers will use that workflow repeatedly.

Write one sentence before you start a feature list. “A design studio can invite a client, collect feedback on a revision, and mark it approved” gives the team a path to build and test. Replace the example with your own customer and task.

## Pick one job and put the whole journey on paper

List the steps someone must take from receiving an invitation to seeing a result. Include the screens the founder rarely thinks about, such as an expired invitation or an empty dashboard. Mark who owns each step. If the customer needs a colleague’s approval, show what that colleague sees and when they are notified.

Define a clear end state. A studio manager should be able to tell that a revision is approved, see who approved it, and find the approved version later. A button labelled “Done” can be sufficient if it does those jobs.

## Split launch work from work you can do by hand

For the first ten customers, onboarding can be partly manual. A founder may create the first workspace, import sample data with permission, and run a short walkthrough. Record which steps you perform so you can automate them after seeing where customers struggle.

| Build for the first release | Handle manually while you learn |
|---|---|
| Sign-in, account recovery, and access for the required roles | Inviting the first customer groups |
| The workflow customers came to complete | Walking new customers through unusual cases |
| A way to see the result and report a problem | Collecting interview notes and scheduling follow-ups |
| A record the team can use to diagnose a failure | Reviewing requests for extra reports or integrations |

When you scope account access, describe who can view, create, edit, or approve records. If a customer can invite colleagues, test that everyone sees the workspace they were invited to. Keep test and production data separate so a demo or migration rehearsal leaves customer records alone. [Supabase deployment and branching guide](https://supabase.com/docs/guides/deployment)

## Prepare a handover from prototype to production

Bring the current prototype URL, any repository you own, a list of third-party tools, and the people who control each account. Document where login emails, payments, files, and support messages go. Ask who owns monitoring and backup recovery after launch. A short handover note should tell a second developer where to look when an important flow fails.

Run through the core job with sample data before onboarding each early group. Test the happy path, an expired link, a duplicate action, and a member of a second workspace. If there is a subscription, verify access and cancellation behaviour in the payment provider’s test environment.

## Decide what you want to learn in the first month

Watch how many invited buyers complete the workflow, where they ask for help, and whether they return. Interview a customer who completed it and one who stopped. Use what you learn to decide whether to improve onboarding, expand the workflow, or revisit the problem.

If you have an idea or a prototype, send Amex a link and the job your first customers need to complete. We can help define a first release with your Ahmedabad team or work remotely across India. [Amex SaaS development](/services/saas-development) · [Share your product brief](/contact)
`,
  },
  {
    slug: "customer-portal-development-ahmedabad",
    title: "When Your Ahmedabad Business Needs a Client Portal for Bookings and Documents",
    excerpt: "Decide when to move repeat bookings, documents, or updates into a client portal. Includes a simple first-release plan and handover checks.",
    image: "/images/blog/customer-portal-development-ahmedabad/cover.webp",
    category: "Business",
    tags: ["Customer Portals", "Web Development", "Ahmedabad"],
    readTime: "3 min read",
    publishedAt: "2026-11-28",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Client Portal Development for Ahmedabad Businesses",
    metaDescription: "Decide when to move repeat bookings, documents, or updates into a client portal. Includes a simple first-release plan and handover checks.",
    keywords: ["customer portal development Ahmedabad", "customer portal development", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A customer asks for the latest document in WhatsApp. A teammate sends an older version from email. The customer replies in a third thread, and by the time the team finds the correct file, the same question has been answered twice. If this happens frequently, a customer portal can give clients one place to see what is current and what they should do next.

A portal is a private website customers sign in to use. It can sit alongside your normal website and handle repeat tasks such as bookings, document approvals, or project updates.

## Decide whether clients need a portal

A clearer contact form or a shared team inbox may be enough if the problem is missed first enquiries. A portal starts to make sense when the same customers return, access should differ by account, and people need to see a current version or status without asking a staff member.

Write down three recent repeat requests. Did customers ask to reschedule a slot, download a file, or check what happens next? Count which requests recur and how staff answer them today. Choose the request with a clear owner, a source of accurate data, and an action customers can complete on their own.

## Give the first release one purpose

**Hypothetical example.** An Ahmedabad architecture practice sends drawings to customers for review. In its first portal, an invited client signs in, opens the latest drawing, and either approves it or requests a change. Staff upload a new version and get a reminder when feedback is overdue. Project notes and internal drafts stay with the team.

A booking business might choose another starting point. Give existing customers a list of upcoming appointments and a way to request a change. Let a person handle unusual requests until the booking rules are clear enough to automate.

## Put access and ownership into the brief

- **Customer:** Which records can a client view, download, or change?
- **Staff:** Who can create a booking, publish a document, or invite a customer?
- **Source:** Which calendar, document store, or staff record is the source of truth?
- **Notifications:** Who gets an email when something changes, and what information can safely appear in the message?
- **Departures:** Who removes access when a staff member leaves or a customer account closes?

An engineer can use those decisions to design roles and data access rules. Test with two sample clients and confirm each sees only the expected records. Use a separate test environment for migrations, email, and notifications where practical. [Supabase deployment and branching guide](https://supabase.com/docs/guides/deployment)

## Test it with existing customers

Invite a small group and give each one a task to complete from their phone. Ask them to find a document, book an appointment, or check a status. Observe where they pause. Check whether the task reaches the right member of staff and whether customers can tell what happens next.

Keep an email or phone route available for people who need help. Where possible, let staff resolve an incomplete portal action in the same system. That gives the team a reliable record even when the customer chooses to call.

If your customers keep asking for the same booking, document, or status update, send Amex one example of that workflow. We can help you decide what a first portal should include and which existing systems it needs to connect to. [Amex web app development](/services/web-development) · [Talk to our Ahmedabad office](/contact)
`,
  },
{
    slug: "fix-supabase-failed-to-fetch",
    title: "Fix: Supabase 'Failed to fetch' Error",
    excerpt:
      "Seeing 'Failed to fetch' when your app calls Supabase? Here's how to diagnose the real cause and fix it fast.",
    content: `
## The Problem

If your app throws \`TypeError: Failed to fetch\` (or a plain 'Failed to fetch' error) when calling Supabase, the request is failing before it ever reaches Supabase's servers. This is a browser-level network error, not an error returned by Supabase itself, so the fix almost always lives in your environment, not your query logic.

## Why It Happens

The 'Failed to fetch' error in Supabase shows up for a handful of predictable reasons:

- **Wrong or missing Supabase URL** - a typo, trailing slash, or unset \`NEXT_PUBLIC_SUPABASE_URL\` environment variable.
- **Missing \`https://\`** - the fetch API silently fails on malformed URLs.
- **Project is paused** - free-tier Supabase projects auto-pause after a period of inactivity.
- **Network or DNS issues** - a flaky connection, VPN, or corporate firewall blocking the Supabase domain.
- **CORS misconfiguration** - especially common if you're calling Supabase from a custom domain.
- **Ad blockers or browser extensions** - some ad blockers flag \`supabase.co\` requests as trackers.

## The Fix

### 1. Verify your Supabase URL and anon key

Open your Supabase dashboard, go to Project Settings > API, and copy the exact Project URL and anon key. Compare them character-for-character against your environment variables.

\`\`\`ts
// .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
\`\`\`

Then confirm the client is reading them correctly:

\`\`\`ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
\`\`\`

Adding that guard clause turns a silent 'Failed to fetch' into a clear, actionable error message during development.

### 2. Check if your project is paused

Free-tier Supabase projects pause automatically after roughly a week of no activity. A paused project will not respond to any request, which surfaces as 'Failed to fetch' in the browser. Log into the dashboard - if you see a "Restore project" button, that's your problem. Click it and wait a couple of minutes for the database to come back online.

### 3. Inspect the Network tab

Open your browser's DevTools, go to the Network tab, and re-trigger the request. Look at the failed request:

- **Status shows "(failed) net::ERR_NAME_NOT_RESOLVED"** - your URL is wrong or DNS can't resolve it.
- **Status shows "(blocked:other")** - an extension or ad blocker is intercepting the request.
- **No request appears at all** - the code is throwing before \`fetch\` is even called, so check for a bad import or thrown error earlier in the stack.

### 4. Rule out ad blockers and browser extensions

Open your app in an incognito/private window with extensions disabled, or test in a different browser entirely. If the request succeeds there, an extension is the cause. Ad blockers such as uBlock Origin sometimes include filter lists that flag \`*.supabase.co\` as an analytics endpoint.

### 5. Fix CORS on a custom domain

If you're proxying Supabase behind a custom domain or calling it from a different origin, confirm your Supabase project's CORS/Auth settings allow that origin, and that any reverse proxy forwards headers correctly. If you're building on Next.js, see our guide on how to [connect Next.js and React with Supabase](/blog/connect-nextjs-react-with-supabase) for a clean setup that avoids this entirely.

## How to Prevent It

- Always validate required Supabase environment variables at startup instead of letting them fail silently.
- Add a simple uptime check or cron ping if you're on the free tier, so your project never auto-pauses in production.
- Wrap Supabase calls in a try/catch and log the underlying error to distinguish network failures from Supabase API errors.
- Test in an incognito window whenever you see unexplained network failures, to quickly rule out extensions.

## Frequently Asked Questions

**What does 'Failed to fetch' actually mean in Supabase?**
It means the browser's \`fetch\` call never received a response - the request failed at the network layer before reaching Supabase's API, usually due to a bad URL, a paused project, or a blocked request.

**Is 'Failed to fetch' a bug in Supabase?**
No. It's a generic browser error thrown by the \`fetch\` API itself, not an error code returned by Supabase. The cause is almost always in your app's environment or network path.

**Why does my Supabase project keep pausing?**
Free-tier projects pause automatically after about a week without any database activity. Upgrading to a paid plan or scheduling a periodic request prevents this.

**How do I know if it's a CORS issue versus a network issue?**
Check the Network tab in DevTools. A CORS error usually shows a response with a CORS-related message in the console, while a pure network failure shows no response at all or a DNS resolution error.

## Need Help?

If you're still stuck after checking your environment variables, project status, and network tab, our team can help you debug it. Explore our [development services](/services) or [get in touch](/contact).
    `,
    category: "Engineering",
    tags: ["Supabase", "Next.js", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-11",
    gradientFrom: "#06b6d4",
    gradientTo: "#3b82f6",
    featured: false,
    image: "/images/blog/fix-supabase-failed-to-fetch/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-11",
    keywords: ["supabase failed to fetch", "failed to fetch supabase"],
    metaTitle: "Fix: Supabase 'Failed to fetch' Error",
    metaDescription: "Learn why Supabase throws a Failed to fetch error and the exact steps to diagnose and resolve it in minutes.",
    faq: [
      { question: "What does 'Failed to fetch' actually mean in Supabase?", answer: "It means the browser's fetch call never received a response - the request failed at the network layer before reaching Supabase's API, usually due to a bad URL, a paused project, or a blocked request." },
      { question: "Is 'Failed to fetch' a bug in Supabase?", answer: "No. It's a generic browser error thrown by the fetch API itself, not an error code returned by Supabase. The cause is almost always in your app's environment or network path." },
      { question: "Why does my Supabase project keep pausing?", answer: "Free-tier projects pause automatically after about a week without any database activity. Upgrading to a paid plan or scheduling a periodic request prevents this." },
      { question: "How do I know if it's a CORS issue versus a network issue?", answer: "Check the Network tab in DevTools. A CORS error usually shows a response with a CORS-related message in the console, while a pure network failure shows no response at all or a DNS resolution error." },
    ],
  },
  {
    slug: "ecommerce-website-cost-india",
    title: "Ecommerce Website Cost in India: A Practical Breakdown Before You Build",
    excerpt: "Platform fees, payment charges, catalogue setup and shipping all add up. Here is how to cost an online store in India without being surprised after launch.",
    category: "Business",
    tags: ["Ecommerce", "Pricing", "India", "Shopify"],
    readTime: "7 min read",
    publishedAt: "2026-12-11",
    gradientFrom: "#9A3412",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Ecommerce Website Cost in India: A Practical Breakdown",
    metaDescription: "Platform fees, payment charges, catalogue setup and shipping all add up. Learn how to cost an online store in India before you build one.",
    keywords: ["ecommerce website cost", "ecommerce website development cost in india", "online store cost india", "shopify vs custom ecommerce"],
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    image: "/images/blog/ecommerce-website-cost-india/cover.webp",
    content: `
Setting up an online store looks cheap until you add up everything it needs. The platform is only one line. Payment fees, shipping, product photography, apps and marketing arrive soon after.

This guide breaks down what an ecommerce website costs in India, where the money goes, and how to plan a budget you can trust. It follows on from our general guide to [website development cost in India](/blog/website-development-cost-india) and focuses on what is specific to selling online.

## The short answer

An online store has two kinds of cost. **Build costs** are one-time: design, setup, catalogue loading, integrations and testing. **Running costs** repeat: the platform, payment fees on every order, apps, and the time to keep the store updated.

A store with thirty products and one payment gateway is a small project. A store with thousands of products, variants, custom pricing and several integrations is a large one. The number of products and the number of special rules drive most of the price.

## Choosing the platform

Your platform choice sets both the build effort and the monthly bill.

| Route | Good for | Watch for |
|---|---|---|
| Hosted store such as Shopify | Fast launch, built-in checkout, hosting and security | Monthly plan, app fees, limits on deep customisation |
| WordPress with WooCommerce | Content-led stores and sites you already run on WordPress | Plugin updates, hosting quality, security upkeep |
| Custom-built store | Unusual pricing, B2B ordering, or tight integration with your systems | Higher build cost and the need for a team to maintain it |

Shopify publishes its plan prices for India on its [pricing page](https://www.shopify.com/in/pricing). When we last checked, the Basic plan was listed at ₹1,994 a month on monthly billing, with lower pricing on yearly billing. Plans, offers and prices change, so confirm on the page before you budget. If you are launching on Shopify, our [Shopify launch checklist for Ahmedabad stores](/blog/shopify-launch-checklist-ahmedabad) covers what to get right before going live.

## Build costs

### Design and theme

A well-made theme gets you to launch quickly. Custom design adds time for layouts, product page templates and brand details. Most small stores do well with a good theme adjusted to their brand.

### Catalogue setup

Someone has to enter each product: title, description, price, images, variants such as size and colour, and stock. This is often the largest hidden task. Thirty products take days. Three thousand take weeks, or need an import from a spreadsheet and careful checking.

Ask who will prepare the data. Clean product sheets save real money.

### Product photography and content

Clear photos sell products. If you do not have them, budget for photography. Written descriptions matter for both customers and search. Google explains how product details can be marked up for search results in its [product structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/product), and a good team sets this up as part of the build.

### Payments and checkout

You need a payment gateway that supports the methods your customers use: UPI, cards, netbanking and wallets. Razorpay is a common choice in India. Its [pricing page](https://razorpay.com/pricing/) lists a standard platform fee of 2 percent plus 18 percent GST on most domestic payment methods, with international cards priced higher. Terms differ by plan and by agreement, so confirm yours.

Gateway approval needs business documents and can take time. Start it early. If your store is custom-built, our [Razorpay integration checklist](/blog/razorpay-nextjs-integration-checklist) explains how to make checkout reliable.

### Shipping, tax and invoices

Decide how orders ship and how you will calculate delivery charges. Connect your courier partner or aggregator so labels and tracking work. Make sure your store produces GST-correct invoices. Test the whole path with real orders before launch.

### Returns, emails and customer messages

Order confirmations, shipping updates, and a clear returns process all need setup. Many customer complaints come from missing messages, not from the product.

### Search and speed

A store nobody finds does not sell. Basic search setup means good page titles, clean category structure and fast pages. Slow product pages lose customers quickly, so ask how the team tests speed on mobile. See our [Core Web Vitals audit guide](/blog/core-web-vitals-audit-business-website) for what to check.

## Running costs

Plan these before launch.

- **Platform subscription:** monthly or yearly.
- **Payment fees:** a percentage of every order, so they grow with sales.
- **Apps and plugins:** reviews, subscriptions, upsells, shipping tools. Many carry monthly fees.
- **Domain and business email.**
- **Maintenance:** updates, fixes and catalogue changes.
- **Marketing:** ads, email, social content and influencer work.

**Hypothetical example.** A home-textiles seller in Ahmedabad plans fifty products, UPI and card payments, courier integration and GST invoices. Her first-year budget has four parts: the one-time build, the platform plan, payment fees on expected orders, and a small allowance for apps and photography. She models payment fees at her expected monthly sales instead of treating them as a flat cost. When she compares agency quotes, she asks each team to price those same four parts.

## Questions to ask every agency

1. Which platform do you recommend for this store, and why?
2. Who loads the product catalogue and who prepares the data?
3. Which payment methods are included and who handles gateway approval?
4. How are shipping, GST and invoices set up and tested?
5. What do the apps and plugins you suggest cost every month?
6. How will you test on phones before launch?
7. Who owns the store account, domain and payment gateway?
8. What support is included after launch?

For a general list to use when you compare teams, see how to [choose a website development company in Ahmedabad](/blog/choose-website-development-company-ahmedabad).

## Ways to keep the budget under control

- **Launch with your best-selling products.** Add the rest as the store earns.
- **Prepare product data first.** A clean spreadsheet speeds everything.
- **Start with a good theme.** Customise only what matters to your brand.
- **Limit apps.** Each one adds cost and can slow the store.
- **Test the buying journey yourself.** Place a real order on your phone before anyone else does.

## Frequently asked questions

**How much does an ecommerce website cost in India?**
It depends on how many products you sell, which platform you use and what you need beyond a basic store, such as subscriptions, multiple languages or custom integrations. List your products, payment methods, shipping partners and must-have features, then ask for quotes on that same list.

**What are the running costs of an online store?**
Platform subscription, payment gateway fees on each sale, apps or plugins, a domain, and time for catalogue updates, support and marketing. The payment fee grows with sales, so model it at your expected volume.

**Is Shopify cheaper than a custom-built store?**
It is usually cheaper and faster to launch, because checkout, hosting and security are included. A custom store costs more to build but can suit unusual pricing, B2B rules or deep integrations. The right choice depends on what your business needs, not on which is cheaper in month one.

**Do I have to pay GST on payment gateway fees?**
Razorpay lists its standard platform fee as 2 percent plus 18 percent GST on most domestic payment methods. Confirm the exact rate in your own agreement, because negotiated terms and promotions can differ.

**How long does it take to launch an online store?**
A small store with a few dozen products can launch in a few weeks if photos, descriptions and prices are ready. Delays usually come from product content, payment gateway approval and shipping setup, not from the website build itself.

## Plan your online store with us

Send us your product list, the payment methods you want and your launch date. We will suggest a platform, a first release and a clear list of what is included. See our [web development services](/services/web-development) or [contact our Ahmedabad team](/contact).
`,
    faq: [
      { question: "How much does an ecommerce website cost in India?", answer: "It depends on how many products you sell, which platform you use and what you need beyond a basic store, such as subscriptions, multiple languages or custom integrations. List your products, payment methods, shipping partners and must-have features, then ask for quotes on that same list." },
      { question: "What are the running costs of an online store?", answer: "Platform subscription, payment gateway fees on each sale, apps or plugins, a domain, and time for catalogue updates, support and marketing. The payment fee grows with sales, so model it at your expected volume." },
      { question: "Is Shopify cheaper than a custom-built store?", answer: "It is usually cheaper and faster to launch, because checkout, hosting and security are included. A custom store costs more to build but can suit unusual pricing, B2B rules or deep integrations. The right choice depends on what your business needs, not on which is cheaper in month one." },
      { question: "Do I have to pay GST on payment gateway fees?", answer: "Razorpay lists its standard platform fee as 2 percent plus 18 percent GST on most domestic payment methods. Confirm the exact rate in your own agreement, because negotiated terms and promotions can differ." },
      { question: "How long does it take to launch an online store?", answer: "A small store with a few dozen products can launch in a few weeks if photos, descriptions and prices are ready. Delays usually come from product content, payment gateway approval and shipping setup, not from the website build itself." },
    ],
  },
  {
    slug: "fix-supabase-session-missing-after-refresh",
    title: "Fix: Supabase Session Missing After Page Refresh",
    excerpt:
      "Users getting logged out every time they refresh the page? Here's why Supabase session state disappears and how to fix it in Next.js.",
    content: `
## The Problem

If a Supabase session goes missing after a page refresh - the user appears logged out even though they just signed in - the root cause is almost always a mismatch between where the session is stored and where it's being read from. This is especially common in Next.js apps that mix client-side and server-side rendering.

![Dashboard showing a logged-in user before a page refresh and a logged-out state after the refresh](/images/blog/fix-supabase-session-missing-after-refresh/3.webp)

## Why It Happens

![Browser localStorage session unable to reach the server-side session, causing the mismatch](/images/blog/fix-supabase-session-missing-after-refresh/4.webp)

- **Session stored only in \`localStorage\`** - the default Supabase JS client keeps the session in the browser's local storage, which server components and middleware can't read.
- **Not using \`@supabase/ssr\`** - the older \`@supabase/auth-helpers-nextjs\` or a manually configured client often fails to sync cookies between server and client in the App Router.
- **No middleware refreshing the session** - without middleware, expired access tokens never get refreshed, so the session silently disappears.
- **\`persistSession\` disabled** - if this option is turned off, the session is never saved between page loads.
- **Cookies not being set or read correctly** - misconfigured cookie options (domain, path, \`sameSite\`) can prevent the session cookie from surviving a refresh.

## The Fix

### 1. Use \`@supabase/ssr\` instead of \`localStorage\`-only clients

The \`@supabase/ssr\` package stores the session in cookies, so both the browser and the server can read it. Install it alongside \`@supabase/supabase-js\`:

\`\`\`bash
npm install @supabase/ssr @supabase/supabase-js
\`\`\`

Create a browser client for Client Components:

\`\`\`ts
// utils/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
\`\`\`

And a server client for Server Components and Route Handlers:

\`\`\`ts
// utils/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}
\`\`\`

![Session token synced between the browser cookie and the @supabase/ssr server client](/images/blog/fix-supabase-session-missing-after-refresh/2.webp)

### 2. Add middleware to refresh the session

Without middleware, an expired access token is never refreshed, so the session appears missing after a refresh once the token expires. Add a \`middleware.ts\` file at your project root:

\`\`\`ts
// middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
\`\`\`

This runs on every request, checks the session cookie, and refreshes it automatically before it expires.

### 3. Confirm \`persistSession\` is enabled

If you're configuring the client manually, make sure session persistence is not disabled:

\`\`\`ts
const supabase = createBrowserClient(url, anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
\`\`\`

### 4. Always call \`getUser()\`, not \`getSession()\`, on the server

On the server, \`getSession()\` reads the cookie without validating it, which can return a stale or tampered session. Use \`getUser()\` in Server Components and middleware - it revalidates the token against Supabase's Auth server on every call.

Pairing this with our guide on how to [connect Next.js and React with Supabase](/blog/connect-nextjs-react-with-supabase) will give you a full, correctly wired auth setup from the start.

## How to Prevent It

- Standardize on \`@supabase/ssr\` for any Next.js project using the App Router - never mix it with a plain \`localStorage\`-based client.
- Always add the middleware step, even if your app feels "simple" today.
- Use \`getUser()\` server-side and \`getSession()\` only for quick client-side checks.
- Double-check cookie settings if you're deploying behind a custom domain or subdomain.

## Frequently Asked Questions

**Why does my Supabase session disappear only after a refresh, not on the initial load?**
On the initial load, the client that logged the user in still has the session in memory. On refresh, that memory is cleared, and if the session was only stored in \`localStorage\` (not cookies), server-rendered pages can't see it, which looks like a missing session.

**Do I need middleware if I'm only using Client Components?**
It's still strongly recommended. Without it, expired tokens won't refresh automatically, and users will eventually get logged out mid-session even in a client-only app.

**What's the difference between \`getSession()\` and \`getUser()\`?**
\`getSession()\` reads the session from cookies without verifying it against Supabase, which is fast but not fully trustworthy on the server. \`getUser()\` makes a network call to validate the token, making it safe for authorization checks.

**Is \`@supabase/auth-helpers-nextjs\` deprecated?**
Yes, it has been superseded by \`@supabase/ssr\`, which is the officially recommended package for Next.js and other SSR frameworks going forward.

## Need Help?

Auth and session handling is one of the most common places Next.js and Supabase projects go wrong. Explore our [development services](/services) or [get in touch](/contact) if you'd like a second pair of eyes on your setup.
    `,
    category: "Engineering",
    tags: ["Supabase", "Next.js", "Auth", "Troubleshooting"],
    readTime: "7 min read",
    publishedAt: "2026-07-12",
    gradientFrom: "#8b5cf6",
    gradientTo: "#6366f1",
    featured: false,
    image: "/images/blog/fix-supabase-session-missing-after-refresh/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-12",
    keywords: ["supabase session missing", "supabase logged out on refresh"],
    metaTitle: "Fix: Supabase Session Missing on Refresh",
    metaDescription: "Fix Supabase session missing after page refresh in Next.js using @supabase/ssr, middleware, and correct cookie setup.",
    faq: [
      { question: "Why does my Supabase session disappear only after a refresh, not on the initial load?", answer: "On the initial load, the client that logged the user in still has the session in memory. On refresh, that memory is cleared, and if the session was only stored in localStorage (not cookies), server-rendered pages can't see it, which looks like a missing session." },
      { question: "Do I need middleware if I'm only using Client Components?", answer: "It's still strongly recommended. Without it, expired tokens won't refresh automatically, and users will eventually get logged out mid-session even in a client-only app." },
      { question: "What's the difference between getSession() and getUser()?", answer: "getSession() reads the session from cookies without verifying it against Supabase, which is fast but not fully trustworthy on the server. getUser() makes a network call to validate the token, making it safe for authorization checks." },
      { question: "Is @supabase/auth-helpers-nextjs deprecated?", answer: "Yes, it has been superseded by @supabase/ssr, which is the officially recommended package for Next.js and other SSR frameworks going forward." },
    ],
  },
  {
    slug: "razorpay-vs-stripe-india",
    title: "Razorpay vs Stripe in India: Fees, Availability and Which to Choose",
    excerpt: "Compare Razorpay and Stripe for an Indian business: published fees, international payments, account availability and how to decide for your product.",
    category: "Business",
    tags: ["Payments", "Razorpay", "Stripe", "India"],
    readTime: "6 min read",
    publishedAt: "2026-12-12",
    gradientFrom: "#1D4ED8",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Razorpay vs Stripe in India: Fees and Which to Choose",
    metaDescription: "Compare Razorpay and Stripe for an Indian business: published fees, international payments, account availability and how to decide for your product.",
    keywords: ["stripe vs razorpay", "razorpay charges", "stripe india", "payment gateway charges in india", "razorpay vs stripe india"],
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    image: "/images/blog/razorpay-vs-stripe-india/cover.webp",
    content: `
Most Indian founders pick a payment gateway in a hurry, a day before launch. The choice is easy to change early and painful to change later, once customers have saved cards and subscriptions.

This guide compares Razorpay and Stripe as they apply to an Indian business: published fees, availability, international payments and how to decide. Fees and eligibility change, so treat the numbers here as a snapshot and check each provider's own page before you sign.

## The short answer

For most businesses selling mainly to customers in India, **Razorpay is the practical default**. It is built around UPI, cards, netbanking and wallets, and it is open to Indian businesses.

Stripe is strong software and is attractive to companies selling globally. Its availability for new accounts in India has been limited, so confirm that first before building around it.

## What the providers publish

Razorpay's [pricing page](https://razorpay.com/pricing/) lists a standard platform fee of 2 percent plus 18 percent GST on most domestic payment methods, with international cards priced higher. Razorpay also runs promotional offers for new merchants from time to time, so check the current terms in your dashboard.

Stripe's [India pricing page](https://stripe.com/in/pricing) lists 2 percent for cards issued in India and 3 percent for cards issued outside India, with custom pricing for large volumes. It adds that there are no setup or monthly fees.

Those headline numbers look close. The real cost depends on the details.

| Question | Why it matters |
|---|---|
| Which payment methods will customers use? | UPI is central in India. Confirm it is supported on your account. |
| Where are your customers? | International cards and currency conversion often cost more than the headline rate. |
| What is the GST on fees? | Platform fees attract GST, which changes your effective cost. |
| How fast do you get paid? | Settlement timing affects cash flow for small businesses. |
| What happens on refunds and chargebacks? | Fees and rules differ, and disputes cost time. |

## Availability

This is the question to settle first. Third-party reviews in 2026, including from [Skydo](https://www.skydo.com/compare/stripe-pricing), report that new Stripe accounts in India are available by invitation only. These reviews are written by vendors that sell alternatives, so treat them as a prompt to check rather than as proof.

Test it yourself. Try to open an account, read Stripe's current India pages, and ask their sales team if your account is not approved. Do this before you hire anyone to build a checkout around Stripe.

## Domestic business: where Razorpay usually wins

If your customers are in India and pay by UPI, cards or netbanking, a gateway designed for Indian payment methods fits naturally. Integration help, local support and documentation reflect that.

For stores and service businesses, this is rarely a difficult decision. Our [ecommerce website cost guide](/blog/ecommerce-website-cost-india) shows where payment fees sit in the overall budget, and our [Razorpay integration checklist](/blog/razorpay-nextjs-integration-checklist) explains how to build a checkout that does not fail at the worst moment.

## International customers: compare the whole path

If you sell software or services to customers abroad, compare the full path, not the headline fee:

- The processing fee on international cards
- Currency conversion charges
- When and how the money reaches your Indian bank account
- The paperwork your bank and accountant need for export payments

Ask your accountant which documents you must keep for foreign payments before you pick a provider. This depends on your business type and is not something a payment gateway can answer for you.

Some businesses use one provider for domestic payments and another for international ones. That adds complexity, so make sure the extra cost buys something real.

**Hypothetical example.** An Ahmedabad analytics startup sells a subscription to ten Indian companies and expects customers in the UK within a year. At launch, it uses a gateway that supports UPI mandates and cards for Indian customers. It keeps payment code in one module so it can add an international provider later without rewriting billing. When UK customers arrive, the team compares the effective cost of each option on a real invoice.

## How to decide

Work through these questions in order.

1. **Can you open an account today?** If not, the comparison is academic.
2. **Where do most of your first 100 customers live?** Choose for them.
3. **Which payment methods do they use?** For India, check UPI first.
4. **What do you need besides one-time payments?** Subscriptions, invoices, marketplaces and payouts need different features.
5. **How hard is it to leave?** Check how saved customer data and recurring plans can be migrated.

## Building so you can switch

The best protection is to build for change.

- Keep all gateway code behind one internal interface.
- Store your own order and customer records, not only the provider's identifiers.
- Log webhook events and handle repeats safely.
- Test refunds, failed payments and partial payments, not only the happy path.
- Document the account owner, API keys location and webhook endpoints.

If you are building a product, our [guide to shipping a SaaS MVP for your first ten customers](/blog/saas-mvp-first-customers-india) shows where payments fit in a first release.

## Frequently asked questions

**What are Razorpay's charges in India?**
Razorpay publishes a standard platform fee of 2 percent plus 18 percent GST on most domestic payment methods, with international cards priced higher. Rates depend on your plan, volume and any negotiated terms, so check your own agreement and dashboard.

**Can I open a Stripe account in India?**
Stripe lists India pricing on its site, but third-party reviews in 2026 report that new India accounts are by invitation only. Check Stripe's own pages and sign-up flow for the current position before you plan around it.

**Which is better for UPI payments, Razorpay or Stripe?**
UPI is central to Indian consumer payments, and Razorpay is built around Indian payment methods including UPI. Confirm which methods your chosen gateway supports on your account type before you commit.

**Which gateway should a SaaS company selling abroad use?**
It depends on where customers are and how you want to be paid. Compare effective cost after currency conversion and fees, and ask your accountant about export-payment paperwork. Some businesses use more than one provider.

**Can I switch payment gateways later?**
Yes, but plan for it. Keep payment logic in one part of your code, store provider-neutral order records, and check how saved cards and subscriptions can be moved before you grow.

## Get help with payments in your product

If you are building a store or a SaaS product in India and want checkout done properly, [talk to our Ahmedabad team](/contact). We can review your payment flow or build it as part of [web development](/services/web-development) or [SaaS development](/services/saas-development).
`,
    faq: [
      { question: "What are Razorpay's charges in India?", answer: "Razorpay publishes a standard platform fee of 2 percent plus 18 percent GST on most domestic payment methods, with international cards priced higher. Rates depend on your plan, volume and any negotiated terms, so check your own agreement and dashboard." },
      { question: "Can I open a Stripe account in India?", answer: "Stripe lists India pricing on its site, but third-party reviews in 2026 report that new India accounts are by invitation only. Check Stripe's own pages and sign-up flow for the current position before you plan around it." },
      { question: "Which is better for UPI payments, Razorpay or Stripe?", answer: "UPI is central to Indian consumer payments, and Razorpay is built around Indian payment methods including UPI. Confirm which methods your chosen gateway supports on your account type before you commit." },
      { question: "Which gateway should a SaaS company selling abroad use?", answer: "It depends on where customers are and how you want to be paid. Compare effective cost after currency conversion and fees, and ask your accountant about export-payment paperwork. Some businesses use more than one provider." },
      { question: "Can I switch payment gateways later?", answer: "Yes, but plan for it. Keep payment logic in one part of your code, store provider-neutral order records, and check how saved cards and subscriptions can be moved before you grow." },
    ],
  },
  {
    slug: "fix-supabase-email-rate-limit-exceeded",
    title: "Fix: Supabase 'Email Rate Limit Exceeded'",
    excerpt:
      "Signups or password resets failing with 'email rate limit exceeded'? Here's why Supabase's default email service is capped and how to fix it.",
    content: `
## The Problem

The 'email rate limit exceeded' error appears when Supabase's built-in email service hits its sending cap, blocking signup confirmations, password resets, and magic links. It's not a bug - it's a hard limit on the default email provider, and the fix is to configure a custom SMTP provider.

![Supabase email queue hitting the default service limit and blocking outgoing emails](/images/blog/fix-supabase-email-rate-limit-exceeded/3.webp)

## Why It Happens

![Supabase API request logs showing repeated 429 Too Many Requests errors for auth email calls](/images/blog/fix-supabase-email-rate-limit-exceeded/4.webp)

- **Supabase's default email service has very low limits** - it's meant for development and testing, not production traffic, typically capping out at a small number of emails per hour.
- **Repeated test signups** - creating and deleting test accounts during development burns through the limit quickly.
- **No custom SMTP configured** - if you haven't connected your own provider, every auth email goes through Supabase's shared, rate-limited sender.
- **Shared IP reputation** - because the default sender is shared across many Supabase projects, limits exist to prevent abuse and protect deliverability for everyone.

## The Fix

### 1. Understand the default limits

Supabase's built-in email service is explicitly documented as unsuitable for production. It exists so you can test auth flows without setup, but it is rate-limited aggressively and emails may be delayed or land in spam. Once you see 'email rate limit exceeded', that's your signal to move to a real provider.

### 2. Set up a custom SMTP provider

Go to your Supabase dashboard, then Authentication > Emails > SMTP Settings, and enable custom SMTP. Providers like Resend, SendGrid, or Postmark all work well. At minimum you'll need:

\`\`\`text
Host: smtp.resend.com
Port: 465 (or 587)
Username: resend
Password: your-api-key
Sender email: no-reply@yourdomain.com
Sender name: Your App Name
\`\`\`

If you're using Resend specifically, our step-by-step walkthrough on how to [set up Resend email](/blog/how-to-setup-resend-email) covers domain verification and SMTP credentials in detail.

![Email routed through a custom SMTP provider like Resend or SendGrid instead of Supabase's rate-limited default service](/images/blog/fix-supabase-email-rate-limit-exceeded/2.webp)

### 3. Verify your sending domain

Most providers require you to verify domain ownership via DNS records (SPF, DKIM, and sometimes DMARC) before they'll relay email reliably. Skipping this step often results in emails being marked as spam even after SMTP is configured correctly.

### 4. Throttle test signups during development

While developing locally, avoid creating dozens of test accounts in quick succession against your production project. Instead:

- Use a separate Supabase project for local development and testing.
- Reuse the same test account and simply resend the confirmation link rather than signing up repeatedly.
- Check the Auth logs in your dashboard to see how close you are to the current limit.

### 5. Confirm the change took effect

After saving custom SMTP settings, send a test signup or password reset and check the email headers - it should now show your SMTP provider (for example, Resend or SendGrid) instead of Supabase's default sender.

\`\`\`ts
const { error } = await supabase.auth.signUp({
  email: 'test@yourdomain.com',
  password: 'a-strong-password',
});

if (error) {
  console.error('Signup error:', error.message);
}
\`\`\`

If the 'email rate limit exceeded' error persists after configuring SMTP, double-check that the SMTP toggle is actually enabled and saved, since a misconfigured provider silently falls back to the default limited sender in some setups.

## How to Prevent It

- Never rely on Supabase's default email service past initial development.
- Set up custom SMTP before you launch, not after you hit the limit in front of real users.
- Keep separate Supabase projects for development, staging, and production to avoid burning through limits during testing.
- Monitor your email provider's dashboard for bounce and complaint rates, which affect deliverability over time.

## Frequently Asked Questions

**What triggers the 'email rate limit exceeded' error in Supabase?**
It's triggered when the number of auth emails sent through Supabase's default email service exceeds its built-in cap, which is intentionally low because that service isn't meant for production use.

**Does upgrading my Supabase plan increase the email limit?**
Plan upgrades increase some platform limits, but the recommended and most reliable fix is still connecting your own SMTP provider, since the default sender is shared infrastructure regardless of plan.

**Which SMTP provider should I use with Supabase?**
Resend, SendGrid, and Postmark are all commonly used and well-documented with Supabase. Choose based on your existing stack and pricing needs; all three support the custom SMTP settings Supabase requires.

**Will switching to custom SMTP fix delayed or spam-filtered emails too?**
Yes, in most cases. The default email service is both rate-limited and more likely to be flagged as spam. A verified custom domain with proper SPF/DKIM records generally resolves both issues at once.

## Need Help?

Setting up transactional email correctly the first time saves hours of debugging later. Explore our [development services](/services) or [get in touch](/contact) if you'd like help configuring SMTP and auth flows for your project.
    `,
    category: "Engineering",
    tags: ["Supabase", "Auth", "Email", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-13",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
    featured: false,
    image: "/images/blog/fix-supabase-email-rate-limit-exceeded/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-13",
    keywords: ["supabase email rate limit exceeded", "supabase email rate limit"],
    metaTitle: "Fix: Supabase Email Rate Limit Exceeded",
    metaDescription: "Fix Supabase's 'email rate limit exceeded' error by setting up custom SMTP with Resend, SendGrid, or Postmark.",
    faq: [
      { question: "What triggers the 'email rate limit exceeded' error in Supabase?", answer: "It's triggered when the number of auth emails sent through Supabase's default email service exceeds its built-in cap, which is intentionally low because that service isn't meant for production use." },
      { question: "Does upgrading my Supabase plan increase the email limit?", answer: "Plan upgrades increase some platform limits, but the recommended and most reliable fix is still connecting your own SMTP provider, since the default sender is shared infrastructure regardless of plan." },
      { question: "Which SMTP provider should I use with Supabase?", answer: "Resend, SendGrid, and Postmark are all commonly used and well-documented with Supabase. Choose based on your existing stack and pricing needs; all three support the custom SMTP settings Supabase requires." },
      { question: "Will switching to custom SMTP fix delayed or spam-filtered emails too?", answer: "Yes, in most cases. The default email service is both rate-limited and more likely to be flagged as spam. A verified custom domain with proper SPF/DKIM records generally resolves both issues at once." },
    ],
  },
  {
    slug: "mobile-app-or-mobile-website-ahmedabad",
    title: "Does Your Ahmedabad Business Need a Mobile App or a Better Mobile Website?",
    excerpt: "Use customer tasks, repeat visits, offline needs, and device features to decide whether your business should improve its website or build an app.",
    image: "/images/blog/mobile-app-or-mobile-website-ahmedabad/cover.webp",
    category: "Business",
    tags: ["Mobile Development", "React Native", "Ahmedabad"],
    readTime: "3 min read",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-05",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Mobile App or Mobile Website for Ahmedabad Businesses?",
    metaDescription: "Use customer tasks, repeat visits, offline needs, and device features to decide whether your business should improve its website or build an app.",
    keywords: ["mobile app development company in Ahmedabad", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
If customers struggle to book, call, or read your services on a phone, someone may suggest building a mobile app. Start by watching how people reach you and what they try to do. For an Ahmedabad business, a customer might arrive from a Google Maps listing, a WhatsApp link, or a QR code at the front desk. The best format depends on the job they need to finish.

## Start with a mobile website for quick visits

A mobile-friendly site opens in a browser and can be shared as a link. It fits tasks such as checking opening hours, browsing services, sending a first enquiry, or booking an occasional appointment. You can improve the path without asking someone to install anything.

Start with a service page on an ordinary phone. Can you read the main details, see the business’s service area, and reach a working contact button? Try it on mobile data as well as office Wi-Fi. If the problems are confined to page speed, the layout, or the form, a targeted website update is a sensible first project. [Amex Website Grader](/tools/website-grader)

## Consider an app for frequent or device-specific work

An app can make sense when customers or staff return often, depend on notifications, need access to device features, or work where connectivity is unreliable. A staff app could let a technician capture photos and finish a checklist during a visit. A members’ app could show upcoming sessions and membership details after sign-in.

Write down the device feature you actually need. Ask if it has to work offline, if someone must receive time-sensitive notifications, and what happens when they switch phones. Test those requirements on both platforms if you serve both. Expo SDK 58, for example, introduced features targeting native platforms, such as App Intents on iOS and home-screen widgets on Android. These features matter when they support a task customers will use. [Expo SDK 58](https://expo.dev/sdk/58)

[IPO Sky](/ipo-sky), an Android app built by Amex Technology, is one example of a recurring task: users follow a calendar of offers and return for saved alerts as deadlines approach.

## Check whether a web app can serve the same job

A web app adds an interactive task or signed-in workspace to a website. A progressive web app can also support installation or offline behaviour on supported devices when those features are implemented. Check your users’ browsers and devices before relying on them. [MDN guide to progressive web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

| Customer task | A format to evaluate |
|---|---|
| Find hours or book an occasional appointment | Mobile website |
| View invoices or update an existing booking | Signed-in web app |
| Complete recurring visits with offline records | Mobile app or a tested offline-capable web app |
| Open an enquiry form from a Maps or WhatsApp link | Mobile website |

## Use a sample journey to make the decision

**Hypothetical example.** An Ahmedabad fitness studio wants members to find class times, book a place, and receive reminders. It could publish schedules on its existing site and add a member booking flow. If regular users start asking for a better check-in process or reminders that fit a daily habit, the studio has evidence to evaluate an app.

Before approving a build, agree on the first task, the devices to test, and who will update or support it. If an app is the right format, ask how accounts, release signing, store submissions, and updates will be handled after handover.

Tell Amex what your customers need to do from a phone and how often they do it. Our Ahmedabad team can help compare a mobile website, web app, or mobile app and plan a first release. [Amex mobile development](/services/mobile-app-development) · [Contact Amex Technology](/contact)
`,
  },
  {
    slug: "react-native-app-takeover-checklist",
    title: "Taking Over a React Native App? What to Check Before the Next Release",
    excerpt: "Take over a React Native app safely. Verify account ownership, reproduce the build, test critical user flows, and prepare a release fallback.",
    image: "/images/blog/react-native-app-takeover-checklist/cover.webp",
    category: "Engineering",
    tags: ["React Native", "Expo", "App Support", "India"],
    readTime: "3 min read",
    publishedAt: "2026-11-30",
    gradientFrom: "#4F46E5",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "React Native App Takeover Checklist Before Release",
    metaDescription: "Take over a React Native app safely. Verify account ownership, reproduce the build, test critical user flows, and prepare a release fallback.",
    keywords: ["React Native app takeover"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
Taking over an existing React Native app starts with proving that your team can build and release what is already live. A repository on its own does not tell you which branch matches the store version, where the API runs, or who approves a release. Getting those answers early makes small fixes easier to ship safely.

Ask for the current iOS and Android store links and the version numbers you see there. Identify who owns the Apple and Google developer accounts and which company should control the source code and deployment services.

## Reproduce the current build

Locate the commit used for the last live release and note the React Native or Expo version, package manager, and lockfile. If the app uses Expo Application Services, record the project owner and the development, preview, and production profiles. Build an internal version first and install it on a real device. [Expo EAS build configuration](https://docs.expo.dev/build/eas-json/)

List the environment variables and connected systems by name. Check which environment the build talks to, and confirm you can build against test services before triggering emails, payments, or notifications. Keep credentials in the appropriate account or secret store.

## Verify that release access belongs to the business

- Check the bundle identifier on iOS and application ID on Android against the existing store listings.
- Verify who can create and submit builds, manage signing, and change configuration.
- Find the code-signing and release workflow records. Ask account owners to grant access through their provider.
- Confirm ownership of crash reporting, push notifications, analytics, and production API access.
- Document who can approve a rollout and respond if it fails.

If the app uses Expo Updates, check the deployment channels, branches, and runtime version before making an update. A JavaScript update needs a compatible native build. Plan a new binary when a change requires native code the installed app lacks. [Expo runtime versions](https://docs.expo.dev/eas-update/runtime-versions/)

## Test what existing customers rely on

Create a small release checklist covering sign-in, password reset, deep links, stored sessions, and the core task. Repeat the tests with a fresh installation and an upgrade from the current version. Include a weak connection, an expired session, and denied notification or photo permissions if those affect the product.

**Hypothetical example.** A home-services app receives a new booking link. A fresh install should open the intended booking screen after login. During an upgrade, an existing customer should still recognise their current booking and see a clear prompt if they need to sign in again.

## Roll out in a way you can monitor

Choose testers who can complete the actual workflow. After an internal build passes, decide whether a gradual rollout is available for the planned release. Agree on what counts as a rollback trigger, who checks crash reports, and what customers will see if a problem needs time to fix.

Keep a handover note with the repo, current release commit, build instructions, account owners, monitoring links, and emergency contact. If a new developer joins, they should be able to make a preview build using that note.

If your React Native app is difficult to release, send Amex the store links, the problem you need to fix, and which accounts your team controls. We can work with your team from Ahmedabad or remotely across India. [Amex mobile development](/services/mobile-app-development) · [Discuss an app takeover](/contact)
`,
  },
{
    slug: "fix-firestore-missing-or-insufficient-permissions",
    title: "Fix: Firestore 'Missing or Insufficient Permissions'",
    excerpt:
      "Getting Missing or insufficient permissions in Firestore? Here's exactly why it happens and how to fix your security rules.",
    content: `
## The Problem

If Firestore throws **Missing or insufficient permissions**, your security rules are blocking the read or write your app just tried to make. This is not a bug in Firestore — it is Firestore doing its job and rejecting a request that does not satisfy your rules. The fix is almost always to update your \`firestore.rules\` file or the authentication state of the request.

## Why It Happens

There are four common causes behind the missing or insufficient permissions error:

**Default locked rules.** New Firestore databases start in "locked mode," where every read and write is denied by default until you explicitly allow it.

**\`request.auth\` is null.** If the user is not signed in when the request fires, \`request.auth\` is \`null\`, so any rule that checks \`request.auth != null\` or \`request.auth.uid\` will fail.

**Rules don't match the path.** A rule written for \`/users/{userId}\` will not apply to \`/users/{userId}/orders/{orderId}\` unless you explicitly nest a matching rule.

**Test mode expired.** Firestore's "test mode" rules only allow open access for 30 days, then automatically flip to deny-all.

## The Fix

### 1. Check your current security rules

Open the Firebase console under Firestore Database > Rules, or your local \`firestore.rules\` file. A locked default looks like this:

\`\`\`js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
\`\`\`

That \`if false\` blocks everything, which is exactly what produces missing or insufficient permissions on every request.

![Firestore security rules code with a locked "allow read, write: if false" rule blocking every request](/images/blog/fix-firestore-missing-or-insufficient-permissions/2.webp)

### 2. Write rules scoped to authenticated users

Replace the blanket deny with rules that check \`request.auth\` and match your actual data model:

\`\`\`js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
\`\`\`

This allows a signed-in user to read and write only their own \`/users/{userId}\` document, using \`request.auth.uid\` to compare against the document ID.

### 3. Confirm the user is actually signed in

If \`request.auth\` is null in your rules, the client is querying before authentication resolves. Guard your query with an auth state check:

\`\`\`js
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';

onAuthStateChanged(auth, async (user) => {
  if (!user) return; // avoid querying while unauthenticated
  const snap = await getDoc(doc(db, 'users', user.uid));
  console.log(snap.data());
});
\`\`\`

![Authenticated user key unlocking access after request.auth resolves to a signed-in user](/images/blog/fix-firestore-missing-or-insufficient-permissions/3.webp)

### 4. Match rules to nested collection paths

Rules do not cascade automatically. If your data lives in a subcollection, add a nested match:

\`\`\`js
match /users/{userId} {
  allow read, write: if request.auth.uid == userId;

  match /orders/{orderId} {
    allow read, write: if request.auth.uid == userId;
  }
}
\`\`\`

![Nested users and posts collections each with their own request.auth != null rule](/images/blog/fix-firestore-missing-or-insufficient-permissions/4.webp)

### 5. Watch for expired test mode

If your rules still say \`allow read, write: if request.time < timestamp.date(2026, 1, 1);\`, the date has likely passed. Replace it with production rules like the ones above instead of extending the deadline.

## How to Prevent It

- Never ship to production with test-mode rules
- Always scope rules with \`request.auth.uid\` instead of leaving collections open
- Use the Firestore Rules Playground in the console to simulate requests before deploying
- Write nested \`match\` blocks for every subcollection you query
- Add rules unit tests with the Firebase Emulator Suite so permission changes are caught in CI

## Frequently Asked Questions

**Why does Firestore say missing or insufficient permissions even though I'm logged in?**
Your rules may not reference \`request.auth\` correctly, or the path in your query doesn't match a rule you've defined. Log \`request.auth\` in the Rules Playground to confirm it isn't null.

**Does test mode expire automatically?**
Yes. Firestore test mode rules include a hardcoded expiration date and switch to deny-all 30 days after the database is created.

**Can I allow read access to everyone but restrict writes?**
Yes, split the conditions: \`allow read: if true; allow write: if request.auth != null;\` — though open reads are rarely appropriate for production data.

**How do I debug which rule is blocking a specific request?**
Use the Firestore Rules Playground in the Firebase console, or enable debug logging in the Firebase Emulator Suite to see exactly which rule evaluated to false.

## Need Help?

If your security rules keep breaking as your data model grows, our team can audit and rebuild them properly. Explore our [development services](/services) or [get in touch](/contact).
    `,
    category: "Engineering",
    tags: ["Firebase", "Firestore", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-15",
    gradientFrom: "#f59e0b",
    gradientTo: "#f97316",
    featured: false,
    image: "/images/blog/fix-firestore-missing-or-insufficient-permissions/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-15",
    keywords: ["firestore missing or insufficient permissions", "firebase permission denied"],
    metaTitle: "Fix: Firestore Missing Permissions Error",
    metaDescription: "Firestore Missing or insufficient permissions error explained, with working security rules examples to fix it fast.",
    faq: [
      { question: "Why does Firestore say missing or insufficient permissions even though I'm logged in?", answer: "Your rules may not reference request.auth correctly, or the path in your query doesn't match a rule you've defined. Log request.auth in the Rules Playground to confirm it isn't null." },
      { question: "Does test mode expire automatically?", answer: "Yes. Firestore test mode rules include a hardcoded expiration date and switch to deny-all 30 days after the database is created." },
      { question: "Can I allow read access to everyone but restrict writes?", answer: "Yes, split the conditions: allow read: if true; allow write: if request.auth != null; though open reads are rarely appropriate for production data." },
      { question: "How do I debug which rule is blocking a specific request?", answer: "Use the Firestore Rules Playground in the Firebase console, or enable debug logging in the Firebase Emulator Suite to see exactly which rule evaluated to false." },
    ],
  },
  {
    slug: "react-native-vs-flutter-business-apps",
    title: "React Native vs Flutter: How to Choose for a Business App",
    excerpt: "A plain comparison of React Native and Flutter for business owners: how each works, hiring, maintenance and the questions that should decide your choice.",
    category: "Engineering",
    tags: ["React Native", "Flutter", "Mobile App", "Technology Choice"],
    readTime: "7 min read",
    publishedAt: "2026-12-14",
    gradientFrom: "#0EA5E9",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "React Native vs Flutter: Choosing for a Business App",
    metaDescription: "React Native vs Flutter for a business app: how each works, hiring, upkeep, speed and the questions that should decide your choice.",
    keywords: ["react native vs flutter", "flutter vs react native for business", "cross platform app development", "which is better react native or flutter"],
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    image: "/images/blog/react-native-vs-flutter-business-apps/cover.webp",
    content: `
If you are planning a business app, someone will tell you to use React Native and someone else will tell you to use Flutter. Both are good. Both power apps in the stores. Neither is the right answer for everyone.

This guide explains how the two differ in terms that matter to a business owner, then gives you questions that should decide the choice. A note on bias: our team builds mobile apps with React Native, so weigh our view with that in mind. We have tried to describe both fairly, using the official documentation of each.

## The short answer

For most business apps, both frameworks will do the job well. Choose based on **the team you can hire, how the app connects to your other software, and who will maintain it**, not on benchmarks.

If your web team already writes JavaScript or TypeScript, React Native is a natural fit. If you are starting from scratch and want tight control over how every screen looks across devices, Flutter is a strong option.

## How each one works

### React Native

You write the app in JavaScript or TypeScript. Its [official site](https://reactnative.dev/) explains that React components map to the platform's own interface elements, so a button on iPhone is an iPhone button and a button on Android is an Android button.

That means the app tends to look and behave like other apps on the device, and it benefits from platform changes.

### Flutter

You write the app in Dart. Flutter's [architectural overview](https://docs.flutter.dev/resources/architectural-overview) explains that it does not use the system's interface components. It draws everything itself using its own rendering engine, called Impeller, and compiles Dart ahead of time into native machine code.

That gives designers fine control over the look of every pixel across platforms. Flutter's [2026 roadmap](https://flutter.dev/blog/flutter-darts-2026-roadmap) describes the team's work to finish moving Android over to the Impeller renderer.

The Flutter team also publishes a [guide for React Native developers](https://docs.flutter.dev/flutter-for/react-native-devs) that summarises the differences from their side.

## Comparison at a glance

| Question | React Native | Flutter |
|---|---|---|
| Language | JavaScript or TypeScript | Dart |
| Interface | Uses native platform components | Draws its own interface |
| Look and feel | Follows each platform by default | Consistent across platforms by design |
| Hiring pool | Large, because of web developers | Smaller, specialised in Dart |
| Sharing logic with a web app | Easier if the web app uses JavaScript or TypeScript | Possible, but a different language |
| Custom animations and visuals | Possible, sometimes needs extra libraries | A core strength |

## What matters to a business owner

### Who will build and maintain it

Frameworks do not maintain apps. People do. Ask yourself who you can hire and keep. If your existing developers know JavaScript, a React Native app can be maintained by people who already know your systems. If you hire a Flutter team, you will want them or another Dart team available for the long run.

If you inherit an app from another team, our [React Native takeover checklist](/blog/react-native-app-takeover-checklist) shows what to check before the next release.

### What the app needs to do

Think about the features that matter most:

- **Standard business flows** such as login, lists, forms, bookings and payments: both handle these well.
- **Heavy custom animation or a very distinctive interface:** Flutter's own rendering gives designers more control.
- **Features tied closely to the device**, such as Bluetooth, background location or specific camera modes: both can use them, but check that the libraries you need are well maintained.
- **A shared backend with your website:** both connect to any API.

### Long-term support

Both frameworks are backed by large companies and active communities. Check the release notes and roadmap of whichever you choose, and ask the team how they handle updates when iOS and Android change. Neither framework removes the need to keep an app updated.

## Cost and speed

Neither choice is cheaper by default. A team fluent in one framework will build faster and with fewer mistakes than a team learning another. Our guide to [mobile app development cost in India](/blog/mobile-app-development-cost-india) explains what actually moves the price: screens, integrations, backend, design and testing.

## Mistakes to avoid

- **Choosing by popularity polls.** A framework with a bigger community is not better for your specific app.
- **Choosing because a competitor did.** Their needs and team differ from yours.
- **Ignoring hiring.** A great framework is no use if you cannot find people to maintain it.
- **Skipping a prototype.** Build the hardest screen in each framework before you commit if the stakes are high.
- **Forgetting the backend.** The framework is one part of the system. Plan data, security and hosting too.

**Hypothetical example.** A logistics company in Ahmedabad needs a driver app with login, a task list, photo upload, offline notes and push alerts. Its web dashboard is written in TypeScript by a small in-house team. Reusing the language means the same developers can read the mobile code, share validation rules and fix issues across both. The company chooses React Native for that reason, not because it benchmarked faster. A different company with a brand-led consumer app and a design team that wants pixel-perfect custom motion might reasonably choose Flutter.

## A simple decision guide

Choose **React Native** if:

- Your team knows JavaScript or TypeScript.
- You want the app to feel like other apps on each platform.
- You want to share logic with a web product.

Choose **Flutter** if:

- You are building a design-led app with highly custom visuals.
- You are hiring a dedicated mobile team and have Dart expertise.
- You want one rendering approach across every device.

Consider **native** (Swift and Kotlin) if you need deep device features and can afford two codebases.

## Frequently asked questions

**Is Flutter faster than React Native?**
Both can feel smooth for typical business apps. Flutter draws its own interface and compiles Dart to native code, while React Native uses JavaScript with native interface components. Speed problems in real apps usually come from heavy screens, large images and slow network calls, not from the framework choice.

**Which is cheaper to build, React Native or Flutter?**
Neither is cheaper by default. Cost follows scope and the team you hire. The cheaper choice is usually the one your team already knows well, because it saves learning time and reduces mistakes.

**Can I share code with my website if I use React Native?**
You can share some logic, such as data models and validation, especially if the website is built with JavaScript or TypeScript. Interface code is generally written separately for web and mobile.

**Is it hard to switch from one framework to the other later?**
Yes. The two use different languages and different building blocks, so moving means rewriting the app interface and much of its logic. Choose carefully and plan to stay with your choice for years.

**Should I build native apps instead of using either?**
Native apps make sense when you need the deepest access to a device feature or the most platform-specific polish. For most business apps, a cross-platform framework gets you to market with one team and one codebase.

## Talk through your app with us

Tell us what the app needs to do, who will maintain it, and what your team already knows. We will give you an honest view of the trade-offs, even when the answer is not what we build. See our [mobile app development](/services/mobile-app-development) service, look at how to [hire a React developer](/hire-react-developer), or [contact our Ahmedabad team](/contact).
`,
    faq: [
      { question: "Is Flutter faster than React Native?", answer: "Both can feel smooth for typical business apps. Flutter draws its own interface and compiles Dart to native code, while React Native uses JavaScript with native interface components. Speed problems in real apps usually come from heavy screens, large images and slow network calls, not from the framework choice." },
      { question: "Which is cheaper to build, React Native or Flutter?", answer: "Neither is cheaper by default. Cost follows scope and the team you hire. The cheaper choice is usually the one your team already knows well, because it saves learning time and reduces mistakes." },
      { question: "Can I share code with my website if I use React Native?", answer: "You can share some logic, such as data models and validation, especially if the website is built with JavaScript or TypeScript. Interface code is generally written separately for web and mobile." },
      { question: "Is it hard to switch from one framework to the other later?", answer: "Yes. The two use different languages and different building blocks, so moving means rewriting the app interface and much of its logic. Choose carefully and plan to stay with your choice for years." },
      { question: "Should I build native apps instead of using either?", answer: "Native apps make sense when you need the deepest access to a device feature or the most platform-specific polish. For most business apps, a cross-platform framework gets you to market with one team and one codebase." },
    ],
  },
  {
    slug: "fix-firestore-query-requires-an-index",
    title: "Fix: Firestore 'The Query Requires an Index'",
    excerpt:
      "Firestore says the query requires an index? Learn why composite queries need one and how to create it in minutes.",
    content: `
## The Problem

**The query requires an index** is Firestore telling you that a composite query — one combining a filter with an \`orderBy\`, or multiple range filters — needs a composite index that doesn't exist yet. Firestore can only run these queries efficiently against a pre-built index, so it refuses the request instead of scanning every document.

## Why It Happens

Firestore automatically indexes every field individually, but it does not automatically build indexes for combinations of fields. The query requires an index error shows up when you:

- Filter on one field and \`orderBy\` a different field
- Use \`where()\` on two or more fields with range operators (\`<\`, \`<=\`, \`>\`, \`>=\`)
- Combine \`array-contains\` or \`in\` with another filter and an \`orderBy\`

Any of these shapes needs a composite index defined ahead of time.

## The Fix

### 1. Use the link in the error message

The fastest fix: Firestore's error message includes a direct console link that pre-fills the exact composite index your query needs.

\`\`\`text
FirebaseError: The query requires an index. You can create it here:
https://console.firebase.google.com/project/YOUR_PROJECT/firestore/indexes?create_composite=...
\`\`\`

Click the link, confirm the fields, and hit **Create Index**.

![Firestore Index Manager pre-filled with the collectionGroup, author_id, and timestamp fields for a composite index](/images/blog/fix-firestore-query-requires-an-index/2.webp)

### 2. Define indexes in \`firestore.indexes.json\`

For reproducible deploys, define the same index in your indexes file instead of relying on console clicks:

\`\`\`js
{
  "indexes": [
    {
      "collectionGroup": "orders",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    }
  ]
}
\`\`\`

Deploy it with the Firebase CLI:

\`\`\`js
firebase deploy --only firestore:indexes
\`\`\`

### 3. Wait for the index to finish building

New indexes take time to build over existing data — anywhere from seconds to several minutes depending on collection size. Check status under Firestore Database > Indexes in the console before retrying the query; a status of "Building" means it isn't ready yet.

![Firestore database rebuilding its index in the background before the query can run](/images/blog/fix-firestore-query-requires-an-index/4.webp)

### 4. Simplify the query if you don't actually need a composite index

Sometimes the query requires an index error is a sign the query itself is doing too much. Consider:

\`\`\`js
// Instead of filtering and ordering on different fields:
query(collection(db, 'orders'), where('status', '==', 'paid'), orderBy('createdAt', 'desc'));

// Split into a client-side sort if the result set is small:
const snap = await getDocs(query(collection(db, 'orders'), where('status', '==', 'paid')));
const sorted = snap.docs.map((d) => d.data()).sort((a, b) => b.createdAt - a.createdAt);
\`\`\`

![Complex multi-filter query next to a simplified single-filter query with orderBy](/images/blog/fix-firestore-query-requires-an-index/3.webp)

## How to Prevent It

- Check \`firestore.indexes.json\` into version control so indexes ship with every deploy
- Run \`firebase deploy --only firestore:indexes\` as part of CI/CD, not just locally
- Avoid unnecessary composite queries — denormalize data if you find yourself combining many filters
- Review the Indexes tab periodically and delete unused indexes to keep write costs down

## Frequently Asked Questions

**Why doesn't Firestore build composite indexes automatically like single-field ones?**
Composite indexes multiply storage and write costs, so Firestore requires you to opt in explicitly rather than building every possible combination automatically.

**How long does it take for a new index to become active?**
It depends on the size of the collection — small collections index in seconds, while large ones can take minutes. The console shows a live "Building" status.

**Can I create the index without clicking the link in the error?**
Yes, add the field combination to \`firestore.indexes.json\` and run \`firebase deploy --only firestore:indexes\`.

**Will an index fix a query with more than one \`array-contains\` filter?**
No. Firestore only allows one \`array-contains\` or \`array-contains-any\` clause per query regardless of indexing — you'll need to restructure the query.

## Need Help?

If your app's queries keep hitting index errors as your data grows, we can help you design a schema and index strategy that scales. Explore our [development services](/services) or [get in touch](/contact).
    `,
    category: "Engineering",
    tags: ["Firebase", "Firestore", "Troubleshooting"],
    readTime: "5 min read",
    publishedAt: "2026-07-16",
    gradientFrom: "#fbbf24",
    gradientTo: "#f59e0b",
    featured: false,
    image: "/images/blog/fix-firestore-query-requires-an-index/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-16",
    keywords: ["firestore query requires an index", "the query requires an index"],
    metaTitle: "Fix: Firestore Query Requires an Index",
    metaDescription: "Firestore says \"The query requires an index\"? Click the link in the error or add it to firestore.indexes.json. Why composite queries need one, and the fix.",
    faq: [
      { question: "Why doesn't Firestore build composite indexes automatically like single-field ones?", answer: "Composite indexes multiply storage and write costs, so Firestore requires you to opt in explicitly rather than building every possible combination automatically." },
      { question: "How long does it take for a new index to become active?", answer: "It depends on the size of the collection — small collections index in seconds, while large ones can take minutes. The console shows a live Building status." },
      { question: "Can I create the index without clicking the link in the error?", answer: "Yes, add the field combination to firestore.indexes.json and run firebase deploy --only firestore:indexes." },
      { question: "Will an index fix a query with more than one array-contains filter?", answer: "No. Firestore only allows one array-contains or array-contains-any clause per query regardless of indexing, so you'll need to restructure the query." },
    ],
  },
  {
    slug: "supabase-vs-firebase",
    title: "Supabase vs Firebase: Which Backend Fits Your App in 2026?",
    excerpt: "Compare Supabase and Firebase on data model, security rules, pricing shape and lock-in, so you can pick a backend before the app gets too big to move.",
    category: "Engineering",
    tags: ["Supabase", "Firebase", "Backend", "Database"],
    readTime: "8 min read",
    publishedAt: "2026-12-15",
    gradientFrom: "#059669",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Supabase vs Firebase: Which Backend Fits Your App?",
    metaDescription: "Supabase vs Firebase compared on data model, security rules, pricing shape and lock-in, so you can choose a backend before your app outgrows it.",
    keywords: ["supabase vs firebase", "firebase alternatives", "supabase or firebase for startup", "firebase vs postgres"],
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    image: "/images/blog/supabase-vs-firebase/cover.webp",
    content: `
Choosing a backend early feels like a small decision. It becomes a big one when the app has users, data and a launch date. Moving later means rewriting how the app stores data, who can see it, and how people log in.

Supabase and Firebase are the two names that come up most often for startups and small teams. This guide compares them in plain terms and helps you choose. It is written from our experience fixing apps built on both, so the failure modes are as important here as the features.

## The short answer

Choose **Supabase** if your data is relational, such as customers with orders and invoices, and you want SQL, standard Postgres tools and an easier path to move your data later.

Choose **Firebase** if you are building a mobile-first or real-time app, you like its document model, and your team is comfortable in Google's ecosystem.

Both can run a serious product. Both fail the same way when security is left at its defaults.

## The core difference: how data is stored

**Firebase** stores data as documents in collections in Firestore. You read and write whole documents, and you model your data around how the app will query it. That works well for activity feeds, chat and simple per-user data. It becomes awkward when you need to combine data across collections.

**Supabase** gives you a Postgres database. Data lives in tables with relationships, and you can use SQL, joins, constraints and views. That suits business data such as invoices, bookings and inventory, where records relate to each other.

If you cannot decide, ask: *do my records relate to each other in ways I will want to query in many different shapes?* If yes, a relational database usually saves trouble.

## Security: where most apps go wrong

Both products let your app talk to the database directly from the browser or phone. That is convenient and safe only if rules limit what each user can touch.

- **Firebase** uses [Security Rules](https://firebase.google.com/docs/firestore/security/get-started) to decide who can read and write documents.
- **Supabase** uses Postgres [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) policies on each table.

The failure patterns look different:

- In Supabase, a table without the right policies either exposes data or blocks everything. We see this in errors such as [permission denied for table](/blog/supabase-permission-denied-for-table) and [new row violates row-level security policy](/blog/fix-new-row-violates-row-level-security-policy-supabase).
- In Firebase, rules left open during development often reach production. Queries that need an index also trip up new teams, as in our guide to the [Firestore index error](/blog/fix-firestore-query-requires-an-index).

Whichever you choose, test with a second user account before launch and confirm that user A cannot read or change user B's data.

## Pricing shape

Pricing models differ more than headline prices.

According to [Supabase's pricing page](https://supabase.com/pricing), the free plan has limits on database size and monthly active users, and free projects can be paused after a period of inactivity. The Pro plan costs a fixed monthly amount and includes a larger allowance, with charges beyond it. When we last checked, it listed 8 GB of database disk and 100,000 monthly active users on Pro, with a spend cap on by default.

Firebase has a no-cost Spark plan and a pay-as-you-go Blaze plan, described in the [Firebase pricing plans documentation](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans). Firestore has a daily free quota for reads, writes and stored data, and you pay for usage beyond it. Some features, including Cloud Storage for Firebase, require the Blaze plan.

Check both pages before you budget. Plans and limits change.

| Question | Supabase | Firebase |
|---|---|---|
| Pricing shape | Plan with included usage, then overage | Free quota, then pay per operation |
| Cost driver | Database size, users, bandwidth | Reads, writes, storage, bandwidth |
| Surprise risk | Hitting plan limits | Heavy reads multiplying cost |
| Spend control | Spend cap on by default for Pro | Set budget alerts on Blaze |

A per-operation model is cheap when traffic is small and can become expensive if a screen reads many documents on every load. A plan-based model is predictable until you outgrow it.

## Lock-in and exit

This question matters more than most founders realise.

**Supabase** is built on open-source Postgres, so your data is in a standard database you can dump and move. You still rewrite anything that depends on Supabase-specific features, such as its auth and policies, but the core of your data is portable.

**Firebase** is a proprietary Google service. Moving off it means exporting documents, reshaping them into a different model and replacing authentication, rules and functions.

Neither exit is free. Plan for it by keeping business logic in your own code, not scattered across database rules.

## Features compared

| Area | Supabase | Firebase |
|---|---|---|
| Database | Postgres, relational | Firestore, document-based |
| Authentication | Built in, supports email, phone and social login | Built in, wide provider support |
| Real-time | Realtime subscriptions on changes | Strong real-time support in Firestore |
| File storage | Built in | Built in, requires Blaze plan |
| Server code | Edge Functions | Cloud Functions |
| Offline mobile support | Limited out of the box | Strong, designed for mobile |
| Hosting | Managed, or self-host the open-source stack | Google-managed only |

## Which apps suit which

**Supabase fits well when:**
- You have users, orders, invoices or bookings that relate to each other
- You want SQL reporting and standard database tools
- You value being able to move the data later
- You plan a web app, SaaS product or internal tool

**Firebase fits well when:**
- You are building a mobile-first app with offline needs
- You need real-time features such as chat or live location
- You want the Google ecosystem, such as analytics and push messaging, in one place
- Your data is simple and mostly per-user

If you are building a web app with Next.js, our walkthrough on how to [connect Next.js with Supabase](/blog/connect-nextjs-react-with-supabase) covers authentication, the database and real-time features.

**Hypothetical example.** An Ahmedabad service company wants a booking portal where customers see their jobs, invoices and documents, and staff manage schedules. The data is relational: customers have jobs, jobs have invoices, invoices have payments. The team picks Supabase, writes a Row Level Security policy so customers only see their own rows, and keeps the invoice logic in its own server code. A team building a live driver-tracking app with offline mode might reasonably pick Firebase instead.

## What to do before you commit

1. **List your main records** and how they relate.
2. **Estimate usage:** users, reads per screen and file uploads.
3. **Build one risky screen** in each backend if the stakes are high.
4. **Write the security rules first,** then the app.
5. **Test with two users** to confirm data is isolated.
6. **Document where logic lives** so a future team can move it.

## Frequently asked questions

**Is Supabase a good Firebase alternative?**
Yes for many apps, especially ones with relational data such as orders, users and invoices. Supabase is built on Postgres, so you can use SQL, joins and standard database tools. Firebase remains strong for real-time apps, mobile-first products and teams that prefer its document model and Google tooling.

**Which is cheaper, Supabase or Firebase?**
It depends on how your app behaves. Supabase has plan-based pricing with included usage, while Firebase's Blaze plan charges for reads, writes and storage above a free quota. An app that reads data heavily can cost more on a per-operation model. Estimate your own usage on each pricing page.

**Can I move from Firebase to Supabase later?**
Yes, but it is real work. You need to move data between very different models, rewrite security rules as database policies and change authentication. It is far easier to choose well at the start than to migrate a live app.

**Do I need to understand SQL to use Supabase?**
You can start with the dashboard and client libraries, but serious apps benefit from knowing SQL. Security in Supabase depends on Row Level Security policies, which are written in SQL, so someone on the team must understand them.

**Which one is safer for a beginner?**
Both are safe when configured correctly and unsafe when they are not. The common failures are open security rules in Firebase and missing Row Level Security policies in Supabase. Whichever you choose, test who can read and write each table or collection before launch.

## Get a second opinion on your backend

If you are choosing between the two, or you have an app that is already showing permission or index errors, [talk to our team](/contact). We offer [Supabase development](/supabase-developer) and can review your data model and security before you launch.
`,
    faq: [
      { question: "Is Supabase a good Firebase alternative?", answer: "Yes for many apps, especially ones with relational data such as orders, users and invoices. Supabase is built on Postgres, so you can use SQL, joins and standard database tools. Firebase remains strong for real-time apps, mobile-first products and teams that prefer its document model and Google tooling." },
      { question: "Which is cheaper, Supabase or Firebase?", answer: "It depends on how your app behaves. Supabase has plan-based pricing with included usage, while Firebase's Blaze plan charges for reads, writes and storage above a free quota. An app that reads data heavily can cost more on a per-operation model. Estimate your own usage on each pricing page." },
      { question: "Can I move from Firebase to Supabase later?", answer: "Yes, but it is real work. You need to move data between very different models, rewrite security rules as database policies and change authentication. It is far easier to choose well at the start than to migrate a live app." },
      { question: "Do I need to understand SQL to use Supabase?", answer: "You can start with the dashboard and client libraries, but serious apps benefit from knowing SQL. Security in Supabase depends on Row Level Security policies, which are written in SQL, so someone on the team must understand them." },
      { question: "Which one is safer for a beginner?", answer: "Both are safe when configured correctly and unsafe when they are not. The common failures are open security rules in Firebase and missing Row Level Security policies in Supabase. Whichever you choose, test who can read and write each table or collection before launch." },
    ],
  },
  {
    slug: "fix-firebase-default-app-already-exists",
    title: "Fix: Firebase '[DEFAULT] Already Exists' Error",
    excerpt:
      "Seeing Firebase App named DEFAULT already exists? Here's the exact guard clause that stops it for good.",
    content: `
## The Problem

**Firebase: Firebase App named '[DEFAULT]' already exists (app/duplicate-app)** happens when \`initializeApp()\` runs more than once for the same app instance. It is extremely common in Next.js because hot module reloading and repeated module imports can re-execute your Firebase setup file multiple times during development.

![Developer staring at a "FIREBASE ERROR: [DEFAULT] ALREADY EXISTS" message during Fast Refresh](/images/blog/fix-firebase-default-app-already-exists/3.webp)

## Why It Happens

Firebase only allows one app registered under the name \`[DEFAULT]\` at a time. The error fires when:

- \`initializeApp()\` is called in a module that gets re-imported or re-evaluated, such as during Next.js Fast Refresh
- Firebase setup code runs in both a client component and a server component, initializing twice
- A shared config file is imported from multiple places without memoizing the app instance

## The Fix

### 1. Guard initialization with \`getApps()\`

Check whether an app already exists before calling \`initializeApp()\` again:

\`\`\`js
import { initializeApp, getApps, getApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export { app };
\`\`\`

\`getApps()\` returns every initialized app; if the array is empty, it's safe to initialize, otherwise reuse the existing one with \`getApp()\`.

![Guard clause reusing getApp() when getApps().length is truthy instead of calling initializeApp() again](/images/blog/fix-firebase-default-app-already-exists/2.webp)

### 2. Export a single shared instance

Put this in one file, such as \`lib/firebase.ts\`, and import the exported instances everywhere instead of calling \`initializeApp()\` again:

\`\`\`js
// lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
\`\`\`

### 3. Import from the shared file everywhere

\`\`\`js
import { db, auth } from '@/lib/firebase';
\`\`\`

Never call \`initializeApp()\` a second time in a component, API route, or server action — always import the shared \`app\`, \`db\`, and \`auth\` exports.

![Two windows sharing the same Firebase app instance across auth context and Firestore context](/images/blog/fix-firebase-default-app-already-exists/4.webp)

### 4. Check for duplicate setup across client and server

If you have separate Firebase setup for server components (e.g. Firebase Admin SDK) and client components (Firebase JS SDK), make sure they use different app names or are kept in fully separate modules — the admin SDK's \`initializeApp\` and the client SDK's \`initializeApp\` do not share the same app registry, but each can still throw this error internally if called twice within its own SDK.

## How to Prevent It

- Centralize Firebase initialization in a single module and import from it everywhere
- Always guard with \`getApps().length\` before calling \`initializeApp()\`
- Never call \`initializeApp()\` inside a component body or a function that runs on every render
- For the Admin SDK, apply the same guard using \`admin.apps.length\` before \`admin.initializeApp()\`

## Frequently Asked Questions

**Why does this error only show up in development, not production?**
Next.js Fast Refresh re-executes modules on file changes during development, which is what triggers repeated \`initializeApp()\` calls. Production builds don't hot-reload, so the duplicate call rarely happens there.

**Does this fix work for the Firebase Admin SDK too?**
Yes, use the equivalent guard: \`const app = admin.apps.length ? admin.app() : admin.initializeApp(config);\`

**Can I name a second app instead of reusing the default one?**
Yes, pass a second argument to \`initializeApp(config, 'secondaryApp')\` to register additional named apps, then retrieve them with \`getApp('secondaryApp')\`.

**Is it safe to call \`getApps()\` on every import?**
Yes, \`getApps()\` is a cheap synchronous lookup against Firebase's internal registry and is the recommended pattern for this exact scenario.

## Need Help?

If Firebase setup issues keep slowing down your Next.js builds, we can restructure your project's initialization so it just works. Explore our [development services](/services) or [get in touch](/contact).
    `,
    category: "Engineering",
    tags: ["Firebase", "Next.js", "Troubleshooting"],
    readTime: "5 min read",
    publishedAt: "2026-07-17",
    gradientFrom: "#f97316",
    gradientTo: "#ef4444",
    featured: false,
    image: "/images/blog/fix-firebase-default-app-already-exists/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-17",
    keywords: ["firebase default app already exists", "firebase app already exists"],
    metaTitle: "Fix: Firebase [DEFAULT] Already Exists",
    metaDescription: "Firebase App named DEFAULT already exists error explained, with a getApps() guard clause that fixes it in Next.js.",
    faq: [
      { question: "Why does this error only show up in development, not production?", answer: "Next.js Fast Refresh re-executes modules on file changes during development, which is what triggers repeated initializeApp() calls. Production builds don't hot-reload, so the duplicate call rarely happens there." },
      { question: "Does this fix work for the Firebase Admin SDK too?", answer: "Yes, use the equivalent guard: const app = admin.apps.length ? admin.app() : admin.initializeApp(config);" },
      { question: "Can I name a second app instead of reusing the default one?", answer: "Yes, pass a second argument to initializeApp(config, 'secondaryApp') to register additional named apps, then retrieve them with getApp('secondaryApp')." },
      { question: "Is it safe to call getApps() on every import?", answer: "Yes, getApps() is a cheap synchronous lookup against Firebase's internal registry and is the recommended pattern for this exact scenario." },
    ],
  },
  {
    slug: "website-migration-seo-checklist",
    title: "Website Migration SEO Checklist for a Redesign or Domain Move",
    excerpt: "Plan redirects, indexing, analytics, and enquiry tests before moving a business website to a new platform or domain.",
    image: "/images/blog/website-migration-seo-checklist/cover.webp",
    category: "Marketing",
    tags: ["SEO", "Website Migration", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-01",
    gradientFrom: "#047857",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Website Migration SEO Checklist for Redesigns and Domain Moves",
    metaDescription: "Plan redirects, indexing, analytics, and enquiry tests before moving a business website to a new platform or domain.",
    keywords: ["website migration SEO checklist"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A website move can break a service page link customers have been using for years. It can also publish a site that looks right while its enquiry form sends messages to a test inbox. Treat the migration as a transfer of traffic and customer workflows as well as a launch of new pages.

Start by identifying what changes. A visual redesign can keep the same addresses. A move to another host can also keep the domain and paths. A new domain or page structure changes the addresses people and search engines use. Each type of move needs a different checklist. [Google’s hosting migration guide](https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes) · [Google’s URL migration guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## Before the move, record the pages and actions that matter

Gather existing URLs from your sitemap, Search Console, analytics, and pages linked from your Google Business Profile and email templates. Include important PDFs or files people link to. Put them into a sheet with the current address, intended destination, reason to keep it, and owner who will test it.

Save a baseline for Google clicks, enquiry submissions, bookings, and any other actions you care about. Keep the date range and measurement definitions so you can compare the same numbers after launch. Mark the pages that generate business even if they receive few visits.

## Match old addresses to the right new pages

Keep useful addresses if the new platform can serve them. Where a page moves permanently, set up a permanent redirect, typically an HTTP 301 or 308. Send the old address directly to its closest replacement. If a page is removed without a relevant replacement, return the appropriate missing-page status instead of sending every visitor to the homepage. [Google redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

**Example.** If an old appointment page moves from /book-visit to /appointments, redirect it directly and update the site’s own menus, Maps profile link where applicable, and email templates. Test the old and new page on a phone. Confirm the old page leads to the new one and the new form still works.

## Make the launch checklist someone’s job

- Verify that important public pages can be reached and that preview-only indexing restrictions are removed where appropriate.
- Update internal links, preferred page addresses, and the sitemap so they point to the intended live URLs.
- Test redirects for priority pages and check they lead directly to the correct destinations.
- Submit a test enquiry and verify delivery, customer confirmation, and analytics on the live site.
- Check payment or booking handoffs if visitors depend on them.
- Ask the developer to check server responses during a hosting or CDN switch. Google notes that a new CDN can cause a temporary rise in crawler requests. [Google’s CDN migration guidance](https://developers.google.com/search/blog/2026/11/crawling-cdn)

## Monitor the first weeks

Submit the new sitemap in Search Console and monitor indexing, crawl errors, Google clicks, and the high-priority URLs in your sheet. If the domain changes, review Google’s Change of Address instructions for the affected properties. Keep redirects in place for at least a year when possible, as Google advises. A temporary shift in search traffic can happen while Google processes changed pages. [Google’s URL migration guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

Keep a record of issues, affected pages, and who resolved them. If enquiries drop while traffic looks steady, investigate the contact flow before assuming the change is a search issue.

If you are moving a website for an Ahmedabad or India-wide business, send Amex the current URL, the planned launch date, and what’s changing. We can help map priority pages and check the customer journey before deployment. [Amex SEO services](/services/seo-services) · [Discuss your migration](/contact)
`,
  },
  {
    slug: "wordpress-to-nextjs-business-website",
    title: "WordPress to Next.js: When a Business Website Is Ready to Move",
    excerpt: "Decide whether to rebuild a WordPress site in Next.js. Audit editing needs, plugins, page addresses, and the handover before choosing a platform.",
    image: "/images/blog/wordpress-to-nextjs-business-website/cover.webp",
    category: "Engineering",
    tags: ["WordPress", "Next.js", "Web Development", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-01",
    gradientFrom: "#4F46E5",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "WordPress to Next.js Migration for Business Websites",
    metaDescription: "Decide whether to rebuild a WordPress site in Next.js. Audit editing needs, plugins, page addresses, and the handover before choosing a platform.",
    keywords: ["WordPress to Next.js migration"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A slow WordPress site can make a Next.js rebuild sound like the obvious next step. Start by asking what is slow and what your staff need the platform to do. Improving hosting, images, or a heavy theme may solve a problem without replacing the editor. A rebuild becomes more compelling when the site needs interactive workflows, deeper integrations, or a new structure that your current setup makes difficult.

The trade-off matters for Ahmedabad businesses and remote teams across India. A fast new site still needs a clear way for staff to publish a page, adjust opening hours, or replace a photo.

## List the jobs WordPress already handles

Review the site with one person who edits it and one person who receives enquiries. Record who updates pages, how previews are approved, where forms send messages, which plugins add important behaviour, and who resolves site errors. Include redirects, bilingual content, media files, and any integrations that run in the background.

Separate the experience visitors see from the work staff do. A plugin may supply a booking widget, send a confirmation email, and store the record for staff. Each of those jobs needs an owner in the new setup.

## Compare three paths

| Path | When to consider it |
|---|---|
| Keep WordPress and improve it | Staff like the editor, the site is mostly information, and the problems are concentrated in hosting, page weight, or the theme. |
| Keep WordPress as the content editor and use Next.js for the site | Staff rely on WordPress editing, while the public site needs a different frontend or more interactive pages. Plan how drafts, previews, and publishing work. |
| Rebuild with Next.js and a different editor | Content and workflows have changed enough to justify a new setup, and the team can test the new editing experience and own the handover. |

Next.js provides features for rendering, data fetching, and caching. How fast the result feels depends on the pages, assets, and implementation. Ask to see one real page and one real editing workflow before making the platform decision. [Next.js documentation](https://nextjs.org/docs/app/getting-started)

## Prototype one page and one operational task

Choose a page with representative content, such as a service page with photos and a contact form. Ask the developer to build it with the proposed editor and test it with someone who will actually edit it. Have that person change a heading, preview it, and publish a test update.

Then check what the visitor sees on a phone and what staff receive after a form submission. If the site supports more than one language, repeat the test with an alternate language and ask how translators will edit each version.

## Set conditions for a safe migration

Create an inventory of posts, images, files, and page addresses. Keep important URLs where practical and match changed pages to relevant destinations. Run the old site and new preview long enough to test forms, editing, and the mobile journey before switching traffic. Verify the sitemap and indexing settings after launch. [Google’s migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

Agree on who controls the domain, code repository, hosting, editor, and analytics accounts. Ask for a short handover showing how to edit content, release an update, and recover the previous version if something goes wrong.

If you are unsure whether to repair WordPress or move to Next.js, send Amex your URL and describe what staff or customers struggle to do. We can review the options with your Ahmedabad team or remotely across India. [Amex web development](/services/web-development) · [Discuss your website](/contact)
`,
  },
{
    slug: "fix-firebase-auth-invalid-api-key",
    title: "Fix: Firebase auth/invalid-api-key Error",
    excerpt:
      "Seeing auth/invalid-api-key in Firebase? Here's why it happens and the exact fix.",
    content: `
## The Problem

If you're seeing \`Firebase: Error (auth/invalid-api-key)\` when your app tries to initialize Firebase Authentication, it means the \`apiKey\` value in your \`firebaseConfig\` object is missing, undefined, or doesn't match a real Firebase project. The fix almost always comes down to how your environment variables are named and loaded.

## Why It Happens

The \`auth/invalid-api-key\` error is thrown by the Firebase SDK when it can't validate the \`apiKey\` field passed into \`initializeApp()\`. A handful of root causes account for nearly every case:

- The \`apiKey\` was copied from the wrong Firebase project, or was truncated when pasted.
- Environment variables aren't loaded because they're missing the \`NEXT_PUBLIC_\` prefix required by Next.js for client-side code.
- The dev server wasn't restarted after adding or changing \`.env.local\`, so old (empty) values are still cached.
- The \`firebaseConfig\` object references a variable that resolves to \`undefined\` at build time, so Firebase receives an empty string instead of a real key.

Because Firebase Authentication runs in the browser, any config value it needs must be exposed to client-side JavaScript. In Next.js, that only happens for variables prefixed with \`NEXT_PUBLIC_\`.

## The Fix

### 1. Copy the correct config from the Firebase console

Go to **Project settings** in the Firebase console, scroll to **Your apps**, and copy the config snippet for your web app. Double-check you're in the correct project if you manage multiple environments.

\`\`\`js
const firebaseConfig = {
  apiKey: 'AIzaSyD-your-real-key-here',
  authDomain: 'your-project.firebaseapp.com',
  projectId: 'your-project',
  storageBucket: 'your-project.appspot.com',
  messagingSenderId: '1234567890',
  appId: '1:1234567890:web:abcdef123456',
};
\`\`\`

### 2. Set environment variables with the NEXT_PUBLIC_ prefix

In Next.js, only variables starting with \`NEXT_PUBLIC_\` are bundled into client-side code. Add them to \`.env.local\`:

\`\`\`bash
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD-your-real-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
NEXT_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abcdef123456
\`\`\`

Then reference them in your config file:

\`\`\`js
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
\`\`\`

### 3. Restart the dev server

Next.js only reads \`.env.local\` on startup. After adding or editing environment variables, stop and restart:

\`\`\`bash
npm run dev
\`\`\`

Saving the file alone is not enough, the running process still holds the old (or missing) values in memory.

### 4. Verify the config object at runtime

Add a temporary log right before \`initializeApp(firebaseConfig)\` to confirm every value is defined, not \`undefined\`:

\`\`\`js
console.log('Firebase config check:', firebaseConfig);
\`\`\`

If any field prints as \`undefined\`, the corresponding environment variable is either misspelled or missing the \`NEXT_PUBLIC_\` prefix.

![Old broken Firebase config next to a fixed config, with apiKey flagged as undefined before the fix](/images/blog/fix-firebase-auth-invalid-api-key/2.webp)

## How to Prevent It

- Store separate \`.env.local\` files (or Vercel environment variable groups) for each Firebase project you use.
- Always prefix client-exposed Firebase variables with \`NEXT_PUBLIC_\`.
- Add a startup check that throws a clear error if any Firebase config value is \`undefined\`.
- Never commit real API keys, use \`.env.example\` with placeholder values for onboarding.

## Frequently Asked Questions

**What causes the Firebase auth/invalid-api-key error?**
It's almost always a missing, mistyped, or undefined \`apiKey\` value in your \`firebaseConfig\` object, usually because the environment variable feeding it wasn't loaded.

**Why does this happen only in production or after deployment?**
If environment variables are set locally but not in your hosting provider's dashboard, the build won't have access to them, so \`apiKey\` resolves to \`undefined\` in production even though it works locally.

**Do I need the NEXT_PUBLIC_ prefix for Firebase env variables in Next.js?**
Yes. Firebase Authentication runs in the browser, so any config value it needs must be exposed to client-side code, and Next.js only does that for variables prefixed with \`NEXT_PUBLIC_\`.

**How do I verify my Firebase config values are loading correctly?**
Temporarily log the \`firebaseConfig\` object right before calling \`initializeApp()\` and confirm none of the fields print as \`undefined\` or an empty string.

## Need Help?

Debugging Firebase configuration issues across environments can eat up hours. Explore our [development services](/services) or [get in touch](/contact) if you'd like a second pair of eyes on your setup.
    `,
    category: "Engineering",
    tags: ["Firebase", "Next.js", "Troubleshooting"],
    readTime: "5 min read",
    publishedAt: "2026-07-18",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
    featured: false,
    image: "/images/blog/fix-firebase-auth-invalid-api-key/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-18",
    keywords: ["firebase auth/invalid-api-key", "firebase invalid api key"],
    metaTitle: "Fix: Firebase auth/invalid-api-key Error",
    metaDescription: "Fix Firebase auth/invalid-api-key fast: correct config, NEXT_PUBLIC_ env vars, and a restart checklist for Next.js apps.",
    faq: [
      { question: "What causes the Firebase auth/invalid-api-key error?", answer: "It's almost always a missing, mistyped, or undefined apiKey value in your firebaseConfig object, usually because the environment variable feeding it wasn't loaded." },
      { question: "Why does this happen only in production or after deployment?", answer: "If environment variables are set locally but not in your hosting provider's dashboard, the build won't have access to them, so apiKey resolves to undefined in production even though it works locally." },
      { question: "Do I need the NEXT_PUBLIC_ prefix for Firebase env variables in Next.js?", answer: "Yes. Firebase Authentication runs in the browser, so any config value it needs must be exposed to client-side code, and Next.js only does that for variables prefixed with NEXT_PUBLIC_." },
      { question: "How do I verify my Firebase config values are loading correctly?", answer: "Temporarily log the firebaseConfig object right before calling initializeApp() and confirm none of the fields print as undefined or an empty string." },
    ],
  },
  {
    slug: "fix-nextjs-image-hostname-not-configured",
    title: "Fix: Next.js Image 'hostname not configured' Error",
    excerpt:
      "Getting hostname is not configured under images in next.config.js? Here's the fix.",
    content: `
## The Problem

If Next.js throws \`Invalid src prop on next/image, hostname "X" is not configured under images in your next.config.js\`, it means you're loading an external image whose domain hasn't been allowlisted. Add that hostname to \`images.remotePatterns\` in \`next.config.js\` and the error goes away.

![Broken next/image render showing "Error: Hostname not configured (images.unsplash.com)"](/images/blog/fix-nextjs-image-hostname-not-configured/3.webp)

## Why It Happens

The \`next/image\` component optimizes and serves images through a built-in loader for performance and security. To prevent arbitrary external URLs from being proxied through your server, Next.js requires you to explicitly allowlist every hostname you load images from outside your own domain.

This error commonly shows up when:

- You add a new image source (CDN, CMS, Unsplash, S3 bucket, etc.) without updating \`next.config.js\`.
- You migrated from the older \`domains\` array to \`remotePatterns\` and missed a host.
- The hostname in your code doesn't exactly match what's configured (subdomain mismatch, \`http\` vs \`https\`).
- You edited \`next.config.js\` but never restarted the dev server.

## The Fix

### 1. Add the hostname to images.remotePatterns

\`remotePatterns\` is the modern, more precise way to allowlist external image sources, since it lets you control protocol, hostname, port, and path.

\`\`\`js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};
\`\`\`

Update \`hostname\` to match the exact domain shown in your error message.

![next.config.js with the images.remotePatterns array highlighted, allowlisting images.unsplash.com](/images/blog/fix-nextjs-image-hostname-not-configured/2.webp)

### 2. Or use the simpler domains array (legacy)

For quick fixes, the older \`domains\` array still works but offers less control:

\`\`\`js
module.exports = {
  images: {
    domains: ['images.unsplash.com'],
  },
};
\`\`\`

Prefer \`remotePatterns\` for new projects, it's the approach Next.js recommends going forward.

### 3. Restart and redeploy

\`next.config.js\` changes are only picked up on server start:

\`\`\`bash
npm run dev
\`\`\`

If the error only appears in production, push your change and trigger a fresh deploy so the updated config is built into the deployment.

![Terminal showing npm run dev restarted and ready after the next.config.js change](/images/blog/fix-nextjs-image-hostname-not-configured/4.webp)

## How to Prevent It

- Keep a running list of every external image domain your app uses and check it into \`next.config.js\` as you add new ones.
- Prefer \`remotePatterns\` over \`domains\` for tighter, more explicit control.
- Add a code review checklist item: "new image source added? update next.config.js."
- Test image-heavy pages against a fresh \`next build\` before merging, not just \`next dev\`.

## Frequently Asked Questions

**What does "hostname is not configured" mean in Next.js?**
It means the external domain you're loading an image from with \`next/image\` isn't listed in \`images.remotePatterns\` (or \`images.domains\`) in your \`next.config.js\`.

**What's the difference between domains and remotePatterns?**
\`domains\` only lets you allowlist a hostname. \`remotePatterns\` lets you also control protocol, port, and path, giving you more precise and secure control over which images can be optimized.

**Do I need to redeploy after changing next.config.js?**
Yes. Config changes are baked in at build time, so you need to restart your dev server locally and redeploy to production for the fix to take effect.

**Can I allow all external image hostnames?**
Technically yes with a wildcard pattern, but it's discouraged since it defeats the security purpose of the allowlist. Explicitly listing known hostnames is safer.

## Need Help?

Image configuration errors are quick to fix once you know where to look. Explore our [development services](/services) or [get in touch](/contact) if you want help auditing your Next.js image pipeline.
    `,
    category: "DevOps",
    tags: ["Next.js", "Vercel", "Troubleshooting"],
    readTime: "4 min read",
    publishedAt: "2026-07-19",
    gradientFrom: "#0ea5e9",
    gradientTo: "#6366f1",
    featured: false,
    image: "/images/blog/fix-nextjs-image-hostname-not-configured/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-19",
    keywords: ["nextjs image hostname not configured", "next image hostname is not configured"],
    metaTitle: "Fix: Next.js Image Hostname Not Configured",
    metaDescription: "Fix \"hostname is not configured under images in your next.config.js\": add the host to images.remotePatterns, with a copy-paste config and checklist.",
    faq: [
      { question: "What does 'hostname is not configured' mean in Next.js?", answer: "It means the external domain you're loading an image from with next/image isn't listed in images.remotePatterns (or images.domains) in your next.config.js." },
      { question: "What's the difference between domains and remotePatterns?", answer: "domains only lets you allowlist a hostname. remotePatterns lets you also control protocol, port, and path, giving you more precise and secure control over which images can be optimized." },
      { question: "Do I need to redeploy after changing next.config.js?", answer: "Yes. Config changes are baked in at build time, so you need to restart your dev server locally and redeploy to production for the fix to take effect." },
      { question: "Can I allow all external image hostnames?", answer: "Technically yes with a wildcard pattern, but it's discouraged since it defeats the security purpose of the allowlist. Explicitly listing known hostnames is safer." },
    ],
  },
  {
    slug: "fix-vercel-404-not-found-after-deploy",
    title: "Fix: Vercel 404 NOT_FOUND After Deploy",
    excerpt:
      "Deployed to Vercel and getting 404: NOT_FOUND? Here's why, and how to fix it.",
    content: `
## The Problem

If you deploy to Vercel and get \`404: NOT_FOUND\` (sometimes shown as \`DEPLOYMENT_NOT_FOUND\`), it usually means Vercel can't find the build output or routes it expects, not that your app crashed. Most cases trace back to an incorrect framework preset, output directory, or a missing rewrite rule for client-side routing.

## Why It Happens

A \`404: NOT_FOUND\` on Vercel almost always comes down to one of these:

- **Wrong output directory or framework preset**: Vercel looks in a specific folder based on the detected framework. If it's misdetected, it won't find your built pages.
- **Missing routes for client-side routing**: Single-page apps that handle routing entirely in the browser need an explicit rewrite rule, otherwise Vercel returns 404 for any path that isn't a real file.
- **Case-sensitive file paths**: Vercel's file system is case-sensitive even if your local OS isn't, so \`About.tsx\` and \`about.tsx\` are treated as different files in production.
- **Wrong root directory in a monorepo**: If your project lives in a subfolder (like \`apps/web\`), Vercel needs to be told that's the root, or it will try to build from the repo root and fail to find your app.
- **Missing index route**: If there's no page at the root path, hitting your domain directly returns 404 even though other routes work.

## The Fix

### 1. Confirm the framework preset and output directory

In your Vercel project settings, go to **Settings > General** and check that **Framework Preset** matches your actual framework (Next.js, Vite, Create React App, etc.). Vercel usually auto-detects this correctly, but a custom build setup can throw it off.

![Vercel Build & Development Settings with the Framework Preset dropdown open, showing Next.js, Nuxt.js, and Remix](/images/blog/fix-vercel-404-not-found-after-deploy/2.webp)

### 2. Add rewrites for client-side routing

For SPAs that aren't using a framework with built-in routing (like plain React with \`react-router\`), add a catch-all rewrite in \`vercel.json\` so every path serves your \`index.html\`:

\`\`\`json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
\`\`\`

Without this, refreshing any route other than the homepage returns 404.

![vercel.json rewrites array routing every path to index.html for client-side routing](/images/blog/fix-vercel-404-not-found-after-deploy/4.webp)

### 3. Check file casing

Search your project for filename casing mismatches between imports and actual files:

\`\`\`bash
find . -iname '*about*'
\`\`\`

Rename files so the casing on disk exactly matches every import and route reference.

### 4. Set the correct root directory in a monorepo

In **Settings > General > Root Directory**, point Vercel at the subfolder containing your app, for example \`apps/web\`. This tells Vercel where to run the build and find the output.

![Broken /apps/web path when the monorepo root directory isn't set correctly in Vercel](/images/blog/fix-vercel-404-not-found-after-deploy/3.webp)

### 5. Redeploy

After any of the above changes, trigger a fresh deployment rather than relying on a cached build:

\`\`\`bash
vercel --prod
\`\`\`

## How to Prevent It

- Keep framework preset and root directory settings documented for every project, especially in monorepos.
- Use consistent, lowercase file and folder naming to avoid case-sensitivity surprises between local and production environments.
- Add a \`vercel.json\` rewrite rule up front for any SPA that handles its own client-side routing.
- Test a production build locally before deploying, so missing routes surface before they hit Vercel.

## Frequently Asked Questions

**What does Vercel 404 NOT_FOUND mean?**
It means Vercel couldn't match the requested path to a built page, static file, or route, usually because of an incorrect output directory, framework preset, or missing rewrite rule.

**Why do I get 404 only on some routes, not the homepage?**
This is the classic sign of a missing SPA rewrite rule. Client-side routes that only exist in the browser's JavaScript router need a catch-all rewrite to \`index.html\`, otherwise direct visits or refreshes 404.

**Why does my monorepo project 404 after deploying?**
Vercel builds from the repo root by default. If your app actually lives in a subfolder, you need to set the correct **Root Directory** in project settings so Vercel builds and serves the right output.

**Do I need a vercel.json rewrite for a single-page app?**
Yes, if your app relies on client-side routing without server-rendered routes for each path. Without a catch-all rewrite, any URL that isn't the exact entry file returns 404.

## Need Help?

Deployment issues are frustrating because everything looks fine locally. Explore our [development services](/services) or [get in touch](/contact) if you need help diagnosing a stubborn Vercel deployment.
    `,
    category: "DevOps",
    tags: ["Vercel", "Next.js", "Troubleshooting"],
    readTime: "6 min read",
    publishedAt: "2026-07-20",
    gradientFrom: "#64748b",
    gradientTo: "#0ea5e9",
    featured: false,
    image: "/images/blog/fix-vercel-404-not-found-after-deploy/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-20",
    keywords: ["vercel 404 not found", "vercel deployment not found"],
    metaTitle: "Fix: Vercel 404 NOT_FOUND After Deploy",
    metaDescription: "Fix Vercel 404 NOT_FOUND after deploy: check framework preset, add SPA rewrites, fix file casing, and set the right root directory.",
    faq: [
      { question: "What does Vercel 404 NOT_FOUND mean?", answer: "It means Vercel couldn't match the requested path to a built page, static file, or route, usually because of an incorrect output directory, framework preset, or missing rewrite rule." },
      { question: "Why do I get 404 only on some routes, not the homepage?", answer: "This is the classic sign of a missing SPA rewrite rule. Client-side routes that only exist in the browser's JavaScript router need a catch-all rewrite to index.html, otherwise direct visits or refreshes 404." },
      { question: "Why does my monorepo project 404 after deploying?", answer: "Vercel builds from the repo root by default. If your app actually lives in a subfolder, you need to set the correct Root Directory in project settings so Vercel builds and serves the right output." },
      { question: "Do I need a vercel.json rewrite for a single-page app?", answer: "Yes, if your app relies on client-side routing without server-rendered routes for each path. Without a catch-all rewrite, any URL that isn't the exact entry file returns 404." },
    ],
  },


  {
    slug: "shopify-launch-checklist-ahmedabad",
    title: "Launching a Shopify Store in Ahmedabad? What to Get Right Before Launch",
    excerpt: "Test your product catalogue, delivery zones, checkout, and fulfilment before opening your Shopify store to customers in Ahmedabad and beyond.",
    image: "/images/blog/shopify-launch-checklist-ahmedabad/cover.webp",
    category: "Business",
    tags: ["Shopify", "E-commerce", "Ahmedabad"],
    readTime: "3 min read",
    publishedAt: "2026-12-02",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Shopify Store Launch Checklist for Ahmedabad Retailers",
    metaDescription: "Test your product catalogue, delivery zones, checkout, and fulfilment before opening your Shopify store to customers in Ahmedabad and beyond.",
    keywords: ["Shopify development company Ahmedabad", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
Your Shopify store can look ready while an Ahmedabad customer still hits a dead end at checkout. A product variant might be unavailable, a delivery option may disappear for their PIN code, or a paid order may reach the wrong person. Before opening the store, run one genuine customer journey with a test order and trace it through fulfilment.

## Prepare products as customers will see them

Start with a small representative set. Include a simple item, an item with size or colour variants, and an item with limited stock. Check that product photos match the selected variant, descriptions answer common questions, and store inventory reflects the way you actually sell.

Assign someone to keep product details current. If an item sells both in-store and online, clarify where inventory lives and what staff should do when an order arrives just as the item sells in person.

## Test delivery to the places you serve

List the PIN codes or regions you plan to cover from day one. Decide whether you offer pickup, local delivery, or shipping outside the city. Shopify’s shipping configurations use zones and profiles, with local delivery and pickup handled through their own setup options. Verify which options appear for real addresses before launch. [Shopify shipping and delivery documentation](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates)

Use three test scenarios. Try an address close to your Ahmedabad location, one elsewhere in Gujarat, and one outside the area you serve. Verify the delivery information customers see before placing an order. If pickup is available, test the confirmation message and how staff know an order is ready.

## Complete a checkout on a real phone

Place a test order using your payment provider’s supported test workflow. Check that the product, shipping option, and contact details reach the order record. Confirm the customer receives an acknowledgement and that staff know who packs the order and where they update its status. [Shopify test order guidance](https://help.shopify.com/en/manual/checkout-settings/test-orders)

Also test a failed payment, a cancelled order, and a sample return. Staff should know whether inventory needs updating and which system records the result. Create one short checklist they can follow without contacting the developer.

## Decide which parts actually need custom development

A theme and existing integrations may cover your first store. Consider custom work when customers need a particular product selector, a different ordering experience, or a storefront connected to another system. Shopify’s October 2026 Hydrogen release expanded the options for connecting Shopify commerce to an existing frontend. Ask what the customization improves and who will maintain it when the catalogue or checkout changes. [Shopify Hydrogen release notes](https://shopify.dev/changelog/blog/hydrogen-2026-10-is-now-available)

One published Amex example is Buttercream Bus, an e-commerce project you can review when thinking about the storefront experience. Use your own products and delivery requirements to decide what your store needs. [Buttercream Bus case study](/portfolio/buttercream-bus)

## Run one final handover

Give a staff member a test order and ask them to find it, fulfil it, and handle a change. Capture anything they need help with in a short operating guide. Check who owns the store, domain, payment account, and support inbox before announcing the launch.

Share your store URL or catalogue and describe how you plan to deliver orders. Amex can help you plan and test the storefront with your Ahmedabad team or work remotely across India. [Amex web development](/services/web-development) · [Discuss your store](/contact)
`,
  },
  {
    slug: "razorpay-nextjs-integration-checklist",
    title: "Razorpay Integration in Next.js: A Checklist for a Reliable Checkout",
    excerpt: "Plan order creation, payment verification, webhooks, and test cases when adding Razorpay checkout to a Next.js application.",
    image: "/images/blog/razorpay-nextjs-integration-checklist/cover.webp",
    category: "Engineering",
    tags: ["Razorpay", "Next.js", "Payments", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-02",
    gradientFrom: "#4F46E5",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Razorpay Integration in Next.js for a Reliable Checkout",
    metaDescription: "Plan order creation, payment verification, webhooks, and test cases when adding Razorpay checkout to a Next.js application.",
    keywords: ["Razorpay integration Next.js"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
Razorpay Checkout can collect payment inside a Next.js app. Your application still needs a clear way to connect the payment to the right order and decide when to activate a booking, subscription, or account. Design that handoff before wiring the checkout button.

A useful first step is to draw three separate records: the order in your application, the order and payment in Razorpay, and the access or fulfilment action your business performs after confirmation. Every retry should lead back to the correct order.

## Start the order on the server

When the customer checks out, your server should determine what they are buying and create the Razorpay order using your stored product and order data. Store the Razorpay order ID with your internal order. Your frontend can open Checkout with the returned order ID and the publishable key. Keep the key secret on the server. [Razorpay Standard Checkout documentation](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/)

That separation matters when a customer refreshes after opening Checkout or tries again later. Use a stable internal order reference and decide when the customer can resume an existing order or needs a new one.

## Verify the callback and confirm the payment state

When Checkout sends its response, send the payment ID, order ID, and signature to your server. Follow Razorpay’s verification instructions and use the order ID your server originally stored. Check that the records belong to the same customer or transaction. Keep the application’s order pending until it reaches the provider state your business requires, such as a captured payment before fulfilment. [Razorpay payment integration guide](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/)

## Handle events when the customer closes the page

A webhook is a message Razorpay sends to your server when a payment event occurs. Verify the signature against the original request body and the webhook secret. Record processed event IDs or use another stable key for deduplication. A repeat delivery should leave the business action, such as booking a slot or activating access, completed once. [Razorpay webhook validation](https://razorpay.com/docs/webhooks/validate-test/)

Design for the callback and webhook to arrive in either order. If the browser closes after payment, the server should still be able to update the correct order. A pending page can tell the customer where to check confirmation or how to contact support.

## Run this test matrix before going live

| Test | Expected result |
|---|---|
| Successful test payment | The correct order is confirmed and fulfilment runs once. |
| Cancelled Checkout | The order can be found again and no paid access is granted. |
| Delayed webhook | The page can show a pending state and the record catches up later. |
| Duplicate delivery | The same payment does not create a second booking or entitlement. |
| Browser closed before return | The server can still reconcile the order with Razorpay. |

Check test and live variables separately and review logs without recording sensitive payment details. Give your support team a way to find an order by reference and see what step is pending.

If you need Razorpay integrated into a Next.js site or want help fixing an existing checkout, send Amex a description of the workflow and where it breaks. Our Ahmedabad team works with businesses across India. [Amex web development](/services/web-development) · [Discuss your checkout](/contact)
`,
  },
  {
    slug: "fix-new-row-violates-row-level-security-policy-supabase",
    title: "Fix: \"new row violates row-level security policy\" in Supabase",
    excerpt:
      "The Supabase \"new row violates row-level security policy\" error means RLS blocked your write. Why it happens on insert, select, upsert and storage uploads, and the exact SQL to fix it.",
    content: `
## What This Error Means

The Supabase error \`new row violates row-level security policy for table "posts"\` (Postgres error code \`42501\`) means Row Level Security blocked your write. RLS is enabled on the table, and no policy's \`WITH CHECK\` condition passed for the row you tried to insert or update.

The fix is almost always one of three things: add an INSERT policy, make sure the row's \`user_id\` matches \`auth.uid()\`, or make sure the request is actually authenticated. If you also read the row back with \`.select()\` or use \`upsert\`, you need SELECT and UPDATE policies too.

![PostgreSQL insert blocked by a Supabase row-level security STOP check](/images/blog/fix-new-row-violates-row-level-security-policy-supabase/hero.webp)

## Quick Diagnosis

Find the line that matches what you're doing:

| You're doing | Policies you need |
|---|---|
| \`insert()\` | INSERT |
| \`insert().select()\` | INSERT **and** SELECT |
| \`update()\` | UPDATE (and SELECT to find the row) |
| \`upsert()\` | INSERT, UPDATE **and** SELECT |
| Storage \`upload()\` | INSERT on \`storage.objects\` |
| Storage \`upload()\` with \`upsert: true\` | INSERT, SELECT and UPDATE on \`storage.objects\` |

If the matching policies exist, the problem is the values in the row or a missing session, covered below.

## The Most Common Causes

1. **RLS is on, but there's no INSERT policy.** RLS denies everything by default, so enabling it without policies blocks every write.
2. **The \`WITH CHECK\` condition fails.** A policy exists, but the row doesn't satisfy it, usually because \`user_id\` doesn't match \`auth.uid()\`.
3. **\`auth.uid()\` is null.** The request isn't authenticated, so any policy comparing to \`auth.uid()\` fails.
4. **You return the row without a SELECT policy.** \`insert().select()\` has to read the new row back. Without a SELECT policy, Postgres reports the same error even though your INSERT policy is fine.
5. **You use \`upsert\` with only an INSERT policy.** Upsert can turn into an UPDATE, so it needs UPDATE (and SELECT) policies as well.

## How to Fix It

### 1. Add an INSERT policy

Most tables holding per-user data need a policy like this:

\`\`\`sql
alter table posts enable row level security;

create policy "Users can insert their own posts"
on posts for insert
to authenticated
with check ((select auth.uid()) = user_id);
\`\`\`

The \`with check\` clause is what INSERT and UPDATE validate against. If it evaluates to false, you get the error. Wrapping \`auth.uid()\` in \`(select ...)\` is Supabase's recommended form: Postgres evaluates it once per query instead of once per row, which matters on large tables.

![Supabase SQL Editor with an INSERT policy checking auth.uid() against user_id, RLS policy active on the posts table](/images/blog/fix-new-row-violates-row-level-security-policy-supabase/2.webp)

### 2. Add SELECT and UPDATE policies if you read back or upsert

\`\`\`sql
create policy "Users can read their own posts"
on posts for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can update their own posts"
on posts for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
\`\`\`

The UPDATE policy uses both clauses: \`using\` decides which existing rows the user can change, and \`with check\` stops them from changing a row into one they don't own.

### 3. Set user_id correctly, or let the database do it

Because the policy checks \`auth.uid() = user_id\`, the row must contain the current user's id:

\`\`\`ts
const { data: { user } } = await supabase.auth.getUser();

await supabase.from('posts').insert({
  title: 'Hello',
  user_id: user.id, // must match auth.uid()
});
\`\`\`

A safer option is to set it in the database, so the client can't get it wrong:

\`\`\`sql
alter table posts
alter column user_id set default auth.uid();
\`\`\`

Then insert without \`user_id\` at all, and the default fills it in from the logged-in user's token.

![Client insert call with user_id set to user.id so it matches the RLS policy's auth.uid() check](/images/blog/fix-new-row-violates-row-level-security-policy-supabase/3.webp)

### 4. Confirm the request is authenticated

If \`auth.uid()\` is null, the request reached Supabase without a valid session and ran as the \`anon\` role. Common reasons:

- The user isn't logged in, or the session expired. See [fixing "JWT expired" in Supabase](/blog/fix-supabase-jwt-expired).
- In Next.js, a server component or server action created a client that can't read the auth cookies. Use the \`@supabase/ssr\` server client, as shown in our guide on [connecting Supabase to Next.js](/blog/connect-nextjs-react-with-supabase).
- The session disappears after a page refresh. See [Supabase session missing after refresh](/blog/fix-supabase-session-missing-after-refresh).

Note that your policy says \`to authenticated\`. Requests from logged-out visitors run as \`anon\` and will never match it, which is exactly what you want for private data.

![RLS policy check flow: an incoming insert request either fails as unauthenticated or passes when auth.uid() matches user_id](/images/blog/fix-new-row-violates-row-level-security-policy-supabase/4.webp)

### 5. Fix storage uploads

The same error appears when uploading files to Supabase Storage, because files are rows in the \`storage.objects\` table. A common setup lets each user upload into a folder named after their user id:

\`\`\`sql
create policy "Users can upload to their own folder"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
\`\`\`

Upload to a path like \`\${user.id}/avatar.png\`. If you pass \`upsert: true\` to replace an existing file, also add SELECT and UPDATE policies on \`storage.objects\` with the same conditions.

### 6. Test as a real user, not in the SQL editor

The Supabase SQL editor runs as the \`postgres\` role, which bypasses RLS. Your insert "works" there while real users still fail. You can simulate a logged-in user inside a transaction instead:

\`\`\`sql
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub": "PASTE-A-USER-UUID", "role": "authenticated"}';

insert into posts (title, user_id)
values ('test', 'PASTE-A-USER-UUID');

rollback;
\`\`\`

If this fails with the same error, the policy is the problem. If it passes, the problem is in your app: the session or the values you send.

## What About the Service Role Key?

The \`service_role\` (or new \`sb_secret_...\`) key bypasses RLS completely, so the error disappears if you use it. That's only acceptable in trusted server code such as cron jobs, webhooks and admin tasks. Never put it in the browser or in a \`NEXT_PUBLIC_\` variable. Using it to silence this error in client code gives every visitor full access to your database.

## How to Prevent It

- Add policies in the same migration where you enable RLS.
- Default \`user_id\` to \`auth.uid()\` at the database level.
- Write separate, explicit policies for SELECT, INSERT, UPDATE and DELETE.
- Check the **Advisors → Security** page in the Supabase dashboard for tables with RLS disabled or missing policies.
- Test as a real user before every release.

Apps generated with Lovable, Bolt or Replit often ship with RLS turned off or with policies that are too loose. Our free [App Checker](/tools/app-checker) looks for exposed keys and other common problems.

## Frequently Asked Questions

**Why does the insert work in the SQL editor but fail from my app?**
The SQL editor runs as the postgres role and bypasses RLS. Your app uses the anon or authenticated role, which RLS enforces, so a missing or failing policy blocks the write.

**Do I need a SELECT policy as well as an INSERT policy?**
If you return the inserted row with \`.select()\`, yes. Postgres has to read the new row back, and without a SELECT policy it raises the same error even when the INSERT policy passes.

**Why does upsert fail when insert works?**
An upsert may update an existing row, so Postgres checks INSERT, UPDATE and SELECT policies. Add UPDATE and SELECT policies for the same rows.

**What is the difference between USING and WITH CHECK?**
USING filters which existing rows a query can see or change. WITH CHECK validates the values of new or updated rows. INSERT uses WITH CHECK; UPDATE uses both.

**Why do I get this error when uploading to Supabase Storage?**
Storage files are rows in the storage.objects table, which has RLS enabled. Add an INSERT policy on storage.objects for your bucket, and SELECT and UPDATE policies if you upload with upsert.

**Can I disable RLS to fix this quickly?**
Only for local debugging. In production, a table with RLS disabled can be read and changed by anyone with your public API key.

## Need Supabase Set Up Properly?

RLS errors are usually a sign the data layer needs a careful review. At **Amex Technology**, we design Supabase schemas, policies and auth flows for [web apps](/services/web-development) and [SaaS products](/services/saas-development), and we fix broken ones within 24 hours through our [bug fix service](/fix). See our [portfolio](/portfolio) or [get in touch](/contact).
    `,
    category: "Engineering",
    tags: ["Supabase", "Row-Level Security", "Postgres", "Troubleshooting"],
    readTime: "9 min read",
    publishedAt: "2026-07-21",
    gradientFrom: "#ef4444",
    gradientTo: "#f97316",
    featured: false,
    image: "/images/blog/fix-new-row-violates-row-level-security-policy-supabase/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-10-18",
    keywords: ["new row violates row-level security policy", "new row violates row level security policy for table", "supabase storage new row violates row-level security policy", "supabase 42501", "Supabase RLS error", "Supabase row level security", "Supabase insert blocked", "Supabase WITH CHECK", "fix Supabase RLS"],
    metaTitle: "Fix: New Row Violates RLS Policy (Supabase)",
    metaDescription: "Getting \"new row violates row-level security policy\" (42501) in Supabase? See why RLS blocks your insert, upsert or storage upload, and copy the SQL fix.",
    faq: [
      {
        question: "Why does the insert work in the SQL editor but fail from my app?",
        answer: "The SQL editor runs as the postgres role and bypasses RLS. Your app uses the anon or authenticated role, which RLS enforces, so a missing or failing policy blocks the write.",
      },
      {
        question: "Do I need a SELECT policy as well as an INSERT policy?",
        answer: "If you return the inserted row with .select(), yes. Postgres has to read the new row back, and without a SELECT policy it raises the same error even when the INSERT policy passes.",
      },
      {
        question: "Why does upsert fail when insert works?",
        answer: "An upsert may update an existing row, so Postgres checks INSERT, UPDATE and SELECT policies. Add UPDATE and SELECT policies for the same rows.",
      },
      {
        question: "What is the difference between USING and WITH CHECK?",
        answer: "USING filters which existing rows a query can see or change. WITH CHECK validates the values of new or updated rows. INSERT uses WITH CHECK; UPDATE uses both.",
      },
      {
        question: "Why do I get this error when uploading to Supabase Storage?",
        answer: "Storage files are rows in the storage.objects table, which has RLS enabled. Add an INSERT policy on storage.objects for your bucket, and SELECT and UPDATE policies if you upload with upsert.",
      },
      {
        question: "Can I disable RLS to fix this quickly?",
        answer: "Only for local debugging. In production, a table with RLS disabled can be read and changed by anyone with your public API key.",
      },
    ],
  },
  {
    slug: "whatsapp-chatbot-for-business-india",
    title: "WhatsApp Chatbot for Business in India: What It Does, What It Costs and When to Build One",
    excerpt: "Learn how a WhatsApp chatbot works, how Meta's per-message pricing affects cost, and how to decide between the free Business app and the API.",
    category: "Business",
    tags: ["WhatsApp", "Chatbot", "Automation", "India"],
    readTime: "7 min read",
    publishedAt: "2026-12-18",
    gradientFrom: "#16A34A",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "WhatsApp Chatbot for Business in India: Cost and Setup",
    metaDescription: "How a WhatsApp chatbot works, how Meta's per-message pricing affects cost, and how to choose between the free Business app and the API in India.",
    keywords: ["whatsapp chatbot for business", "whatsapp business api india", "whatsapp chatbot cost", "whatsapp automation for small business"],
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    content: `
For many businesses in India, WhatsApp is where customers already are. They ask about prices, send photos, confirm bookings and complain. The question is not whether to use it. It is how to handle the volume without missing messages.

A chatbot can help, but it is not always the right first step. This guide explains how WhatsApp chatbots work, how Meta's pricing affects cost, how to choose between the free app and the API, and how to build something that helps customers instead of frustrating them.

## The short answer

If you receive a modest number of messages and one or two people answer them, the **free WhatsApp Business app** with labels and quick replies is probably enough.

If messages are frequent, repetitive or arrive outside working hours, or you need to connect WhatsApp to your CRM or booking system, you need the **WhatsApp Business Platform** (the API) and, usually, a chatbot on top of it.

## The Business app vs the Business Platform

WhatsApp explains the difference on its page comparing [WhatsApp and WhatsApp Business](https://business.whatsapp.com/whatsapp-vs-whatsapp-business). In practical terms:

| Question | Business app | Business Platform (API) |
|---|---|---|
| Cost to start | Free | Pay per message plus any provider fee |
| Who it suits | A small team answering manually | Businesses automating or integrating |
| Chatbots and automation | Basic auto-replies | Full chatbots and workflows |
| Connect to CRM or other systems | Limited | Yes |
| Several agents on one number | Limited | Yes, through software you connect |
| Sending outbound messages | Manual or broadcast within limits | Template messages sent through software |

Choose the lighter option until a real problem pushes you to the heavier one.

## What a WhatsApp chatbot can do well

A good chatbot handles the predictable part of your conversations.

- **Answer repeat questions:** opening hours, address, pricing guidance, service areas
- **Collect details:** name, requirement, preferred time
- **Book or reschedule:** appointment slots, site visits, callbacks
- **Give status updates:** order tracking, delivery times
- **Qualify enquiries:** ask a few questions, then pass serious ones to a person
- **Send reminders:** appointments and renewals, using approved templates

It should not pretend to be a person, guess answers it does not know or block customers from reaching your team. Always give a clear way to talk to someone.

Our guide on [AI assistants for Ahmedabad service businesses](/blog/ai-support-assistant-ahmedabad-service-business) covers how to combine automated answers with human handover.

## How Meta's pricing affects cost

Costs have changed recently, so check the source before you budget.

Meta's [pricing documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) says the Business Platform replaced conversation-based pricing with per-message pricing on 1 July 2025. Rates depend on the message category, such as marketing, utility, authentication and service, and on the recipient's country. Meta's documentation also describes changes to how service and utility messages are charged and revisions to rates for India, so use the current rate card rather than an old blog post.

What this means for planning:

- **Marketing messages usually cost more** than other categories. Promotional broadcasts add up quickly.
- **Utility messages** such as order confirmations and reminders use approved templates.
- **Service replies** within the customer service window have been treated differently from template messages, and Meta has announced changes. Check the current position.
- **Providers add their own fees.** Most businesses reach the API through a provider that charges a platform fee on top of Meta's per-message rates.

To estimate your own cost, count the messages you expect by category each month, multiply by the current rate, then add provider and development costs.

## Rules you must follow

WhatsApp expects businesses to follow its [Business Messaging Policy](https://business.whatsapp.com/policy). Two points matter most:

- **Get customer consent** before you message them, and keep a record of it.
- **Use approved templates** when you start a conversation outside the customer service window.

Breaking these rules risks having your number restricted. It also annoys customers who did not ask to hear from you.

## Planning a chatbot that helps

### Start with the top ten questions

Open your chat history and list the questions customers ask most. Write clear answers. These become your first flows.

### Keep each flow short

Customers will not complete a long questionnaire on a phone. Ask for the minimum, then hand over to a person.

### Make human handover easy

Offer a plain way to reach your team, such as typing "talk to someone." Make sure someone is notified and replies in reasonable time.

### Connect to the systems you use

A chatbot that collects a booking but does not add it to your calendar creates extra work. Connect enquiries to your CRM or sheet. Our guide on [connecting WhatsApp enquiries to a CRM](/blog/whatsapp-crm-integration-ahmedabad-india) shows how, and our post on [HubSpot lead follow-up](/blog/hubspot-lead-follow-up-website-forms) covers what to do next with each lead.

### Test with real customers

Run a small pilot with staff and a few friendly customers. Fix confusing wording before you advertise the number widely.

### Review the conversations

Read a sample of real chats each week for the first month. You will see questions the bot cannot answer and places where people give up.

**Hypothetical example.** A coaching institute in Ahmedabad receives dozens of WhatsApp messages each evening asking about batch timings, fees and demo classes. Staff answer the same four questions repeatedly and miss messages that arrive after closing time. The institute builds a bot that answers those four questions, collects a student's name and course of interest, and books a callback slot. Anything else goes to a staff member the next morning with the conversation attached. After the first month, the team reviews chats and adds two more answers the bot kept missing.

## Build or buy

You can use a ready-made chatbot platform or have a custom bot built.

- **A ready-made platform** is faster for standard flows and costs a monthly fee.
- **A custom build** suits unusual logic, deep integration with your systems or AI-driven answers based on your own documents.

For AI-powered answers, be careful. Give the system only information you are happy for customers to see, test it on tricky questions and keep a human in the loop for anything important. Our [AI services](/services/ai-services) page explains how we approach this.

## Mistakes to avoid

- **Automating before you know your questions.** Start with real chat history.
- **Hiding the human.** Customers get annoyed when they cannot reach a person.
- **Sending unsolicited promotions.** It breaks policy and trust.
- **Ignoring after-hours messages.** The bot should say when a person will reply.
- **Forgetting the data.** Know where conversations are stored and who can read them.

## Frequently asked questions

**What is the difference between the WhatsApp Business app and the API?**
The WhatsApp Business app is a free app for a small team to chat with customers manually, with basic tools such as labels and quick replies. The Business Platform, often called the API, is for connecting WhatsApp to your own systems, chatbots and multiple agents, and it is billed per message under Meta's pricing.

**How does WhatsApp charge for business messages?**
Meta moved the Business Platform from conversation-based pricing to per-message pricing in July 2025, with rates that vary by message category and country. Meta has also announced further changes to how service and utility messages are charged, so check its current rate card before you plan a budget.

**Do I need customer permission to message them?**
Yes. WhatsApp's business messaging policy expects businesses to have customers' consent before sending messages, and messages outside the customer service window generally need approved templates. Read the policy and keep a record of opt-ins.

**Can a chatbot replace my customer support team?**
It can handle repetitive questions such as opening hours, order status and booking requests, and hand over to a person for anything else. It works best as a first line that saves your team time, not as a full replacement.

**Is a WhatsApp chatbot worth it for a small business?**
It can be, when you receive many repeat enquiries and miss or delay replies. If you get a handful of messages a day, the free Business app with quick replies may be enough. Decide based on message volume and the cost of slow replies.

## Plan your WhatsApp automation with us

Tell us how many messages you get, what customers ask and which systems you use. We will suggest whether you need the free app, a ready-made platform or a custom build. See our [CRM and automation services](/services/crm-automation) or [contact our Ahmedabad team](/contact).
`,
    faq: [
      { question: "What is the difference between the WhatsApp Business app and the API?", answer: "The WhatsApp Business app is a free app for a small team to chat with customers manually, with basic tools such as labels and quick replies. The Business Platform, often called the API, is for connecting WhatsApp to your own systems, chatbots and multiple agents, and it is billed per message under Meta's pricing." },
      { question: "How does WhatsApp charge for business messages?", answer: "Meta moved the Business Platform from conversation-based pricing to per-message pricing in July 2025, with rates that vary by message category and country. Meta has also announced further changes to how service and utility messages are charged, so check its current rate card before you plan a budget." },
      { question: "Do I need customer permission to message them?", answer: "Yes. WhatsApp's business messaging policy expects businesses to have customers' consent before sending messages, and messages outside the customer service window generally need approved templates. Read the policy and keep a record of opt-ins." },
      { question: "Can a chatbot replace my customer support team?", answer: "It can handle repetitive questions such as opening hours, order status and booking requests, and hand over to a person for anything else. It works best as a first line that saves your team time, not as a full replacement." },
      { question: "Is a WhatsApp chatbot worth it for a small business?", answer: "It can be, when you receive many repeat enquiries and miss or delay replies. If you get a handful of messages a day, the free Business app with quick replies may be enough. Decide based on message volume and the cost of slow replies." },
    ],
  },
  {
    slug: "fix-cors-error-supabase-edge-functions",
    title: "How to Fix CORS Errors in Supabase Edge Functions (2026)",
    excerpt:
      "Getting a CORS error calling a Supabase Edge Function from the browser? Here's why it happens and the exact code to handle the preflight request and fix it.",
    content: `
## The Problem

If your browser console shows \`Access to fetch ... has been blocked by CORS policy\` when calling a Supabase Edge Function, the function isn't returning the right CORS headers. The function often runs fine — the browser just refuses to let your page read the response.

## Why It Happens

Before the real request, the browser sends a **preflight \`OPTIONS\` request** to any cross-origin function. If the function doesn't answer \`OPTIONS\` with the correct \`Access-Control-Allow-*\` headers, the browser blocks the actual call. Supabase Edge Functions do not add these headers for you.

![Browser client sending a preflight OPTIONS request and the server responding with Access-Control-Allow headers](/images/blog/fix-cors-error-supabase-edge-functions/2.webp)

## The Fix

### 1. Define CORS headers and handle the OPTIONS request

\`\`\`ts
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
};

Deno.serve(async (req) => {
  // Answer the preflight request first
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const data = { message: 'Hello from the edge' };
  return new Response(JSON.stringify(data), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
\`\`\`

![Deno.serve handler checking for an OPTIONS request and returning the corsHeaders](/images/blog/fix-cors-error-supabase-edge-functions/3.webp)

### 2. Add the headers to every response — including errors

A common mistake is returning error responses without CORS headers. Spread \`corsHeaders\` into every \`Response\` you return, success or failure, or errors will surface as confusing CORS failures.

### 3. Lock the origin down in production

\`'*'\` is fine while testing, but in production set \`Access-Control-Allow-Origin\` to your real domain, for example \`https://amextechnology.com\`, so only your site can call the function.

![corsHeaders locked down to a specific Access-Control-Allow-Origin domain for production](/images/blog/fix-cors-error-supabase-edge-functions/4.webp)

## Frequently Asked Questions

**Does my function still run if I see a CORS error?**
Usually yes. The function executes and may even succeed — the browser simply blocks your page from reading the response because the headers are missing.

**Why does it work in Postman or curl but not the browser?**
CORS is a browser-only security mechanism. Non-browser clients like curl and Postman ignore it entirely.

**Do I need CORS headers for same-origin calls?**
No. CORS only applies to cross-origin requests. If your frontend and function share an origin, you don't need it.

**Can I configure CORS in the Supabase dashboard instead of code?**
No. For Edge Functions you handle CORS in the function code itself, as shown above.

## Want Your Supabase Backend Done Right?

Edge Functions, auth, and APIs have sharp edges like this. **Amex Technology** builds production-grade Supabase backends that handle CORS, security, and errors properly from day one. See our [services](/services) or [get in touch](/contact).
    `,
    category: "Engineering",
    tags: ["Supabase", "Edge Functions", "CORS", "Troubleshooting"],
    readTime: "5 min read",
    publishedAt: "2026-07-21",
    gradientFrom: "#8b5cf6",
    gradientTo: "#6366f1",
    featured: false,
    image: "/images/blog/fix-cors-error-supabase-edge-functions/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-21",
    keywords: ["Supabase Edge Function CORS", "CORS error Supabase", "fix CORS Supabase", "Supabase Edge Function preflight", "Access-Control-Allow-Origin Supabase"],
    metaTitle: "Fix CORS Errors in Supabase Edge Functions",
    metaDescription: "Fix the CORS error when calling Supabase Edge Functions from the browser. Learn why the preflight fails and the exact code to add the right headers.",
    faq: [
      {
        question: "Does my Edge Function still run if I see a CORS error?",
        answer: "Usually yes. The function executes and may succeed, but the browser blocks your page from reading the response because the required CORS headers are missing.",
      },
      {
        question: "Why does it work in Postman or curl but not in the browser?",
        answer: "CORS is a browser-only security feature. Non-browser clients like curl and Postman don't enforce it, so the same request succeeds there.",
      },
      {
        question: "Do I need CORS headers for same-origin requests?",
        answer: "No. CORS only applies to cross-origin requests. If your frontend and Edge Function share the same origin, you don't need the headers.",
      },
      {
        question: "Can I set CORS in the Supabase dashboard?",
        answer: "No. For Edge Functions you must set the CORS headers in the function code and handle the OPTIONS preflight request yourself.",
      },
    ],
  },
  {
    slug: "fix-vercel-build-fails-supabase-env-variables",
    title: "Fix: Vercel Build Fails After Adding Supabase Env Variables",
    excerpt:
      "Your app builds locally but Vercel fails after adding Supabase? It's almost always environment variables. Here's how to fix it in a few minutes.",
    content: `
## What's Happening

Your app builds locally but the **Vercel build fails after you add Supabase**, often with \`supabaseUrl is required\` or \`Missing environment variable\`. The cause is almost always environment variables that exist on your machine but were never added to Vercel.

## Common Causes and Fixes

### 1. The env vars aren't set in Vercel

Your \`.env.local\` file is not deployed — it stays on your machine. Add the variables in **Vercel → Project → Settings → Environment Variables**:

- \`NEXT_PUBLIC_SUPABASE_URL\`
- \`NEXT_PUBLIC_SUPABASE_ANON_KEY\`

Set them for **Production, Preview, and Development**, then redeploy.

![.env.local with Supabase keys set locally next to an empty Vercel Environment Variables dashboard](/images/blog/fix-vercel-build-fails-supabase-env-variables/2.webp)

### 2. Missing NEXT_PUBLIC_ prefix

Any variable used in client-side code **must** start with \`NEXT_PUBLIC_\`. Without the prefix, the value is \`undefined\` in the browser bundle and the Supabase client throws during build or render.

### 3. You didn't redeploy

Vercel only picks up new environment variables on the **next** build. Adding them does not retro-apply to the current deployment — trigger a fresh redeploy after saving.

![Terminal running vercel --prod with a successful deployment confirmation](/images/blog/fix-vercel-build-fails-supabase-env-variables/3.webp)

### 4. The client is created at build time

If you initialize the Supabase client at the top level of a module, it can run during prerendering. Guard against missing values, or create the client lazily inside a function/component so it runs at request time.

### 5. Wrong environment scope

If you added the variable only to "Production" but the failing build is a Preview (pull-request) deploy, that build won't have it. Tick all three environments.

![Vercel Environment Variables settings still empty because the scope wasn't applied to every environment](/images/blog/fix-vercel-build-fails-supabase-env-variables/4.webp)

## How to Prevent It

- Keep a committed \`.env.example\` listing every required key (no real values).
- Match variable names exactly — they are case-sensitive.
- Store secrets like the service-role key **without** the \`NEXT_PUBLIC_\` prefix so they stay server-side.

If you're also wiring up the domain, our [GoDaddy-to-Vercel guide](/blog/connect-vercel-app-godaddy-domain) covers that next step.

## Frequently Asked Questions

**Why does it build locally but not on Vercel?**
Locally, Next.js reads \`.env.local\`. Vercel doesn't have that file — you must add the same variables in the Vercel dashboard and redeploy.

**What's the difference between NEXT_PUBLIC and server-only variables?**
\`NEXT_PUBLIC_\` variables are exposed to the browser. Keep secrets such as the Supabase service-role key without the prefix so they stay on the server only.

**Do I need to redeploy after changing an environment variable?**
Yes. Env var changes only take effect on the next build, so trigger a redeploy every time you add or change one.

**Where do I find my Supabase URL and keys?**
In the Supabase dashboard under Project Settings → API.

## Deploying Something Important?

We ship production apps on Next.js, Supabase, and Vercel every week. If you want your deploy pipeline set up cleanly — env management, previews, and all — **Amex Technology** can help. See our [services](/services) or [get in touch](/contact).
    `,
    category: "DevOps",
    tags: ["Vercel", "Supabase", "Next.js", "Environment Variables"],
    readTime: "6 min read",
    publishedAt: "2026-07-21",
    gradientFrom: "#22c55e",
    gradientTo: "#0ea5e9",
    featured: false,
    image: "/images/blog/fix-vercel-build-fails-supabase-env-variables/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-21",
    keywords: ["Vercel build fails Supabase", "supabaseUrl is required", "Vercel environment variables Supabase", "NEXT_PUBLIC_SUPABASE_URL undefined", "fix Vercel Supabase env"],
    metaTitle: "Fix: Vercel Build Fails on Supabase Env Vars",
    metaDescription: "Vercel build failing after adding Supabase? It's your environment variables. Fix NEXT_PUBLIC prefixes, scopes, and redeploys in a few minutes.",
    faq: [
      {
        question: "Why does my app build locally but fail on Vercel?",
        answer: "Locally Next.js reads your .env.local file. Vercel doesn't have it, so you must add the same variables in Vercel's dashboard and redeploy for the build to find them.",
      },
      {
        question: "What is the difference between NEXT_PUBLIC and server-only variables?",
        answer: "NEXT_PUBLIC_ variables are bundled into the browser. Keep secrets like the Supabase service-role key without the prefix so they remain server-side only.",
      },
      {
        question: "Do I have to redeploy after adding an environment variable?",
        answer: "Yes. Vercel only applies environment variables on the next build, so trigger a redeploy every time you add or change one.",
      },
      {
        question: "Where do I get my Supabase URL and anon key?",
        answer: "In the Supabase dashboard under Project Settings → API. Copy the Project URL and the anon public key.",
      },
    ],
  },
  {
    slug: "website-maintenance-checklist-ahmedabad",
    title: "What Should a Website Maintenance Plan Cover? A Checklist for Ahmedabad Businesses",
    excerpt: "Review uptime, enquiry forms, backups, access, and updates when choosing who will maintain your Ahmedabad business website.",
    image: "/images/blog/website-maintenance-checklist-ahmedabad/cover.webp",
    category: "Business",
    tags: ["Website Maintenance", "Hosting", "Ahmedabad"],
    readTime: "3 min read",
    publishedAt: "2026-12-03",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Website Maintenance Checklist for Ahmedabad Businesses",
    metaDescription: "Review uptime, enquiry forms, backups, access, and updates when choosing who will maintain your Ahmedabad business website.",
    keywords: ["website maintenance services Ahmedabad", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A website can load normally while its contact form sends enquiries to the wrong inbox. A scheduled update can also break a booking widget that staff rely on. A useful maintenance plan tells you who checks these things, how often they check, and what happens when something fails.

Start by listing the pages and workflows that matter during a normal business week. For many Ahmedabad businesses, that means service pages, mobile contact buttons, a Maps link, and a form or booking flow. Include the admin tasks your team performs, such as updating opening hours or replacing service photos.

## Define what gets checked and who owns it

| Area | A practical check |
|---|---|
| Uptime | Confirm a visitor can open the homepage and a key service page from outside the office. |
| Enquiries | Send a labelled test submission and check delivery to the right person. |
| Software updates | Review needed updates and test changes that can affect forms, checkout, or the editor. |
| Backups | Check when a backup ran, who can access it, and how to restore it. |
| Accounts | Verify who controls the domain, hosting, analytics, and website editor. |
| Performance | Compare a few important pages on mobile and investigate substantial regressions. |

Monitoring can help spot errors and slow requests between manual checks. Choose alerts someone can act on. If a service immediately notifies five people when a check fails, decide who responds and when the issue can be escalated. [Vercel monitoring documentation](https://vercel.com/changelog/create-custom-monitors-in-vercel-observability)

## Ask to see a recovery plan

A backup is one part of recovery. Ask what is included and where the data can be restored. A site can have a data backup while still needing the correct application code, uploads, and configuration to run again. Practise recovery in a separate environment where possible.

Decide how changes are approved. If an update breaks the live site, the maintainer should know who can approve a rollback and whether the last release also changed the database or content. Keep an internal note with the website’s important accounts and the people who own them.

## Match the checks to your website

A marketing site may need a reliable editor, working contact buttons, an intact sitemap, and a form that reaches the right inbox. A customer portal also needs signed-in tests. Verify that each sample customer sees their own records, that access can be removed, and that outgoing notifications point to the live application.

**Hypothetical example.** An Ahmedabad training business changes its upcoming class schedule every month. Its maintainer tests the booking link and form after each update, checks that email confirmations show the correct dates, and records the test in a shared log. The office can see which change was made and who verified it.

## Use a short monthly handover

Ask for a readable summary with the checks performed, problems found, fixes shipped, and proposed next steps. Include any unresolved dependency, such as an old account that needs a new owner. Note your agreed support hours and who to contact if a customer-facing issue arrives at another time.

If you own a website in Ahmedabad and want a clear maintenance plan, send Amex the URL and list the tasks that must work every week. We can help scope the checks and agree how to handle updates and incidents. [Amex website care plans](/services/devops-deployment) · [Contact our Ahmedabad office](/contact)
`,
  },
  {
    slug: "core-web-vitals-audit-business-website",
    title: "Core Web Vitals Audit: What to Fix First on a Slow Business Website",
    excerpt: "Find out whether slow loading, delayed interaction, or layout shifts are hurting your site, and make a plan to verify each fix.",
    image: "/images/blog/core-web-vitals-audit-business-website/cover.webp",
    category: "Marketing",
    tags: ["Core Web Vitals", "Performance", "SEO", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-03",
    gradientFrom: "#047857",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Core Web Vitals Audit for Business Websites",
    metaDescription: "Find out whether slow loading, delayed interaction, or layout shifts are hurting your site, and make a plan to verify each fix.",
    keywords: ["Core Web Vitals audit"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
If your homepage feels quick in the office and slow on a customer’s phone, test a few real journeys before changing the whole site. Choose the homepage, an important service page, and the page where customers enquire. A performance problem that slows down a reservation or quote request is a good place to start.

Core Web Vitals are Google’s measurements of loading, interaction responsiveness, and visual stability. They give you a common language for describing what visitors experience. [Google’s Web Vitals guide](https://web.dev/articles/vitals)

## Start with field data and a repeatable test

Run the pages through PageSpeed Insights and check mobile results. If field data is available, it reflects actual Chrome user experiences collected over time. Lab data comes from a controlled test and helps diagnose which resources slow a page down. A low-traffic page may have little individual field data, so use lab results and testing on a real phone to find practical issues. [PageSpeed Insights overview](https://developers.google.com/speed/docs/insights/v5/about)

Record the page, device type, date, and result. Repeat the same test after changes. If you only measure the homepage, issues on an enquiry or checkout page can go unnoticed.

## Match the fix to what is going wrong

| What the visitor notices | Metric | Where to look first |
|---|---|---|
| The main image or heading takes a long time to appear | LCP, or Largest Contentful Paint | Oversized hero images, delayed fonts or assets, slow server responses |
| The menu or form responds slowly to a tap | INP, or Interaction to Next Paint | Heavy scripts, third-party widgets, expensive work after a click |
| Text or buttons jump around as the page loads | CLS, or Cumulative Layout Shift | Images without reserved space, late banners, shifting fonts |

Avoid changing several unrelated parts at once. If a hero image appears late, check whether a properly sized image or a different loading strategy helps before removing content. If a form responds slowly, record which interaction delays and see whether a widget or validation step is doing too much work. [Google’s Web Vitals guide](https://web.dev/articles/vitals)

## Prioritise the pages that matter to the business

**Hypothetical example.** An Ahmedabad services website displays a large photo on its homepage and embeds a heavy booking widget on each service page. The photo makes the opening page slow. The booking widget also delays the tap that starts an enquiry. The team could test both changes and ship the booking improvement first if that is where customers repeatedly get stuck.

Include third-party scripts in the review. A chat widget, analytics tag, or embedded map can be valuable when it helps customers. Ask whether it needs to load immediately, whether it is needed on every page, and who reviews any impact after changes.

## Check the fix after it ships

Measure the same pages again on the same type of phone or in the same lab setup. Submit a test enquiry. Verify that key buttons still respond, important images still display, and visitors can complete the workflow. Compare field data over time once enough visits have accumulated.

If you want a first look at a site that feels slow, run the URL through the Amex Website Grader or send us a page and describe what you see. We work with website owners in Ahmedabad and across India. [Amex Website Grader](/tools/website-grader) · [Discuss a performance audit](/contact)
`,
  },
  {
    slug: "fix-lovable-white-screen-build-failed-after-publish",
    title: "Fix: Lovable White Screen or Build Failed After Publish",
    excerpt:
      "Published a Lovable app and got a blank white screen or build error? Here's how to find the real cause in 30 seconds and the most common fixes.",
    content: `
## The Symptom

You hit **Publish** in Lovable and the live site shows a **blank white screen** or a "build failed" message — even though the preview looked perfect. This almost always comes down to a build error, a missing environment variable, or a runtime JavaScript error that only appears in production.

## Diagnose It in 30 Seconds

Open the published site, then open your browser's **DevTools → Console** (right-click anywhere → Inspect → Console). The red error message there tells you which of the causes below you're hitting. Don't skip this step — it turns guessing into a two-minute fix.

![Browser DevTools console showing an Uncaught SyntaxError in a minified production script](/images/blog/fix-lovable-white-screen-build-failed-after-publish/2.webp)

## Common Causes and Fixes

### 1. Missing environment variables

The preview can use values that were never set for the published build. Add your keys — Supabase URL and key, API keys, and so on — in Lovable's project/environment settings, then republish.

![Preview environment variables all resolved next to a production build missing VITE_SUPABASE_URL](/images/blog/fix-lovable-white-screen-build-failed-after-publish/3.webp)

### 2. A case-sensitive import

Production servers are case-sensitive. \`import Button from './components/button'\` fails if the file is actually \`Button.tsx\`. Match the file name's case exactly.

![Case-sensitive import error highlighted next to a file explorer showing the actual Button.tsx filename](/images/blog/fix-lovable-white-screen-build-failed-after-publish/4.webp)

### 3. A runtime error on load

Calling something on \`undefined\` crashes the render and leaves a white screen. The console points to the exact line — add optional chaining or a guard, for example \`user?.name\` instead of \`user.name\`.

### 4. Using browser APIs too early

Referencing \`window\` or \`localStorage\` during the initial render can break the published build. Access them inside an effect or event handler instead.

### 5. A stale cache

If you already fixed the issue but still see white, hard-refresh with Cmd/Ctrl + Shift + R, or open the site in an incognito window.

## Still Stuck? Debug Locally

If Lovable's editor hides the real error, [export your code from Lovable](/blog/how-to-connect-github-with-lovable), run it locally with \`npm run dev\`, and your terminal and console will show the exact stack trace. Nine times out of ten, the fix is obvious once you can see the real error.

## Frequently Asked Questions

**Why does the preview work but the published site doesn't?**
Preview and production are built differently — production applies optimizations, is case-sensitive, and needs its own environment variables. A value that exists in preview may be missing in production.

**Where do I actually see the error?**
Open the published URL, then your browser's DevTools Console. The red error message names the file and line causing the white screen.

**Could a custom domain be the cause?**
If the site only breaks on your domain, it's likely DNS or HTTPS, not the code. See our guide on [connecting a custom domain to Lovable](/blog/how-to-connect-custom-domain-with-lovable).

**Will I lose my work if I republish?**
No. Republishing redeploys the same project. Your code and data are not affected.

## Outgrowing Lovable?

A white screen after publish is often the moment a no-code project needs real engineering. **Amex Technology** takes Lovable apps to stable, production-ready code — from debugging to full rebuilds. Explore our [services](/services) or [get in touch](/contact).
    `,
    category: "Tutorial",
    tags: ["Lovable", "Troubleshooting", "Deployment", "Debugging"],
    readTime: "5 min read",
    publishedAt: "2026-07-21",
    gradientFrom: "#9C7208",
    gradientTo: "#8b5cf6",
    featured: false,
    image: "/images/blog/fix-lovable-white-screen-build-failed-after-publish/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-21",
    keywords: ["Lovable white screen", "Lovable build failed", "Lovable blank page after publish", "Lovable published site not working", "fix Lovable publish error"],
    metaTitle: "Fix: Lovable White Screen After Publish",
    metaDescription: "Lovable app showing a white screen or build failed after publish? Find the real cause in the console and fix the most common issues in minutes.",
    faq: [
      {
        question: "Why does the Lovable preview work but the published site is blank?",
        answer: "Preview and production build differently. Production is case-sensitive, applies optimizations, and needs its own environment variables, so a value present in preview may be missing when published.",
      },
      {
        question: "Where do I see the actual error causing the white screen?",
        answer: "Open the published URL and your browser's DevTools Console. The red error message names the exact file and line responsible for the blank screen.",
      },
      {
        question: "Could my custom domain be causing the white screen?",
        answer: "If the site only fails on your domain but works on the .lovable.app URL, the issue is usually DNS or HTTPS, not your code.",
      },
      {
        question: "Will I lose my work if I republish?",
        answer: "No. Republishing simply redeploys the same project. Your code and data are not affected.",
      },
    ],
  },
  {
    slug: "bolt-new-review",
    title: "Bolt.new Review 2026: Can It Really Ship Production-Ready Apps?",
    excerpt:
      "An honest, developer-led Bolt.new review — how StackBlitz's AI app builder works, its pricing and token model, what it nails, and where you still need a real developer.",
    content: `
## What Is Bolt.new?

Bolt.new is an AI app builder from StackBlitz that turns a plain-English prompt into a working web app right in your browser. You describe what you want, and Bolt writes the code and shows a live preview in seconds — no local setup, no servers.

Under the hood it runs on StackBlitz's WebContainer technology: a full Node.js environment that executes entirely in the browser. The result is real, standard code you can read, edit, export, and own — not a locked-in no-code black box.

## How Bolt.new Works

The workflow is refreshingly simple:

1. Write a prompt — for example, *"Build a booking dashboard for a dental clinic with a calendar and patient list."*
2. Bolt scaffolds the project and streams a live preview as it builds.
3. Refine it in chat ("add dark mode", "make the sidebar collapsible") and Bolt edits the code in place.
4. Open the file tree, edit directly, connect a backend, and deploy.

A basic React dashboard with routing and placeholder data renders in about 30–60 seconds. A more complex multi-page app with forms usually appears in 2–5 minutes.

![Bolt.new flowchart: a prompt goes in, the AI processes it and generates code, then shows an instant live preview](/images/blog/bolt-new-review/2.webp)

## What's New in Bolt.new for 2026

Bolt has shipped fast over the past year. The biggest additions:

- **Bolt Cloud** — built-in backend and hosting: Bolt Database, user sign-in (email and Google), file storage and server functions, with free hosting on a bolt.host address. Custom domains need a paid plan.
- **Figma import** — turn a Figma design into working code (Bolt uses Anima for the conversion).
- **Expo integration** — build iOS and Android apps from a prompt and publish them through TestFlight and Google Play.
- **Broad framework support** — React, Vue, Svelte, Angular, Next.js, Astro and more, not just one stack.

The hosted Bolt.new product is not open source. StackBlitz did publish an early version of Bolt on GitHub under the MIT license, and the community fork **bolt.diy** lets you run a similar workspace yourself with your own AI model keys, but it is a separate project with its own limits.

## Bolt.new Pricing and the Token Model

Bolt runs on tokens. Every generation and edit spends them, so heavy iteration burns your allowance faster than you'd expect. This is the part most new users misjudge.

The tiers as of December 2026 (check [Bolt's pricing page](https://bolt.new/pricing) for current numbers):

- **Free** — $0, 1M tokens a month with a 300K daily cap, and Bolt branding on hosted sites. Fine for trying it and small experiments.
- **Pro** — $25/month, starting at 10M tokens a month with no daily cap. Unused tokens stay in your balance for up to two months. The realistic tier for regular building.
- **Teams** — $30 per member per month, with centralized billing and admin controls.
- **Enterprise** — custom pricing.

The honest takeaway: the price looks low, but vague prompts that force constant regeneration are what quietly run up your bill. Write specific prompts and you'll stretch tokens much further.

![Token usage gauge nearing its limit, illustrating how quickly heavy iteration burns through Bolt.new's token allowance](/images/blog/bolt-new-review/3.webp)

## What Bolt.new Does Really Well

- **Speed to a working prototype.** Nothing gets you to a clickable demo faster.
- **MVPs and internal tools.** Dashboards, admin panels, landing pages, and simple CRUD apps are squarely in its wheelhouse.
- **Real, exportable code.** Because it writes standard code, you're never trapped — much like how you can [export a project out of Lovable](/blog/how-to-connect-github-with-lovable) and keep building elsewhere.
- **Design-to-code starts.** Figma import meaningfully shortens the first mile of a build.

## Where Bolt.new Falls Short

This is where real client work informs the review. The demo ends; the product begins.

- **Production hardening.** Security, input validation, proper auth, and edge cases are where generated code gets thin. A charming prototype is not the same as an app that safely holds customer data.
- **Complex business logic.** Payments, permissions, and multi-step workflows quickly exceed what prompt-driven generation handles cleanly.
- **Scale and performance.** Generated code is rarely optimized for load. Database design, indexing, and caching need deliberate engineering.
- **Maintainability.** As a project grows, AI-generated code drifts. Without a clear architecture, iteration slows to a crawl.

None of this makes Bolt bad. It makes it a starting point, not a finish line.

![Side-by-side comparison: Bolt.new is strong for MVPs and rapid prototyping but weak for highly complex, scalable enterprise apps](/images/blog/bolt-new-review/4.webp)

## Bolt.new vs Lovable vs v0 vs Windsurf

The vibe-coding space is crowded in 2026. The short version:

- **Bolt.new** — best for full-stack prototypes across many frameworks, with real code you own.
- **Lovable** — polished and beginner-friendly for building complete apps from chat. (See our guides on [connecting Lovable to GitHub](/blog/how-to-connect-github-with-lovable) and [adding a custom domain to Lovable](/blog/how-to-connect-custom-domain-with-lovable).)
- **v0 by Vercel** — strongest for clean, production-leaning React UI components.
- **Windsurf** — an agentic AI IDE for developers who want AI inside their existing workflow.

For non-developers who want a working full-stack app fast, Bolt and Lovable lead. For developers, v0 and Windsurf slot into an existing stack.

## Is Bolt.new Worth It? Our Verdict

Yes — for the right job. For prototypes, MVPs, and internal tools, Bolt.new is one of the most useful tools available in 2026, and we happily use it to move fast.

But the last 20% of a project — security, scale, integrations, maintainability — is 80% of the value, and that's exactly where AI builders hand off to real engineering. Use Bolt to move fast, then bring in a developer to ship something solid.

## Frequently Asked Questions

**Is Bolt.new free?**
Yes. Bolt's free tier includes 1M tokens a month (with a 300K daily cap), enough to build and test small projects. Regular use fits the Pro plan at $25/month.

**Is Bolt.new good for production apps?**
It's excellent for prototypes and MVPs. For a real production app with sensitive data, payments, or complex logic, have an experienced developer harden and extend the generated code before launch.

**Can Bolt.new build full-stack apps with a database?**
Yes. With Bolt Cloud you get a built-in database (Bolt Database), sign-in, file storage, server functions and hosting, so you can build and deploy full-stack apps in one place.

**Bolt.new vs Lovable — which is better?**
Both are strong. Bolt supports more frameworks and gives you more direct control over real code; Lovable is more opinionated and beginner-friendly. Choose based on how much control versus hand-holding you want.

**Do I own the code Bolt.new generates?**
Yes. Bolt produces standard code you can edit, download or push to GitHub, so you're not locked in. The hosted platform itself is not open source.

## From Prototype to Production With Amex Technology

Built something promising in Bolt.new and hit a wall? That's exactly what we do. At **Amex Technology**, we take AI-generated prototypes and turn them into secure, scalable, production-ready web and mobile apps — clean architecture, real integrations, and code you can grow on.

Explore our [software development services](/services), see our [Portfolio](/portfolio), or [get in touch](/contact) to talk through your project.
    `,
    category: "Engineering",
    tags: ["Bolt.new", "AI App Builder", "Vibe Coding", "StackBlitz"],
    readTime: "9 min read",
    publishedAt: "2026-07-21",
    gradientFrom: "#f59e0b",
    gradientTo: "#f97316",
    featured: false,
    image: "/images/blog/bolt-new-review/hero.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-12-03",
    keywords: ["Bolt.new", "Bolt.new review", "Bolt.new pricing", "is Bolt.new good", "Bolt.new vs Lovable", "vibe coding", "AI app builder"],
    metaTitle: "Bolt.new Review 2026: Is It Ready for Real Apps?",
    metaDescription: "An honest Bolt.new review for 2026 — how StackBlitz's AI app builder works, pricing and tokens, what it nails, and where you still need a developer.",
    faq: [
      {
        question: "Is Bolt.new free?",
        answer: "Yes. Bolt's free tier includes 1M tokens a month (with a 300K daily cap), enough to build and test small projects. Regular use fits the Pro plan at $25/month.",
      },
      {
        question: "Is Bolt.new good for production apps?",
        answer: "It's excellent for prototypes and MVPs. For a real production app with sensitive data, payments, or complex logic, have an experienced developer harden and extend the generated code before launch.",
      },
      {
        question: "Can Bolt.new build full-stack apps with a database?",
        answer: "Yes. With Bolt Cloud you get a built-in database (Bolt Database), sign-in, file storage, server functions and hosting, so you can build and deploy full-stack apps in one place.",
      },
      {
        question: "Bolt.new vs Lovable — which is better?",
        answer: "Both are strong. Bolt supports more frameworks and gives you more direct control over real code, while Lovable is more opinionated and beginner-friendly. Choose based on how much control versus hand-holding you want.",
      },
      {
        question: "Do I own the code Bolt.new generates?",
        answer: "Yes. Bolt produces standard code you can edit, download or push to GitHub, so you're not locked in. The hosted platform itself is not open source.",
      },
    ],
  },
  {
    slug: "how-to-download-zip-file-from-replit",
    title: "How to Download a ZIP File From Replit (3 Methods, 2026 Guide)",
    excerpt:
      "Three ways to download your Replit project as a ZIP file: the file tree menu, a one-line Shell command, and GitHub. Plus what's inside the ZIP and how to run it locally.",
    content: `
## Why You'd Want to Export From Replit

Replit is one of the most popular browser-based IDEs available today. It lets you spin up a project in seconds, collaborate with teammates in real time, and deploy without touching a terminal. But at some point, most developers need to get their code out.

Maybe you're moving a project to a dedicated VPS. Maybe you want to work offline on a long flight. Maybe you need to run the project inside a company environment that doesn't allow external cloud IDEs. Or maybe you just want a local backup.

Whatever the reason, exporting from Replit is straightforward — once you know where to look. This guide covers three methods: the built-in **Download as zip** option, a one-line Shell command for when that fails, and pushing to GitHub. It also covers what's actually inside the exported files and how to get everything running locally.

## Method 1: Download ZIP via the UI

This is the fastest route. Replit has a built-in export option hidden inside the three-dot menu.

### Step 1: Open Your Project

Log into Replit and open the project you want to export (older Replit pages call projects "Repls"). Make sure you're in the editor, with the file tree visible.

### Step 2: Open the File Tree Menu

At the top of the file tree, click the **three-dot menu** (⋮). This opens the file tree's options.

### Step 3: Select "Download as zip"

From the dropdown, click **Download as zip**. Replit will package your entire project directory into a \`.zip\` archive and your browser will begin downloading it immediately.

The file is named after your project (e.g., \`my-project.zip\`). Small projects download in a few seconds; large ones with many assets can take a minute or fail, in which case use Method 2 or 3.

![Replit three-dot menu showing the 'Download as ZIP' export option](/images/blog/how-to-download-zip-file-from-replit/2.webp)


If the option is missing, check:
- You're logged in and have edit access to the project
- You're in the editor with the file tree open, not the project's cover page


![Replit IDE with project files open — ready for ZIP export or GitHub push](/images/blog/how-to-download-zip-file-from-replit/3.webp)

## Method 2: Zip the Project From the Shell

If **Download as zip** is missing or the download fails, Replit's own help docs suggest zipping the project yourself. Open the **Shell** tab and run:

\`\`\`bash
zip -r project.zip . -x "node_modules/*" ".git/*"
\`\`\`

The \`-x\` part skips \`node_modules\` and Git data, which keeps the file small (you can reinstall packages locally). A \`project.zip\` file then appears in the file tree: click its three-dot menu and choose **Download**. Delete it from the project afterwards so it isn't saved with your code.

## Method 3: Push to GitHub, Then Clone Locally

If your project is large, has many binary assets, or you want a proper version-controlled workflow going forward, pushing to GitHub and cloning is the better long-term approach.

### Step 1: Connect Your Project to GitHub

Inside the editor, open **Tools** and choose **Git**. If the project isn't a Git repository yet, click **Initialize Git Repository**. Then connect your GitHub account when Replit asks and grant the permissions.

### Step 2: Create a Repository and Push

Once connected, you'll see options to initialize a Git repository and push to GitHub. Click **Connect to GitHub**, give your repository a name, choose public or private, and click **Create repository**. Replit will push all your files to a new GitHub repo under your account.

You can verify this by visiting \`github.com/your-username\` — the new repository should appear immediately.

### Step 3: Clone the Repository Locally

Open your terminal and run:

\`\`\`bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
\`\`\`

This gives you a full local copy with complete Git history — far more useful than a ZIP for ongoing development.

## What's Included in the ZIP

When you download the ZIP from Replit's UI, the archive contains the files in your project at the time of export:

- All source files (\`.js\`, \`.ts\`, \`.py\`, \`.html\`, \`.css\`, etc.)
- Configuration files (\`package.json\`, \`.replit\`, \`replit.nix\`, \`.env.example\` if present)
- Any uploaded assets or static files in your project directory

**What is NOT included:**

- Your **Secrets** — Replit stores them separately from your files (under **Tools → Secrets**), so they are never in the ZIP
- Your database contents, if the project uses Replit's built-in database — export that data separately

If the project has a \`node_modules/\` folder, it may end up in the ZIP and make it large. You don't need it: \`npm install\` recreates it from \`package.json\`. Method 2 above skips it automatically.

The \`.replit\` and \`replit.nix\` files in the ZIP are Replit-specific configuration files that tell Replit how to run your project. You don't need them locally, but they don't cause any harm either.

## Running Your Project Locally After Downloading

### Step 1: Extract the ZIP

![Extracting a Replit ZIP archive — project files unzipped and opened in VS Code locally](/images/blog/how-to-download-zip-file-from-replit/4.webp)

On Mac or Windows, double-click the \`.zip\` file to extract it. On Linux or in a terminal:

\`\`\`bash
unzip my-project.zip -d my-project
cd my-project
\`\`\`

### Step 2: Install Dependencies

If your project uses Node.js, run:

\`\`\`bash
npm install
\`\`\`

Or if the project uses Yarn or pnpm:

\`\`\`bash
yarn install
# or
pnpm install
\`\`\`

This recreates the \`node_modules/\` directory from \`package.json\`. For Python projects, use \`pip install -r requirements.txt\`.

### Step 3: Set Up Environment Variables

Your \`.env\` file was not included in the ZIP. You'll need to recreate it. If you're the project owner, you can find your secrets in Replit under **Tools → Secrets**. Create a \`.env\` file in your project root:

\`\`\`bash
touch .env
\`\`\`

Then add each variable in \`KEY=VALUE\` format:

\`\`\`
DATABASE_URL=your_database_url_here
API_KEY=your_api_key_here
\`\`\`

Never commit this file to version control. Add \`.env\` to your \`.gitignore\` if it isn't already there.

### Step 4: Start the Development Server

For a Next.js project:

\`\`\`bash
npm run dev
\`\`\`

For a plain Node.js/Express app:

\`\`\`bash
node index.js
\`\`\`

For a Python Flask app:

\`\`\`bash
python main.py
\`\`\`

Open your browser to \`http://localhost:3000\` (or whichever port your project uses) and verify everything is working.

## Common Errors and Fixes

### Mac Extracts ZIP as .zip.cpgz Instead of a Folder

This happens when Archive Utility on macOS encounters a ZIP it can't parse, and it re-archives the file instead of extracting it. The result is a \`.zip.cpgz\` file that loops endlessly.

**Fix:** Use a different extraction tool. The easiest option is The Unarchiver (free on the Mac App Store). Alternatively, use the terminal:

\`\`\`bash
unzip ~/Downloads/my-project.zip -d ~/Downloads/my-project
\`\`\`

This bypasses Archive Utility entirely and extracts cleanly.

### Download Times Out or Fails on Large Projects

Replit's ZIP export has a size limit and can time out for very large projects (especially those with large binary files or many assets).

**Fix:** Use Method 2 (Shell zip without \`node_modules\`) or Method 3 (GitHub push and clone) instead. Git is much better at handling large repositories incrementally. Alternatively, delete unnecessary files in Replit before exporting — check for large assets or test data you don't need locally.

### \`npm install\` Fails With Node Version Errors

Replit may have been running a different version of Node.js than what you have locally.

**Fix:** Check the Node version Replit used by looking at your \`.replit\` or \`replit.nix\` file. Then switch your local Node version to match using \`nvm\`:

\`\`\`bash
nvm install 20
nvm use 20
npm install
\`\`\`

### Missing Environment Variables Cause Runtime Errors

If the app crashes with errors like \`Cannot read properties of undefined\` or \`Missing required environment variable\`, your \`.env\` file is incomplete.

**Fix:** Cross-reference your Replit Secrets panel with your local \`.env\` file and make sure every key is accounted for.

## Frequently Asked Questions

**Can I download a project I don't own?**
Only if you can open it in the editor. If you can't, ask the owner to export it and share the ZIP, or to give you access to the project's GitHub repository.

**Does the ZIP include my Git history?**
No. The ZIP is a snapshot of the current file state, not a Git repository. If you want Git history, use Method 3 (push to GitHub and clone).

**Will the downloaded project work exactly the same as on Replit?**
Mostly, but not always. Replit may have configured specific environment variables, custom Nix packages, or system-level dependencies that aren't part of the ZIP. Check the \`.replit\` and \`replit.nix\` files to understand what the Replit environment was providing.

**How do I keep the local copy in sync with Replit going forward?**
Use GitHub as the source of truth. Push from Replit to GitHub, then pull from GitHub to your local machine. This gives you a proper workflow instead of downloading ZIPs repeatedly.

**What happens to my Replit Deployments when I move locally?**
Nothing — they keep running. Exporting a ZIP doesn't affect your live Replit Deployments. You'd need to manually take them down from the Replit dashboard if you want to shut them off.

## Take Your Projects Further With Amex Technology

Exporting from Replit is just the first step. Once you have your project running locally, you can integrate it into a professional development workflow — with proper CI/CD pipelines, staging environments, and production deployments that scale.

At **Amex Technology**, we work with developers and businesses to take projects from prototype to production. Whether you're migrating an existing Replit project or starting fresh, our team can help you architect a setup that grows with you.

Explore our [web development services](/services/web-development), browse our [Portfolio](/portfolio), or reach out via the [Contact](/contact) page.
    `,
    category: "Tutorial",
    tags: ["Replit", "Developer Tools", "Workflow"],
    readTime: "6 min read",
    publishedAt: "2026-07-12",
    gradientFrom: "#f97316",
    gradientTo: "#9C7208",
    featured: false,
    image: "/images/blog/how-to-download-zip-file-from-replit/1.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-12-03",
    keywords: ["Replit", "Developer Tools", "Workflow", "download ZIP from Replit", "export Replit project"],
    metaTitle: "How to Download a ZIP From Replit (3 Methods, 2026)",
    metaDescription: "Download your Replit project as a ZIP: the file tree menu, a Shell zip command, or GitHub. What's inside the ZIP and how to fix common errors.",
    faq: [
      {
        question: "Can I download a project I don't own?",
        answer: "Only if you can open it in the editor. If you can't, ask the owner to export it and share the ZIP, or to give you access to the project's GitHub repository.",
      },
      {
        question: "Does the ZIP include my Git history?",
        answer: "No. The ZIP is a snapshot of the current file state, not a Git repository. If you want Git history, use Method 3 (push to GitHub and clone).",
      },
      {
        question: "Will the downloaded project work exactly the same as on Replit?",
        answer: "Mostly, but not always. Replit may have configured specific environment variables, custom Nix packages, or system-level dependencies that aren't part of the ZIP. Check the .replit and replit.nix files to understand what the Replit environment was providing.",
      },
      {
        question: "How do I keep the local copy in sync with Replit going forward?",
        answer: "Use GitHub as the source of truth. Push from Replit to GitHub, then pull from GitHub to your local machine. This gives you a proper workflow instead of downloading ZIPs repeatedly.",
      },
      {
        question: "What happens to my Replit Deployments when I move locally?",
        answer: "Nothing — they keep running. Exporting a ZIP doesn't affect your live Replit Deployments. You'd need to manually take them down from the Replit dashboard if you want to shut them off.",
      },
    ],
  },
  {
    slug: "ai-support-assistant-ahmedabad-service-business",
    title: "AI Assistants for Ahmedabad Service Businesses: Handle Enquiries, Bookings, and Support",
    excerpt: "Plan an AI assistant around approved answers, booking handoffs, bilingual support, and a clear path to a person.",
    image: "/images/blog/ai-support-assistant-ahmedabad-service-business/cover.webp",
    category: "Business",
    tags: ["AI Automation", "Customer Support", "Ahmedabad", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-04",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "AI Support Assistants for Ahmedabad Service Businesses",
    metaDescription: "Plan an AI assistant around approved answers, booking handoffs, bilingual support, and a clear path to a person.",
    keywords: ["AI chatbot development Ahmedabad", "AI automation services", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A service business can spend a surprising amount of time answering the same questions about hours, availability, and bookings. An assistant can help if it has reliable information and staff can take over at the right moment. Start by picking a narrow job, such as answering basic questions and collecting information for a booking request.

List the questions your Ahmedabad or India-wide team receives every week. Mark the ones people answer consistently and the ones that require judgment. The first group is the best starting point.

## Build an approved set of answers

Gather your current service descriptions, opening hours, service area, and answers staff already use. Give someone ownership of those details. If your availability or policy changes, that person needs a clear way to update what the assistant knows.

Decide which answers can be given in English, Hindi, or Gujarati, according to what your customers and team need. Have a speaker of each supported language review how the assistant handles dates, numbers, and business names. Test a message that mixes languages the way a real customer might.

## Handle booking requests with clear boundaries

**Hypothetical example.** An Ahmedabad training centre wants help answering questions about course dates. The assistant can show published dates and collect a preferred session. When a visitor needs an exception or a firm confirmation, the assistant passes the request to the office with a short summary.

If you give the assistant access to a calendar, choose whether it can read availability, request a booking, or confirm it. Test what happens when someone else takes the last slot between lookup and confirmation. Give the customer a clear next step if the appointment is pending.

## Give staff a way to take over

Route complaints, unusual requests, payment disputes, and sensitive questions to a person. Make it easy for a customer to ask for help. Define who receives the handoff, which details go with it, and how the customer can tell when someone will reply. If you use WhatsApp, check Meta’s messaging rules and the handoff options that apply to your setup. [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy) · [Meta Business Agent documentation](https://developers.facebook.com/documentation/meta-business-agent/changelog)

Avoid collecting information the assistant does not need. Let staff handle sensitive details in the appropriate system. Review access to conversation history and document who can edit the sources it reads.

## Measure a small trial

- Test common questions, unclear wording, and at least one question the assistant should hand off.
- Check that the answer matches a current source and that staff can see where a conversation went.
- Track how often people reach a person successfully and which questions still take time to answer.
- Update the source material before expanding to more tasks or channels.

If your team wants help with repeated questions or booking requests, send Amex three examples with personal details removed. We can help plan an assistant and decide which steps should stay with your staff. [Amex AI services](/services/ai-services) · [Discuss an AI assistant](/contact)
`,
  },
  {
    slug: "claude-mcp-skills-tasks-sales-workflow",
    title: "Claude MCP Skills and Tasks: A Practical Example for Sales Teams",
    excerpt: "See how Claude’s MCP capabilities could support enquiry triage and reply drafting with limited access and human approval.",
    image: "/images/blog/claude-mcp-skills-tasks-sales-workflow/cover.webp",
    category: "Engineering",
    tags: ["Claude", "MCP", "AI Automation", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-04",
    gradientFrom: "#4F46E5",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Claude MCP Skills and Tasks for a Sales Workflow",
    metaDescription: "See how Claude’s MCP capabilities could support enquiry triage and reply drafting with limited access and human approval.",
    keywords: ["Claude MCP skills", "AI automation services"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    content: `
A new enquiry arrives with a short question and an attachment. A salesperson checks the CRM for context, finds the right service information, and drafts a reply. An assistant could help with the lookup and the draft while leaving the final response in the salesperson’s hands. That workflow is a useful way to understand Anthropic’s November 24 release for the Model Context Protocol, or MCP. [Anthropic’s announcement](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)

MCP is a standard through which an AI client can connect to a server that makes certain information or actions available. With the announced updates, supported servers can supply skills and handle richer tasks. Availability depends on the server and client your team uses. Verify which capabilities are supported before planning around them.

## Start with one enquiry and an approved set of sources

**Hypothetical example.** A service business in Ahmedabad gets a web enquiry from someone asking whether it supports appointments in another city. The assistant checks the enquiry, reads the allowed CRM contact fields, and looks up the published service area. It drafts a short reply and points the salesperson to the information used.

An internal skill can describe what a draft should contain and when to flag a question for staff. A task can represent a delegated piece of work when the connected server supports it. The team should be able to tell what is in progress, what completed, and what still needs a person’s decision. [Anthropic’s MCP update](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)

## Keep the first integration narrow

- **Inputs:** The new enquiry and only the CRM fields needed for the lookup.
- **Approved information:** Service descriptions, locations, and response guidelines someone on the team maintains.
- **Output:** A draft and its supporting context for a salesperson to review.
- **Human decision:** Confirm the details, edit the message, and send it through the usual channel.

Use a read-only connection where your first workflow only needs to find information. If it needs to create a task or add a note, specify which records it can change and what staff should verify first. Keep unrelated sources and customer documents outside the first integration.

## Test what happens when the input is incomplete

Create a small set of sample enquiries. Include a returning contact, a duplicate, a question about a service outside your coverage, and an attachment the assistant cannot use. Test how the workflow behaves when the CRM is temporarily unavailable. Have the assistant show what it found and route uncertain cases to staff.

## Choose what to check in the first week

Ask the salesperson to mark every draft ready to send, needs correction, or needs escalation. Review the reasons at the end of the week. A wrong service area suggests a source or retrieval problem. A good draft that takes too long to review suggests the output needs a shorter summary or a direct link to the record.

Track how often the draft needs correction and whether the lookup saves staff time. A workflow can be successful when it produces accurate drafts and hands tricky cases to the right person promptly.

If your team wants to connect an AI assistant to its CRM or enquiry process, share one workflow and the systems it touches. Amex can help design the integration and review steps with your Ahmedabad team or remotely across India. [Amex AI services](/services/ai-services) · [Discuss your workflow](/contact)
`,
  },
  {
    slug: "connect-vercel-app-godaddy-domain",
    title: "How to Connect a GoDaddy Domain to Vercel (2026 Step-by-Step Guide)",
    excerpt:
      "Step-by-step guide to pointing your GoDaddy domain to a Vercel deployment — including DNS records, SSL, and fixing propagation issues.",
    content: `
## Prerequisites

Before you start, make sure you have the following in place:

- A **Vercel account** with your project already deployed (you should have a live \`.vercel.app\` URL)
- A **GoDaddy account** that owns the domain you want to connect
- Access to your GoDaddy **DNS Manager** (not just the domain dashboard — the DNS manager is where you'll make the actual record changes)
- About 5–10 minutes for the setup, plus up to 48 hours for DNS propagation (though in practice it usually takes under 30 minutes)

You do not need to transfer your domain away from GoDaddy. Vercel works perfectly with domains registered at any registrar — you just point the DNS records at Vercel's infrastructure.

## Step 1: Add Your Domain in the Vercel Dashboard

### Navigate to Project Settings

Log into [vercel.com](https://vercel.com) and open the project you want to connect to your custom domain. Click on the **Settings** tab in the top navigation bar, then select **Domains** from the left sidebar.

### Add the Domain

Click **Add Domain** and type in your domain name. Enter just the root domain — for example, \`yourdomain.com\` — without any \`http://\` or \`www\` prefix.

Vercel will then ask you how you want to handle the \`www\` subdomain:

- **Redirect \`www\` to root** — \`www.yourdomain.com\` redirects to \`yourdomain.com\` (most common choice)
- **Redirect root to \`www\`** — \`yourdomain.com\` redirects to \`www.yourdomain.com\`
- **No redirect** — both work independently

For most projects, choosing **"Redirect www to root"** is the cleanest setup. Users who type \`www\` will land on the canonical version of your site.

After selecting your preference, click **Add**. Vercel will now show you the exact DNS records you need to configure.

## Step 2: The DNS Records Vercel Requires

![Complete step-by-step infographic for connecting a GoDaddy domain to Vercel with DNS records and SSL](/images/blog/connect-vercel-app-godaddy-domain/2.webp)

Vercel will show you two records (sometimes three, depending on your setup). The standard records for a root + www configuration are:

### A Record (for the root domain)

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 76.76.21.21 |

The \`@\` symbol represents your root domain (\`yourdomain.com\`). This A record tells DNS resolvers to send traffic for your bare domain to Vercel's anycast IP address \`76.76.21.21\`.

### CNAME Record (for the www subdomain)

| Type | Name | Value |
| --- | --- | --- |
| CNAME | www | cname.vercel-dns.com |

The CNAME for \`www\` points to \`cname.vercel-dns.com\`, which Vercel uses to route \`www\` traffic and handle SSL provisioning for the subdomain.

**Important:** Do not point the CNAME at your \`.vercel.app\` deployment URL. Always use \`cname.vercel-dns.com\` — this is the stable, load-balanced endpoint Vercel maintains for custom domains.

## Step 3: Update DNS Records in GoDaddy

### Open the DNS Manager

Log into your GoDaddy account. From the top navigation, go to **My Products** and find your domain. Click **DNS** (or **Manage DNS**) next to the domain you want to configure.

This opens the GoDaddy DNS Manager — a table listing all your current DNS records.

### Update or Add the A Record

Look for an existing A record with the **Name** set to \`@\`. GoDaddy typically adds a default A record pointing to a GoDaddy parking page. You need to change its value.

1. Click the **pencil/edit icon** on the existing \`@\` A record
2. Change the **Value** field to \`76.76.21.21\`
3. Set the **TTL** to **1 Hour** (or the minimum available — lower TTL means faster propagation)
4. Click **Save**

If no \`@\` A record exists, click **Add** → select type **A** → set Name to \`@\` → set Value to \`76.76.21.21\`.

### Add or Update the CNAME Record

Now look for a CNAME record with the **Name** \`www\`.

If one already exists (GoDaddy often creates one):
1. Click the **edit icon** on the \`www\` CNAME record
2. Change the **Value** to \`cname.vercel-dns.com\`
3. Click **Save**

If no \`www\` CNAME exists:
1. Click **Add**
2. Select type **CNAME**
3. Set **Name** to \`www\`
4. Set **Value** to \`cname.vercel-dns.com\`
5. Set **TTL** to **1 Hour**
6. Click **Save**

### Save Your Changes

GoDaddy will show a confirmation dialog asking you to review the changes. Confirm and save. The DNS Manager will now display your updated records.

## Step 4: Wait for DNS Propagation

![DNS propagation world map — changes spreading from your registrar to global DNS servers](/images/blog/connect-vercel-app-godaddy-domain/4.webp)

DNS changes do not apply instantly — they propagate across global DNS servers over time. The propagation window is technically up to **48 hours**, but in practice most DNS resolvers pick up changes within **15–60 minutes**.

During propagation, different users around the world may see different results depending on which DNS server their ISP is using. This is normal.

### Check Propagation Status

Use [whatsmydns.net](https://www.whatsmydns.net) to monitor how your DNS records are spreading:

1. Go to **whatsmydns.net**
2. Enter your domain (e.g., \`yourdomain.com\`)
3. Select record type **A**
4. Click **Search**

You'll see a world map showing which DNS servers have updated to show \`76.76.21.21\` and which are still serving the old value. Once the majority of locations show Vercel's IP, your domain is live.

You can also run a quick check from your terminal:

\`\`\`bash
dig yourdomain.com A +short
\`\`\`

When this returns \`76.76.21.21\`, your A record has propagated to your local DNS resolver.

## Step 5: SSL Certificate — Automatic via Let's Encrypt

![Vercel Domains dashboard showing SSL certificate automatically provisioned via Let's Encrypt](/images/blog/connect-vercel-app-godaddy-domain/5.webp)

One of Vercel's best features is **automatic SSL provisioning**. You do not need to buy or configure a certificate separately.

Once Vercel detects that your DNS records are pointing correctly, it automatically issues a TLS certificate from **Let's Encrypt** and provisions it for both your root domain and \`www\` subdomain. This usually happens within a few minutes of successful DNS propagation.

In the Vercel Domains dashboard, you'll see the domain status change from **"Invalid Configuration"** (orange) to a green checkmark once SSL is active.

Your site will then be accessible over \`https://yourdomain.com\` with a valid SSL certificate, and HTTP traffic will automatically redirect to HTTPS.

## Troubleshooting Common Issues

### "Invalid Configuration" Error in Vercel

This is the most common issue after adding a domain. It means Vercel can see that your DNS records haven't yet been updated to point at its infrastructure.

**What to do:**
- Wait 15–30 minutes and refresh the Vercel Domains page
- Double-check the GoDaddy DNS Manager to confirm you saved the correct values — copy-paste \`76.76.21.21\` and \`cname.vercel-dns.com\` directly rather than typing them
- Use whatsmydns.net to confirm propagation has happened before concluding something is misconfigured

If the error persists after 2+ hours: re-check your records. A common mistake is editing the wrong record (e.g., updating a subdomain record instead of the root \`@\` record).

### www Works But Root Domain Doesn't (or Vice Versa)

This usually means one of the two records is missing or incorrect:

- **Root doesn't work, www does** → The A record for \`@\` is missing or has the wrong value
- **www doesn't work, root does** → The CNAME for \`www\` is missing or points to the wrong value

Go back to GoDaddy DNS Manager and verify both records exist and have exactly the values Vercel specifies.

### GoDaddy Forwards vs. CNAME — Don't Mix Them

GoDaddy's domain dashboard has a **Forwarding** section that is separate from DNS records. If you previously set up a forwarding rule, it can interfere with your CNAME configuration.

Go to the DNS Manager → scroll to the **Forwarding** section at the bottom → remove any existing forwarding rules before relying on CNAME records.

### "This site can't be reached" After Propagation

If DNS has propagated (whatsmydns shows \`76.76.21.21\`) but the browser still shows an error, check:

1. **Is the domain added in Vercel?** Confirm it appears under Settings → Domains with a green status
2. **Is your Vercel project deployed?** Go to the Deployments tab and confirm there's a successful deployment
3. **Browser cache** — try opening the domain in an incognito window or a different device

## Your GoDaddy Email MX Records Are Not Affected

A common concern when editing DNS records is: *"Will this break my email?"*

The answer is **no** — as long as you only edit the A and CNAME records Vercel requires. GoDaddy's email service (Workspace Email or Microsoft 365) relies on **MX records**, which are completely separate from A and CNAME records.

Vercel does not ask you to modify MX records. Your existing email setup will continue working without interruption. To verify this, look at your MX records in GoDaddy DNS Manager before and after making your changes — they should be identical.

If you use **Google Workspace** or another third-party email provider with your GoDaddy domain, the same applies. MX records are untouched.

## Frequently Asked Questions

**How long does DNS propagation really take with GoDaddy?**
In most cases, 15–60 minutes. GoDaddy's default TTL is 1 hour, so once your changes are saved, it takes at most one TTL cycle for most resolvers to pick up the change. Setting TTL to the minimum (600 seconds / 10 minutes) before making changes can speed this up.

**Do I need to transfer my domain from GoDaddy to Vercel?**
No. Vercel does not require you to transfer your domain. You keep your domain registered at GoDaddy and simply point the DNS records at Vercel's infrastructure. Transfers are optional and generally not worth the hassle unless you want everything in one place.

**Can I connect multiple domains to the same Vercel project?**
Yes. You can add as many custom domains as you like under Settings → Domains in your Vercel project. All of them will serve the same deployment, and each gets its own SSL certificate.

**What if I'm on Vercel's free (Hobby) plan?**
Custom domains are fully supported on Vercel's free Hobby plan. You can connect one custom domain per project with automatic SSL at no cost. Vercel's paid plans add features like more team members and analytics, but custom domains are not behind a paywall.

**What happens to my Vercel \`.vercel.app\` URL after I add a custom domain?**
It keeps working. Adding a custom domain does not remove your \`.vercel.app\` URL — both will serve your project. This is useful for testing during propagation. If you want to disable the \`.vercel.app\` URL for security reasons (to prevent direct access), you can do so from the Vercel project settings.

## Take Your Deployment Further With Amex Technology

Connecting a custom domain is a foundational step — but a production-grade deployment involves much more: environment-specific configurations, preview deployments for every PR, proper redirects, cache headers, and a monitoring setup that catches issues before users do.

At **Amex Technology**, we help teams build the full deployment pipeline — from domain configuration to CI/CD automation to performance observability. If you're looking to harden your Vercel setup or take a project from proof-of-concept to production-ready, we'd be glad to help.

Explore our [software development services](/services), see our [Portfolio](/portfolio), or [get in touch](/contact) to talk through your project.
    `,
    category: "DevOps",
    tags: ["Vercel", "GoDaddy", "DNS", "Deployment", "Domain Setup"],
    readTime: "7 min read",
    publishedAt: "2025-02-10",
    gradientFrom: "#0ea5e9",
    gradientTo: "#6366f1",
    featured: false,
    image: "/images/blog/connect-vercel-app-godaddy-domain/heroimage.webp",
    imagePosition: "object-top",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-15",
    keywords: ["Vercel", "GoDaddy", "DNS", "Deployment", "connect GoDaddy domain to Vercel", "custom domain"],
    metaTitle: "How to Connect GoDaddy Domain to Vercel (2026 Guide)",
    metaDescription: "How to connect a GoDaddy domain to Vercel, no transfer needed: the exact A record and CNAME, SSL setup, and fixes for slow DNS propagation.",
    faq: [
      {
        question: "How long does DNS propagation really take with GoDaddy?",
        answer: "In most cases, 15–60 minutes. GoDaddy's default TTL is 1 hour, so once your changes are saved, it takes at most one TTL cycle for most resolvers to pick up the change. Setting TTL to the minimum (600 seconds / 10 minutes) before making changes can speed this up.",
      },
      {
        question: "Do I need to transfer my domain from GoDaddy to Vercel?",
        answer: "No. Vercel does not require you to transfer your domain. You keep your domain registered at GoDaddy and simply point the DNS records at Vercel's infrastructure. Transfers are optional and generally not worth the hassle unless you want everything in one place.",
      },
      {
        question: "Can I connect multiple domains to the same Vercel project?",
        answer: "Yes. You can add as many custom domains as you like under Settings → Domains in your Vercel project. All of them will serve the same deployment, and each gets its own SSL certificate.",
      },
      {
        question: "What if I'm on Vercel's free (Hobby) plan?",
        answer: "Custom domains are fully supported on Vercel's free Hobby plan. You can connect one custom domain per project with automatic SSL at no cost. Vercel's paid plans add features like more team members and analytics, but custom domains are not behind a paywall.",
      },
      {
        question: "What happens to my Vercel .vercel.app URL after I add a custom domain?",
        answer: "It keeps working. Adding a custom domain does not remove your .vercel.app URL — both will serve your project. This is useful for testing during propagation. If you want to disable the .vercel.app URL for security reasons (to prevent direct access), you can do so from the Vercel project settings.",
      },
    ],
  },
  {
    slug: "how-to-setup-cloudflare-dns",
    title: "How to Set Up Cloudflare DNS: Complete Step-by-Step Guide (2026)",
    excerpt:
      "Learn how to set up Cloudflare DNS — from adding your site and updating nameservers, to configuring SSL, security, and performance settings.",
    content: `
## What Cloudflare Actually Does

Before touching a single DNS record, it helps to understand what you're signing up for. Cloudflare is not just a DNS registrar — it's a global network that sits between your visitors and your origin server, providing three major layers of value.

**CDN (Content Delivery Network):** Cloudflare operates data centers in over 300 cities worldwide. When a visitor requests your site, the response is served from the nearest Cloudflare location, reducing latency significantly compared to serving everything from a single origin.

**DDoS Protection:** Cloudflare automatically absorbs volumetric attacks at the network edge. Even on the free plan, you get protection against large-scale distributed denial-of-service attacks that would take down an unprotected server.

**Free SSL/TLS:** Every domain behind Cloudflare gets a free SSL certificate issued automatically. Visitors see the padlock; your origin server gets HTTPS without you paying a certificate authority. (There are nuances here — covered in the SSL section below.)

All of this is available on Cloudflare's free plan, which is why it's become a default infrastructure choice for teams at every scale.

## Proxy Mode vs DNS-Only: The Orange Cloud Explained

This is the concept most beginners miss, and it determines whether you're actually using Cloudflare's network or just its DNS.

When you set a DNS record in Cloudflare, each record has a **proxy status** toggle:

- **Orange cloud (Proxied):** Traffic routes through Cloudflare's network. Cloudflare terminates the connection, applies your security and performance settings, then forwards clean requests to your origin. Your real server IP is hidden.
- **Grey cloud (DNS Only):** Cloudflare acts as a regular DNS resolver. It returns your actual origin IP in DNS queries. No CDN, no DDoS protection, no SSL from Cloudflare.

For most web traffic (A records, CNAME records for your site), you want the **orange cloud**. For records that should bypass Cloudflare — like MX records for email, or certain third-party verification records — you leave them grey.

**Exception: sites hosted on Vercel.** Vercel recommends connecting directly and setting those records to **DNS only** (grey cloud), because Vercel already runs its own CDN and SSL. See the Vercel section below.

The orange/grey distinction is the most common source of confusion for new Cloudflare users. If your security or performance settings aren't applying, the first thing to check is whether the relevant record is actually proxied.

## Step 1: Create a Cloudflare Account and Add Your Site

![Cloudflare Add a Site dashboard — Step 1 of 4: Enter your root domain to get started](/images/blog/how-to-setup-cloudflare-dns/1.webp)

### Create the Account

Go to [cloudflare.com](https://cloudflare.com) and sign up for a free account. The free plan covers everything you need to get started, including the CDN, DDoS protection, SSL, and basic security rules.

### Add Your Domain

After logging in, go to **Domains** in the dashboard and select **Onboard a domain**. Enter your root domain (e.g., \`yourdomain.com\`) without any subdomain or protocol prefix, choose to have Cloudflare scan for your existing DNS records, and select **Continue**.

### Select a Plan

Cloudflare will prompt you to choose a plan. Select **Free** unless you have a specific reason to upgrade. The free plan covers the features in this guide. Click **Continue**.

## Step 2: Review Your Imported DNS Records

![Cloudflare DNS Manager showing imported A, CNAME, MX and TXT records with proxy status](/images/blog/how-to-setup-cloudflare-dns/2.webp)

Cloudflare performs an automatic scan of your domain's existing DNS records. This is one of its most useful features — it gives you a pre-populated record set to review rather than requiring you to enter everything from scratch.

### What to Look For

Cloudflare imports records based on public DNS data. In the review screen, verify:

- **A records** are correct for your root domain and any subdomains
- **CNAME records** for subdomains like \`www\`, \`api\`, \`mail\` are present
- **MX records** for your email are intact — these are critical. If they're missing, your email will break after you switch nameservers
- **TXT records** for domain verification (Google Search Console, email authentication like SPF, DKIM)

**Important:** If any records are missing, add them now before continuing. You can always add or edit records after switching, but it's cleaner to resolve gaps at this stage.

### Proxy Status on Each Record

By default, Cloudflare may set some records as DNS-only. Go through each A and CNAME record that serves web traffic and ensure the orange cloud (Proxied) is enabled. Leave MX records and any email-related records as DNS-only.

Once you've reviewed and corrected the records, click **Continue**.

## Step 3: Update Your Nameservers at Your Registrar

![Diagram showing how to replace registrar nameservers with Cloudflare nameservers (abby.ns and ben.ns)](/images/blog/how-to-setup-cloudflare-dns/3.webp)

Cloudflare will give you two custom nameserver addresses — something like:

\`\`\`
asha.ns.cloudflare.com
pablo.ns.cloudflare.com
\`\`\`

These are unique to your account. You need to log into wherever you registered your domain and replace the existing nameservers with these two.

### How to Update Nameservers

The process varies by registrar, but the general steps are:

1. Log into your domain registrar (GoDaddy, Namecheap, Squarespace, Hostinger, etc.). If DNSSEC is turned on at your registrar, turn it off before changing nameservers, or your domain can stop resolving. You can turn it back on later from Cloudflare.
2. Find the domain management or DNS settings for your domain
3. Look for a **Nameservers** section — it may be labeled "Custom DNS", "Change Nameservers", or similar
4. Delete the existing nameservers (usually 2–4 entries from your registrar)
5. Add Cloudflare's two nameservers exactly as shown in your dashboard
6. Save the changes

### How Long Does It Take?

Nameserver propagation can take anywhere from a few minutes to 48 hours, though most registrars complete it within 1–2 hours. Cloudflare will send you an email when it detects the switch and activates your site.

You can check propagation status by running:

\`\`\`bash
dig yourdomain.com NS +short
\`\`\`

When this returns Cloudflare's nameservers, the switch is complete.

## Step 4: Configure SSL/TLS Mode

Once your domain is active in Cloudflare, go to **SSL/TLS → Overview**. The encryption mode you choose here determines how Cloudflare communicates with your origin server.

Many zones now default to **Automatic SSL/TLS**, where Cloudflare picks the most secure mode your origin supports and never lowers it. If you see **Custom SSL/TLS** instead, choose the mode yourself using the options below. Cloudflare recommends **Full** or **Full (strict)**.

### Flexible SSL

Cloudflare encrypts the connection between your visitor and Cloudflare (HTTPS), but sends traffic to your origin over plain HTTP. This works even if your origin has no SSL certificate at all.

**The problem:** Flexible SSL is only appropriate for legacy setups where you cannot install a certificate on your origin. If your origin already has SSL (and it should), Flexible can cause \`ERR_TOO_MANY_REDIRECTS\` — more on that in the errors section.

### Full SSL

Cloudflare encrypts both the visitor-to-Cloudflare connection and the Cloudflare-to-origin connection. Your origin needs an SSL certificate, but it doesn't need to be from a trusted certificate authority — a self-signed certificate is accepted.

This is better than Flexible and works for most setups.

### Full (Strict) SSL — Recommended

The strongest option. Cloudflare requires your origin to have a valid, trusted SSL certificate (not self-signed). Both connections are fully encrypted and verified.

**For production sites, use Full (Strict).** If you're hosting on Vercel, Netlify, Railway, or any modern platform that auto-provisions Let's Encrypt certificates, your origin already has a valid cert and Full Strict will work immediately.

## Step 5: Key Security Settings

### HSTS (HTTP Strict Transport Security)

Under **SSL/TLS → Edge Certificates**, you'll find the HSTS option. Enabling HSTS tells browsers to always use HTTPS for your domain, even if a user types \`http://\` manually.

Configuration recommendations:
- **Max Age:** 6 months (15768000 seconds) to start; increase to 1 year once you're confident HTTPS is stable
- **Include Subdomains:** Enable only if all subdomains serve HTTPS
- **Preload:** Leave off initially — preloading submits your domain to browser preload lists and is difficult to reverse

On the same **Edge Certificates** page, turn on **Always Use HTTPS** so any \`http://\` request is redirected to \`https://\`.

**Caution:** HSTS is a one-way commitment for the duration of max-age. Don't enable it if there's any chance you'll need to serve HTTP from this domain during that window.

### Bot Fight Mode

Under **Security → Bots**, enable **Bot Fight Mode**. This automatically challenges traffic from known bot networks, scrapers, and automated tools. For the vast majority of sites, this reduces unwanted bot traffic without affecting legitimate visitors.

If you have specific integrations that use automated HTTP requests (monitoring tools, search engine bots you want to allow, webhook senders), review the allow-list options before enabling. Google, Bing, and other major search engine crawlers are already excluded from Bot Fight Mode by default.

## Step 6: Performance Settings

### Compression (Brotli and Zstandard)

You no longer need to switch compression on. Cloudflare compresses text content (HTML, CSS, JavaScript) automatically: on the Free plan it uses Zstandard by default, and on Pro and Business plans it uses Brotli. Older guides tell you to enable a **Brotli** toggle under Speed settings — that toggle is gone. If you need different behaviour, use **Compression Rules**.

### Minify at Build Time (Auto Minify Was Removed)

Cloudflare's **Auto Minify** setting has been retired, so you won't find it in the dashboard anymore. Minify your files when you build the site instead. Next.js, Vite, Astro and most modern frameworks already do this automatically in production builds, and WordPress caching plugins can do it for WordPress sites.

## Cloudflare + Vercel: Use DNS Only (or Full (Strict) if You Proxy)

If your site is hosted on Vercel, Vercel's own guidance is to **connect directly where possible**: keep your DNS at Cloudflare, but set the records that point to Vercel (the \`@\` A record and the \`www\` CNAME) to **DNS only** (grey cloud). Vercel then handles the CDN, caching and SSL certificate itself, and you avoid two layers of caching and SSL fighting each other.

You *can* place Cloudflare's proxy in front of Vercel if you need a Cloudflare-only feature. In that case, set Cloudflare's SSL mode to **Full (Strict)** — never Flexible.

**Why this matters:** If you proxy through Cloudflare with SSL set to **Flexible**, here's what happens:

1. Visitor hits Cloudflare over HTTPS
2. Cloudflare forwards to Vercel over HTTP
3. Vercel detects plain HTTP and redirects to HTTPS
4. Cloudflare again hits Vercel over HTTP...
5. Infinite redirect loop → \`ERR_TOO_MANY_REDIRECTS\`

Setting SSL to **Full (Strict)** breaks this loop by having Cloudflare connect to Vercel over HTTPS from the start. The redirect never fires.

## Common Errors and Fixes

### ERR_TOO_MANY_REDIRECTS

**Cause:** SSL mode is set to Flexible, but your origin is also redirecting HTTP to HTTPS, creating an infinite loop.

**Fix:** Change Cloudflare SSL/TLS mode to **Full** or **Full (Strict)**. This is almost always the right fix.

### Email Stops Working After Switching Nameservers

**Cause:** MX records weren't imported correctly, or the orange cloud is enabled on an MX-related record.

**Fix:** Go to **DNS** in Cloudflare, find your MX records, and ensure they exist and are set to **DNS Only** (grey cloud). Also check that any SPF TXT records carried over correctly. If you use Google Workspace or Microsoft 365, the specific records required are documented in their respective admin panels.

### Site Shows "Too Many Redirects" on www but Not Root (or Vice Versa)

**Cause:** One record is proxied and one isn't, creating inconsistent SSL behavior.

**Fix:** Ensure consistent proxy status across your A record (\`@\`) and CNAME (\`www\`). Both should be Proxied (orange cloud) for a standard setup, or both DNS only if the site is hosted on Vercel.

### Cloudflare Shows "Not Active" After 24 Hours

**Cause:** Nameservers weren't updated correctly at the registrar, or the registrar hasn't propagated the change yet.

**Fix:** Re-check the nameserver values at your registrar. Copy-paste directly from the Cloudflare dashboard to avoid typos. Run \`dig yourdomain.com NS\` to verify what nameservers are currently live.

## Frequently Asked Questions

**Do I need to transfer my domain to Cloudflare to use it?**
No. Cloudflare Registrar is optional. You can keep your domain registered anywhere (GoDaddy, Namecheap, Squarespace and others) and simply update the nameservers to point to Cloudflare. The registrar and the DNS provider are separate roles.

**Will Cloudflare affect my Google Search Console verification?**
TXT records used for domain verification pass through Cloudflare DNS without issue. As long as the verification TXT record was imported (or you add it manually), Search Console verification works normally.

**Can I use Cloudflare on a subdomain only?**
Yes, through a feature called **Cloudflare for SaaS** or by using CNAME setup (available on Business/Enterprise plans). The standard free plan requires you to proxy at the root domain level. For most use cases, adding the full domain is the simpler path.

**Does enabling the orange cloud hide my real server IP?**
Yes. When a record is proxied, Cloudflare's IP addresses are returned in DNS queries instead of your origin IP. This is one of the key security benefits — it prevents attackers from targeting your origin directly.

**Should I proxy a Vercel site through Cloudflare?**
Usually not. Vercel recommends connecting directly, so set the records pointing to Vercel to DNS only (grey cloud) and let Vercel handle SSL and caching. If you do proxy, use the Full (Strict) SSL mode, never Flexible.

**Is the free plan enough for a production site?**
For most sites, yes. The free plan includes unlimited bandwidth, DDoS protection, the global CDN, free SSL, Bot Fight Mode, and basic firewall rules. The paid plans add more advanced WAF rules, image optimization, analytics, and support. Start with free and upgrade when you hit a specific limitation.

## Take Your Infrastructure Further With Amex Technology

Setting up Cloudflare correctly is the foundation of a resilient, performant web infrastructure — but it's just one layer of a production-grade stack. A complete setup also includes edge caching strategy, cache purge automation, performance budgets, monitoring that correlates CDN events with application errors, and security rules tuned to your traffic patterns.

At **Amex Technology**, we help teams build and optimize the full deployment stack — from DNS and CDN configuration to CI/CD pipelines and observability. If you're setting up a new project or hardening an existing one, we'd be glad to review your setup.

Explore our [software development services](/services), see our [Portfolio](/portfolio), or [get in touch](/contact) to talk through your project.
    `,
    category: "DevOps",
    tags: ["Cloudflare", "DNS", "Security", "Performance", "DevOps"],
    readTime: "9 min read",
    publishedAt: "2025-03-05",
    gradientFrom: "#f97316",
    gradientTo: "#0ea5e9",
    featured: false,
    image: "/images/blog/how-to-setup-cloudflare-dns/4.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-12-03",
    keywords: ["Cloudflare", "DNS", "Security", "Performance", "Cloudflare DNS setup", "nameservers"],
    metaTitle: "How to Set Up Cloudflare DNS: Step-by-Step Guide (2026)",
    metaDescription: "Set up Cloudflare DNS from scratch: add your site, update nameservers, configure SSL/TLS, security, and performance. Full 2026 walkthrough.",
    faq: [
      {
        question: "Do I need to transfer my domain to Cloudflare to use it?",
        answer: "No. Cloudflare Registrar is optional. You can keep your domain registered anywhere (GoDaddy, Namecheap, Squarespace and others) and simply update the nameservers to point to Cloudflare. The registrar and the DNS provider are separate roles.",
      },
      {
        question: "Will Cloudflare affect my Google Search Console verification?",
        answer: "TXT records used for domain verification pass through Cloudflare DNS without issue. As long as the verification TXT record was imported (or you add it manually), Search Console verification works normally.",
      },
      {
        question: "Can I use Cloudflare on a subdomain only?",
        answer: "Yes, through a feature called Cloudflare for SaaS or by using CNAME setup (available on Business/Enterprise plans). The standard free plan requires you to proxy at the root domain level. For most use cases, adding the full domain is the simpler path.",
      },
      {
        question: "Does enabling the orange cloud hide my real server IP?",
        answer: "Yes. When a record is proxied, Cloudflare's IP addresses are returned in DNS queries instead of your origin IP. This is one of the key security benefits — it prevents attackers from targeting your origin directly.",
      },
      {
        question: "Should I proxy a Vercel site through Cloudflare?",
        answer: "Usually not. Vercel recommends connecting directly, so set the records pointing to Vercel to DNS only (grey cloud) and let Vercel handle SSL and caching. If you do proxy, use the Full (Strict) SSL mode, never Flexible.",
      },
      {
        question: "Is the free plan enough for a production site?",
        answer: "For most sites, yes. The free plan includes unlimited bandwidth, DDoS protection, the global CDN, free SSL, Bot Fight Mode, and basic firewall rules. The paid plans add more advanced WAF rules, image optimization, analytics, and support. Start with free and upgrade when you hit a specific limitation.",
      },
    ],
  },
  {
    slug: "google-ai-search-visibility-enquiry-tracking",
    title: "How to Track Google AI Search Visibility and Website Enquiries",
    excerpt: "Build a simple report that combines Search Console visibility, landing-page visits, and website enquiries while recognising attribution limits.",
    category: "Marketing",
    tags: ["SEO", "Google Search Console", "Analytics", "India"],
    readTime: "3 min read",
    publishedAt: "2026-12-08",
    gradientFrom: "#047857",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Track Google AI Search Visibility and Website Enquiries",
    metaDescription: "Build a simple report that combines Search Console visibility, landing-page visits, and website enquiries while recognising attribution limits.",
    keywords: ["Google Search Console AI tracking"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    image: "/images/blog/google-ai-search-visibility-enquiry-tracking/cover.webp",
    content: `
If your Ahmedabad business appears in a Google AI Overview, you may want to know whether that visibility brings the right customers to your website. Start by separating three questions. How often is Google showing your pages in AI features? Are people reaching those pages from Google? Are those pages helping people enquire?

Each question needs a different measurement. You can put the results together in one report without claiming that a specific enquiry came from an AI Overview.

## Check visibility in Google Search Console

Search Console gives you reports on how your site appears in Google Search. Google announced dedicated generative AI performance reports for Search and Discover in June 2026 and reported a worldwide rollout by August 31. Open the report for the property that covers your site and record the visibility metrics it provides for the period you are reviewing. Keep the report type and filters with the export. [Google's generative AI reporting announcement](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)

Pick three pages that make sense for the business, such as a service page, a FAQ that answers a buyer question, and a local page. Compare those pages over the same period. Where your reports offer a country filter, use consistent settings if India is your main market.

## See which pages attract Google visitors

In your analytics tool, look for visits from Google organic search and the pages people landed on. Google's November 12 documentation explains that web referrers normally identify the source origin rather than the full Google results address. That makes the referrer useful for identifying Google Search traffic overall, with limited detail about whether a particular visit came from an AI feature. [Google's search traffic documentation](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic)

Keep the measurement period the same between platforms. Search Console and web analytics collect data in different ways, and their totals can differ. Check definitions and filters before investigating an apparent discrepancy.

## Measure an enquiry as a separate event

Choose what counts as an enquiry. A successfully submitted form is different from a click on a phone or WhatsApp link. Track them separately so you can distinguish a confirmed submission from an intent to contact. Test that the form event fires after success, reaches the intended analytics property, and matches what the team sees in its inbox or CRM. Avoid including names, phone numbers, or email addresses in event data.

| Report column | What it tells you |
|---|---|
| Page and date range | Which pages you compared and when |
| Google AI feature impressions | Visibility in the relevant Search Console report |
| Google organic visits | Visits attributed to Google Search overall in site analytics |
| Successful form enquiries | Completed actions recorded by your website |
| Phone and WhatsApp link taps | Contact intent, which your team can compare with actual conversations |

## Turn the report into a decision

**Hypothetical example.** An Ahmedabad accounting practice sees visibility for a service guide and visits to that page from Google. Few readers reach the enquiry form. The practice could add a clearer service summary and show readers how to request a consultation. Review the same measures after the change, including whether the enquiries suit the business.

If a service page receives useful enquiries, document what it does well before making wide changes. If visibility is growing but visitors still struggle to find key details, use that evidence to improve the page.

Share a service page and describe how you currently track enquiries. Amex can help connect search reporting with on-site measurements for businesses in Ahmedabad and across India. [Amex SEO services](/services/seo-services) · [Discuss your reporting](/contact)
`,
  },
  {
    slug: "choose-website-development-company-ahmedabad",
    title: "How to Choose a Website Development Company in Ahmedabad for Your First Business Site",
    excerpt: "Compare Ahmedabad website development teams using mobile demos, enquiry handling, account ownership, and a clear launch and handover plan.",
    category: "Business",
    tags: ["Website Development", "Ahmedabad", "Small Business"],
    readTime: "3 min read",
    publishedAt: "2026-12-08",
    gradientFrom: "#B8860B",
    gradientTo: "#111827",
    featured: false,
    metaTitle: "Choosing a Website Development Company in Ahmedabad",
    metaDescription: "Compare Ahmedabad website development teams using mobile demos, enquiry handling, account ownership, and a clear launch and handover plan.",
    keywords: ["website development company in Ahmedabad", "Ahmedabad business technology"],
    author: {"name": "Amex Technology Team", "url": "https://amextechnology.com/about"},
    image: "/images/blog/choose-website-development-company-ahmedabad/cover.webp",
    content: `
Your first business website gives customers somewhere to check what you do, where you work, and how to reach you. The agency you hire should be able to show how the site will support those tasks and how your team will maintain it. You can learn more from a practical conversation about your business than from a generic list of technologies.

Before speaking to a website development company in Ahmedabad, write down your main service, the type of customer you want to reach, and what you want them to do on the site. Bring two websites you find easy to use and explain which details work for you.

## Ask to see a relevant mobile journey

A portfolio screenshot can help you judge design. Ask to open a completed site on your phone and follow a task from a service page to a call, booking, or contact form. Notice how quickly you can find location details, working hours, and the next step. Ask what the agency delivered and which parts a client or another team maintains.

If your customers are likely to use Maps or forward your link on WhatsApp, discuss those routes too. The service page someone lands on should make sense on its own and tell them how to enquire. Google documents ways business owners can supply and maintain their business information across Maps and Search. [Google's business details guide](https://developers.google.com/search/docs/appearance/establish-business-details)

## Ask the same questions of each company

| Ask | What a practical answer should cover |
|---|---|
| Which pages would you suggest for our first release? | How each page supports a customer decision or a business task. |
| How will enquiries reach our team? | Who gets form submissions, calls, or bookings and how you test delivery. |
| How do we update the site? | Which changes staff can make and an example of the editing process. |
| Who owns the domain and other accounts? | The business owner's access to the domain, hosting, site editor, analytics, and enquiry inbox. |
| How will you prepare for launch? | Mobile testing, search visibility checks, and an agreed person to approve the final site. |
| What happens after launch? | Handover notes, support contacts, and the process for requesting a change. |

**Hypothetical example.** A training centre in Ahmedabad wants people to see available courses, choose one, and request a callback. An agency might propose a short course overview, individual course pages, and one clearly labelled form. The centre can compare proposals by asking how a staff member would add a new date and where submissions would arrive.

## Agree on the content and proof you'll need

List the materials you can supply, including service descriptions, staff or location photos, contact information, and examples of common questions. Confirm who will review the content and how approval works. If you serve customers in more than one language, agree which pages should be translated and who will keep those versions current.

Decide how you will know the site is helping. For a small first release, that could be whether people can complete a form and whether staff receive useful enquiries. Google's own traffic guidance can help your team understand how visits from organic search appear in analytics. [Google's search traffic guidance](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic)

## Make the handover part of the project

Before launch, ask for one walkthrough of the live editing process, one test enquiry, and a list of accounts your business owns. Choose who will look after the site after the first release, including updates, monitoring, and access when staff change.

If you're planning a first business website in Ahmedabad, send Amex a short description of your services and what customers should be able to do online. We can help define a first release and discuss how your team will take it over. [Amex website development](/services/web-development) · [Contact our Ahmedabad office](/contact)
`,
  },
  {
    slug: "how-to-setup-resend-email",
    title: "How to Set Up Resend Transactional Email in Next.js (2026 Guide)",
    excerpt:
      "Complete guide to setting up Resend — from domain verification and DNS records to sending your first email with Next.js and React Email templates.",
    content: `
## Why Transactional Email Is Harder Than It Looks

Transactional emails — password resets, order confirmations, welcome emails, invoice receipts — are some of the most business-critical messages your application sends. If they don't land in the inbox, users can't log in, can't complete purchases, and assume your product is broken.

The problem is that email delivery is genuinely complex. Every major email provider (Gmail, Outlook, Apple Mail) uses a combination of IP reputation, domain reputation, content filtering, and authentication checks to decide whether a message goes to the inbox or the spam folder. Getting this right with raw SMTP is a full-time job.

This is why developers reach for email delivery services. For years, SendGrid and Mailgun dominated this space. But both carry the baggage of legacy APIs, confusing dashboards, and aggressive spam filtering on shared IP pools that punish new senders for the bad behaviour of other accounts.

**Resend** is the modern alternative. Built specifically for developers, it has a clean REST API, first-class React Email integration for building templates, and an excellent free tier (3,000 emails per month, 100/day) that covers most side projects and early-stage products.

## Creating a Resend Account and Getting Your API Key

![Resend API Keys dashboard — Create API Key button and existing development key](/images/blog/how-to-setup-resend-email/1.webp)

Go to [resend.com](https://resend.com) and sign up with your GitHub account or email. The onboarding flow is fast — you're in the dashboard within two minutes.

Once inside, navigate to **API Keys** in the left sidebar and click **Create API Key**. Give it a descriptive name (e.g., \`production-app\` or \`local-dev\`) and select the appropriate permission level:

- **Full access** — can create, update and delete any Resend resource (domains, keys, contacts). Keep this for admin scripts, not your app.
- **Sending access** — can only send emails, and can be limited to one domain. Use this for your application.

Click **Add** and copy the key immediately. Resend only shows the full key once. Store it in your environment variables — never in source code.

\`\`\`bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
\`\`\`

On Vercel or any deployment platform, add this as a secret environment variable. Locally, add it to your \`.env.local\` file (which should be in \`.gitignore\`).

## Adding and Verifying Your Sending Domain

![Resend Domains dashboard showing SPF, DKIM, and DMARC DNS verification records for a verified domain](/images/blog/how-to-setup-resend-email/3.webp)

You can send from Resend's shared domain (\`onboarding@resend.dev\`) immediately, but for production you must send from your own domain. This is both a deliverability requirement (Gmail and Outlook increasingly filter mail from shared sender pools) and a branding requirement.

In the Resend dashboard, go to **Domains** → **Add Domain** and enter your domain (e.g., \`yourdomain.com\`). Resend then shows the exact DNS records to add on the domain's **Records** tab. Copy the values from there — they are generated for your account and must match character for character.

The records usually look like this:

### DKIM Record (DomainKeys Identified Mail)

DKIM adds a cryptographic signature to every outbound message. The receiving server looks up the public key in your DNS and checks the signature, confirming the email really came from you and wasn't changed in transit.

\`\`\`
Type:  TXT
Name:  resend._domainkey
Value: p=MIGfMA0GCSqGSIb3DQEB...   (long public key from your Records tab)
\`\`\`

### SPF Records on the \`send\` Subdomain

Resend sends from a \`send\` subdomain (for example \`send.yourdomain.com\`) so bounces and SPF checks don't touch your main domain's mail setup. You add two records on that subdomain:

\`\`\`
Type:     MX
Name:     send
Value:    feedback-smtp.<region>.amazonses.com
Priority: 10

Type:  TXT
Name:  send
Value: v=spf1 include:amazonses.com ~all
\`\`\`

Resend runs on Amazon SES infrastructure, which is why the values point at \`amazonses.com\`. Because these records live on \`send\`, they don't replace or conflict with an existing SPF record on your root domain (for example one for Google Workspace).

If your DNS is on Cloudflare and Resend shows a CNAME record, set it to **DNS only** (grey cloud). Proxied records fail verification.

### DMARC Record (Recommended)

DMARC tells receiving servers what to do when a message fails SPF and DKIM. Resend lists it as a recommended step after verification, and Gmail and Yahoo expect it from bulk senders.

\`\`\`
Type:  TXT
Name:  _dmarc
Value: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com
\`\`\`

Start with \`p=none\` (monitor mode): failing messages are still delivered, and reports go to the \`rua\` address. Once you've confirmed your legitimate email passes, tighten it to \`p=quarantine\` or \`p=reject\`.

After adding the records, return to the Resend dashboard and click **Verify**. DNS changes usually show up within 15–60 minutes. Once the DKIM and SPF records show as verified, your domain is ready to send.

## Installing the Resend SDK

In your project directory:

\`\`\`bash
npm install resend
\`\`\`

That's the only dependency needed for sending emails. For React Email templates (covered below), you'll install additional packages.

## Sending Your First Email With the SDK

![Resend dashboard showing an API POST request and live email preview delivered successfully](/images/blog/how-to-setup-resend-email/2.webp)

With the SDK installed and your API key in environment variables, sending an email takes five lines:

\`\`\`typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const { data, error } = await resend.emails.send({
  from: 'Your App <noreply@yourdomain.com>',
  to: ['user@example.com'],
  subject: 'Welcome to Your App',
  html: '<p>Thanks for signing up! We are glad you are here.</p>',
});
\`\`\`

The \`from\` field must use a domain you have verified in Resend. The \`to\` field accepts a string or array of strings. The \`html\` field accepts any HTML string — though for production you'll want to use React Email templates rather than raw HTML strings.

## Using React Email for Templates

React Email lets you build HTML email templates as React components, using a set of cross-client-compatible primitives. This solves one of the ugliest problems in email development: different email clients (Gmail web, Outlook desktop, Apple Mail) render HTML very differently, and writing HTML that works everywhere is painful.

Install React Email and the component library:

\`\`\`bash
npm install @react-email/components react-email
\`\`\`

Create a template file at \`src/emails/WelcomeEmail.tsx\`:

\`\`\`tsx
import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Button,
  Hr,
} from '@react-email/components';

interface WelcomeEmailProps {
  name: string;
  loginUrl: string;
}

export default function WelcomeEmail({ name, loginUrl }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: '#f6f9fc', fontFamily: 'sans-serif' }}>
        <Container style={{ maxWidth: '560px', margin: '0 auto', padding: '40px 20px' }}>
          <Heading style={{ color: '#1a1a1a' }}>Welcome, {name}</Heading>
          <Text style={{ color: '#555', lineHeight: '1.6' }}>
            Your account is ready. Click the button below to sign in for the first time.
          </Text>
          <Button
            href={loginUrl}
            style={{ backgroundColor: '#6366f1', color: '#fff', padding: '12px 24px', borderRadius: '6px' }}
          >
            Sign In
          </Button>
          <Hr style={{ borderColor: '#e4e4e7', margin: '32px 0' }} />
          <Text style={{ color: '#999', fontSize: '12px' }}>
            If you did not create this account, you can safely ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
\`\`\`

You don't need to render this to HTML yourself. Resend's \`emails.send\` accepts a \`react\` option and renders the component for you on the server. Pass the component as a function call (\`WelcomeEmail({ ... })\`), not as JSX, so the calling file can stay a plain \`.ts\` file.

## Integrating Resend in a Next.js App Router API Route

![Next.js and Resend developer workflow — API route, email template, dashboard, and Gmail inbox](/images/blog/how-to-setup-resend-email/5.webp)

Here is a complete, production-ready API route at \`src/app/api/send/route.ts\`:

\`\`\`typescript
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import WelcomeEmail from '@/emails/WelcomeEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();

  if (!name || !email) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const { data, error } = await resend.emails.send({
    from: 'Your App <noreply@yourdomain.com>',
    to: [email],
    subject: \`Welcome to Your App, \${name}!\`,
    react: WelcomeEmail({ name, loginUrl: 'https://yourdomain.com/login' }),
  });

  if (error) {
    console.error('Resend error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }

  return NextResponse.json({ id: data?.id });
}
\`\`\`

This route validates inputs, sends the email with the React Email template (Resend renders it to HTML for you), and returns the Resend message ID on success or a structured error on failure. The Resend instance is created outside the handler so it is reused across requests in the same function instance.

## Handling Form Submissions with Loading and Error States

On the client side, calling this route from a form with proper feedback:

\`\`\`tsx
'use client';

import { useState } from 'react';

export default function SignupForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;

    const res = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    });

    setStatus(res.ok ? 'success' : 'error');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" type="text" placeholder="Your name" required />
      <input name="email" type="email" placeholder="Your email" required />
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending...' : 'Sign Up'}
      </button>
      {status === 'success' && <p>Check your inbox — email sent!</p>}
      {status === 'error' && <p>Something went wrong. Please try again.</p>}
    </form>
  );
}
\`\`\`

## Best Practices for Deliverability

Getting emails delivered to the inbox consistently requires more than just having a verified domain.

**Use a consistent sending address.** Pick one \`from\` address per email type and stick to it. Changing senders frequently damages reputation.

**Warm up new domains gradually.** A brand-new domain that suddenly sends 1,000 emails on day one will trigger spam filters. Start with small batches (10–50/day), ramp up over two to four weeks.

**Include a plain-text version.** Emails with only HTML content score lower with some spam filters. Resend supports a \`text\` field alongside \`html\` — always include a plain-text fallback.

**Avoid spam trigger words in subjects.** Phrases like "FREE!!!", "Act Now", or "You've been selected" train spam filters against you. Write subject lines the way you'd write them to a colleague.

**Handle bounces and complaints.** Resend's webhook system can notify your application when an email hard-bounces or is marked as spam. Remove those addresses from your mailing list immediately — continued sending to bad addresses damages your domain reputation.

## Testing With Resend's Email Logs

One of Resend's standout features is the **Logs** section in the dashboard. Every email you send is recorded with its full status: delivered, bounced, opened (if tracking is enabled), or failed.

When debugging a deliverability issue, check Logs first. You'll see the exact error message Resend received from the recipient's mail server — far more useful than a generic "email failed to send" error from most providers.

You can also use Resend's **test email addresses** (\`delivered@resend.dev\`, \`bounced@resend.dev\`, \`complained@resend.dev\`) to simulate different delivery outcomes without sending to real users. This is especially useful for testing your webhook handling logic.

## Common Errors and Fixes

### "The domain is not verified"

Your \`from\` address uses a domain that hasn't been verified in Resend, or verification is still pending.

**Fix:** Check the Domains section of your dashboard. If records were recently added, wait 15–60 minutes for DNS propagation and click Verify again. Confirm the DNS records match exactly what Resend provided — extra spaces or missing characters in CNAME values are a common source of failures.

### Rate limit errors on the free tier

Resend's free tier caps sends at 100 emails per day and 3,000 per month. If you hit this limit, the API returns a \`429 Too Many Requests\` error.

**Fix:** Upgrade to a paid plan, or implement a queue system that batches and spaces out sends. For production applications with any real user volume, upgrade early — the paid tier starts at very reasonable pricing.

### "Cannot use JSX" or a build error in \`route.ts\`

This happens when you write the template as JSX (\`<WelcomeEmail ... />\`) inside a \`.ts\` file. TypeScript only allows JSX in \`.tsx\` files.

**Fix:** call the component as a function instead — \`react: WelcomeEmail({ name, loginUrl })\` — or rename the file to \`route.tsx\`. Keep the template itself in a \`.tsx\` file, as above.

## Frequently Asked Questions

**Can I use Resend to send marketing emails, not just transactional ones?**
Yes. Besides transactional email, Resend has **Broadcasts** for newsletters and announcements, sent from the dashboard or the Broadcasts API to contacts you've added. Marketing plans are priced by number of contacts (the free plan includes 1,000), separately from the transactional sending quota.

**Do I need my own domain to use Resend?**
No — you can send from \`onboarding@resend.dev\` immediately after creating an account. However, for production use you must add and verify your own domain. Emails from Resend's shared domain will be flagged as suspicious by many email clients for any message that looks like it comes from your product.

**How does Resend compare to SendGrid on price?**
Resend's free plan includes 3,000 emails a month (up to 100 a day) and 3 custom domains, and paid plans are simple monthly tiers. SendGrid has more enterprise features (dedicated IPs, advanced marketing tools), but its plans and free tier have changed over the years, so compare both pricing pages before deciding. For a typical web app, Resend's API and React Email support are the quicker path.

**Can I send attachments with Resend?**
Yes. The \`resend.emails.send\` method accepts an \`attachments\` array where each item has a \`filename\` and \`content\` (base64-encoded string or Buffer). PDFs, images, and other binary files all work — just keep attachment sizes reasonable to avoid triggering spam filters.

**What happens to emails in the queue if my server goes down during a send?**
Resend handles delivery retries internally once a message is accepted by their API. If your server crashes before the API call completes, the email is not queued on Resend's side. For guaranteed delivery, consider using a background job queue (BullMQ, Inngest, Trigger.dev) to persist the send intent before making the Resend API call.

## Add Production-Grade Email to Your App With Amex Technology

Resend makes the initial setup straightforward, but building a truly robust email system requires more: proper bounce handling, unsubscribe flows, email preference management, monitoring for deliverability regressions, and making sure your domain reputation stays clean as your user base grows.

At **Amex Technology**, we integrate production-grade transactional email into every application we build — from the DNS verification and React Email template system to the webhook infrastructure that handles bounces and complaints automatically.

If you're building a product that needs reliable email, explore our [web development services](/services/web-development), see our [Portfolio](/portfolio), or reach out via the [Contact](/contact) page.
    `,
    category: "Engineering",
    tags: ["Resend", "Email", "Next.js", "API", "Transactional Email"],
    readTime: "8 min read",
    publishedAt: "2025-04-14",
    gradientFrom: "#10b981",
    gradientTo: "#0ea5e9",
    featured: false,
    image: "/images/blog/how-to-setup-resend-email/4.webp",
    imagePosition: "object-top",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-12-03",
    keywords: ["Resend", "Email", "Next.js", "Transactional Email", "SPF DKIM DMARC", "React Email"],
    metaTitle: "How to Set Up Resend Email in Next.js (2026 Guide)",
    metaDescription: "Set up Resend in Next.js: the DKIM, SPF and DMARC records to add, a Sending access API key, and sending React Email templates from a route.",
    faq: [
      {
        question: "Can I use Resend to send marketing emails, not just transactional ones?",
        answer: "Yes. Besides transactional email, Resend has Broadcasts for newsletters and announcements, sent from the dashboard or the Broadcasts API to contacts you've added. Marketing plans are priced by number of contacts (the free plan includes 1,000), separately from the transactional sending quota.",
      },
      {
        question: "Do I need my own domain to use Resend?",
        answer: "No — you can send from onboarding@resend.dev immediately after creating an account. However, for production use you must add and verify your own domain. Emails from Resend's shared domain will be flagged as suspicious by many email clients for any message that looks like it comes from your product.",
      },
      {
        question: "How does Resend compare to SendGrid on price?",
        answer: "Resend's free plan includes 3,000 emails a month (up to 100 a day) and 3 custom domains, and paid plans are simple monthly tiers. SendGrid has more enterprise features (dedicated IPs, advanced marketing tools), but its plans and free tier have changed over the years, so compare both pricing pages before deciding. For a typical web app, Resend's API and React Email support are the quicker path.",
      },
      {
        question: "Can I send attachments with Resend?",
        answer: "Yes. The resend.emails.send method accepts an attachments array where each item has a filename and content (base64-encoded string or Buffer). PDFs, images, and other binary files all work — just keep attachment sizes reasonable to avoid triggering spam filters.",
      },
      {
        question: "What happens to emails in the queue if my server goes down during a send?",
        answer: "Resend handles delivery retries internally once a message is accepted by their API. If your server crashes before the API call completes, the email is not queued on Resend's side. For guaranteed delivery, consider using a background job queue (BullMQ, Inngest, Trigger.dev) to persist the send intent before making the Resend API call.",
      },
    ],
  },
  {
    slug: "connect-nextjs-react-with-supabase",
    title: "How to Connect Next.js with Supabase: Auth, Database & Real-Time (2026)",
    excerpt:
      "A comprehensive guide to integrating Supabase with Next.js or React — covering database queries, authentication, Row Level Security, and real-time subscriptions.",
    content: `
To connect Next.js to Supabase: install \`@supabase/supabase-js\` and \`@supabase/ssr\`, add your project URL and publishable key to \`.env.local\`, create a browser client and a server client, and add a \`proxy.ts\` file (called \`middleware.ts\` before Next.js 16) that refreshes the user's session on each request. Then enable Row Level Security on every table so the public key can only reach the rows each user is allowed to see.

This guide walks through each step for the Next.js App Router, plus database queries, authentication, file uploads and real-time updates. It's current for Next.js 16 and Supabase's publishable and secret API keys.

## What Is Supabase?

Supabase is an open-source backend-as-a-service built on top of PostgreSQL. It bundles four major services under a single project:

- **Database** — a fully managed PostgreSQL instance with a built-in REST and GraphQL API, generated automatically from your schema
- **Auth** — user management with email/password, magic links, OAuth providers (Google, GitHub, etc.), and phone auth
- **Storage** — an S3-compatible file storage service with access policies tied to your database permissions
- **Realtime** — a WebSocket layer that lets clients subscribe to database changes as they happen

Unlike Firebase, which is a NoSQL document store, Supabase gives you a real relational database with foreign keys, joins, and full SQL power. That makes it a substantially better fit for the structured data most applications actually need.

## When to Use Supabase

Supabase is a strong default choice for any full-stack application where you want a complete backend without managing your own infrastructure. It's particularly well-suited for:

- **SaaS products** that need multi-tenant data isolation via Row Level Security
- **Applications with complex data relationships** that benefit from SQL and joins
- **Projects that need auth, database, and file storage** from a single provider
- **Prototypes and MVPs** where speed of development matters more than custom infrastructure

The free tier (500 MB database, 1 GB storage, 50,000 monthly active users) is generous enough to take a project from zero to early revenue.

## Step 1: Create a Supabase Project and Get Your Credentials

![Supabase new organization creation screen — Name, Type, and Plan selection](/images/blog/connect-nextjs-react-with-supabase/pasted-image.png)

Go to [supabase.com](https://supabase.com), sign in, and click **New Project**. Give it a name, choose a region close to your users, and set a strong database password (save this — you'll need it for direct Postgres connections).

Once the project is provisioned (about 30 seconds), open **Project Settings → API Keys**. You'll need two values:

- **Project URL** — something like \`https://abcdefgh.supabase.co\`
- **Publishable key** — starts with \`sb_publishable_\`. It's safe to use in client-side code as long as Row Level Security is enabled on your tables. Older projects show a legacy **anon** key (a long JWT) instead; it works the same way in the code below.

Keep the **secret key** (\`sb_secret_...\`, or the legacy **service_role** key) private. It bypasses RLS entirely and should only be used in server-side code where you explicitly need admin access to the database.

## Step 2: Install the SDK and Configure Environment Variables

![Supabase project API Settings showing Project URL, anon public key, and service role key](/images/blog/connect-nextjs-react-with-supabase/image-2.webp)

![VS Code editor with .env.local file open — NEXT_PUBLIC_SUPABASE_URL and keys configured](/images/blog/connect-nextjs-react-with-supabase/pasted-image-3.png)

\`\`\`bash
npm install @supabase/supabase-js @supabase/ssr
\`\`\`

Create a \`.env.local\` file in your project root (add it to \`.gitignore\` if it isn't already):

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-key-here
\`\`\`

The \`NEXT_PUBLIC_\` prefix exposes these variables to the browser bundle. The publishable key is intentionally public — it's designed to be used in client-side code. Never give the secret key a \`NEXT_PUBLIC_\` name. Its permissions are limited by Row Level Security policies on your database tables.

## Step 3: Initialize the Client

Create \`src/lib/supabase.ts\`:

\`\`\`typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);
\`\`\`

Import this singleton wherever you need database or auth access. For plain React (Vite or Create React App) this single file is all you need. For Next.js App Router, you'll use a different setup covered below — but this client is still the right starting point for React-only projects.

## Step 4: Database CRUD Operations

Supabase's query builder mirrors SQL closely. Here are the four essential operations.

### Select (Read)

\`\`\`typescript
const { data, error } = await supabase
  .from('posts')
  .select('id, title, content, created_at')
  .order('created_at', { ascending: false })
  .limit(10);
\`\`\`

### Insert (Create)

\`\`\`typescript
const { data, error } = await supabase
  .from('posts')
  .insert({ title: 'My First Post', content: 'Hello world', user_id: userId })
  .select()
  .single();
\`\`\`

The \`.select().single()\` chain returns the newly created row — useful when you need the auto-generated \`id\`.

### Update

\`\`\`typescript
const { error } = await supabase
  .from('posts')
  .update({ title: 'Updated Title' })
  .eq('id', postId);
\`\`\`

### Delete

\`\`\`typescript
const { error } = await supabase
  .from('posts')
  .delete()
  .eq('id', postId);
\`\`\`

Always handle the \`error\` return value. A common mistake is checking \`data\` before checking \`error\` — the error object tells you whether a query failed and why, including RLS policy violations.

## Step 5: Authentication — Email/Password Signup and Login

Supabase Auth ships with pre-built flows for the most common authentication methods.

### Sign Up

\`\`\`typescript
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securepassword123',
  options: {
    data: { full_name: 'Jane Smith' },   // stored in auth.users.raw_user_meta_data
  },
});

if (error) {
  console.error('Signup error:', error.message);
} else {
  console.log('User created:', data.user?.id);
}
\`\`\`

By default, Supabase sends a confirmation email. The user is not considered active until the link is clicked. You can disable email confirmation in **Authentication → Settings** for development, but always enable it in production.

### Sign In

\`\`\`typescript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'securepassword123',
});

if (data.session) {
  console.log('Logged in:', data.session.user.id);
}
\`\`\`

### Sign Out

\`\`\`typescript
await supabase.auth.signOut();
\`\`\`

### Listening to Auth State Changes

\`\`\`typescript
const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN') { /* update UI */ }
  if (event === 'SIGNED_OUT') { /* redirect to login */ }
});

// Clean up on component unmount
return () => subscription.unsubscribe();
\`\`\`

## Step 6: Next.js App Router Setup With @supabase/ssr

The single \`createClient\` approach works for React SPAs, but Next.js App Router has both server and client components, Server Actions, and middleware — each running in a different context with different cookie access. Supabase provides \`@supabase/ssr\` to handle this correctly.

You installed \`@supabase/ssr\` in Step 2.

### Browser Client (Client Components)

\`\`\`typescript
// src/lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
\`\`\`

Use this in any \`'use client'\` component. It reads and writes cookies in the browser, keeping the session in sync.

### Server Client (Server Components, Route Handlers, Server Actions)

\`\`\`typescript
// src/lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}
\`\`\`

### Proxy (Middleware) for Session Refresh

Without this file, a server component can render with an expired session. In Next.js 16, add \`src/proxy.ts\` (in Next.js 15 and earlier the file is \`src/middleware.ts\` and the function is named \`middleware\`):

\`\`\`typescript
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Verifies the token and refreshes the session if needed.
  // Don't run other code between createServerClient and this call.
  await supabase.auth.getClaims();
  return supabaseResponse;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
\`\`\`

This refreshes short-lived access tokens before your page renders, which prevents users from appearing logged out on the first server render.

### Protecting a Page in a Server Component

Use \`getClaims()\` to check who is logged in on the server. It verifies the token's signature, so it's safe to trust for authorization. Don't use \`getSession()\` in server code for this: it reads the cookie without verifying it.

\`\`\`typescript
// src/app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect('/login');

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title')
    .order('created_at', { ascending: false });

  return <PostList posts={posts ?? []} />;
}
\`\`\`

Because the server client sends the user's session, RLS policies apply here exactly as they do in the browser. Use \`getUser()\` instead only when you need the latest user record from the Auth server, since it costs a network request.

## Step 7: Row Level Security

Row Level Security (RLS) is PostgreSQL's mechanism for enforcing per-row access rules at the database level. With RLS enabled, even if a bug in your application code accidentally exposes a query, the database itself will only return rows the authenticated user is allowed to see.

Enable RLS on a table and add a policy in the Supabase SQL editor:

\`\`\`sql
-- Enable RLS on the posts table
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Users can only read their own posts
CREATE POLICY "Users can view their own posts"
  ON posts FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert posts with their own user_id
CREATE POLICY "Users can insert their own posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update their own posts, and can't reassign them
CREATE POLICY "Users can update their own posts"
  ON posts FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
\`\`\`

\`auth.uid()\` is a Supabase built-in that returns the ID of the currently authenticated user from the JWT. With these policies in place, a query for \`posts\` using the anon key will only ever return rows where \`user_id\` matches the logged-in user — regardless of what filters the application code passes.

If inserts fail with \`new row violates row-level security policy\`, a policy is missing or the row's \`user_id\` doesn't match the logged-in user. Our guide to [fixing the row-level security policy error](/blog/fix-new-row-violates-row-level-security-policy-supabase) covers every variation, including upserts and storage uploads.

## Step 8: Real-Time Subscriptions

Supabase Realtime lets you subscribe to database changes using PostgreSQL's logical replication. Changes to any table — inserts, updates, deletes — are broadcast over a WebSocket to all subscribed clients.

\`\`\`typescript
const channel = supabase
  .channel('posts-changes')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'posts' },
    (payload) => {
      if (payload.eventType === 'INSERT') {
        setPosts(prev => [payload.new as Post, ...prev]);
      }
      if (payload.eventType === 'DELETE') {
        setPosts(prev => prev.filter(p => p.id !== payload.old.id));
      }
    }
  )
  .subscribe();

// Clean up on unmount
return () => { supabase.removeChannel(channel); };
\`\`\`

Before subscriptions work, add the table to Supabase's realtime publication. Run this in the SQL editor:

\`\`\`sql
alter publication supabase_realtime add table posts;
\`\`\`

Realtime respects RLS, so each user only receives changes to rows their SELECT policy allows.

## Step 9: File Uploads With Supabase Storage

![Supabase Storage dashboard alongside real-time database update workflow diagram](/images/blog/connect-nextjs-react-with-supabase/4.webp)

Create a storage bucket in **Storage → New Bucket**. Set it to private unless files need to be publicly accessible.

\`\`\`typescript
// Upload a file
const { data, error } = await supabase.storage
  .from('avatars')
  .upload(\`\${userId}/avatar.png\`, file, {
    contentType: 'image/png',
    upsert: true,
  });

// Get a public URL (for public buckets)
const { data: { publicUrl } } = supabase.storage
  .from('avatars')
  .getPublicUrl(\`\${userId}/avatar.png\`);

// Get a signed URL (for private buckets, valid for 1 hour)
const { data: { signedUrl } } = await supabase.storage
  .from('avatars')
  .createSignedUrl(\`\${userId}/avatar.png\`, 3600);
\`\`\`

Storage access is controlled by storage policies, similar in syntax to RLS. A common policy for user avatars: allow a user to upload and read files only under their own \`user_id\` path.

## Common Mistakes

### Using the Anon Key Server-Side Without RLS

The anon key is safe on the client because RLS limits what it can access. But if you use it in a Server Action or Route Handler without RLS enabled on your tables, every authenticated user can query every row — including other users' data.

**Fix:** Enable RLS on every table that contains user data. Use the Supabase dashboard's **Advisors → Security** tab to get a report of tables with RLS disabled.

### Not Refreshing the Session in the Proxy

If you skip the \`proxy.ts\` (or \`middleware.ts\`) setup, server components render with a stale or expired session. The user appears logged out on the first server render even though their browser has a valid session cookie.

**Fix:** Add the proxy file from Step 6 above. This is the most common source of "auth works in client components but not server components" confusion.

### Fetching Data in Client Components When Server Components Would Work

Many developers default to \`useEffect\` + Supabase client for all data fetching. In Next.js App Router, Server Components can fetch data directly without a loading state, waterfall, or client-side JavaScript.

**Fix:** Use the server client in Server Components for initial data loads. Reserve the browser client for mutations, real-time subscriptions, and auth state changes that must happen on the client.

## Frequently Asked Questions

**What's the difference between the publishable key and the anon key?**
Both are public keys for client-side code, and both rely on RLS for security. The publishable key (\`sb_publishable_...\`) is Supabase's newer key format and can be rotated without downtime; the anon key is the legacy JWT-based key. New projects should use the publishable key.

**Should I use middleware.ts or proxy.ts?**
Next.js 16 renamed middleware to proxy: the file is \`proxy.ts\` and the exported function is \`proxy\`. On Next.js 15 and earlier, use \`middleware.ts\` with a function named \`middleware\`. The Supabase code inside is the same.

**Is the publishable key safe to commit to a public repository?**
The publishable key is designed to be public — it identifies your project, not your access level. It's safe to expose it in client-side code. What makes it safe is RLS. Without RLS on your tables, the anon key grants full read/write access to all rows, which is why enabling RLS is non-negotiable for any production application.

**What's the difference between \`createClient\` from \`@supabase/supabase-js\` and from \`@supabase/ssr\`?**
The base \`createClient\` stores the session in localStorage, which doesn't work in server environments. The \`@supabase/ssr\` variants (\`createBrowserClient\` and \`createServerClient\`) use cookies instead, enabling the session to be read by both browser and server code in Next.js.

**Can I use Supabase with a React app that isn't Next.js?**
Yes. The base \`@supabase/supabase-js\` client works in any JavaScript environment — Vite, Create React App, React Native, or plain HTML. The \`@supabase/ssr\` package is specifically for server-rendering frameworks like Next.js, Remix, and SvelteKit.

**How do I handle database migrations as my schema changes?**
Supabase integrates with the Supabase CLI and supports migration files that you can version control alongside your application code. Run \`supabase db diff\` to generate a migration from schema changes, then \`supabase db push\` to apply it. For teams, this is the recommended approach over manually editing tables in the dashboard.

**Does Supabase support full-text search?**
Yes. PostgreSQL has built-in full-text search using \`tsvector\` and \`tsquery\`. Supabase exposes this through the \`.textSearch()\` method on the query builder. For more advanced search (fuzzy matching, relevance ranking, multi-language), you can use the \`pg_trgm\` extension, which Supabase supports out of the box.

## Build Production-Grade Supabase Applications With Amex Technology

Setting up Supabase correctly is the beginning. A production application needs a hardened schema with proper indexes, RLS policies that cover every access pattern, a migration strategy that works with CI/CD, and monitoring that alerts you when query performance degrades.

At **Amex Technology**, we design and build full-stack applications on the Next.js and Supabase stack — from schema design and RLS policy architecture to the deployment pipeline and observability layer. If you're starting a new project or scaling an existing one, we'd be glad to help you get it right from the foundation.

Explore our [web app development](/services/web-development) and [SaaS development](/services/saas-development) services, see our [portfolio](/portfolio), or [get in touch](/contact) to talk through your project. Already have a Supabase app that's misbehaving? Our [24-hour fix service](/fix) can help.
    `,
    category: "Engineering",
    tags: ["Next.js", "React", "Supabase", "Database", "Authentication", "Full Stack"],
    readTime: "12 min read",
    publishedAt: "2025-05-20",
    gradientFrom: "#22c55e",
    gradientTo: "#3b82f6",
    featured: true,
    image: "/images/blog/connect-nextjs-react-with-supabase/mainimage-v2.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-10-18",
    keywords: ["supabase next js", "nextjs supabase", "supabase nextjs auth", "@supabase/ssr", "supabase publishable key", "Next.js 16 proxy supabase"],
    metaTitle: "Supabase + Next.js: Complete Setup Guide (2026)",
    metaDescription: "Connect Supabase to Next.js step by step: where to find your project URL and anon (publishable) key, @supabase/ssr clients, auth, RLS and real-time.",
    faq: [
      {
        question: "What's the difference between the Supabase publishable key and the anon key?",
        answer: "Both are public keys for client-side code, and both rely on Row Level Security for protection. The publishable key (sb_publishable_...) is the newer format and can be rotated without downtime; the anon key is the legacy JWT-based key. New projects should use the publishable key.",
      },
      {
        question: "Should I use middleware.ts or proxy.ts with Supabase in Next.js?",
        answer: "Next.js 16 renamed middleware to proxy, so the file is proxy.ts and the exported function is proxy. On Next.js 15 and earlier, use middleware.ts with a function named middleware. The Supabase session-refresh code inside is the same.",
      },
      {
        question: "Should I use getClaims, getUser or getSession on the server?",
        answer: "Use getClaims() to check who is logged in; it verifies the token's signature. Use getUser() only when you need the latest user record from the Auth server. Don't trust getSession() in server code, because it reads the cookie without verifying it.",
      },
      {
        question: "Is the publishable key safe to commit to a public repository?",
        answer: "The publishable key is designed to be public — it identifies your project, not your access level. It's safe to expose it in client-side code. What makes it safe is RLS. Without RLS on your tables, the anon key grants full read/write access to all rows, which is why enabling RLS is non-negotiable for any production application.",
      },
      {
        question: "What's the difference between createClient from @supabase/supabase-js and from @supabase/ssr?",
        answer: "The base createClient stores the session in localStorage, which doesn't work in server environments. The @supabase/ssr variants (createBrowserClient and createServerClient) use cookies instead, enabling the session to be read by both browser and server code in Next.js.",
      },
      {
        question: "Can I use Supabase with a React app that isn't Next.js?",
        answer: "Yes. The base @supabase/supabase-js client works in any JavaScript environment — Vite, Create React App, React Native, or plain HTML. The @supabase/ssr package is specifically for server-rendering frameworks like Next.js, Remix, and SvelteKit.",
      },
      {
        question: "How do I handle database migrations as my schema changes?",
        answer: "Supabase integrates with the Supabase CLI and supports migration files that you can version control alongside your application code. Run supabase db diff to generate a migration from schema changes, then supabase db push to apply it. For teams, this is the recommended approach over manually editing tables in the dashboard.",
      },
      {
        question: "Does Supabase support full-text search?",
        answer: "Yes. PostgreSQL has built-in full-text search using tsvector and tsquery. Supabase exposes this through the .textSearch() method on the query builder. For more advanced search (fuzzy matching, relevance ranking, multi-language), you can use the pg_trgm extension, which Supabase supports out of the box.",
      },
    ],
  },
  {
    slug: "how-to-connect-github-with-lovable",
    title: "How to Connect GitHub With Lovable (2026 Step-by-Step Guide)",
    excerpt:
      "Sync your Lovable project to GitHub in a few clicks — set up two-way sync, work locally, and keep real version control. A clear step-by-step guide.",
    content: `
## Why Connect Lovable to GitHub

Lovable lets you build a full app from a chat prompt, but by default that code lives inside Lovable's editor. Connecting your project to GitHub gives the code a real, version-controlled home that you own.

Once connected, every change you make in Lovable is committed to your repository, and any change you push to GitHub flows back into Lovable. You can work locally in your own editor, collaborate with other developers, review changes as pull requests, and keep a full history.

If you plan to grow the project beyond a prototype, this is the first step. This guide covers how to connect GitHub to Lovable (also called linking Lovable to GitHub — it's the same connection), how the two-way sync works, how to push your code, and how to fix the issues people hit most.

## Before You Start

Make sure you have:

- A **Lovable project** you want to sync
- A **GitHub account** (the free plan is fine)
- Permission to create repositories on the account or organization you want to use

GitHub sync is available on all Lovable plans. You don't need to know Git commands to connect the two — Lovable handles the initial setup for you.

## Where Is the GitHub Sync Button in Lovable?

Lovable has moved the GitHub button out of the top bar. Today you'll find it in two places:

- **Project settings → Git → GitHub** — the main place to connect GitHub to Lovable, link the project to a repository and manage the sync.
- **The "+" button in the chat → Project → GitHub** — a shortcut to the same screen.

The first time, your workspace also needs a GitHub connection, which lives under **Workspace settings → Git → GitHub**. Step 1 below sets that up.

## Step 1: Add a GitHub Connection to Your Workspace

In Lovable, open **Workspace settings → Git → GitHub** and click **Add connection**, then **Add account**. A GitHub window opens where you install and authorize the Lovable GitHub app.

## Step 2: Authorize Lovable on GitHub

![GitHub authorization screen requesting Lovable repository permissions — Authorize Lovable button](/images/blog/how-to-connect-github-with-lovable/2.webp)

You'll be redirected to GitHub to install and authorize the Lovable app. GitHub asks which account or organization to install it on, and whether to grant access to **all repositories** or **only select repositories**.

Approve the permissions with **Install & Authorize** and you'll be sent back to Lovable, where the GitHub account now appears under your workspace connections.

## Step 3: Connect Your Lovable Project to GitHub

![Lovable Create New Repository screen — repository name, Public/Private toggle, and Create Repository button](/images/blog/how-to-connect-github-with-lovable/3.webp)

Open your project and go to **Project settings → Git → GitHub**. Under **Accounts**, click **Connect** next to the GitHub account you just added.

Lovable creates a new repository for the project (private by default), pushes the current code into it and starts two-way sync automatically. Within a few seconds your code appears on GitHub.

### Can I connect an existing GitHub repo to Lovable?

Not directly. Lovable's GitHub sync always creates a new repository the first time you connect a project. To bring an existing repo into Lovable, download it as a ZIP on GitHub (**Code → Download ZIP**), import it into a new Lovable project with **Upload code**, and then connect that project to GitHub as above.

## Step 4: How Two-Way Sync Works

![Two-way synchronization workflow between Lovable, GitHub, and your local developer machine](/images/blog/how-to-connect-github-with-lovable/4.webp)

After connecting, Lovable and GitHub stay in sync automatically:

- Edits you make **in Lovable** are committed and pushed to the connected branch.
- Commits pushed **to GitHub** (from your machine or a teammate) are pulled back into Lovable.

Lovable syncs **one branch at a time**. By default that's the repository's default branch (usually \`main\`). You can switch to another branch, or create a new one, from the branch picker in the Git settings. You can't switch branches while Lovable is in the middle of editing the project.

This is what makes a hybrid workflow possible — non-technical teammates keep prompting in Lovable while developers work in a proper local environment, and both sides see the same code.

## Working Locally After Connecting

![Complete workflow: Lovable Project → Connect GitHub → Clone Repository → Develop Locally → Push → Auto-Sync to Lovable](/images/blog/how-to-connect-github-with-lovable/5.webp)

To edit the project on your own machine, clone the repository:

\`\`\`bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
\`\`\`

Make your changes, then commit and push:

\`\`\`bash
git add .
git commit -m "Update landing page copy"
git push origin main
\`\`\`

Your push flows straight back into Lovable, as long as you push to the branch Lovable is currently syncing.

## How to Export or Download Code From Lovable

If you want a copy of your code without setting up GitHub, Lovable lets you download it directly on paid plans:

- **Project settings → Git → Download codebase**, or
- In the code editor, click **Download codebase** at the bottom of the file tree.

You get the full project as an archive you can unzip, run with \`npm install\` and \`npm run dev\`, or hand to a developer. GitHub sync is still the better option if you'll keep building, because every change stays in version control.

## Renaming, Moving or Disconnecting the Repository

- **Rename the repository** (or your GitHub user or organization): sync keeps working. Lovable detects the rename and updates the connection.
- **Transfer the repo to another account or organization:** sync only continues if your Lovable workspace also has a GitHub connection for the new owner. Otherwise Lovable disconnects the project.
- **Delete the repo:** the connection breaks and the project stops syncing.
- **Disconnect:** open the menu on the repository connection in **Project settings → Git** and choose **Disconnect**. Sync stops, but the repository stays on GitHub with its full history, and the project stays in Lovable.

## Common Issues and Fixes

**"I can't find the GitHub button."** It's no longer in the top bar. Go to **Project settings → Git → GitHub**, or use the "+" button in the chat and choose **Project → GitHub**.

**"Lovable can't connect to my GitHub account."** Check that the account is added under **Workspace settings → Git → GitHub**, and that the Lovable app is still installed on GitHub (**Settings → Applications → Installed GitHub Apps**).

**Changes aren't syncing.** Confirm you pushed to the branch Lovable is syncing (usually \`main\`). Lovable syncs one branch at a time; commits on other branches won't appear until you switch to that branch in Lovable.

**Merge conflicts.** If you and Lovable edit the same lines, Git can conflict. Resolve it locally, commit, and push — Lovable picks up the resolved version.

## Frequently Asked Questions

**Do I need to know Git to connect Lovable to GitHub?**
No. Lovable sets up the repository and the first commit for you. You only need Git if you want to work locally, and even then the basic clone, commit, and push commands are enough.

**Is the GitHub sync two-way?**
Yes. Changes in Lovable are pushed to GitHub, and changes pushed to GitHub are pulled back into Lovable automatically, as long as they're on the connected branch.

**Where is the GitHub sync button in Lovable?**
In **Project settings → Git → GitHub**, or through the "+" button in the chat under **Project → GitHub**. The first time, add a GitHub connection under **Workspace settings → Git → GitHub**.

**Can I connect a private repository?**
The repositories Lovable creates are private by default. Connecting a repository that already exists isn't supported; import its code with **Upload code** instead and let Lovable create a new repo.

**Can I export code from Lovable without GitHub?**
Yes, on paid plans. Use **Download codebase** in **Project settings → Git** or at the bottom of the file tree in the code editor.

**What happens to my code if I disconnect GitHub?**
Your code stays in both places. Disconnecting stops the sync, but the GitHub repository keeps its full history and the Lovable project keeps its current code.

**Can multiple developers work on the same Lovable project through GitHub?**
Yes. That's the main benefit — developers work through GitHub with branches and pull requests while the project stays editable in Lovable.

## Take Your Projects Further With Amex Technology

Connecting Lovable to GitHub is the bridge between a prototype and a production codebase. From there you'll want proper branching, CI/CD, staging environments, and a deployment setup that scales.

At **Amex Technology**, we help teams take Lovable and no-code projects into professional, maintainable production apps. Whether you're wiring up GitHub, adding a [custom domain to Lovable](/blog/how-to-connect-custom-domain-with-lovable), or rebuilding for scale, we can help.

Explore our [software development services](/services), see our [Portfolio](/portfolio), or [get in touch](/contact) to talk through your project.
    `,
    category: "Tutorial",
    tags: ["Lovable", "GitHub", "Version Control"],
    readTime: "6 min read",
    publishedAt: "2026-07-12",
    gradientFrom: "#8b5cf6",
    gradientTo: "#9C7208",
    featured: false,
    image: "/images/blog/how-to-connect-github-with-lovable/1.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-12-03",
    keywords: ["Lovable", "GitHub", "Version Control", "connect GitHub to Lovable", "Lovable GitHub sync", "Lovable GitHub integration", "export code from Lovable"],
    metaTitle: "Lovable GitHub Integration: Connect, Sync & Push Code",
    metaDescription: "How to connect Lovable to GitHub: where the sync button is, two-way sync and branches, pushing code, exporting without GitHub, and common fixes.",
    faq: [
      {
        question: "Do I need to know Git to connect Lovable to GitHub?",
        answer: "No. Lovable sets up the repository and the first commit for you. You only need Git if you want to work locally, and even then the basic clone, commit, and push commands are enough.",
      },
      {
        question: "Is the GitHub sync two-way?",
        answer: "Yes. Changes in Lovable are pushed to GitHub, and changes pushed to GitHub are pulled back into Lovable automatically, as long as they're on the connected branch.",
      },
      {
        question: "Where is the GitHub sync button in Lovable?",
        answer: "In Project settings → Git → GitHub, or through the + button in the chat under Project → GitHub. The first time, add a GitHub connection under Workspace settings → Git → GitHub.",
      },
      {
        question: "Can I connect a private repository?",
        answer: "The repositories Lovable creates are private by default. Connecting a repository that already exists isn't supported; import its code with Upload code instead and let Lovable create a new repo.",
      },
      {
        question: "Can I export code from Lovable without GitHub?",
        answer: "Yes, on paid plans. Use Download codebase in Project settings → Git or at the bottom of the file tree in the code editor.",
      },
      {
        question: "What happens to my code if I disconnect GitHub?",
        answer: "Your code stays in both places. Disconnecting stops the sync, but the GitHub repository keeps its full history and the Lovable project keeps its current code.",
      },
      {
        question: "Can multiple developers work on the same Lovable project through GitHub?",
        answer: "Yes. That's the main benefit — developers work through GitHub with branches and pull requests while the project stays editable in Lovable.",
      },
    ],
  },
  {
    slug: "how-to-connect-custom-domain-with-lovable",
    title: "How to Connect a Custom Domain to Lovable (2026 Step-by-Step Guide)",
    excerpt:
      "Point your custom domain to a Lovable project — publish, connect the domain, set the DNS records, and enable HTTPS. A clear step-by-step walkthrough.",
    content: `
## Why Use a Custom Domain

By default, a Lovable project lives on a \`.lovable.app\` subdomain. That's fine for testing, but a custom domain — your own \`yourbrand.com\` — is what makes the project look professional, builds trust, and helps with SEO and brand recall.

The good news: connecting a domain to Lovable takes just a few steps. You publish the project, tell Lovable which domain to use, add a couple of DNS records at your registrar, and wait for HTTPS to switch on. This guide covers the whole process and the issues people hit most.

## Before You Start

You'll need:

- A **published Lovable project** (custom domains only work after publishing)
- A **domain** you own, registered at any registrar (GoDaddy, Namecheap, Cloudflare, and so on)
- Access to that registrar's **DNS settings** — this is where you'll add records

You don't need to transfer your domain to Lovable. You keep it where it is and simply point the DNS at Lovable.

## Step 1: Publish Your Lovable Project

In the Lovable editor, click **Publish** (top-right). This pushes your project live on its default \`.lovable.app\` URL. Confirm the site loads there before moving on — the custom domain simply points at this published version.

## Step 2: Add Your Domain in Lovable

![Lovable Domains & Branding screen — Connect Custom Domain button with CNAME and TXT DNS records](/images/blog/how-to-connect-custom-domain-with-lovable/2.webp)

Open **Project Settings** and find the **Domains** section. Click **Connect domain** (or **Add custom domain**) and enter the exact domain you want to use — for example \`yourbrand.com\` or \`www.yourbrand.com\`.

Lovable then shows you the **exact DNS records** to add. Leave this screen open — you'll copy these values into your registrar next. The values Lovable displays are the source of truth; use those rather than any generic ones.

## Step 3: Add the DNS Records at Your Registrar

![DNS records diagram for custom domain: A Record, CNAME, DNS Verification TXT, and SSL Certificate](/images/blog/how-to-connect-custom-domain-with-lovable/3.webp)

Log into your domain registrar and open its **DNS management** page. Add the records Lovable gave you. Typically that means one of:

- **Root / apex domain** (\`yourbrand.com\`) — an **A record** pointing to the IP address Lovable shows.
- **Subdomain** (\`www.yourbrand.com\`) — a **CNAME record** pointing to the target Lovable shows.

Enter each record exactly as displayed (host/name, type, and value). If you want both the root and \`www\` to work, add both records, then save.

If your registrar is Cloudflare, set the record to **DNS only** (grey cloud) while connecting so the proxy doesn't block verification. For a full Cloudflare walkthrough, see our [Cloudflare DNS setup guide](/blog/how-to-setup-cloudflare-dns).

## Step 4: Verify and Wait for HTTPS

![Lovable Domain Status dashboard showing Verified & Active with SSL Certificate and HTTPS Enabled](/images/blog/how-to-connect-custom-domain-with-lovable/4.webp)

Back in Lovable, the domain status moves to **verifying**. Once the DNS records are detected, Lovable issues an SSL certificate automatically and your site becomes available over **https://** at your custom domain.

DNS changes can take anywhere from a few minutes to 48 hours to propagate, though in practice it's usually under an hour.

## Verifying It Works

![Lovable publishing workflow: Publish Project → Add Custom Domain → Configure DNS → Verify Domain → Enable HTTPS → Website Live](/images/blog/how-to-connect-custom-domain-with-lovable/5.webp)

Open your domain in a browser. You should see your Lovable site load with a padlock (valid HTTPS). To confirm the record has propagated, check it with a tool like whatsmydns.net and make sure it resolves to the value Lovable gave you.

## Common Issues and Fixes

**Domain stuck on "verifying."** The DNS records probably don't match. Re-open the Lovable domains screen and compare each value character-for-character with your registrar. A stray dot or the wrong record type is the usual culprit.

**Site works on \`www\` but not the root (or vice versa).** You only added one of the two records. Add both the apex (A) and \`www\` (CNAME), and set your preferred version as the primary.

**No HTTPS or certificate error.** SSL is issued after DNS verifies, so give it time. On Cloudflare, keep the record DNS-only during setup so the certificate can validate.

**Old site still showing.** That's browser or DNS caching. Try an incognito window, flush your DNS, and let propagation finish.

## Frequently Asked Questions

**Do I have to transfer my domain to Lovable?**
No. You keep your domain at its current registrar and just point the DNS records at Lovable. Nothing about ownership changes.

**How long does it take for the domain to work?**
Usually under an hour, but DNS propagation can officially take up to 48 hours. HTTPS turns on automatically once Lovable verifies the records.

**Do I need to buy an SSL certificate?**
No. Lovable provisions and renews a free SSL certificate for your custom domain automatically once the DNS is verified.

**Can I use both the root domain and www?**
Yes. Add the A record for the root domain and a CNAME for \`www\`, then choose which one is primary — the other redirects to it.

**My domain is at GoDaddy — does that work?**
Yes, any registrar works. Add the records in GoDaddy's DNS manager. If you also deploy elsewhere, our [Vercel + GoDaddy guide](/blog/connect-vercel-app-godaddy-domain) covers the same DNS concepts step by step.

## Take Your Projects Further With Amex Technology

A custom domain makes your Lovable project feel real — but a professional launch also means analytics, SEO, performance, and a plan for when the app outgrows no-code.

At **Amex Technology**, we help founders and businesses take Lovable projects to production — from [connecting GitHub](/blog/how-to-connect-github-with-lovable) and custom domains to full rebuilds.

Explore our [software development services](/services), see our [Portfolio](/portfolio), or [get in touch](/contact) to talk through your project.
    `,
    category: "DevOps",
    tags: ["Lovable", "Custom Domain", "DNS"],
    readTime: "7 min read",
    publishedAt: "2026-07-14",
    gradientFrom: "#0ea5e9",
    gradientTo: "#6366f1",
    featured: false,
    image: "/images/blog/how-to-connect-custom-domain-with-lovable/1.webp",
    author: { name: "Amex Technology Team", url: "https://amextechnology.com/about" },
    updatedAt: "2026-07-14",
    keywords: ["Lovable", "Custom Domain", "DNS", "connect custom domain to Lovable", "Lovable custom domain"],
    metaTitle: "How to Add a Custom Domain to Lovable (2026 Guide)",
    metaDescription: "Add a custom domain to your Lovable project: publish, connect the domain, set A/CNAME DNS records, enable HTTPS, and fix propagation issues.",
    faq: [
      {
        question: "Do I have to transfer my domain to Lovable?",
        answer: "No. You keep your domain at its current registrar and just point the DNS records at Lovable. Nothing about ownership changes.",
      },
      {
        question: "How long does it take for the domain to work?",
        answer: "Usually under an hour, but DNS propagation can officially take up to 48 hours. HTTPS turns on automatically once Lovable verifies the records.",
      },
      {
        question: "Do I need to buy an SSL certificate?",
        answer: "No. Lovable provisions and renews a free SSL certificate for your custom domain automatically once the DNS is verified.",
      },
      {
        question: "Can I use both the root domain and www?",
        answer: "Yes. Add the A record for the root domain and a CNAME for www, then choose which one is primary — the other redirects to it.",
      },
      {
        question: "My domain is at GoDaddy — does that work?",
        answer: "Yes, any registrar works. Add the records in GoDaddy's DNS manager. The DNS concepts are the same across registrars.",
      },
    ],
  }
];
