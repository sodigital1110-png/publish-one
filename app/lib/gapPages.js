import { site } from "./site";
import { startingPrices } from "./pricing";
import { creatives } from "./portfolio";

// Landing pages for searches people in India really make that no page on the site answered (keyword-gap research,
// 7 Dec 2026: Google India autocomplete for demand, then the results pages for competition). Every phrase below was
// suggested by Google; the results are mostly IndiaMART listings, freelancer gigs and directories, with few real agency
// pages, so a small site can rank for them sooner than for "digital marketing agency in Kolkata".
//   "website under 5000", "5 page website cost in india"        → /website-under-5000
//   "website banane me kitna paisa lagta hai" (Hindi)           → /website-banane-ka-kharcha
//   "ওয়েবসাইট তৈরি করতে কত টাকা লাগে" (Bengali)                 → /bn/website-toiri-khoroch
//   "reel editing price", "video editing charges per minute"    → /reel-editing-price
//   "reel shoot price", "car delivery reel shoot near me"       → /reel-shoot-kolkata
//   "brochure design company / price in kolkata"                → /brochure-design-kolkata
//   "videographer in kolkata", "birthday / annaprashan"         → /videographer-kolkata
//   "digital marketing agency in dum dum / new town / salt lake / barasat" → the four local pages
// Rules: only the published prices, only clients and results from app/lib/caseStudies.js, nothing SO Digital doesn't
// offer, no office claimed outside Krishnapur, no guarantees. Rendered by app/components/AgencyLanding.jsx.
// 20 Dec 2026, from Search Console (3 months): "digital marketing agency in dumdum" (position 29), "digital marketing
// company in sector 5 kolkata" (18), "digital marketing agency in barasat" (34) and "best digital marketing agencies
// in barasat" (26). The local pages now use those exact spellings, name the neighbourhoods inside each area, answer
// the "best agency in …" question and link to /reviews. "In Barasat" in a title means "for Barasat": the lead and
// FAQ on each page still say the office is in Krishnapur.

const phone = site.phoneDisplay;

export const gapPages = [
  // ───────────── Website under ₹5,000 ─────────────
  {
    slug: "website-under-5000",
    updated: "2026-12-26",
    name: "Website under ₹5,000",
    eyebrow: "Low-cost websites",
    metaTitle: "Website Under 5000 Rupees: Starter Site ₹4,999",
    metaDescription:
      "A business website under 5000 rupees: ₹4,999 one-time for a mobile-friendly starter site with WhatsApp, contact form and basic SEO. Kolkata and all India.",
    h1: "Website Under 5000 Rupees: What You Get for ₹4,999",
    lead:
      "Yes, you can get a proper business website for under ₹5,000. SO Digital, a digital marketing agency in Krishnapur, Kolkata, builds a starter website for ₹4,999, paid once. It's designed for phones first, loads fast, has WhatsApp and contact buttons, and is set up for Google. The domain name and hosting are separate, and this page shows exactly what is and isn't included.",
    priceTag: { ...startingPrices["web-development"], unit: "one-time, starter website" },
    service: { name: "Starter website development under ₹5,000", price: 4999, area: "india" },
    sections: [
      {
        id: "included",
        h2: "What's included in a ₹4,999 website, and what isn't",
        table: {
          columns: ["", "In the ₹4,999", "Quoted separately"],
          rows: [
            ["Design", "A clean, mobile-first starter website for your business", "Extra pages, logo design, photography"],
            ["Getting enquiries", "WhatsApp button, call button and contact form", "Online booking, customer logins"],
            ["Google", "Basic SEO, so Google can find and read the site", "Monthly SEO, from ₹1,999 a month"],
            ["Selling online", "Show what you sell and take orders on WhatsApp", "Cart, online payment and delivery setup"],
            ["Domain and hosting", "We tell you what you need", "Domain and hosting, which are yearly costs"],
            ["Ownership", "The website, its code and its content are yours", "Nothing extra: there's no monthly rent"],
          ],
        },
        paras: [
          "Before we start, you get a written quote with every cost on its own line, so the final bill has no surprises.",
        ],
      },
      {
        id: "who-for",
        h2: "Who a website under ₹5,000 is right for",
        list: [
          "Shops, salons, boutiques and home businesses that only have a Facebook or Instagram page today",
          "Tutors and coaching classes that want parents to find their timings, subjects and phone number",
          "Freelancers, consultants and small service businesses that need something to show when a client asks for a website",
          "New businesses that want to start small and add pages as money comes in",
        ],
        paras: [
          "It isn't the right choice if you need hundreds of products with online payment, a booking system or a customer login. Those take more work, and anyone who promises them for ₹5,000 will usually cut something you'll miss later.",
        ],
      },
      {
        id: "page-costs",
        h2: "One-page, 5-page and static website cost in India",
        paras: [
          "A static website shows information: who you are, what you do, prices, photos and how to reach you. It's the cheapest kind to build and the fastest to load, because there's no database behind it. The more pages and features you add, the more it costs:",
        ],
        table: {
          columns: ["Type of website", "With SO Digital", "Good for"],
          rows: [
            ["One-page or starter website", "From ₹4,999", "A new or small business that needs to be found"],
            ["5-page static website", "Starter price plus the extra pages, quoted in writing", "Home, about, services, gallery and contact"],
            ["WordPress or editable website", "Quoted on pages", "Businesses that change content often"],
            ["E-commerce website", "Quoted on products and features", "Brands that take payments online"],
          ],
        },
        links: [
          { href: "/services/website-development-india", label: "Websites for small businesses across India" },
          { href: "/services/ecommerce-website-development", label: "E-commerce websites" },
          { href: "/pricing", label: "All our prices" },
        ],
      },
      {
        id: "compare",
        h2: "Four ways to get a website under ₹5,000, compared",
        table: {
          columns: ["", "Free website builder", "Ready-made template", "Freelancer", "SO Digital starter website"],
          rows: [
            ["What you pay", "Free to start, then monthly or yearly plans", "The template, plus setting it up", "Varies from person to person", "₹4,999 once, plus domain and hosting"],
            ["Who does the work", "You", "You", "One person", "A team, from design to launch"],
            ["Your own .com or .in", "Usually needs a paid plan", "Yes", "Yes", "Yes"],
            ["If you stop paying", "The site usually goes offline", "You keep it", "You keep it, if it's in your name", "You keep it"],
            ["Help after launch", "Help articles", "None", "If they're still available", "Maintenance plans if you want them"],
          ],
        },
      },
      {
        id: "checklist",
        h2: "7 questions to ask before paying for any cheap website",
        list: [
          "Is the domain registered in my name, with my email address?",
          "What will I pay next year, and every year after that?",
          "Is it really built for phones? Ask to see a live site on yours",
          "Will I get the code and content if I leave?",
          "Are the pages set up for Google, with their own titles and descriptions?",
          "How many changes can I ask for before launch?",
          "Who do I call if the website stops working?",
        ],
      },
      {
        id: "how",
        h2: "How we build it",
        steps: [
          { title: "Tell us about your business", text: `Call or WhatsApp ${phone} with what you do and any websites you like. We send a written quote within 24 hours.` },
          { title: "See the design", text: "You get a design to look at on your phone and tell us what to change." },
          { title: "We build it", text: "Your website goes on a private preview link first, so you can check every page before anyone else sees it." },
          { title: "Go live", text: "We connect your domain, switch on the contact form and submit the site to Google. A starter website usually takes one to three weeks once we have your photos and text." },
        ],
      },
      {
        id: "work",
        h2: "Websites by the same team",
        paras: ["These were bigger projects than a starter website, but the same team builds both."],
        cases: ["waggish-travels", "kc-ghosh-associates"],
      },
    ],
    faqs: [
      {
        q: "Which agency in Kolkata makes a website under ₹5,000?",
        a: "SO Digital, in Krishnapur, Kolkata 700101, is one of them: our starter business website costs ₹4,999, paid once, with the domain name and hosting separate. When you compare agencies at this price, ask each one how many pages you get, whether domain and hosting are included, and who owns the website afterwards.",
      },
      {
        q: "Can I really get a website for 5000 rupees?",
        a: "Yes. SO Digital's starter business website costs ₹4,999 one-time. It includes a mobile-first design, WhatsApp and call buttons, a contact form and basic SEO. The domain name and hosting are separate yearly costs.",
      },
      {
        q: "Can I get an e-commerce website under 5000?",
        a: "Not a full online store with a cart, payments and delivery, because that takes far more work. What you can do for ₹4,999 is start with a website that shows your best products and takes orders on WhatsApp, then add online payment once the orders come in.",
      },
      {
        q: "What is the cost of a 5-page website in India?",
        a: "It varies by who builds it and what's on each page. With SO Digital a starter website is ₹4,999 and extra pages are quoted on top, so tell us which five pages you need and we'll send a fixed price in writing within 24 hours.",
      },
      {
        q: "Will a ₹4,999 website show up on Google?",
        a: "It will be set up so Google can find and index it, and people searching your business name should find it. Ranking for busier searches takes ongoing work: content, reviews and links. Our SEO plans start at ₹1,999 a month if you want that too.",
      },
      {
        q: "Is it better to use a free website maker?",
        a: "If you have time and want to try an idea, a free builder is a fair start. For a business, you usually end up paying a monthly or yearly plan to use your own domain name and remove the builder's branding, and you do all the work yourself.",
      },
      {
        q: "Do you make low-cost websites outside Kolkata?",
        a: "Yes. We build websites for businesses anywhere in India. Everything happens on phone, WhatsApp and preview links, so you never need to visit our office.",
      },
    ],
    moreLinks: [
      { href: "/logo-design-price-kolkata", label: "Logo design price" },
      { href: "/shopify-developer-kolkata", label: "Shopify developer in Kolkata" },
      { href: "/website-banane-ka-kharcha", label: "Website banane ka kharcha (Hindi)" },
      { href: "/bn/website-toiri-khoroch", label: "ওয়েবসাইট তৈরির খরচ (বাংলা)" },
      { href: "/services/web-development", label: "Website design in Kolkata" },
      { href: "/services/website-hosting", label: "Domain and hosting" },
      { href: "/affordable-digital-marketing-company-kolkata", label: "Affordable digital marketing" },
    ],
    ctaTitle: "Get your website for ₹4,999",
  },

  // ───────────── Hindi (Roman script) ─────────────
  {
    slug: "website-banane-ka-kharcha",
    name: "Website banane ka kharcha",
    lang: "hi-Latn",
    ui: {
      by: "SO Digital team",
      updated: "Update",
      reply: "Jawab",
      replyValue: "24 ghante ke andar",
      free: "Har enquiry ke saath free",
      freeValue: "SEO audit report",
      call: "Call ya WhatsApp",
      startsAt: "Shuruaat",
      faq: "Aksar pooche jaane wale sawaal",
      more: "Aur dekhein",
      swipe: "Poora table dekhne ke liye side me swipe karein →",
      ctaText: "Apne business ke baare me bataiye. Hum 24 ghante ke andar likhit quote bhejenge, har kharcha alag-alag line me.",
      ctaButton: "Quote mangwayein",
      ctaCall: "Call karein",
      home: "Home",
    },
    eyebrow: "Website ka kharcha",
    metaTitle: "Website Banane Ka Kharcha Kitna Aata Hai?",
    metaDescription:
      "Ek website banane me kitna paisa lagta hai? Starter business website ₹4,999 se. Domain, hosting aur e-commerce ka kharcha aasaan bhasha me samjhiye.",
    h1: "Website Banane Me Kitna Paisa Lagta Hai?",
    lead:
      "Seedha jawab: SO Digital me ek starter business website ₹4,999 me banti hai, sirf ek baar ka kharcha. Domain aur hosting ka kharcha alag hota hai aur har saal lagta hai. Zyada pages, online payment ya e-commerce chahiye to kharcha badhta hai. Neeche poora hisaab aasaan bhasha me diya hai.",
    priceTag: { ...startingPrices["web-development"], unit: "ek baar, starter website" },
    service: { name: "Starter website development", price: 4999, area: "india" },
    sections: [
      {
        id: "kharcha",
        h2: "Ek website banane ka kharcha kin cheezon se banta hai?",
        table: {
          columns: ["Kharcha", "Kya hota hai", "Kitni baar"],
          rows: [
            ["Domain", "Website ka naam, jaise aapkidukaan.com ya .in", "Har saal"],
            ["Hosting", "Woh jagah jahan website rakhi jaati hai, taaki 24 ghante khuli rahe", "Har saal ya har mahine"],
            ["Design aur development", "Website banane ka kaam. SO Digital me ₹4,999 se shuru", "Ek baar"],
            ["Photo, logo aur content", "Aapke paas ho to bachat. Nahi ho to hum bana sakte hain", "Ek baar"],
            ["Maintenance", "Update, backup aur chhote badlaav. Chahein to lein", "Har mahine ya saal"],
          ],
        },
        paras: [
          "Kai log bahut sasta ad dekhkar paisa de dete hain aur baad me pata chalta hai ki domain, hosting aur renewal ka bill alag se aayega. Isliye hamesha poora hisaab likhit me mangiye.",
        ],
      },
      {
        id: "type",
        h2: "Kis tarah ki website me kitna kharcha aata hai?",
        table: {
          columns: ["Website", "SO Digital me kharcha", "Kiske liye sahi hai"],
          rows: [
            ["Starter business website", "₹4,999 se", "Dukaan, salon, tuition, chhota business"],
            ["5 page ya usse badi website", "Pages ke hisaab se quote", "Service company, clinic, school, office"],
            ["E-commerce website", "Products aur features ke hisaab se quote", "Jo online saaman bechna chahte hain"],
            ["Travel ya booking website", "Features ke hisaab se quote", "Tour operator, hotel, travel agency"],
            ["Custom software ya app", "Kaam samajhkar quote", "Billing, CRM, delivery app"],
          ],
        },
        links: [
          { href: "/website-under-5000", label: "₹5,000 se kam me website" },
          { href: "/services/ecommerce-website-development", label: "E-commerce website" },
          { href: "/pricing", label: "Saari price list" },
        ],
      },
      {
        id: "bachat",
        h2: "Website ka kharcha kam kaise karein?",
        list: [
          "Pehle chhoti website banwaiye. Business badhe to pages jodte jaiye",
          "Apni dukaan aur products ki saaf photo phone se kheench kar bhejiye",
          "Pages par kya likhna hai, uske points pehle se taiyaar rakhiye",
          "Shuru me order WhatsApp par lijiye, online payment baad me jodiye",
          "Domain kai saal ka ek saath lene se pehle renewal ka daam poochh lijiye",
        ],
        paras: [
          "Jahan bachat nahi karni chahiye: mobile par website ki speed, aur domain ka apne naam par hona. Zyada tar log phone se hi website kholte hain. Aur domain kisi aur ke naam par hua to website badalna mushkil ho jaata hai.",
        ],
      },
      {
        id: "near-me",
        h2: "Website banane wala near me: sahi aadmi kaise chunein?",
        paras: [
          "Website banwane ke liye aas-paas ka aadmi hona zaroori nahi hai, sahi aadmi hona zaroori hai. Paisa dene se pehle yeh paanch baatein zaroor poochhiye:",
        ],
        list: [
          "Aapki banayi hui koi live website dikhaiye",
          "Domain kiske naam par hoga?",
          "Agle saal kitna paisa dena padega?",
          "Website band ho jaaye to kisko phone karna hai?",
          "Kya website Google par dikhne ke liye taiyaar hogi?",
        ],
      },
      {
        id: "kaise",
        h2: "Hum website kaise banate hain?",
        steps: [
          { title: "Baat kijiye", text: `${phone} par call ya WhatsApp kijiye. Aap Hindi, Bangla ya English me baat kar sakte hain.` },
          { title: "Quote lijiye", text: "24 ghante ke andar likhit quote milega, jisme har kharcha alag-alag likha hoga." },
          { title: "Design dekhiye", text: "Apne phone par design dekhiye aur batayiye kya badalna hai." },
          { title: "Website live", text: "Content milne ke baad starter website me aam taur par 1 se 3 hafte lagte hain. Uske baad website aapki." },
        ],
      },
    ],
    faqs: [
      {
        q: "Ek website banane ka kharcha kitna aata hai?",
        a: "SO Digital me starter business website ₹4,999 se shuru hoti hai. Domain aur hosting ka kharcha alag hai aur har saal lagta hai. Badi website ya e-commerce ka quote pages aur features dekhkar diya jaata hai.",
      },
      {
        q: "Kya free me website ban sakti hai?",
        a: "Haan, free website builder se ban sakti hai, lekin usme website ke naam ke saath builder ka naam juda hota hai aur saara kaam aapko khud karna padta hai. Apna .com ya .in naam lagane ke liye aam taur par paid plan lena padta hai.",
      },
      {
        q: "E-commerce website banane me kitna paisa lagta hai?",
        a: "Yeh products ki ginti, payment gateway, delivery aur features par depend karta hai. Hamari websites ₹4,999 se shuru hoti hain aur online store ka kharcha usse zyada hota hai. Aap product ki list bhejiye, hum 24 ghante me quote denge.",
      },
      {
        q: "Website banne me kitna time lagta hai?",
        a: "Photo aur content milne ke baad starter website me aam taur par 1 se 3 hafte lagte hain. E-commerce aur custom features me zyada time lagta hai.",
      },
      {
        q: "Kya aap Kolkata ke bahar bhi website banate hain?",
        a: "Haan, poore India me. Saara kaam call, WhatsApp aur preview link par hota hai, isliye aapko office aane ki zaroorat nahi.",
      },
    ],
    moreLinks: [
      { href: "/website-under-5000", label: "Website under ₹5,000 (English)" },
      { href: "/app-banane-ka-kharcha", label: "App banane ka kharcha" },
      { href: "/software-banane-ka-kharcha", label: "Software banane ka kharcha" },
      { href: "/ecommerce-website-banane-ka-kharcha", label: "Ecommerce website ka kharcha" },
      { href: "/bn/website-toiri-khoroch", label: "ওয়েবসাইট তৈরির খরচ (বাংলা)" },
      { href: "/services/web-development", label: "Website design in Kolkata" },
      { href: "/works", label: "Hamara kaam" },
    ],
    ctaTitle: "Apni website ka sahi kharcha jaaniye",
  },

  // ───────────── Bengali ─────────────
  {
    slug: "bn/website-toiri-khoroch",
    name: "ওয়েবসাইট তৈরির খরচ",
    lang: "bn",
    ui: {
      by: "SO Digital টিম",
      updated: "আপডেট",
      reply: "উত্তর",
      replyValue: "২৪ ঘণ্টার মধ্যে",
      free: "প্রতিটি যোগাযোগের সঙ্গে ফ্রি",
      freeValue: "SEO অডিট রিপোর্ট",
      call: "কল বা WhatsApp",
      startsAt: "শুরু",
      faq: "সাধারণ প্রশ্ন ও উত্তর",
      more: "আরও দেখুন",
      swipe: "পুরো তালিকা দেখতে পাশে সোয়াইপ করুন →",
      ctaText: "আপনার ব্যবসার কথা আমাদের জানান। ২৪ ঘণ্টার মধ্যে আমরা লিখিত হিসাব পাঠাব, প্রতিটি খরচ আলাদা করে লেখা থাকবে।",
      ctaButton: "খরচের হিসাব নিন",
      ctaCall: "কল করুন",
      home: "হোম",
    },
    eyebrow: "ওয়েবসাইটের খরচ",
    metaTitle: "ওয়েবসাইট তৈরি করতে কত টাকা লাগে?",
    metaDescription:
      "ওয়েবসাইট তৈরি করতে কত টাকা লাগে? কলকাতায় ছোট ব্যবসার ওয়েবসাইট মাত্র ₹৪,৯৯৯ থেকে। ডোমেন, হোস্টিং ও অনলাইন দোকানের খরচ সহজ বাংলায় জেনে নিন।",
    h1: "ওয়েবসাইট তৈরি করতে কত টাকা লাগে?",
    lead:
      "এক কথায় উত্তর: SO Digital-এ ছোট ব্যবসার জন্য একটি ওয়েবসাইট তৈরি করতে ₹৪,৯৯৯ (৪,৯৯৯ টাকা) লাগে, আর এই খরচ একবারই। ডোমেন ও হোস্টিংয়ের খরচ আলাদা, যা প্রতি বছর দিতে হয়। বেশি পেজ, অনলাইন পেমেন্ট বা অনলাইন দোকান চাইলে খরচ বাড়ে। নিচে পুরো হিসাব সহজ বাংলায় দেওয়া হল।",
    priceTag: { ...startingPrices["web-development"], unit: "একবার, ছোট ব্যবসার ওয়েবসাইট" },
    service: { name: "Starter website development", price: 4999, area: "kolkata" },
    sections: [
      {
        id: "hisab",
        h2: "ওয়েবসাইট বানাতে কোন কোন খরচ হয়?",
        table: {
          columns: ["খরচ", "এটা কী", "কতবার দিতে হয়"],
          rows: [
            ["ডোমেন", "ওয়েবসাইটের নাম, যেমন apnardokan.com বা .in", "প্রতি বছর"],
            ["হোস্টিং", "যেখানে ওয়েবসাইটটি রাখা থাকে, যাতে ২৪ ঘণ্টা খোলা থাকে", "প্রতি বছর বা প্রতি মাসে"],
            ["ডিজাইন ও তৈরি", "ওয়েবসাইট বানানোর কাজ। SO Digital-এ ₹৪,৯৯৯ থেকে শুরু", "একবার"],
            ["ছবি, লোগো ও লেখা", "আপনার কাছে থাকলে খরচ বাঁচে, না থাকলে আমরা করে দিতে পারি", "একবার"],
            ["রক্ষণাবেক্ষণ", "আপডেট, ব্যাকআপ ও ছোটখাটো বদল। চাইলে নিতে পারেন", "প্রতি মাসে বা বছরে"],
          ],
        },
        paras: [
          "কম দামের বিজ্ঞাপন দেখে টাকা দেওয়ার আগে জেনে নিন, পরের বছর কত টাকা দিতে হবে এবং ডোমেনটি কার নামে থাকবে। সব খরচ লিখিত নেওয়াই ভালো।",
        ],
      },
      {
        id: "dhoron",
        h2: "কোন ধরনের ওয়েবসাইটে কত খরচ?",
        table: {
          columns: ["ওয়েবসাইট", "SO Digital-এ খরচ", "কার জন্য ভালো"],
          rows: [
            ["ছোট ব্যবসার ওয়েবসাইট", "₹৪,৯৯৯ থেকে", "দোকান, পার্লার, টিউশন, নতুন ব্যবসা"],
            ["৫ পেজ বা তার বেশি", "পেজের সংখ্যা দেখে হিসাব", "স্কুল, নার্সিং হোম, অফিস, পরিষেবা সংস্থা"],
            ["ই-কমার্স বা অনলাইন দোকান", "পণ্য ও ফিচার দেখে হিসাব", "শাড়ি, গয়না, মিষ্টি বা উপহারের ব্যবসা"],
            ["ট্রাভেল বা বুকিং ওয়েবসাইট", "ফিচার দেখে হিসাব", "ট্যুর অপারেটর, হোটেল, হোমস্টে"],
          ],
        },
        links: [
          { href: "/website-under-5000", label: "₹5,000-এর কমে ওয়েবসাইট" },
          { href: "/services/ecommerce-website-development", label: "ই-কমার্স ওয়েবসাইট" },
          { href: "/pricing", label: "সব দামের তালিকা" },
        ],
      },
      {
        id: "ki-ki-pabo",
        h2: "₹৪,৯৯৯-এর ওয়েবসাইটে কী কী পাবেন?",
        list: [
          "মোবাইলে সুন্দর দেখায় এমন ডিজাইন, কারণ বেশিরভাগ মানুষ ফোন থেকেই ওয়েবসাইট দেখেন",
          "WhatsApp ও কল করার বোতাম, আর যোগাযোগের ফর্ম",
          "দ্রুত খোলে এমন পেজ",
          "Google-এ খুঁজে পাওয়ার জন্য প্রাথমিক SEO",
          "চাইলে বাংলা, ইংরেজি বা হিন্দিতে লেখা",
          "ওয়েবসাইটটি সম্পূর্ণ আপনার, মাসে মাসে ভাড়া দিতে হয় না",
        ],
      },
      {
        id: "kom-khoroch",
        h2: "কম খরচে ওয়েবসাইট বানানোর উপায়",
        list: [
          "প্রথমে ছোট ওয়েবসাইট দিয়ে শুরু করুন, ব্যবসা বাড়লে পেজ যোগ করুন",
          "দোকান ও পণ্যের পরিষ্কার ছবি নিজের ফোনেই তুলে রাখুন",
          "কোন পেজে কী লেখা থাকবে, আগে থেকে একটু লিখে রাখুন",
          "শুরুতে WhatsApp-এ অর্ডার নিন, অনলাইন পেমেন্ট পরে যোগ করুন",
        ],
      },
      {
        id: "kibhabe",
        h2: "আমরা কীভাবে কাজ করি?",
        steps: [
          { title: "কথা বলুন", text: `${phone} নম্বরে কল বা WhatsApp করুন। বাংলাতেই কথা বলতে পারেন।` },
          { title: "হিসাব নিন", text: "২৪ ঘণ্টার মধ্যে লিখিত হিসাব পাবেন, প্রতিটি খরচ আলাদা করে লেখা।" },
          { title: "ডিজাইন দেখুন", text: "নিজের ফোনে ডিজাইন দেখে বলুন কী কী বদলাতে চান।" },
          { title: "ওয়েবসাইট চালু", text: "ছবি ও লেখা পাওয়ার পর ছোট ওয়েবসাইট তৈরি করতে সাধারণত ১ থেকে ৩ সপ্তাহ লাগে।" },
        ],
      },
      {
        id: "kolkata",
        h2: "কলকাতার কোথায় আমাদের অফিস?",
        paras: [
          "SO Digital-এর অফিস কলকাতার কৃষ্ণপুরে (পিন ৭০০১০১)। সল্টলেক, নিউ টাউন, দমদম, বারাসত, হাওড়া এবং পশ্চিমবঙ্গের যে কোনও জায়গার ব্যবসার জন্য আমরা ওয়েবসাইট তৈরি করি। সব কাজ ফোন ও WhatsApp-এই হয়ে যায়, তাই অফিসে আসার দরকার নেই।",
        ],
      },
    ],
    faqs: [
      {
        q: "একটি ওয়েবসাইট বানাতে কত টাকা লাগে?",
        a: "SO Digital-এ ছোট ব্যবসার ওয়েবসাইট ₹৪,৯৯৯ থেকে শুরু, আর এই খরচ একবারই। ডোমেন ও হোস্টিংয়ের খরচ আলাদা, যা প্রতি বছর দিতে হয়।",
      },
      {
        q: "ওয়েবসাইট তৈরি করতে কী কী লাগে?",
        a: "একটি ডোমেন নাম, হোস্টিং, আপনার ব্যবসার তথ্য, কিছু ছবি ও ফোন নম্বর। বাকি কাজ, অর্থাৎ ডিজাইন ও ওয়েবসাইট তৈরি, আমরা করে দিই।",
      },
      {
        q: "ই-কমার্স ওয়েবসাইট তৈরি করতে খরচ কত?",
        a: "পণ্যের সংখ্যা, অনলাইন পেমেন্ট ও ডেলিভারির ব্যবস্থার উপর খরচ নির্ভর করে। আমাদের ওয়েবসাইট ₹৪,৯৯৯ থেকে শুরু, অনলাইন দোকানের খরচ তার চেয়ে বেশি। পণ্যের তালিকা পাঠালে ২৪ ঘণ্টার মধ্যে হিসাব জানাব।",
      },
      {
        q: "ফ্রি ওয়েবসাইট বানানো যায়?",
        a: "যায়, তবে ফ্রি ওয়েবসাইটের নামের সঙ্গে সাধারণত অন্য কোম্পানির নাম জুড়ে থাকে এবং সব কাজ নিজেকেই করতে হয়। ব্যবসার জন্য নিজের .com বা .in নাম থাকলে মানুষ বেশি ভরসা করে।",
      },
      {
        q: "ওয়েবসাইট কি Google-এ দেখা যাবে?",
        a: "হ্যাঁ, আমরা ওয়েবসাইটটি Google-এর জন্য তৈরি করে দিই, যাতে আপনার ব্যবসার নাম খুঁজলে পাওয়া যায়। প্রতিযোগিতা বেশি এমন সার্চে উপরে আসতে নিয়মিত SEO দরকার, যা ₹১,৯৯৯ প্রতি মাস থেকে শুরু।",
      },
    ],
    moreLinks: [
      { href: "/website-under-5000", label: "Website under ₹5,000 (English)" },
      { href: "/website-banane-ka-kharcha", label: "Website banane ka kharcha (Hindi)" },
      { href: "/services/web-development", label: "কলকাতায় ওয়েবসাইট ডিজাইন" },
      { href: "/works", label: "আমাদের কাজ" },
    ],
    ctaTitle: "আপনার ওয়েবসাইটের খরচ জেনে নিন",
  },

  // ───────────── Reel and video editing price ─────────────
  {
    slug: "reel-editing-price",
    updated: "2026-12-26",
    name: "Reel editing price",
    eyebrow: "Video editing prices",
    metaTitle: "Reel Editing Price in India: From ₹299 a Reel",
    metaDescription:
      "Reel editing price list for India: 1 reel from ₹299, plus how YouTube, podcast, wedding and per-minute video editing charges work. Delivered in 24–48 hours.",
    h1: "Reel and Video Editing Price in India: From ₹299 per Reel",
    lead:
      "At SO Digital, a digital marketing and video agency in Kolkata, editing one reel starts at ₹299. That covers a short vertical video cut from your own clips, with captions, music and a strong opening, usually delivered in 24 to 48 hours. Longer videos are quoted on their length, footage and effects. Here's the price list, and how other editors charge, so you can compare.",
    priceTag: { ...startingPrices["video-editing"], unit: "per reel" },
    service: { name: "Reel and video editing", price: 299, area: "india" },
    noAudit: true,
    sections: [
      {
        id: "price-list",
        h2: "Reels editing price list",
        table: {
          columns: ["What you need edited", "Price", "What moves the price"],
          rows: [
            ["1 Instagram reel", "From ₹299", "Length, number of clips, captions and effects"],
            ["1 YouTube Short", "From ₹299", "Same as a reel"],
            ["10 reels a month", "From ₹2,990 at the single-reel price; packs cost less per reel", "How often you post and how alike the reels are"],
            ["1-minute ad video", "Quoted", "Voice-over, motion graphics and the sizes you need"],
            ["YouTube long video", "Quoted", "Minutes of raw footage, B-roll and graphics"],
            ["Podcast episode", "Quoted", "Number of cameras, length and short clips cut from it"],
            ["Wedding film or highlights", "Quoted", "Hours of footage and the length of the film"],
            ["Event or expo film", "Quoted", "Footage, titles and music"],
          ],
        },
        paras: [
          `Send a sample of your footage on WhatsApp to ${phone} and you'll have an exact price within 24 hours, before any work starts.`,
        ],
      },
      {
        id: "in-299",
        h2: "What you get in a ₹299 reel edit",
        list: [
          "A hook in the first two seconds, so people stop scrolling",
          "Cuts, pacing and transitions timed to music",
          "Captions in English, Bengali or Hindi",
          "Vertical 9:16 export, ready for Instagram, Facebook and YouTube Shorts",
          "Revisions, so the final cut is one you're happy to post",
        ],
      },
      {
        id: "per-minute",
        h2: "Video editing charges: per minute, per hour or per video?",
        paras: [
          "Editors in India charge in three ways. None is wrong, but they suit different jobs:",
        ],
        table: {
          columns: ["How it's charged", "How it works", "Good for", "Watch out for"],
          rows: [
            ["Per video", "One price for a finished video", "Reels, Shorts and ads", "Check the maximum length and number of revisions"],
            ["Per finished minute", "Price × minutes in the final video", "YouTube videos, courses, interviews", "Ask if it means the finished video or the raw footage"],
            ["Per hour", "You pay for the editor's time", "Long or unpredictable projects", "The final bill can grow, so agree a limit first"],
            ["Monthly pack", "A fixed number of videos a month", "Brands that post every week", "Ask if unused videos carry over"],
          ],
        },
        links: [{ href: "/services/video-editing", label: "Our video editing service" }],
      },
      {
        id: "youtube",
        h2: "YouTube and podcast video editing price in India",
        paras: [
          "A long video isn't priced by its final length alone. Ten finished minutes cut from twelve minutes of clean talking is quick; ten minutes cut from three hours of footage on two cameras is several days' work. To get a fair quote, tell the editor how much raw footage you have, how many cameras, and whether you want graphics, B-roll, subtitles or a thumbnail.",
          "Podcasts follow the same rule. Ask for the full episode and the short clips in one quote: cutting reels from an episode that's already being edited costs less than ordering them separately later.",
        ],
        links: [{ href: "/sound-design-kolkata", label: "Sound design for audio dramas, YouTube and podcasts" }],
      },
      {
        id: "wedding",
        h2: "Wedding video editing and mixing price",
        paras: [
          "“Wedding video mixing” is what many studios and families call editing a wedding: putting the footage from every camera in order, adding songs, titles and colour, and making a highlights film. The price depends on the hours of footage, the number of events and how many films you want. We edit for couples who already have the footage, and for photographers who need extra hands in the wedding season.",
        ],
        links: [{ href: "/services/wedding-videography#wedding-video-editing", label: "Wedding video editing" }],
      },
      {
        id: "cheaper",
        h2: "How to pay less for video editing",
        list: [
          "Shoot vertically in good light, so less time goes on fixing the picture",
          "Send only the clips you want used, in order, with a line on what the video should say",
          "Share one or two reels whose style you like",
          "Order several reels together: the same fonts, music style and captions make each one quicker",
          "Say all your changes in one message instead of one at a time",
        ],
      },
      {
        id: "how",
        h2: "How to get a reel edited",
        steps: [
          { title: "Send your clips", text: "Share them on WhatsApp or Google Drive, with your logo and any text you want on screen." },
          { title: "Get the price", text: "We look at the footage and confirm the price before starting." },
          { title: "See the first cut", text: "Short reels usually come back in 24 to 48 hours." },
          { title: "Ask for changes and post", text: "Tell us what to change, then download the final video." },
        ],
      },
    ],
    reels: ["carbonex-founder-reel", "sougato-edutorial-parent-testimonial", "blue-gen-ad-reel", "sc-solar-product-reel"],
    reelsTitle: "Reels we've edited",
    faqs: [
      {
        q: "What is the price of editing 1 reel in India?",
        a: "Prices vary from editor to editor. At SO Digital one reel starts at ₹299, including captions, music, vertical export and revisions. More complex reels with motion graphics or a lot of footage cost more, and we confirm the price before starting.",
      },
      {
        q: "How much do editors charge per minute of video in India?",
        a: "There's no standard rate, because a minute of simple talking and a minute of heavy motion graphics take very different amounts of work. We quote the whole video instead, so you know the full price before we begin.",
      },
      {
        q: "How much does reels editing cost per month?",
        a: "Ten short reels start at ₹2,990 at our single-reel price of ₹299, and monthly packs bring the price per reel down. Tell us how many reels you post and we'll send a quote within 24 hours.",
      },
      {
        q: "Where can I find a reels editor near me?",
        a: "You don't need one nearby. SO Digital is in Kolkata and edits reels for people anywhere in India: send the clips on WhatsApp or Google Drive and download the finished reel.",
      },
      {
        q: "Can you shoot the reel too?",
        a: "Yes, in Kolkata and nearby. Shoots are quoted on the location and time.",
      },
    ],
    moreLinks: [
      { href: "/reel-shoot-kolkata", label: "Reel shoots in Kolkata" },
      { href: "/services/video-editing", label: "Video editing in Kolkata" },
      { href: "/services/social-media-marketing", label: "Social media marketing" },
      { href: "/videos", label: "Watch all our videos" },
      { href: "/pricing", label: "All our prices" },
    ],
    ctaTitle: "Send us your clips",
    ctaText: "Send us your footage and tell us how you'd like it to look. We'll reply with a price within 24 hours.",
  },

  // ───────────── Reel shoots ─────────────
  {
    slug: "reel-shoot-kolkata",
    name: "Reel shoot in Kolkata",
    eyebrow: "Reel shoots",
    metaTitle: "Reel Shoot in Kolkata: Price, Car & Shop Reels",
    metaDescription:
      "Book a reel shoot in Kolkata: Instagram reels, car and bike delivery reels, shop, café and event shoots. See what decides the price. Quote in 24 hours.",
    h1: "Reel Shoot in Kolkata: Instagram, Car Delivery and Business Reels",
    lead:
      "Need someone to come and shoot your reel? SO Digital shoots and edits vertical reels across Kolkata and Howrah: new car and bike deliveries, shop launches, cafés, factories, events and founder videos. Send us the date, place and idea, and we'll reply with a fixed price within 24 hours.",
    service: { name: "Reel shoots in Kolkata", area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "price",
        h2: "Reel shoot price: what decides the cost of 1 reel",
        paras: [
          "There's no single price for a reel shoot, because a 30-minute car delivery near VIP Road and a full day in a factory are different jobs. These five things decide it:",
        ],
        table: {
          columns: ["What we ask", "Costs less", "Costs more"],
          rows: [
            ["How long is the shoot?", "Under an hour in one place", "Half a day or a full day"],
            ["Where is it?", "One place in or near Kolkata", "Several places, or far out of town"],
            ["How many reels?", "Several reels from one visit, per reel", "A single reel from a single visit"],
            ["What's in it?", "Natural light, no models", "Lights, models, drone or props"],
            ["How is it edited?", "A clean cut: editing alone starts at ₹299 a reel", "Motion graphics, voice-over, several versions"],
          ],
        },
        links: [{ href: "/reel-editing-price", label: "Reel editing price list" }],
      },
      {
        id: "car-delivery",
        h2: "Car delivery and bike delivery reel shoots",
        paras: [
          "The day you collect your first car happens once. A delivery reel catches it properly: the cover coming off, the keys, your family's faces, the first drive out of the showroom. We shoot it on the day and edit it to music, ready for Instagram and WhatsApp status.",
          "To get a quote, send us the showroom, the delivery date and time, and whether you'd like a short drive or a second location afterwards. Three things make the reel better:",
        ],
        list: [
          "Ask the showroom beforehand if they allow a videographer, and if they can keep the cover on until everyone's ready",
          "Choose a morning or late-afternoon slot: midday sun makes hard reflections on paint and glass",
          "Keep the cake, garland, coconut or puja items ready, so the moment isn't rushed",
        ],
      },
      {
        id: "types",
        h2: "Reels we shoot",
        angles: [
          { heading: "Shop, showroom and boutique reels", text: "New arrivals, festive collections and shop tours. One visit can give you several reels to post through the month.", href: "/industries/retail-stores", label: "Marketing for shops" },
          { heading: "Café and restaurant reels", text: "The sizzle, the plating and the first bite, shot at your tables with the place looking its best.", href: "/industries/fmcg-food-brands", label: "Marketing for food brands" },
          { heading: "Factory and process reels", text: "How it's made, shot safely around your production, like our on-location shoot at SC Solar's factory.", href: "/works/sc-solar", label: "See the SC Solar shoot" },
          { heading: "Event and expo reels", text: "Stall films and crowd reels that are out while people still remember the event, like our work for Fortune at IndusFood and BIB Expo.", href: "/videos/fortune-indusfood-2026-stall-film", label: "Watch the Fortune stall film" },
          { heading: "Founder and expert reels", text: "Sit down for an hour, answer ten questions, and leave with a batch of talking-head reels. We help with the script.", href: "/services/social-media-marketing", label: "Social media marketing" },
          { heading: "Pre-wedding and wedding reels", text: "Short vertical films from your pre-wedding shoot or the big day, to share with family.", href: "/services/wedding-videography", label: "Wedding videography" },
        ],
      },
      {
        id: "prepare",
        h2: "How to get more from one reel shoot",
        list: [
          "Plan three to five reels for the same visit: travel and set-up are paid for once",
          "Save reels you like, and tell us what you like about each one",
          "Wear plain colours; small checks and stripes flicker on camera",
          "Clear and wipe whatever will be in the background",
          "Tell us the one thing a viewer should do: call, visit, order or follow",
        ],
      },
      {
        id: "how",
        h2: "How a reel shoot works",
        steps: [
          { title: "Send the idea", text: `WhatsApp ${phone} with the date, the place and a reel you like.` },
          { title: "Get a fixed price", text: "We reply within 24 hours with the price and what's included." },
          { title: "Shoot day", text: "We arrive with the camera and a shot list, and tell you where to stand and what to do." },
          { title: "Edit and deliver", text: "You get vertical reels with music and captions in English, Bengali or Hindi. Short reels usually take 24 to 48 hours to edit." },
        ],
      },
      {
        id: "near-me",
        h2: "Reel shoot near me: where we shoot",
        paras: [
          "Our office is in Krishnapur, close to VIP Road, Salt Lake, New Town and Dum Dum, so those areas are the quickest to reach. We also shoot across North, Central and South Kolkata and in Howrah, and travel further for a half-day or full-day shoot. Some parks, malls, heritage buildings and riverside spots ask for permission or a fee before filming, so tell us the place early and we'll help you check.",
        ],
        links: [{ href: "/areas-we-serve", label: "Areas we serve" }],
      },
    ],
    reels: ["sreedha-fashion-twin-reel", "sreedha-own-the-look-reel", "sc-solar-shoot-behind-the-scenes", "fortune-bib-expo-reel", "fortune-brand-activation-reel", "sc-solar-manufacturing-film"],
    reelsTitle: "Reels we've shot on location",
    faqs: [
      {
        q: "What is the price of 1 reel shoot?",
        a: "It depends on the time, place, number of reels and editing. A short shoot in one place costs much less than a full day. Send us the date, location and a reel you like and we'll reply with a fixed price within 24 hours. If you already have the clips, editing alone starts at ₹299 a reel.",
      },
      {
        q: "Do you shoot car delivery reels in Kolkata?",
        a: "Yes. We shoot new car and bike deliveries at showrooms in and around Kolkata. Send us the showroom and the delivery time as early as you can, and ask the showroom if they allow a videographer.",
      },
      {
        q: "Can you shoot and edit a reel on the same day?",
        a: "Short reels usually come back within 24 to 48 hours of the shoot. If you need one sooner, for a launch or an event, tell us before the shoot and we'll say honestly if we can do it.",
      },
      {
        q: "Do I need to come to a studio?",
        a: "No. We come to your shop, showroom, home, office or any place you choose.",
      },
      {
        q: "How many reels can you shoot in one day?",
        a: "It depends how many locations and people are involved. If everything is in one place and planned in advance, one visit can give you enough reels for several weeks.",
      },
    ],
    moreLinks: [
      { href: "/portfolio-photoshoot-kolkata", label: "Portfolio and model photoshoots" },
      { href: "/reel-editing-price", label: "Reel editing price" },
      { href: "/services/videography-reels-shoots", label: "Corporate video and reels shoots" },
      { href: "/services/drone-shoots", label: "Drone shoots" },
      { href: "/industries/automobile", label: "Marketing for automobile businesses" },
      { href: "/videos", label: "Watch all our videos" },
    ],
    ctaTitle: "Book a reel shoot",
    ctaText: "Send us the date, the place and a reel you like. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Videographer ─────────────
  {
    slug: "videographer-kolkata",
    name: "Videographer in Kolkata",
    eyebrow: "Videography",
    metaTitle: "Videographer in Kolkata for Business & Events",
    metaDescription:
      "Hire a videographer in Kolkata for business videos, reels, events, birthdays, annaprashan, weddings and property. Shoot and edit by one team. Quote in 24 hours.",
    h1: "Videographer in Kolkata for Business, Events and Family Occasions",
    lead:
      "Looking for a videographer near you in Kolkata? SO Digital shoots and edits almost anything on video: business films and reels, events and expos, birthdays and annaprashan, weddings, property, podcasts and music. One team films it and edits it, and you get a fixed price before the day.",
    service: { name: "Videography in Kolkata", area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "what",
        h2: "What do you need filmed?",
        angles: [
          { heading: "Business and promotional videos", text: "Company profiles, ads, product videos, testimonials and shop or office tours.", href: "/services/videography-reels-shoots", label: "Corporate video and reels" },
          { heading: "Instagram reels", text: "Car deliveries, cafés, shops, gyms and founders, shot vertically and edited to post.", href: "/reel-shoot-kolkata", label: "Reel shoots" },
          { heading: "Events, expos and annual functions", text: "Stage programmes, school functions, product launches and exhibition stalls.", href: "/videos/fortune-indusfood-2026-stall-film", label: "Watch our expo film for Fortune" },
          { heading: "Weddings and pre-weddings", text: "Bengali weddings, receptions and pre-wedding films, from ₹9,999 a day.", href: "/services/wedding-videography", label: "Wedding videography" },
          { heading: "Property, interiors and hotels", text: "Walkthroughs of flats, homes, showrooms, hotels and homestays.", href: "/industries/real-estate", label: "Real estate videos" },
          { heading: "Drone videos", text: "Aerial shots of venues, factories and projects, where flying is permitted.", href: "/services/drone-shoots", label: "Drone shoots" },
        ],
      },
      {
        id: "family",
        h2: "Birthday and annaprashan (rice ceremony) videography",
        paras: [
          "Children's days go by in a blur, and most of them end up as forty shaky phone clips nobody watches again. We film the moments that matter, stay out of the way of the guests, and give you a short film you'll actually sit and watch.",
        ],
        list: [
          "Annaprashan: the dhuti or little saree, the mama's first spoon, the tray of choices, the grandparents",
          "Birthdays: decorations before the guests, the cake, the games, one line from each grandparent",
          "Also: upanayan, sadh, griha pravesh, anniversaries and reunions",
          "A highlights film, a longer video and vertical clips for WhatsApp status",
        ],
        links: [{ href: "/annaprashan-photography-kolkata", label: "Annaprashan photography" }],
      },
      {
        id: "charges",
        h2: "Videographer charges in Kolkata: what decides the price",
        table: {
          columns: ["What we ask", "Why it matters"],
          rows: [
            ["How many hours?", "Two hours and twelve hours are different crews"],
            ["How many cameras?", "One is enough for a birthday; a stage show or wedding often needs two"],
            ["Where and when?", "Travel, late nights and very early starts add time"],
            ["What do you want to receive?", "A raw card, a highlights film, a full video or reels"],
            ["How soon?", "A next-day edit costs more than a two-week one"],
          ],
        },
        paras: [
          "The one price we publish is weddings, from ₹9,999 a day. Everything else is quoted on these five answers within 24 hours. If you already have footage, editing starts at ₹299 for a reel.",
        ],
        links: [
          { href: "/reel-editing-price", label: "Video editing prices" },
          { href: "/pricing", label: "All our prices" },
        ],
      },
      {
        id: "freelance",
        h2: "Freelance videographer or a video team?",
        table: {
          columns: ["", "Freelance videographer", "A team like ours"],
          rows: [
            ["Cost", "Often lower for a short shoot", "Similar once editing is included"],
            ["Editing", "Sometimes extra, sometimes late", "Included in one quote"],
            ["If they fall ill", "You start calling around", "Someone else comes"],
            ["Afterwards", "You get files", "You can also get posting, ads and a website"],
          ],
        },
      },
      {
        id: "book",
        h2: "How to book a videographer",
        steps: [
          { title: "WhatsApp us", text: `Send the date, place, hours and occasion to ${phone}.` },
          { title: "Get a fixed price", text: "Within 24 hours, with what you'll receive and when." },
          { title: "Confirm the plan", text: "A list of people and moments you don't want missed." },
          { title: "We shoot and edit", text: "You see the edit, ask for changes, and download the final films." },
        ],
      },
    ],
    reels: ["fortune-indusfood-2026-stall-film", "sc-solar-manufacturing-film", "sougato-edutorial-bijoya-2026", "fortune-brand-activation-reel"],
    reelsTitle: "Films we've shot or edited",
    faqs: [
      { q: "How much does a videographer charge per day in Kolkata?", a: "It varies with experience, cameras and editing. SO Digital's wedding videography starts at ₹9,999 a day. Business, event and family shoots are quoted on hours, location and what you want to receive, within 24 hours." },
      { q: "Where can I find a videographer near me for business?", a: "SO Digital's office is in Krishnapur, close to VIP Road, Salt Lake, New Town and Dum Dum, and we shoot across Kolkata and Howrah. Tell us your area and we'll confirm the date and price." },
      { q: "Do you cover annaprashan and birthdays?", a: "Yes. Send us the date, venue and timings. Short family functions usually need one videographer." },
      { q: "Do you take photos as well?", a: "Yes, we can add photography. Tell us when you ask for a quote so the right crew comes." },
      { q: "Can you film in Bengali and add subtitles?", a: "Yes. Our team works in Bengali, Hindi and English, and we add captions in any of them." },
    ],
    moreLinks: [
      { href: "/birthday-photographer-kolkata", label: "Birthday photographer" },
      { href: "/haldi-photography-kolkata", label: "Haldi and gaye holud photography" },
      { href: "/reel-shoot-kolkata", label: "Reel shoots" },
      { href: "/services/wedding-videography", label: "Wedding videography" },
      { href: "/photographer-in-kolkata", label: "Photographer in Kolkata" },
      { href: "/services/product-photography", label: "Product and food photography" },
      { href: "/videos", label: "Watch our videos" },
    ],
    ctaTitle: "Book a videographer",
    ctaText: "Send us the date, the place and the occasion. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Brochure and catalogue design ─────────────
  {
    slug: "brochure-design-kolkata",
    updated: "2026-12-28",
    name: "Brochure design in Kolkata",
    eyebrow: "Brochure and catalogue design",
    metaTitle: "Brochure & Catalogue Design Company in Kolkata",
    metaDescription:
      "Brochure and catalogue design in Kolkata and Howrah: company profiles, catalogues, leaflets and menu cards, print-ready or as a WhatsApp PDF.",
    h1: "Brochure and Catalogue Design Company in Kolkata",
    lead:
      "A good brochure answers a buyer's questions when you're not in the room. SO Digital designs brochures, product catalogues, company profiles, leaflets and menu cards for businesses in Kolkata: print-ready for your printer, and as a light PDF you can send on WhatsApp. Tell us the number of pages and we'll send a fixed price within 24 hours.",
    service: { name: "Brochure and catalogue design", area: "kolkata" },
    noAudit: true,
    image: "/images/work/graphic-design-collage.webp",
    imageAlt: "Posters, ad creatives and social media designs made by SO Digital's graphic designers for clients in Kolkata",
    sections: [
      {
        id: "which",
        h2: "Brochure, catalogue, leaflet or company profile: which do you need?",
        table: {
          columns: ["", "Usual size", "Use it when", "Goes in it"],
          rows: [
            ["Leaflet or pamphlet", "One A5 or A4 sheet", "You have one offer and many people to reach", "Offer, price, phone number, QR code"],
            ["Tri-fold brochure", "One A4 sheet, six panels", "You want to explain a service at a counter or stall", "Services, benefits, photos, contact"],
            ["Company profile", "8 to 24 pages", "You're pitching to companies, dealers or banks", "Who you are, capacity, clients, certificates"],
            ["Product catalogue", "8 pages to 100 or more", "You sell many items or sizes", "Photos, codes, sizes, prices or price list"],
            ["Menu card", "One sheet to a small booklet", "You run a restaurant, café or cloud kitchen", "Dishes, prices, photos, Swiggy or Zomato QR"],
          ],
        },
      },
      {
        id: "price",
        h2: "Brochure design price in Kolkata: how it's worked out",
        paras: [
          "Designers usually charge per page or per panel, and the price depends on how much of the work is already done. Ask for the design and the printing as separate lines: printing depends on paper and quantity, and you should be free to choose your own printer.",
        ],
        list: [
          "Number of pages or panels: a tri-fold has six panels, and a booklet's pages go up in fours",
          "Text: cheaper if you send it, more if we write it",
          "Photos: cheaper if you have clear ones, more if we photograph your products",
          "Number of products: a catalogue of 200 items is mostly careful layout and checking",
          "Languages: a Bengali or Hindi version is a second layout, not just a translation",
        ],
        links: [
          { href: "/services/product-photography", label: "Product photography for catalogues" },
          { href: "/pricing", label: "Our published prices" },
        ],
      },
      {
        id: "catalogue",
        h2: "Catalogue design in Kolkata and Howrah for manufacturers, wholesalers and shops",
        paras: [
          "Most catalogues today are opened on a phone, inside WhatsApp, by a dealer who wants a code and a price. So we design them for both: pages that print well, and a PDF small enough to send, with text big enough to read without zooming. Each product gets the same clean layout, with the code, size and price always in the same place, so a buyer can order without calling you to ask.",
          "If your range changes often, we set the catalogue up in sections, so you can update one part next season instead of paying for a whole new design.",
          "We design product and corporate catalogues for manufacturers and wholesalers across Kolkata and Howrah, including Shibpur, Bally and Liluah. Drafts come to you on WhatsApp and email, so you don't need to visit us.",
        ],
        table: {
          columns: ["Catalogue", "Best for", "What matters most"],
          rows: [
            ["WhatsApp PDF", "Wholesalers and repeat buyers", "A small file, with a code on every item"],
            ["Printed catalogue", "Showrooms, dealers and expos", "Photos in one style, and paper that survives handling"],
            ["Industrial catalogue", "Engineering units and factories", "Sizes, material, load and drawings in tables"],
            ["Jewellery or fashion catalogue", "Boutiques and jewellers", "Large photos, worn by a model"],
          ],
        },
        links: [
          { href: "/services/product-photography", label: "Product photos for your catalogue" },
          { href: "/packaging-design-kolkata", label: "Packaging design" },
          { href: "/digital-marketing-agency-howrah", label: "For Howrah manufacturers" },
        ],
      },
      {
        id: "good",
        h2: "What makes a brochure work",
        list: [
          "A cover that says what the customer gets, not just your company name",
          "One idea per page or panel, with space around it",
          "Real photos of your products, people and premises instead of stock pictures",
          "Proof: clients, years, certificates, results",
          "One clear next step, with a phone number and a QR code that opens WhatsApp",
        ],
      },
      {
        id: "print-ready",
        h2: "Print-ready checklist: send this to your designer",
        table: {
          columns: ["Check", "Why"],
          rows: [
            ["3 mm bleed on every side", "So there's no white edge after cutting"],
            ["CMYK colours", "Screen colours (RGB) print duller than they look"],
            ["Photos at 300 dpi", "Pictures saved from WhatsApp usually print blurred"],
            ["Fonts outlined or embedded", "So the printer's computer doesn't swap them"],
            ["Page count in multiples of four", "For any stapled booklet"],
            ["One printed proof", "To check colour and spelling before the full run"],
          ],
        },
        paras: ["We set all of this up for you, and can talk to your printer directly about size and paper."],
      },
      {
        id: "how",
        h2: "How we design your brochure",
        steps: [
          { title: "Brief", text: "Who will read it, where they'll get it, and what they should do next." },
          { title: "Outline", text: "A page-by-page plan, so you can fix the content before any design starts." },
          { title: "First design", text: "We design the cover and one inside page for you to approve the look." },
          { title: "Full layout", text: "All the pages, then your corrections." },
          { title: "Files", text: "A print-ready PDF, and a light PDF for WhatsApp and email." },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the price of brochure design in Kolkata?",
        a: "It's usually charged per page or panel, and depends on whether you have the text and photos ready. Tell us the number of pages and what you already have, and we'll send a fixed price within 24 hours. Our single banner or poster designs start at ₹199.",
      },
      {
        q: "Do you print brochures as well?",
        a: "We design them and give you print-ready files that any printer can use. Keeping design and printing separate lets you compare printing prices and reprint whenever you like.",
      },
      {
        q: "Do you design catalogues for businesses in Howrah?",
        a: "Yes. We design product and corporate catalogues for manufacturers and wholesalers in Howrah, Shibpur, Bally and Liluah, as well as across Kolkata. Drafts come to you on WhatsApp and email, and you get print-ready files for the printer of your choice.",
      },
      {
        q: "Can you make a digital catalogue for WhatsApp?",
        a: "Yes. You get a light PDF that opens quickly on a phone, with readable text and links to call or message you.",
      },
      {
        q: "Can you design a menu card for my restaurant?",
        a: "Yes, as a printed card, a booklet or a PDF for a QR code on the table. The price depends on the number of dishes and whether you'd like food photographs.",
      },
      {
        q: "Can the brochure be in Bengali?",
        a: "Yes. We design in English, Bengali and Hindi.",
      },
    ],
    moreLinks: [
      { href: "/banner-design-kolkata", label: "Banner design in Kolkata" },
      { href: "/logo-design-price-kolkata", label: "Logo design price" },
      { href: "/services/graphic-design", label: "Graphic design company in Kolkata" },
      { href: "/services/logo-brand-identity", label: "Logo and brand identity" },
      { href: "/b2b-digital-marketing-agency-kolkata", label: "B2B marketing" },
      { href: "/industries/fmcg-food-brands", label: "Food brands and restaurants" },
    ],
    ctaTitle: "Get a brochure or catalogue quote",
    ctaText: "Tell us the number of pages, and whether you have the text and photos. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Local: Dum Dum ─────────────
  {
    slug: "digital-marketing-agency-dum-dum",
    updated: "2027-01-02",
    name: "Dum Dum",
    eyebrow: "Dum Dum, Nagerbazar and VIP Road",
    areaId: "north-kolkata-dum-dum",
    metaTitle: "Digital Marketing Agency in Dum Dum, Kolkata",
    metaDescription:
      "Digital marketing agency for Dum Dum (Dumdum), Nagerbazar and VIP Road, from nearby Krishnapur: Google Maps, websites from ₹4,999, SEO, ads and Reels.",
    h1: "Digital Marketing Agency in Dum Dum, Kolkata",
    lead:
      "SO Digital helps Dum Dum businesses get found and get called. Our office is in nearby Krishnapur, off VIP Road, and two of our clients are close by: Sreedha, a saree brand in Dum Dum Park, whose full digital marketing we handle, and Carbonex, a car-care workshop in South Dumdum rated 4.8★ from 32 Google reviews (November 2026).",
    places: ["Dum Dum", "South Dumdum", "North Dumdum", "Dum Dum Cantonment", "Nagerbazar", "Dum Dum Park", "Motijheel", "Birati", "Lake Town", "Baguiati"],
    sections: [
      {
        // The facts AI answers compare agencies on (checked 28 Dec 2026 in Google AI Mode): strengths, prices, who it suits, place.
        id: "at-a-glance",
        h2: "SO Digital for Dum Dum businesses: at a glance",
        table: {
          columns: ["", "SO Digital"],
          rows: [
            ["Strengths", "Google Business Profile, local SEO, AI search (AEO and GEO), websites, Meta and Google Ads, reels and design, by one team"],
            ["Best for", "Clinics, coaching centres, shops, restaurants and workshops that want calls and walk-ins from nearby"],
            ["Prices", "SEO from ₹1,999 a month, websites from ₹4,999, reel editing from ₹299, banners from ₹199, photoshoots from ₹4,999"],
            ["Office", "Krishnapur, Kolkata 700101. Close to VIP Road and Dum Dum Park; we visit Dum Dum, Nagerbazar and Birati for meetings and shoots"],
            ["Languages", "Bengali, Hindi and English"],
            ["Your accounts", "Google profile, website and ad accounts stay in your name"],
            ["Free first step", "An SEO audit report, and a written quote within 24 hours"],
          ],
        },
      },
      {
        id: "carbonex",
        h2: "What we did for a business in South Dumdum",
        paras: [
          "Carbonex cleans carbon out of car and bike engines, a service most drivers have never heard of. People only find a workshop like that if it shows up when they search nearby, and they only call if it looks trustworthy. We created its Google Business Profile and keep it active: photos, a workshop video, services, hours, call and WhatsApp buttons, and posts in English, Hindi and Bengali. We also edit its Reels, which put the founder on camera to explain the service.",
        ],
        image: {
          src: "/images/work/carbonex-gmb-posts.webp",
          width: 800,
          height: 533,
          alt: "Google posts SO Digital publishes for Carbonex in South Dumdum, in English, Hindi and Bengali",
          caption: "Google posts we publish for Carbonex in three languages.",
        },
        cases: ["carbonex"],
        links: [
          { href: "/reviews", label: "Read what our clients say" },
          { href: site.google.profile, label: "Read our 40+ Google reviews ↗" },
        ],
      },
      {
        id: "sreedha",
        h2: "Full digital marketing for a saree shop in Dum Dum Park",
        paras: [
          "Sreedha sells sarees and kurtis from its shop on Dum Dum Park Road. We do its video shoots, reel editing, banners and Meta Ads. The reels are shot inside the shop, in Bengali, and one starts from something every woman here knows: reaching a wedding and finding someone else in the same saree.",
        ],
        gallery: creatives.filter((c) => c.caseStudy === "sreedha"),
        cases: ["sreedha"],
      },
      {
        id: "what-works",
        h2: "What brings customers to a Dum Dum business",
        paras: [
          "Dum Dum is a place of regulars: people shop at Nagerbazar, change at Dum Dum station, and ask neighbours before they spend. Online marketing here works when it copies that habit.",
        ],
        angles: [
          { heading: "Google Maps first", text: "A complete profile with the right category, fresh photos and steady, genuine reviews, so you show up for “near me” searches.", href: "/services/google-business-profile", label: "Google Business Profile" },
          { heading: "Ads close to your door", text: "Facebook and Instagram ads shown only within a few kilometres, so you don't pay to reach people in Behala.", href: "/services/meta-ads", label: "Meta Ads" },
          { heading: "Reels in Bengali", text: "Short videos with your own staff and customers, in the language your customers speak at home.", href: "/reel-shoot-kolkata", label: "Reel shoots" },
        ],
      },
      {
        id: "areas",
        h2: "Digital marketing across Dumdum: North, South and Cantonment",
        paras: [
          "Dum Dum covers three municipalities, Dum Dum, North Dumdum and South Dumdum, and neighbourhoods such as Nagerbazar, Motijheel, Dum Dum Park, Dum Dum Cantonment and Birati. We work with shops, clinics, tutors and workshops across all of them. Most of the work happens on phone and WhatsApp, and because our office in Krishnapur is close by, we come over for shoots and meetings.",
        ],
      },
      {
        id: "start",
        h2: "Where to start, by type of business",
        table: {
          columns: ["Your business", "Start with", "Because"],
          rows: [
            ["Coaching centre or tutor", "Meta Ads and an admissions page", "Parents decide in a few weeks of the year"],
            ["Clinic or diagnostic centre", "Google Business Profile", "People search when they need you today"],
            ["Sweet shop or restaurant", "Google photos and Reels", "Food is chosen with the eyes"],
            ["Garage or workshop", "Google Business Profile and reviews", "Drivers look for someone they can trust nearby"],
            ["Guest house near the airport", "Website with WhatsApp booking", "Direct bookings save commission"],
            ["Boutique or parlour", "Instagram and nearby ads", "Customers follow first and visit later"],
          ],
        },
      },
      {
        id: "web-design",
        h2: "Web design company in Dum Dum",
        paras: [
          "Many shops here still run on a Facebook page alone. A website of your own gives Google something to rank and gives customers your prices, photos and directions in one place. Ours start at ₹4,999, with WhatsApp and call buttons on every page.",
        ],
        links: [
          { href: "/website-under-5000", label: "What you get for ₹4,999" },
          { href: "/services/web-development", label: "Website design in Kolkata" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which digital marketing agency near Dum Dum handles Google Maps, ads and websites together?",
        a: "SO Digital, based in nearby Krishnapur, does all three with one team, plus reels, design and AI search. We handle full digital marketing for Sreedha, a saree brand in Dum Dum Park, and run the Google Business Profile of Carbonex in South Dumdum. SEO starts at ₹1,999 a month and websites at ₹4,999.",
      },
      {
        q: "Do you have an office in Dum Dum?",
        a: `Our office is in Krishnapur, Kolkata 700101, near VIP Road. Most work happens on phone and WhatsApp, and we come to Dum Dum for shoots and meetings. Call ${phone}.`,
      },
      {
        q: "Which is the best digital marketing company in Dum Dum?",
        a: "The best one for you can show work for a business like yours, puts prices in writing, gives you access to your own accounts and reports on calls and enquiries. Compare two or three on those points, and read their Google reviews. We're happy to be one of them: we have 40+ reviews on Google.",
      },
      {
        q: "How much does digital marketing cost in Dum Dum?",
        a: "With SO Digital, SEO starts at ₹1,999 a month, websites at ₹4,999, Reels editing at ₹299 and banner designs at ₹199. Google Business Profile and ads management are quoted within 24 hours.",
      },
      {
        q: "Can you help my shop show up on Google Maps?",
        a: "Yes. We set up or fix your Google Business Profile, then keep adding photos, posts and review requests. Nobody can guarantee the top spot, but a complete, active profile has a far better chance.",
      },
    ],
    moreLinks: [
      { href: "/digital-marketing-agency-new-town-rajarhat", label: "New Town and Rajarhat" },
      { href: "/digital-marketing-agency-salt-lake", label: "Salt Lake and Sector 5" },
      { href: "/digital-marketing-agency-barasat", label: "Barasat and Barrackpore" },
      { href: "/areas-we-serve", label: "All areas we serve" },
    ],
    ctaTitle: "Grow your business in Dum Dum",
  },

  // ───────────── Local: New Town and Rajarhat ─────────────
  {
    slug: "digital-marketing-agency-new-town-rajarhat",
    updated: "2026-12-28",
    name: "New Town & Rajarhat",
    eyebrow: "New Town and Rajarhat",
    areaId: "new-town-rajarhat",
    metaTitle: "Digital Marketing Agency in New Town & Rajarhat",
    metaDescription:
      "Digital marketing agency for New Town and Rajarhat, Kolkata: launch plans, Google Maps, websites from ₹4,999, ads, Reels and real estate marketing.",
    h1: "Digital Marketing Agency in New Town and Rajarhat, Kolkata",
    lead:
      "In New Town and Rajarhat, many of your future customers have only just moved in. They don't have a usual salon, dentist or tutor yet, so they search. SO Digital, based in nearby Krishnapur, helps new and growing businesses here be the one they find.",
    places: ["New Town", "Rajarhat", "Action Area I", "Action Area II", "Action Area III", "Chinar Park"],
    sections: [
      {
        // The facts AI answers compare agencies on (checked 28 Dec 2026 in Google AI Mode): strengths, prices, who it suits, place.
        id: "at-a-glance",
        h2: "SO Digital for New Town and Rajarhat businesses: at a glance",
        table: {
          columns: ["", "SO Digital"],
          rows: [
            ["Strengths", "Google Business Profile, local SEO, AI search (AEO and GEO), websites, Meta and Google Ads, reels and design, by one team"],
            ["Best for", "New shops, cafés, real estate projects and clinics that need everything set up together"],
            ["Prices", "SEO from ₹1,999 a month, websites from ₹4,999, reel editing from ₹299, banners from ₹199, photoshoots from ₹4,999"],
            ["Office", "Krishnapur, Kolkata 700101. Near New Town and Rajarhat; we visit for meetings and shoots"],
            ["Languages", "Bengali, Hindi and English"],
            ["Your accounts", "Google profile, website and ad accounts stay in your name"],
            ["Free first step", "An SEO audit report, and a written quote within 24 hours"],
          ],
        },
      },
      {
        id: "first-30-days",
        h2: "Opening in New Town? A 30-day launch plan",
        steps: [
          { title: "Week 1: Be on the map", text: "Create your Google Business Profile straight away, because verification can take time. Get the logo and shop photos ready while you wait." },
          { title: "Week 2: Have somewhere to send people", text: "Put up a simple website with your services, prices, timings and WhatsApp button. A starter site is ₹4,999." },
          { title: "Week 3: Show the place", text: "Shoot a batch of Reels: the interior, the team, the first customers. A new place is interesting only once, so film it while it's new." },
          { title: "Week 4: Invite the neighbours", text: "Run Facebook and Instagram ads within a few kilometres with one opening offer, and ask every happy customer for a Google review." },
        ],
      },
      {
        id: "maps",
        h2: "Getting found on Google Maps in New Town",
        paras: [
          "New Town addresses confuse people. Plots are numbered by block and Action Area, many buildings look alike, and delivery riders often call for directions. The same confusion costs businesses customers, and it's easy to fix:",
        ],
        list: [
          "Drop the map pin on your entrance, not the middle of the plot or the mall",
          "Write the block, plot and Action Area the same way everywhere: Google, website, Facebook and Justdial",
          "Add the nearest landmark or gate in the description, the way you'd explain it on the phone",
          "Post a photo of the building from the road, and one of the entrance",
          "If you serve customers at home, list the areas you cover instead of showing your own address",
        ],
        links: [{ href: "/services/google-business-profile", label: "Google Business Profile service" }],
      },
      {
        id: "who",
        h2: "Marketing for the businesses that are growing here",
        angles: [
          { heading: "Builders, brokers and interior designers", text: "Walkthrough videos, project websites and lead-generation ads that bring site visits. Parts of New Town and Rajarhat lie close to the airport, so we check drone permissions before planning any aerial shot.", href: "/services/lead-generation", label: "Lead generation" },
          { heading: "Cafés, cloud kitchens and restaurants", text: "Food photos, Reels and a menu people can order from on WhatsApp, for an area that decides dinner on the phone.", href: "/services/product-photography", label: "Food and product photography" },
          { heading: "Clinics, gyms, salons and preschools", text: "Residents choose these once and stay for years, so it's worth being found first.", href: "/services/seo-geo-aeo", label: "Local SEO" },
          { heading: "Startups and offices", text: "Websites, apps and software for companies based in New Town's business parks.", href: "/services/app-development", label: "App development" },
        ],
      },
      {
        id: "rajarhat",
        h2: "Digital marketing company in Rajarhat",
        paras: [
          "Old Rajarhat, around Rajarhat Chowmatha and the villages beyond, is a different market from the towers. Families have been there for generations, and shops depend on people from surrounding villages as well as new flats. Posts in Bengali, a Facebook page that answers quickly and a Google profile with correct hours often do more here than an expensive campaign. We'll tell you if that's all you need.",
        ],
      },
      {
        id: "work",
        h2: "Work you can look at",
        paras: ["Two digital projects from our team: an app for Kolkata's home-cooked food, and a consultancy's brand and website."],
        cases: ["tumyto", "kc-ghosh-associates"],
      },
    ],
    faqs: [
      {
        q: "How far is your office from New Town?",
        a: "We're in Krishnapur, Kolkata 700101, between VIP Road and New Town. We visit for shoots and meetings, and the rest happens on calls and WhatsApp.",
      },
      {
        q: "I'm opening a new business in New Town. What should I do first?",
        a: "Create your Google Business Profile, because verification can take time and it's where nearby customers look. Then a simple website, a batch of Reels, and local ads in your opening weeks.",
      },
      {
        q: "Do you do real estate marketing in Rajarhat?",
        a: "Yes: project websites, walkthrough videos, brochures, and Meta and Google lead-generation ads. Drone shots depend on airspace permission, as parts of the area are near the airport.",
      },
      {
        q: "What does digital marketing cost for a small business here?",
        a: "You can begin with a ₹4,999 website or SEO from ₹1,999 a month. Ads, shoots and Google Business Profile work are quoted within 24 hours, on what you actually need.",
      },
    ],
    moreLinks: [
      { href: "/digital-marketing-agency-salt-lake", label: "Salt Lake and Sector 5" },
      { href: "/digital-marketing-agency-dum-dum", label: "Dum Dum" },
      { href: "/services/drone-shoots", label: "Drone shoots" },
      { href: "/areas-we-serve", label: "All areas we serve" },
    ],
    ctaTitle: "Plan your New Town launch",
  },

  // ───────────── Local: Salt Lake and Sector 5 ─────────────
  {
    slug: "digital-marketing-agency-salt-lake",
    updated: "2026-12-28",
    name: "Salt Lake & Sector 5",
    eyebrow: "Salt Lake and Sector V",
    areaId: "salt-lake-sector-v",
    metaTitle: "Digital Marketing Company in Sector 5, Salt Lake",
    metaDescription:
      "Digital marketing company for Salt Lake and Sector 5, Kolkata: B2B marketing for IT firms, and Google Maps, websites and ads for clinics, cafés and schools.",
    h1: "Digital Marketing Company in Salt Lake and Sector 5, Kolkata",
    lead:
      "Salt Lake has two kinds of business: the companies in Sector 5 (Sector V) that sell to other companies, and the clinics, cafés, schools and shops in the residential sectors. They need very different marketing. SO Digital works with both, from an office just across the Kestopur canal in Krishnapur.",
    places: ["Salt Lake (Bidhannagar)", "Sector V", "Sector I", "Sector II", "Sector III", "Karunamoyee"],
    sections: [
      {
        // The facts AI answers compare agencies on (checked 28 Dec 2026 in Google AI Mode): strengths, prices, who it suits, place.
        id: "at-a-glance",
        h2: "SO Digital for Salt Lake and Sector 5 businesses: at a glance",
        table: {
          columns: ["", "SO Digital"],
          rows: [
            ["Strengths", "Google Business Profile, local SEO, AI search (AEO and GEO), websites, Meta and Google Ads, reels and design, by one team"],
            ["Best for", "Offices and B2B companies, clinics, coaching centres and cafés"],
            ["Prices", "SEO from ₹1,999 a month, websites from ₹4,999, reel editing from ₹299, banners from ₹199, photoshoots from ₹4,999"],
            ["Office", "Krishnapur, Kolkata 700101. Next to Salt Lake; we come to Sector 5 for meetings and shoots"],
            ["Languages", "Bengali, Hindi and English"],
            ["Your accounts", "Google profile, website and ad accounts stay in your name"],
            ["Free first step", "An SEO audit report, and a written quote within 24 hours"],
          ],
        },
      },
      {
        id: "two-markets",
        h2: "Sector 5 company or Salt Lake neighbourhood business?",
        table: {
          columns: ["", "Sector 5 company", "Salt Lake clinic, café, school or shop"],
          rows: [
            ["Who you want", "Business buyers across India or abroad", "People within a few kilometres"],
            ["How they choose", "Over weeks, after comparing several vendors", "In minutes, from Google Maps and reviews"],
            ["What wins", "Case studies, a credible website, search visibility", "Photos, reviews, quick replies"],
            ["Start with", "Website, SEO and B2B content", "Google Business Profile and local ads"],
            ["Measure", "Qualified enquiries", "Calls, direction requests and visits"],
          ],
        },
      },
      {
        id: "sector-5",
        h2: "Digital marketing for IT, software and B2B companies in Sector 5",
        paras: [
          "Sector 5 (also written Sector V) is Kolkata's IT hub, with offices from Webel More and College More to Wipro More. Most of these companies sell to other businesses, often outside Kolkata, so their marketing has to work for buyers who will never visit the office.",
          "Most technology companies' websites say the same thing: end-to-end solutions, cutting-edge, trusted partner. Buyers skim past it. What gets a reply is specific: the problem, the industry, the work and the proof. We help you say it and get it found.",
        ],
        list: [
          "Website copy and design that says in one line what you do and for whom",
          "SEO for the exact services and industries you sell to, and content written so AI assistants such as ChatGPT can quote it",
          "Founder and team videos, shot at your office, for LinkedIn and your website",
          "Google Ads on high-intent searches, tracked to the enquiry",
          "UI/UX design, app and custom software work when your own team is stretched",
        ],
        links: [
          { href: "/b2b-digital-marketing-agency-kolkata", label: "B2B marketing agency" },
          { href: "/services/ui-ux-design", label: "UI/UX design" },
          { href: "/services/custom-software-development", label: "Custom software" },
        ],
      },
      {
        id: "neighbourhood",
        h2: "Digital marketing for Salt Lake clinics, cafés, schools and shops",
        paras: [
          "In Salt Lake, people navigate by block and tank number, and visitors rely on Google Maps to find the right gate. If your pin is wrong or your hours are out of date, you lose the customer at the corner. We start by fixing that, then build on it:",
        ],
        list: [
          "Google Business Profile with the right block, category, hours and photos",
          "A review routine your front desk can follow, so good feedback ends up on Google",
          "A fast website with timings, fees or menu, and a WhatsApp button",
          "Reels and posts for the events and seasons that fill the neighbourhood",
          "Ads limited to Salt Lake, New Town and the areas around you",
        ],
        links: [
          { href: "/services/google-business-profile", label: "Google Business Profile" },
          { href: "/services/social-media-marketing", label: "Social media marketing" },
        ],
      },
      {
        id: "choose",
        h2: "Big Sector 5 agency or a smaller team like ours?",
        paras: [
          "Sector 5 has some large agencies, and sometimes they're the right choice: if you need many account managers or campaigns in several countries, go there. A smaller team suits you better if you'd like to talk to the people doing the work, start with one service, see prices up front, and have the website, video and ads handled together. Whichever you choose, ask who will actually do the work and how many other clients they look after.",
        ],
        links: [{ href: "/blog/how-to-choose-digital-marketing-agency-kolkata", label: "How to choose an agency in Kolkata" }],
      },
      {
        id: "work",
        h2: "B2B and technology work",
        cases: ["sc-solar", "kc-ghosh-associates", "tumyto"],
        links: [
          { href: "/reviews", label: "Read what our clients say" },
          { href: site.google.profile, label: "Read our 40+ Google reviews ↗" },
        ],
      },
    ],
    faqs: [
      {
        q: "Are you a digital marketing company in Sector 5?",
        a: "Our office is in Krishnapur, Kolkata 700101, just across the canal from Salt Lake, so we're not in Sector 5 itself. We can come to your office for meetings and shoots.",
      },
      {
        q: "Which is the best digital marketing company in Sector 5, Kolkata?",
        a: "It depends on what you sell. For a B2B or IT company, pick the agency that can explain your service in one line, show case studies for businesses like yours and report on qualified enquiries, not likes. Ask who will actually do the work. Compare two or three, read their Google reviews and ask for prices in writing. We have 40+ reviews on Google, and we'd be glad to be one of the agencies you compare.",
      },
      {
        q: "Do you work with IT and software companies?",
        a: "Yes. We do websites, SEO, B2B content, videos and Google Ads for them. We also build apps and software ourselves, such as the Tumyto app on Google Play and the App Store, so we understand what you sell.",
      },
      {
        q: "How much does a Salt Lake digital marketing agency charge?",
        a: "It varies widely by agency size. Our SEO starts at ₹1,999 a month for a starter local plan and websites at ₹4,999. B2B campaigns and ads management are quoted within 24 hours.",
      },
      {
        q: "Can you shoot a corporate video at our office?",
        a: "Yes. We plan the questions and shots with you beforehand, so your team loses as little working time as possible. The price depends on the hours and the number of finished videos.",
      },
    ],
    moreLinks: [
      { href: "/digital-marketing-agency-new-town-rajarhat", label: "New Town and Rajarhat" },
      { href: "/digital-marketing-agency-dum-dum", label: "Dum Dum" },
      { href: "/services/ai-seo-services-india", label: "AI SEO, GEO and AEO" },
      { href: "/areas-we-serve", label: "All areas we serve" },
    ],
    ctaTitle: "Talk to us about your Salt Lake business",
  },

  // ───────────── Local: Barasat, Madhyamgram, Barrackpore, Habra ─────────────
  {
    slug: "digital-marketing-agency-barasat",
    name: "Barasat & Barrackpore",
    eyebrow: "Barasat, Madhyamgram, Barrackpore and Habra",
    areaId: "barasat-barrackpore",
    metaTitle: "Digital Marketing Agency in Barasat & Barrackpore",
    metaDescription:
      "Digital marketing agency for Barasat, Madhyamgram, Barrackpore and Habra: websites from ₹4,999, SEO from ₹1,999 a month, and ads in Bengali. Reply in 24 hours.",
    h1: "Digital Marketing Agency in Barasat, Madhyamgram, Barrackpore and Habra",
    lead:
      "You don't need to hire an expensive city agency, or settle for whoever is closest. SO Digital is a Kolkata team in Krishnapur, on the North 24 Parganas side of the city. We build websites, run SEO and ads, and make Bengali content for businesses in Barasat, Madhyamgram, Barrackpore and Habra, mostly over phone and WhatsApp, at prices you can see below.",
    places: ["Barasat", "Madhyamgram", "Barrackpore", "Habra", "North 24 Parganas"],
    showPrices: true,
    sections: [
      {
        id: "towns",
        h2: "Four towns, four kinds of customer",
        angles: [
          { heading: "Digital marketing in Barasat", text: "As the district headquarters of North 24 Parganas, Barasat draws people from all around for the court, colleges, hospitals and shopping, from Champadali More and Colony More to the shops along Jessore Road. That means customers who don't know the town and will search for you. A correct Google listing and a website with directions matter most here.", href: "/services/google-business-profile", label: "Get found on Google Maps" },
          { heading: "Digital marketing in Madhyamgram", text: "New flats along Jessore Road and Sodepur Road keep bringing young families who choose schools, tutors, salons and restaurants from their phones. Reels and nearby Facebook and Instagram ads reach them first.", href: "/services/meta-ads", label: "Facebook and Instagram ads" },
          { heading: "Digital marketing in Barrackpore", text: "Barrackpore mixes a cantonment town with an old industrial belt along the river. Showrooms and clinics need local visibility, while factories and suppliers need a B2B website that buyers elsewhere can find.", href: "/b2b-digital-marketing-agency-kolkata", label: "B2B marketing" },
          { heading: "Digital marketing in Habra", text: "Habra is a busy market town on the Bangaon line, with wholesale, cloth and jewellery shops. A WhatsApp catalogue and a Facebook page that replies quickly can bring orders from well beyond the market.", href: "/brochure-design-kolkata", label: "Catalogue design" },
        ],
      },
      {
        id: "website-design",
        h2: "Website design in Barasat and Barrackpore",
        paras: [
          "A starter website costs ₹4,999. You see the design on your phone, tell us the changes on WhatsApp, and we put it live on your own .com or .in name. We can write it in English, Bengali or both. Domain and hosting are separate yearly costs.",
        ],
        links: [
          { href: "/website-under-5000", label: "What's in a ₹4,999 website" },
          { href: "/bn/website-toiri-khoroch", label: "বাংলায় পড়ুন: ওয়েবসাইটের খরচ" },
        ],
      },
      {
        id: "bengali",
        h2: "Marketing in the language your customers use",
        paras: [
          "A customer in Habra may search in English, read in Bengali and watch Reels in Hindi. So we mix: Google listings in English, posts and captions in Bengali, and ads tested in both to see which brings more calls. For Carbonex, a workshop in South Dumdum, we publish Google posts in English, Hindi and Bengali. For Sougata Sir's Edutorial, an education brand whose student enquiries have tripled, we edit reels with Bengali captions.",
        ],
        cases: ["sougato-edutorial", "carbonex"],
        links: [
          { href: "/reviews", label: "Read what our clients say" },
          { href: site.google.profile, label: "Read our 40+ Google reviews ↗" },
        ],
      },
      {
        id: "compare",
        h2: "Local freelancer, big agency or SO Digital?",
        table: {
          columns: ["", "Local freelancer", "Big Kolkata agency", "SO Digital"],
          rows: [
            ["Price", "Usually lowest", "Usually highest", "Published, from ₹199"],
            ["Skills", "Often one or two", "Everything", "Websites, SEO, ads, design and video in one team"],
            ["Meeting in person", "Easy", "At their office", "Phone and WhatsApp first; we travel for shoots"],
            ["If someone is ill or busy", "Work stops", "Covered", "Covered by the team"],
            ["Small jobs welcome?", "Yes", "Often not", "Yes, even one banner"],
          ],
        },
      },
      {
        id: "how",
        h2: "How it works without visiting an office",
        steps: [
          { title: "Message us", text: `WhatsApp ${phone} in Bengali, Hindi or English, with your shop name and town.` },
          { title: "Free check", text: "We look at your website or Google listing and send a free SEO audit report." },
          { title: "Written quote", text: "Within 24 hours, with what we'd do first and what it costs." },
          { title: "Work and reports", text: "You see everything on your phone, with a simple report every month for ongoing work." },
        ],
      },
    ],
    faqs: [
      {
        q: "Do you have an office in Barasat or Barrackpore?",
        a: "No. Our office is in Krishnapur, Kolkata 700101. We work with businesses in Barasat, Madhyamgram, Barrackpore and Habra over phone and WhatsApp, and travel for shoots.",
      },
      {
        q: "Which is the best digital marketing agency in Barasat?",
        a: "The best one for you can show work for a business like yours, writes prices down, gives you access to your own Google and ad accounts, and reports on calls and enquiries. Compare two or three on those points, and read their Google reviews. We have 40+ reviews on Google, and we'd be glad to be one of the agencies you compare.",
      },
      {
        q: "How much does a website cost in Barasat?",
        a: "Our starter website is ₹4,999, one-time, wherever you are. Extra pages, online payments, the domain and hosting are quoted separately before we start.",
      },
      {
        q: "Which digital marketing is best for a small shop in Madhyamgram or Habra?",
        a: "Start with a free Google Business Profile, good photos and regular reviews. Then try a small Facebook ad within a few kilometres. Add a website when you want to rank for what you sell.",
      },
      {
        q: "Can you make ads and posts in Bengali?",
        a: "Yes. We write and design in Bengali, English and Hindi, and add Bengali captions to videos.",
      },
    ],
    moreLinks: [
      { href: "/digital-marketing-agency-dum-dum", label: "Dum Dum" },
      { href: "/digital-marketing-agency-new-town-rajarhat", label: "New Town and Rajarhat" },
      { href: "/industries/coaching-institutes", label: "Marketing for coaching institutes" },
      { href: "/areas-we-serve", label: "All areas we serve" },
    ],
    ctaTitle: "Tell us about your business",
  },
];
