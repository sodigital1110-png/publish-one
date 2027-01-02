import { site } from "./site";
import { startingPrices, designPrices, inr } from "./pricing";

// Three more price pages (25 Dec 2026), same format and rules as app/lib/gapPages.js and gapPages2.js.
// Why: in Search Console (3 months to 24 Dec) the site's price pages are the ones already in Google's top 10
// (/social-media-handling-charges 5.7, /facebook-instagram-boosting-price 6.8, /website-banane-ka-kharcha 6.9,
// /website-under-5000 4.7), while the "agency in Kolkata" pages sit at 50–90 for want of links from other sites.
// Google India autocomplete (25 Dec 2026) suggests each phrase below, and no page here answered it:
//   "seo charges in india", "seo charges per month", "seo price in india", "seo cost per month in india",
//   "monthly seo packages india"                                       → /seo-charges-per-month
//   "digital marketing charges per month", "digital marketing charges in india", "digital marketing cost in india",
//   "digital marketing packages in india"                              → /digital-marketing-charges
//   "poster design price in india", "banner design price in india", "banner design price list in india",
//   "social media post design price in india"                          → /poster-banner-design-price
// Every rupee figure is a published starting price from app/lib/pricing.js, or those prices added up. No prices of
// other agencies or freelancers, no Meta or Google ad rates, no tax lines. Results come only from app/lib/caseStudies.js.

const post = startingPrices["graphic-design"].price; // ₹199 a post, poster or banner design
const reel = startingPrices["video-editing"].price; // ₹299 a reel edit
const seo = startingPrices["seo-services-india"].price; // ₹1,999 a month
const web = startingPrices["web-development"].price; // ₹4,999 once
const sum = (...n) => inr(n.reduce((a, b) => a + b, 0));

export const gapPages3 = [
  // ───────────── SEO charges ─────────────
  {
    slug: "seo-charges-per-month",
    updated: "2026-12-25",
    name: "SEO charges per month",
    eyebrow: "SEO prices in India",
    metaTitle: "SEO Charges Per Month in India: From ₹1,999",
    metaDescription:
      "SEO charges in India explained: what a monthly plan costs, what ₹1,999 a month covers, what makes SEO cost more, and warning signs in cheap packages.",
    h1: "SEO Charges Per Month in India, and What ₹1,999 Gets You",
    lead:
      "SEO charges depend on how many pages, keywords and locations you want to rank for, and on how much work your website needs first. At SO Digital a monthly SEO plan starts at ₹1,999, and every plan begins with a free SEO audit report, so you see the problems before you pay. Bigger plans are quoted in writing within 24 hours.",
    priceTag: { ...startingPrices["seo-services-india"], unit: "per month, starter SEO plan" },
    service: { name: "Monthly SEO services", price: seo, area: "india" },
    sections: [
      {
        id: "what-decides",
        h2: "What decides your monthly SEO charges",
        table: {
          columns: ["", "Costs less when", "Costs more when"],
          rows: [
            ["Pages to rank", "A few main service pages", "Many services, products or treatments"],
            ["Places", "One area or one city", "Several branches, cities or all of India"],
            ["Competition", "A specific service in your area", "Searches big companies also want"],
            ["Your website", "Already fast and working on phones", "Slow, broken or built so Google can't read it"],
            ["Writing", "You send the facts, we shape them", "Every page has to be written from scratch"],
            ["Languages", "One language", "English, Bengali and Hindi pages"],
          ],
        },
        paras: [
          "So two businesses can both be quoted fairly and pay very different amounts. A dentist who wants to be found in one neighbourhood needs far less work than an online store selling across India.",
        ],
      },
      {
        id: "starter-plan",
        h2: "What a ₹1,999-a-month SEO plan covers",
        paras: [
          "The starter plan suits a small business with a handful of main pages and one location, which is where most local businesses should begin.",
        ],
        list: [
          "A free SEO audit report of your website before you sign up",
          "Keyword research for the searches your customers really make",
          "Titles, descriptions, headings and internal links fixed on your main pages",
          "Speed, mobile, indexing and sitemap checks, with the fixes explained",
          "Your Google Business Profile set up properly for your area",
          "A short monthly report in plain language",
          "Full access to your own Google Search Console and analytics",
        ],
        links: [
          { href: "/services/seo-services-india", label: "Affordable SEO services in India" },
          { href: "/services/seo-geo-aeo", label: "SEO company in Kolkata" },
        ],
      },
      {
        id: "monthly-work",
        h2: "What you're paying for each month",
        table: {
          columns: ["Work", "Why it matters"],
          rows: [
            ["Fixing what Google can't read", "A page Google can't load properly can't rank, however good it is"],
            ["Improving one or two pages", "Pages that answer the searcher's question clearly move up first"],
            ["Google Business Profile posts and photos", "Most local customers choose from the map, not the list below it"],
            ["Listings and mentions on other sites", "Google trusts a business that other sites also talk about"],
            ["Checking rankings and enquiries", "So the next month's work goes where it pays"],
          ],
        },
      },
      {
        id: "compare-packages",
        h2: "How to compare SEO packages in India",
        table: {
          columns: ["Ask them", "A good answer", "A warning sign"],
          rows: [
            ["Which searches will you target?", "A short list of real searches with your area or service in them", "“All the keywords”"],
            ["What will you do this month?", "Named pages and fixes", "“Ongoing optimisation”"],
            ["Who owns the accounts?", "You do, and they're added as a user", "The agency opens them in its own name"],
            ["How many backlinks do I get?", "A few real listings and mentions", "Hundreds of links for a small fee"],
            ["Can you guarantee number one?", "No, and here's what we can measure", "Yes"],
            ["Is there a long lock-in?", "Terms agreed upfront, with a report every month", "Pay for a year before you see any work"],
          ],
        },
      },
      {
        id: "local-or-india",
        h2: "Local SEO or SEO across India: which do you need?",
        table: {
          columns: ["", "Local SEO", "SEO across India"],
          rows: [
            ["Your customers come from", "Your area or city", "Anywhere in the country"],
            ["Most of the work goes into", "Google Maps, reviews and area pages", "Content, more pages and links"],
            ["First improvements usually show", "Within weeks", "Over several months"],
            ["Starting price at SO Digital", `${inr(seo)} a month`, `${inr(seo)} a month, and most plans need more pages`],
          ],
        },
        links: [
          { href: "/services/google-business-profile", label: "Google Business Profile optimisation" },
          { href: "/services/ai-seo-services-india", label: "AI SEO for ChatGPT and Google AI" },
        ],
      },
      {
        id: "seo-or-ads",
        h2: "SEO charges or Google Ads spend?",
        paras: [
          "With Google Ads you pay for every click, and the enquiries stop the day the budget stops. With SEO you pay for the work, and a page that ranks keeps bringing visitors without paying per click. Many businesses run ads for quick enquiries while SEO builds up, then spend less on ads once the pages rank.",
        ],
        links: [{ href: "/services/google-ads", label: "Google Ads management in Kolkata" }],
      },
      {
        id: "results",
        h2: "SEO results from our clients",
        results: [
          { slug: "sougato-edutorial", value: "5.1", label: "Average Google position for Sougata Sir's Edutorial's new website in its first weeks" },
          { slug: "sougato-edutorial", value: "3x", label: "Organic reach within 60 days, Sougata Sir's Edutorial" },
          { slug: "carbonex", value: "3 languages", label: "Google profile posts in English, Hindi and Bengali for Carbonex" },
        ],
      },
      {
        id: "how",
        h2: "How to start",
        steps: [
          { title: "Send your website", text: `WhatsApp your website link to ${site.phoneDisplay}, or use the form below.` },
          { title: "Read your free audit", text: "You get a report of what's holding the site back, with the most important fixes first." },
          { title: "Choose a plan", text: "We agree the searches, pages and places to target, and you get the monthly price in writing." },
          { title: "See the first report", text: "At the end of the month you see what we did, what moved and what comes next." },
        ],
      },
    ],
    faqs: [
      { q: "What are SEO charges per month in India?", a: `They depend on the pages, places and competition involved. At SO Digital a monthly SEO plan starts at ${inr(seo)}, which suits a small business with one location. Bigger plans are quoted in writing within 24 hours, after a free audit.` },
      { q: "What does SEO cost for a small website?", a: `A small business site with a few main pages and one location can start on our ${inr(seo)}-a-month plan. If the website is slow or broken, fixing it may cost extra once, and we tell you that in the audit before you pay anything.` },
      { q: "Is ₹1,999 a month enough for SEO?", a: "For a local business with a few pages, yes, as a start: it covers the fixes and the local work that move rankings first. Searches that many large companies compete for need more pages and more months, and so a bigger plan." },
      { q: "Why are some SEO packages so cheap?", a: "Usually because the package is mostly automatic links from low-quality sites, which can harm your website, or because nothing is done after the first month. Ask what will be done this month and who owns your accounts." },
      { q: "How long before SEO starts paying back?", a: "Technical fixes and local SEO can show improvements within weeks. Meaningful gains for competitive searches usually take three to six months of steady work." },
      { q: "Do I have to pay for SEO forever?", a: "No. Many businesses do a few months of focused work, then move to a smaller plan that keeps pages up to date and the Google profile active." },
      { q: "Are your SEO charges different outside Kolkata?", a: "No. Our office is in Krishnapur, Kolkata, and we offer the same SEO plans to businesses anywhere in India, working on WhatsApp and video calls." },
    ],
    moreLinks: [
      { href: "/services/seo-services-india", label: "Affordable SEO services in India" },
      { href: "/free-seo-audit", label: "Free SEO audit report" },
      { href: "/digital-marketing-charges", label: "Digital marketing charges per month" },
      { href: "/services/google-business-profile", label: "Google My Business optimisation" },
      { href: "/pricing", label: "All our prices" },
    ],
    ctaTitle: "Get your free SEO audit and a monthly price",
  },

  // ───────────── Digital marketing charges ─────────────
  {
    slug: "digital-marketing-charges",
    updated: "2026-12-25",
    name: "Digital marketing charges",
    eyebrow: "Digital marketing prices",
    metaTitle: "Digital Marketing Charges Per Month in India",
    metaDescription:
      "Digital marketing charges per month in India, from published prices: posts ₹199, reels ₹299, SEO ₹1,999 a month, websites ₹4,999. Sample packages.",
    h1: "Digital Marketing Charges Per Month: Sample Packages from Real Prices",
    lead:
      "Digital marketing charges depend on which work you need each month: SEO, social media posts, reels, ads or a website. SO Digital publishes its starting prices, so the packages on this page are simple sums you can check yourself: posts from ₹199, reels from ₹299, SEO from ₹1,999 a month and a starter website from ₹4,999, paid once. Ad management, shoots and anything custom are quoted in writing within 24 hours.",
    service: { name: "Monthly digital marketing packages", area: "india" },
    sections: [
      {
        id: "sample-packages",
        h2: "Sample monthly digital marketing packages",
        table: {
          columns: ["Package", "What you get each month", "Starts at"],
          rows: [
            ["Social starter", "8 post designs and 2 reel edits", `${sum(8 * post, 2 * reel)} a month`],
            ["Local growth", "SEO plan, 8 post designs and 4 reel edits", `${sum(seo, 8 * post, 4 * reel)} a month`],
            ["Active brand", "SEO plan, 12 post designs and 8 reel edits", `${sum(seo, 12 * post, 8 * reel)} a month`],
            ["New business launch", "Starter website (once), then an SEO plan and 8 post designs", `${sum(web, seo, 8 * post)} in the first month, then ${sum(seo, 8 * post)} a month`],
          ],
        },
        paras: [
          "These totals add up our single-piece starting prices, using your own photos and clips. Monthly packs cost less for each design. Ad money, ad management, shoots, posting for you and replying to messages are not included, and are added only if you want them.",
        ],
      },
      {
        id: "two-bills",
        h2: "Agency charges and ad spend are two separate bills",
        table: {
          columns: ["Bill", "Paid to", "Who decides the amount"],
          rows: [
            ["Ad spend", "Meta or Google, from your own card or UPI", "You, day by day"],
            ["Ad management", "SO Digital", "Quoted in writing within 24 hours"],
            ["Designs and reels", "SO Digital", `From ${inr(post)} a post and ${inr(reel)} a reel`],
            ["SEO", "SO Digital", `From ${inr(seo)} a month`],
          ],
        },
        paras: [
          "Always ask an agency to show these as separate lines. If one figure “includes ads”, you can't tell how much reached your customers and how much reached the agency.",
        ],
        links: [{ href: "/facebook-instagram-boosting-price", label: "How Facebook and Instagram ad spend works" }],
      },
      {
        id: "by-goal",
        h2: "Where to spend first, by goal",
        table: {
          columns: ["Your goal", "Start with", "Add later"],
          rows: [
            ["More calls from your area", "Google Business Profile and local SEO", "Google Ads for your main service"],
            ["More WhatsApp enquiries", "Meta Ads with one clear offer and a good reel", "Regular posts so visitors trust the page"],
            ["Be found when people search your service", "SEO and a fast website", "One new helpful page a month"],
            ["Launch a new brand", "Logo, website and social profiles", "Ads once you have ten good posts"],
            ["Sell online", "An e-commerce website and product photos", "Meta Ads to your best products"],
          ],
        },
        links: [
          { href: "/services/meta-ads", label: "Meta Ads management" },
          { href: "/services/seo-geo-aeo", label: "SEO in Kolkata" },
          { href: "/services/ecommerce-website-development", label: "E-commerce websites" },
        ],
      },
      {
        id: "what-adds",
        h2: "What makes digital marketing cost more",
        list: [
          "Running ads on Meta and Google every month, which needs daily checks",
          "Shoots at your shop, clinic or factory instead of using your own clips",
          "Being on four platforms instead of doing one or two well",
          "Content in English, Bengali and Hindi",
          "Searches that large companies also compete for",
          "Custom features on your website, such as booking or payments",
        ],
      },
      {
        id: "results",
        h2: "What clients got for their spend",
        results: [
          { slug: "sougato-edutorial", value: "4.8x", label: "Return on Meta Ads spend, Sougata Sir's Edutorial" },
          { slug: "biswas-retail-group", value: "−40%", label: "Cost per lead on Google Ads, Biswas Retail Group" },
          { slug: "waggish-travels", value: "+65%", label: "Tour package enquiries in the first month, Waggish Travels" },
        ],
      },
      {
        id: "cheap-packages",
        h2: "Cheap digital marketing packages: what to check",
        list: [
          "You can see the price of each part, not one figure for “everything”",
          "Your ad accounts, page and website are in your name",
          "You approve posts and reels before they go out",
          "You get a monthly report that counts calls, messages and enquiries, not only likes",
          "No promise of a fixed number of followers or leads",
        ],
        links: [{ href: "/affordable-digital-marketing-company-kolkata", label: "Affordable digital marketing company in Kolkata" }],
      },
      {
        id: "how",
        h2: "How to get your monthly price",
        steps: [
          { title: "Tell us your goal", text: `WhatsApp ${site.phoneDisplay} with your business, your area and what you want more of.` },
          { title: "Get a plan in writing", text: "Within 24 hours you get the work we'd do each month and the price of each part." },
          { title: "Start small", text: "Begin with the one or two things that matter most, and add more once they pay for themselves." },
        ],
      },
    ],
    faqs: [
      { q: "What are digital marketing charges per month in India?", a: `It depends on the work. Built from SO Digital's published prices, 8 posts and 2 reels start at ${sum(8 * post, 2 * reel)} a month, and SEO with 8 posts and 4 reels starts at ${sum(seo, 8 * post, 4 * reel)} a month. Ads and shoots are quoted separately.` },
      { q: "How much does digital marketing cost for a small business?", a: `Most small local businesses should start with one or two things, such as local SEO from ${inr(seo)} a month or a few posts and reels, rather than everything at once. Add ads when you have an offer worth paying to show.` },
      { q: "Is ad spend included in your charges?", a: "No. Ad money goes from your own account straight to Meta or Google, so you can see every rupee. Our charge for managing ads is a separate line in the quote." },
      { q: "What is the cheapest digital marketing package?", a: `With us, 4 post designs a month start at ${sum(4 * post)}, and 8 posts with 2 reels at ${sum(8 * post, 2 * reel)}. You can also pay per post or per reel, with no package at all.` },
      { q: "Can I pay only for what I need?", a: "Yes. Every part has its own price, so you can take only SEO, only reels or only a website." },
      { q: "Do you charge the same outside Kolkata?", a: "Yes. Our published prices are the same for businesses in Kolkata and across India. Shoots need us on location, so they're quoted for your place and date." },
    ],
    moreLinks: [
      { href: "/logo-design-price-kolkata", label: "Logo design price" },
      { href: "/pricing", label: "All our prices" },
      { href: "/seo-charges-per-month", label: "SEO charges per month" },
      { href: "/social-media-handling-charges", label: "Social media page handling charges" },
      { href: "/poster-banner-design-price", label: "Poster and banner design price" },
      { href: "/website-under-5000", label: "Website under ₹5,000" },
    ],
    ctaTitle: "Get a monthly plan with every price in writing",
  },

  // ───────────── Poster and banner design price ─────────────
  {
    slug: "poster-banner-design-price",
    updated: "2026-12-25",
    name: "Poster and banner design price",
    eyebrow: "Design prices",
    metaTitle: "Poster & Banner Design Price in India: ₹199",
    metaDescription:
      "Poster, banner and social media post design price in India: from ₹199 a design. Prices by type, monthly post costs, sizes and what to send us.",
    h1: "Poster, Banner and Social Media Post Design Price in India",
    lead:
      "A single social media post, poster or banner design starts at ₹199 at SO Digital. The final price depends on the size, how many designs you need, and how much writing, illustration or photo editing goes into each one, and we confirm it in writing before we start. Designs are made in our Kolkata studio for businesses anywhere in India.",
    priceTag: { ...startingPrices["graphic-design"], unit: "per design" },
    service: { name: "Poster, banner and social media post design", price: post, area: "india" },
    noAudit: true,
    sections: [
      {
        id: "price-list",
        h2: "Design price list",
        table: {
          columns: ["Design", "Price"],
          rows: [
            ["Instagram or Facebook post", `From ${inr(post)}`],
            ["Festival, offer or event poster for social media", `From ${inr(post)}`],
            ["WhatsApp status or Instagram story", `From ${inr(post)}`],
            ["Web banner or ad creative", `From ${inr(post)}`],
            ["Flex banner, standee or hoarding for print", "Quoted on size, design only"],
            ["Brochure, catalogue or menu card", "Quoted on the number of pages"],
            ["Logo design", `From ${inr(startingPrices["logo-brand-identity"].price)}`],
            ["Product label or sticker", `From ${inr(designPrices.label.price)}`],
            ["Pouch or box packaging", `From ${inr(designPrices.pack.price)}`],
            ["Full product branding", `From ${inr(designPrices.branding.price)}`],
          ],
        },
        links: [
          { href: "/banner-design-kolkata", label: "See our banner designs" },
          { href: "/brochure-design-kolkata", label: "Brochure and catalogue design" },
          { href: "/services/logo-brand-identity", label: "Logo design" },
        ],
      },
      {
        id: "monthly",
        h2: "What social media post design costs per month",
        table: {
          columns: ["Posts a month", "Starts at"],
          rows: [
            ["4 posts", sum(4 * post)],
            ["8 posts", sum(8 * post)],
            ["12 posts", sum(12 * post)],
            ["20 posts", sum(20 * post)],
          ],
        },
        paras: [
          "These are the single-design price multiplied out. Monthly packs cost less for each design, so ask for a pack price if you post every week.",
        ],
        links: [{ href: "/social-media-handling-charges", label: "Page handling with posting and reels" }],
      },
      {
        id: "what-changes",
        h2: "What changes the price of a design",
        list: [
          "Size and versions: one post, or the same design as a post, a story and a banner",
          "Writing: we write the offer and headline, or you send the final words",
          "Illustration or drawn elements instead of photos",
          "Photo editing: removing backgrounds, retouching products or people",
          "Print files: a flex or standee needs a large, print-ready file",
          "The number of designs: monthly packs cost less for each one",
        ],
      },
      {
        id: "what-to-send",
        h2: "What to send for a faster, cheaper design",
        list: [
          "Your logo, ideally as a PNG or PDF, not a screenshot",
          "The exact words, prices and phone number you want on it",
          "Your best photos, sent as files rather than through a chat that shrinks them",
          "The size, or where it will be used",
          "One or two designs you like, from anywhere",
          "The language: English, Bengali, Hindi or a mix",
        ],
      },
      {
        id: "sizes",
        h2: "Common poster and banner sizes",
        table: {
          columns: ["Where it goes", "Size"],
          rows: [
            ["Instagram square post", "1080 × 1080 pixels"],
            ["Instagram portrait post", "1080 × 1350 pixels"],
            ["Instagram story, reel cover or WhatsApp status", "1080 × 1920 pixels"],
            ["YouTube thumbnail", "1280 × 720 pixels"],
            ["A4 poster or leaflet", "210 × 297 mm"],
            ["A3 poster", "297 × 420 mm"],
            ["Flex banner", "Any size in feet, such as 6 × 3 ft or 10 × 4 ft"],
          ],
        },
      },
      {
        id: "options",
        h2: "Free template, freelancer or a design studio?",
        table: {
          columns: ["", "Free app template", "Freelancer", "SO Digital"],
          rows: [
            ["Looks like", "Thousands of other shops", "Depends on the person", "Your brand, every time"],
            ["Writing the offer", "You", "Sometimes", "Yes, if you want"],
            ["Reels and ads too", "No", "Sometimes", "Yes"],
            ["Price", "Free or a small subscription", "Varies", `From ${inr(post)} a design`],
          ],
        },
      },
      {
        id: "work",
        h2: "Designs we've made for clients",
        paras: [
          "We've made product ad creatives, banners and social media posts for Blue Gen, an online tea brand; designs for Sougata Sir's Edutorial's Meta Ads and social media; and a poster in Assamese for Kashmiri Assamese Jewellery, using photos from our own shoot. You can see them in each case study.",
        ],
        links: [
          { href: "/works/blue-gen", label: "Blue Gen ad creatives" },
          { href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial" },
          { href: "/works/kashmiri-assamese-jewellery", label: "Kashmiri Assamese Jewellery" },
          { href: "/services/graphic-design", label: "Graphic design in Kolkata" },
        ],
      },
      {
        id: "how",
        h2: "How to order",
        steps: [
          { title: "Send the details", text: `WhatsApp ${site.phoneDisplay} with what you need, the words and your logo.` },
          { title: "Get the price", text: "We confirm the price in writing before we start." },
          { title: "Approve the design", text: "You see the design and ask for changes before you use it." },
          { title: "Get your files", text: "You get files ready for Instagram, WhatsApp, the web or your printer." },
        ],
      },
    ],
    faqs: [
      { q: "What is the poster design price in India?", a: `At SO Digital a social media poster starts at ${inr(post)}. Print posters, flex banners and multi-page designs are quoted on size and pages, in writing, before we start.` },
      { q: "How much does a banner design cost?", a: `A web or social media banner starts at ${inr(post)}. A large print banner such as a flex or hoarding is quoted on its size. Printing is separate, so you're free to choose your own printer.` },
      { q: "What is the price of a social media post design?", a: `From ${inr(post)} a post. 8 posts a month start at ${sum(8 * post)}, and monthly packs cost less for each design.` },
      { q: "Do you design in Bengali and Hindi?", a: "Yes. We design in English, Bengali and Hindi, or a mix, for posters, posts and banners." },
      { q: "Can I get the same design in different sizes?", a: "Yes. Ask for a post, a story and a banner together. It costs less than three separate designs." },
      { q: "Do you also make reels and run ads?", a: `Yes. Reel edits start at ${inr(reel)}, and we run Meta and Google ads for businesses across India.` },
    ],
    moreLinks: [
      { href: "/banner-design-kolkata", label: "Banner design in Kolkata" },
      { href: "/logo-design-price-kolkata", label: "Logo design price" },
      { href: "/coaching-admission-banner-design", label: "Coaching admission banner design" },
      { href: "/services/graphic-design", label: "Graphic design company in Kolkata" },
      { href: "/social-media-handling-charges", label: "Social media page handling charges" },
      { href: "/reel-editing-price", label: "Reel editing price" },
      { href: "/brochure-design-kolkata", label: "Brochure design in Kolkata" },
      { href: "/digital-marketing-charges", label: "Digital marketing charges per month" },
    ],
    ctaTitle: "Send us your poster details",
  },

  // Sound design (25 Dec 2026). Google India suggests "sound design for youtube videos", "audio drama sound design",
  // "audio drama production companies", "sound design studio", "sound design for podcasts", "sound engineer in
  // kolkata", "bengali audio story channel". The proof is real client work: Kolom Kolkata's audio dramas
  // (app/lib/caseStudies.js). No sound design price is published, so none is shown; no studio or recording is claimed.
  {
    slug: "sound-design-kolkata",
    updated: "2026-12-25",
    name: "Sound design in Kolkata",
    eyebrow: "Sound design and audio editing",
    metaTitle: "Sound Design for Audio Dramas & YouTube, Kolkata",
    metaDescription:
      "Sound design in Kolkata for Bengali audio dramas, YouTube videos, podcasts and ads. We design Kolom Kolkata's audio dramas, delivered the same day.",
    h1: "Sound Design in Kolkata for Audio Dramas, Audio Stories and YouTube Videos",
    lead:
      "Good sound turns a voice reading into a story people can see with their eyes closed. SO Digital adds the ambience, sound effects and music, cleans up the dialogue and mixes it all so it sounds right on a phone. We design the sound for Kolom Kolkata's Bengali audio dramas on YouTube and Facebook, and deliver every episode on the same day.",
    service: { name: "Sound design and audio editing", area: "india" },
    noAudit: true,
    sections: [
      {
        id: "what-is-included",
        h2: "What our sound design includes",
        list: [
          "Dialogue clean-up: background noise, clicks and uneven levels fixed, so every voice is clear",
          "Ambience for each scene: rain, a busy street, a quiet village night, a temple, a room with a ticking clock",
          "Sound effects that follow the action: footsteps, doors, phones, crowds, thunder",
          "Background music placed to build tension, warmth or a laugh, and pulled back when someone speaks",
          "Transitions, stings and silence where the story needs a pause",
          "Intro and outro sound for your channel, so listeners know it's you",
          "A final mix that sounds balanced on phone speakers and earphones, ready for YouTube and Facebook",
        ],
      },
      {
        id: "audio-drama",
        h2: "Sound design for audio dramas and audio story channels",
        paras: [
          "If you run a Bengali audio story channel, sound is what keeps people listening to the end. Listeners can't see your characters, so the sound has to tell them where they are, what time of day it is and how a scene feels.",
          "We designed the sound for Kolom Kolkata's emotional story “Third Person” and its “Anatabri” series. Each story gets its own soundscape that follows its mood and setting.",
        ],
        table: {
          columns: ["Kind of story", "What the sound does"],
          rows: [
            ["Horror and thriller", "Low, slow tension, sudden hits at the right moment, and silence before a scare"],
            ["Detective and suspense", "Clues the listener can hear, steady tension and clear dialogue in every scene"],
            ["Emotional and family stories", "Soft music, real room sounds and space for the voices"],
            ["History and mythology", "Temple bells, conch, horses, crowds and music that fits the period"],
            ["Comedy", "Timing: light music, quick effects and a beat of silence for the punchline"],
          ],
        },
        cases: ["kolom-kolkata"],
      },
      {
        id: "youtube-podcasts-ads",
        h2: "Sound design for YouTube videos, podcasts, reels and ads",
        table: {
          columns: ["Content", "What we do"],
          rows: [
            ["YouTube videos", "Clean voice, music under the talking, sound effects on cuts and graphics, a level mix for YouTube"],
            ["Podcasts", "Noise removal, even levels between speakers, intro and outro music"],
            ["Reels and Shorts", "Punchy hits and whooshes on cuts, music timed to the edit"],
            ["Ads and brand films", "Music edited to the length, voice-over mixed clearly, a short sound for your logo"],
            ["Travel films and documentaries", "Real ambience from each place, music that builds with the visuals"],
          ],
        },
      },
      {
        id: "how-we-work",
        h2: "How we work",
        steps: [
          { title: "Send the recording", text: "Share the voice tracks and the script on Google Drive or WhatsApp, with notes on any scene you have in mind." },
          { title: "We build the sound", text: "We clean the dialogue, then add ambience, effects and music scene by scene." },
          { title: "You listen and give notes", text: "Tell us what to change: louder rain, less music, a bigger scare. We fix it." },
          { title: "Get the final audio", text: "You get the finished mix ready to upload, or we put it on your video too." },
        ],
        paras: [
          "For Kolom Kolkata's episodes, we deliver on the same day we get the recording. For a new project, we'll give you a delivery date with your quote, based on the length and how much sound each scene needs.",
        ],
      },
      {
        id: "what-to-send",
        h2: "What to send for the best result",
        list: [
          "Each character's voice as a separate file if you can (WAV is best, MP3 works)",
          "The script, with scene notes: place, time of day, mood",
          "A link to an episode or a sound you like, so we match the style",
          "Your channel's intro or outro music, if you already have one",
          "Where it will be posted: YouTube, Facebook, Spotify or all three",
        ],
      },
      {
        id: "sound-and-video",
        h2: "Sound and video from one team",
        paras: [
          "Most channels need more than sound. We also edit videos and reels (from ₹299 a video), design thumbnails and posters (from ₹199 a design) and promote videos with Meta Ads, so one team can handle your whole episode.",
        ],
        links: [
          { href: "/services/video-editing", label: "Video editing" },
          { href: "/reel-editing-price", label: "Video and podcast editing prices" },
          { href: "/youtube-thumbnail-design-price", label: "YouTube thumbnail design price" },
        ],
      },
    ],
    faqs: [
      {
        q: "What does a sound designer do for an audio drama?",
        a: "A sound designer builds everything you hear apart from the voices: the place, the weather, footsteps, doors, music and silence. They also clean up the dialogue and mix it all so the story is clear and gripping on any phone or earphones.",
      },
      {
        q: "How much does sound design cost?",
        a: "It depends on the length of the episode, the number of scenes and characters, and how much music and effects each scene needs. Send us one episode or a sample and we'll send a quote within 24 hours.",
      },
      {
        q: "How fast can you deliver?",
        a: "We deliver Kolom Kolkata's regular episodes on the same day we receive them. For a new project, we'll give you a delivery date with the quote.",
      },
      {
        q: "Do you work on Bengali audio stories?",
        a: "Yes. We design sound for Bengali audio dramas, like Kolom Kolkata's “Third Person” and “Anatabri”, and we also work in Hindi and English.",
      },
      {
        q: "Can you work with creators outside Kolkata?",
        a: "Yes. Sound design is done online, so you can send files from anywhere in India or abroad on Google Drive or WhatsApp.",
      },
      {
        q: "Will the background music get a copyright claim on YouTube?",
        a: "Only if the music isn't licensed for YouTube. Whoever does your sound should be able to tell you where every piece of music and every effect comes from. Ask before you upload.",
      },
    ],
    moreLinks: [
      { href: "/works/kolom-kolkata", label: "Kolom Kolkata case study" },
      { href: "/services/video-editing", label: "Video editing in Kolkata" },
      { href: "/reel-editing-price", label: "Reel and video editing price" },
      { href: "/videos", label: "Videos we've made" },
    ],
    ctaTitle: "Send us an episode for a sound design quote",
  },
];
