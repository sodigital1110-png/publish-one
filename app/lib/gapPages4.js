import { site } from "./site";
import { startingPrices, photoshoot, inr } from "./pricing";
import { gapPages } from "./gapPages";
import { photos } from "./photography";

// Thirteen more gap pages (27–28 Dec 2026), same format and rules as app/lib/gapPages.js to gapPages3.js.
// Why these: in Search Console (28 days to 25 Dec) the site already ranks for searches of the same kind,
// "digital marketing agency in dum dum" (5.3), "… in salt lake" (7.0) and "website banane mein kitna kharcha aata hai"
// (7.6). Google India autocomplete (27 Dec 2026) suggests each phrase below and no page here answered it:
//   "digital marketing agency / company in howrah", "website designer in howrah"   → /digital-marketing-agency-howrah
//   "digital marketing agency in garia / jadavpur / behala / tollygunge", "website design company in garia"
//                                                                     → /digital-marketing-agency-south-kolkata
//   "app banane ka kharcha", "ek app banane ka kharcha", "app banane ka kitna kharcha aata hai" (results are mostly
//   machine-translated English articles)                                            → /app-banane-ka-kharcha
//   "thumbnail design price in india", "youtube thumbnail design price"             → /youtube-thumbnail-design-price
// South Kolkata is one page, not one per neighbourhood: near-identical town pages are doorway pages to Google.
//   "coaching institute website (design)", "coaching centre website" (results are template sites, no agencies)
//                                                                                  → /coaching-institute-website
//   "factory video shoot", "plant shoot video"                                      → /factory-video-shoot-kolkata
//   "exhibition stall video shoot kolkata" (we already ranked first with a page about something else), "corporate
//   event video shoot in kolkata" (11)                                             → /expo-event-video-shoot-kolkata
//   "wedding photographer in kolkata", "candid / bengali wedding photographer in kolkata" → /wedding-photographer-kolkata
//   "photographer in kolkata / near me", "photography company in kolkata"               → /photographer-in-kolkata
//   "portfolio / model / saree photoshoot in kolkata", "fashion photographer in kolkata" → /portfolio-photoshoot-kolkata
//   "haldi photography", "gaye holud photo shoot"                                      → /haldi-photography-kolkata
//   "rice ceremony photography kolkata", "annaprashan photography in kolkata"          → /annaprashan-photography-kolkata
// Photoshoots start at ₹4,999 (owner, 28 Dec 2026, in pricing.js). Full wedding-day photography is quoted.
// No client is named as being in Howrah or South Kolkata, because no case study says so.

const phone = site.phoneDisplay;
const post = startingPrices["graphic-design"].price;
const reel = startingPrices["video-editing"].price;
const hindiUi = gapPages.find((p) => p.slug === "website-banane-ka-kharcha").ui;

export const gapPages4 = [
  // ───────────── Local: Howrah ─────────────
  {
    slug: "digital-marketing-agency-howrah",
    updated: "2027-01-02",
    name: "Howrah",
    eyebrow: "Howrah, Shibpur, Bally and Liluah",
    areaId: "howrah",
    metaTitle: "Digital Marketing Agency in Howrah",
    metaDescription:
      "Digital marketing agency for Howrah factories, wholesalers, shops and clinics: websites from ₹4,999, SEO from ₹1,999 a month, catalogues, factory films and ads.",
    h1: "Digital Marketing Agency in Howrah for Factories, Wholesalers and Shops",
    lead:
      "SO Digital is a Kolkata agency that works with businesses in Howrah, from engineering units and garment wholesalers to clinics and coaching centres. Websites start at ₹4,999 and SEO at ₹1,999 a month. Our office is in Krishnapur, Kolkata, and we cross the river for shoots and meetings.",
    places: ["Howrah", "Shibpur", "Bally", "Liluah", "Dasnagar", "Salkia", "Santragachi", "Belur"],
    sections: [
      {
        id: "two-howrahs",
        h2: "Howrah has two kinds of business, and they need different marketing",
        table: {
          columns: ["", "You sell to other businesses", "You sell to people nearby"],
          rows: [
            ["Examples", "Foundry, engineering unit, garment wholesaler", "Clinic, coaching centre, restaurant, showroom"],
            ["Where the customer is", "Often another city or state", "Within a few kilometres"],
            ["How they find you", "Searching a product or part on Google", "Searching “near me” on Google Maps"],
            ["What they check first", "Your machines, sizes, capacity and catalogue", "Photos, reviews, timings and directions"],
            ["Start with", "Website with a product catalogue", "Google Business Profile"],
          ],
        },
      },
      {
        id: "factories",
        h2: "For Howrah manufacturers and engineering units",
        paras: [
          "A buyer in Pune or Chennai can't drop in at Dasnagar or Liluah. Your website, catalogue and factory video have to answer the question they won't ask aloud: is this a real unit that can make what I need? We filmed SC Solar, a solar equipment manufacturer, on location in its factory, covering the team, production and testing, and ran Meta Ads to bring in leads.",
        ],
        cases: ["sc-solar"],
        links: [
          { href: "/industries/manufacturing-plants", label: "Marketing for manufacturers" },
          { href: "/b2b-digital-marketing-agency-kolkata", label: "B2B digital marketing" },
          { href: "/brochure-design-kolkata", label: "Catalogue and brochure design" },
        ],
      },
      {
        id: "wholesale",
        h2: "For garment wholesalers and Mangla Haat traders",
        paras: [
          "Wholesale runs on photos sent at the right time. New stock needs clear pictures, a price or minimum order, and a way to reach every old buyer the same day.",
        ],
        list: [
          "A WhatsApp Business catalogue with design numbers, so buyers order without a long chat",
          "Clean product photos, shot in one session for the whole lot",
          "Short reels of new arrivals, edited from your own phone clips from ₹299",
          "A simple website that shows up when a retailer outside Bengal searches for your product",
        ],
        links: [
          { href: "/services/whatsapp-marketing", label: "WhatsApp marketing" },
          { href: "/services/product-photography", label: "Product photography" },
        ],
      },
      {
        id: "howrah-client",
        h2: "Work for a Howrah business: Sona Tour and Travels",
        paras: [
          "Sona Tour and Travels runs tours from Ramrajatala, Howrah. We edit its travel films, including a 20-minute Darjeeling tour and a 14-minute Shimla and Manali tour, so people can see the trip before they book it.",
        ],
        cases: ["sona-tour-and-travels"],
        links: [
          { href: "/services/video-editing", label: "Video editing" },
          { href: "/industries/travel-agencies", label: "Marketing for travel agencies" },
        ],
      },
      {
        id: "website-design",
        h2: "Website design company for Howrah",
        paras: [
          "A starter business website costs ₹4,999, one time, with call and WhatsApp buttons. A product catalogue, online payment or a dealer login is quoted on what you need. You check the design on your phone as we build, so nobody has to travel.",
        ],
        links: [
          { href: "/website-under-5000", label: "What you get for ₹4,999" },
          { href: "/services/ecommerce-website-development", label: "Online store development" },
        ],
      },
      {
        id: "local",
        h2: "For shops, clinics and coaching centres",
        angles: [
          { heading: "Show up on the map", text: "Right category, right pin, fresh photos and genuine reviews. In lanes where addresses confuse people, a correct pin alone brings customers.", href: "/services/google-business-profile", label: "Google Business Profile" },
          { heading: "Advertise on your side of the river", text: "We set ads to Howrah areas only, so your money isn't spent on people who won't cross the bridge to visit.", href: "/services/meta-ads", label: "Meta Ads" },
          { heading: "Fill seats before the session", text: "Admission campaigns for coaching centres, timed for the weeks when parents decide.", href: "/industries/coaching-institutes", label: "Marketing for coaching centres" },
        ],
      },
    ],
    faqs: [
      { q: "Do you have an office in Howrah?", a: `No. Our office is in Krishnapur, Kolkata 700101. Most work happens on phone and WhatsApp, and we come to Howrah for shoots and meetings. Call ${phone}.` },
      { q: "Which is the best digital marketing agency in Howrah?", a: "Compare two or three. Ask each to show work for a business like yours, give prices in writing, keep your accounts in your name and report on enquiries, not just views. Then read their Google reviews. We're happy to be one of the names on your list." },
      { q: "How much does a website cost in Howrah?", a: "With SO Digital, a starter business website is ₹4,999, one time. Domain and hosting are separate and renew every year. Catalogue sites and online stores are quoted within 24 hours." },
      { q: "Can you make a video of our factory?", a: "Yes. We shoot factory and process videos in Howrah and edit them into a company film and short reels. Tell us the size of the unit and what you make, and we'll quote within 24 hours." },
      { q: "Can we get orders from outside West Bengal?", a: "That's what a good product website and SEO are for. Buyers search for the item, not the city, so each product needs its own page with sizes, material and photos. It takes months, not days, and nobody can guarantee a position." },
    ],
    moreLinks: [
      { href: "/digital-marketing-agency-south-kolkata", label: "South Kolkata" },
      { href: "/digital-marketing-agency-salt-lake", label: "Salt Lake and Sector 5" },
      { href: "/reviews", label: "Client reviews" },
      { href: "/areas-we-serve", label: "All areas we serve" },
    ],
    ctaTitle: "Grow your Howrah business",
  },

  // ───────────── Local: South Kolkata ─────────────
  {
    slug: "digital-marketing-agency-south-kolkata",
    updated: "2026-12-27",
    name: "South Kolkata",
    eyebrow: "Garia, Jadavpur, Behala and Tollygunge",
    areaId: "south-kolkata",
    metaTitle: "Digital Marketing Agency: Garia, Behala, Jadavpur",
    metaDescription:
      "Digital marketing agency for South Kolkata: Garia, Jadavpur, Behala, Tollygunge and Ballygunge. Websites from ₹4,999, SEO, Instagram, reels and local ads.",
    h1: "Digital Marketing Agency for Garia, Jadavpur, Behala and South Kolkata",
    lead:
      "SO Digital helps boutiques, coaching centres, clinics and salons across South Kolkata get more calls, messages and walk-ins. Websites start at ₹4,999, reel editing at ₹299 and SEO at ₹1,999 a month. We're based in Krishnapur, Kolkata, work mostly over WhatsApp, and come to you for shoots.",
    places: ["Garia", "Jadavpur", "Behala", "Tollygunge", "Ballygunge", "Gariahat", "Kasba", "Santoshpur", "New Alipore", "Bansdroni"],
    sections: [
      {
        id: "by-area",
        h2: "What works in each part of South Kolkata",
        table: {
          columns: ["Area", "Common businesses", "Where we'd start"],
          rows: [
            ["Garia and Bansdroni", "Tutors, clinics, new flats, home services", "Google Business Profile and nearby ads"],
            ["Jadavpur and Santoshpur", "Cafés, coaching, PGs, student services", "Instagram reels and Google reviews"],
            ["Behala", "Schools, showrooms, diagnostic centres", "Website and local SEO"],
            ["Tollygunge and New Alipore", "Studios, salons, restaurants", "Reels and Instagram"],
            ["Gariahat and Ballygunge", "Sarees, jewellery, boutiques", "Product photos, Instagram and an online store"],
            ["Kasba", "Offices, gyms, clinics", "Google Ads and a clear enquiry page"],
          ],
        },
      },
      {
        id: "boutiques",
        h2: "Boutiques, sarees and jewellery",
        paras: [
          "Gariahat sells by touch, and Instagram has to replace that touch. Close-ups of the weave, a model wearing the piece and a price in the caption do more than a festival greeting. For Sui Dhaga, a fashion brand, we ran Meta Ads on Facebook and Instagram, and by the festive season the brand reported almost 12X growth since May.",
        ],
        cases: ["sui-dhaga", "kashmiri-assamese-jewellery"],
        links: [
          { href: "/industries/retail-stores", label: "Marketing for retail stores" },
          { href: "/services/product-photography", label: "Product photography" },
        ],
      },
      {
        id: "coaching",
        h2: "Coaching centres and tutors",
        paras: [
          "Parents compare three or four centres before they call. They look for results, the teacher's face and the distance from home. For Sougata Sir's Edutorial, our Meta Ads, SEO and video work tripled student enquiries, with a 4.8x return on ad spend.",
        ],
        cases: ["sougato-edutorial"],
        links: [
          { href: "/industries/coaching-institutes", label: "Marketing for coaching institutes" },
          { href: "/industries/teachers-tutors", label: "Marketing for tutors" },
        ],
      },
      {
        id: "near-me",
        h2: "Clinics, salons and home services",
        angles: [
          { heading: "Be on the map", text: "Someone in Garia searching “dentist near me” sees places close by. A complete profile with recent reviews gives you a fair chance.", href: "/services/google-business-profile", label: "Google Business Profile" },
          { heading: "Pay only for your side of town", text: "Ads limited to a few kilometres, so a Behala parlour doesn't pay to be seen in Barasat.", href: "/services/meta-ads", label: "Meta Ads" },
          { heading: "Reels without the hassle", text: "Send phone clips on WhatsApp and get an edited reel back, from ₹299. Or book us for a shoot.", href: "/reel-editing-price", label: "Reel editing price" },
        ],
      },
      {
        id: "website-design",
        h2: "Website design for Garia, Jadavpur and Behala businesses",
        paras: [
          "A starter website is ₹4,999, one time, with your services, photos, map and WhatsApp button. We can add a page for each area you truly serve, with real details of your work there. Domain and hosting are separate, and stay in your name.",
        ],
        links: [
          { href: "/website-under-5000", label: "What you get for ₹4,999" },
          { href: "/services/web-development", label: "Website design in Kolkata" },
        ],
      },
    ],
    faqs: [
      { q: "Do you have an office in Garia, Jadavpur or Behala?", a: `No. Our only office is in Krishnapur, Kolkata 700101. We work with South Kolkata businesses over phone and WhatsApp and travel for shoots and meetings. Call ${phone}.` },
      { q: "Which is the best digital marketing agency in South Kolkata?", a: "The one that shows results for a business like yours, writes its prices down and lets you own your accounts. Compare two or three, and read their Google reviews before you pay anyone." },
      { q: "How much does digital marketing cost in South Kolkata?", a: "Our prices are the same everywhere: SEO from ₹1,999 a month, websites from ₹4,999, reel editing from ₹299 and post designs from ₹199. Ads management is quoted within 24 hours." },
      { q: "Can you shoot reels at my shop in Gariahat or Behala?", a: "Yes. We plan the shots with you, come to the shop, and can film several reels in one visit so each costs less. Shoots are quoted on the time and place." },
    ],
    moreLinks: [
      { href: "/digital-marketing-agency-howrah", label: "Howrah" },
      { href: "/digital-marketing-agency-dum-dum", label: "Dum Dum" },
      { href: "/reviews", label: "Client reviews" },
      { href: "/areas-we-serve", label: "All areas we serve" },
    ],
    ctaTitle: "Grow your South Kolkata business",
  },

  // ───────────── Hindi: app cost ─────────────
  {
    slug: "app-banane-ka-kharcha",
    updated: "2026-12-27",
    name: "App banane ka kharcha",
    lang: "hi-Latn",
    ui: hindiUi,
    eyebrow: "Mobile app ka kharcha",
    metaTitle: "App Banane Ka Kharcha Kitna Aata Hai?",
    metaDescription:
      "Ek mobile app banane ka kharcha kin cheezon par depend karta hai, Play Store par daalne me kya lagta hai, aur kharcha kam kaise karein. Aasaan Hindi me.",
    h1: "App Banane Ka Kharcha Kitna Aata Hai?",
    lead:
      "Seedha jawab: app ka koi ek fixed rate nahi hota. Kharcha teen cheezon se banta hai: kitni screens hain, kya-kya features chahiye (login, payment, map), aur app sirf Android par chahiye ya iPhone par bhi. SO Digital Kolkata ki team hai jisne Tumyto app banaya hai, jo Play Store aur App Store dono par live hai. Apna idea bhejiye, 24 ghante me likhit quote milega.",
    service: { name: "Mobile app development", area: "india" },
    sections: [
      {
        id: "kharcha",
        h2: "Ek app banane me paisa kahan-kahan lagta hai?",
        table: {
          columns: ["Kharcha", "Kya hota hai", "Kitni baar"],
          rows: [
            ["Design", "Har screen ka design aur clickable demo", "Ek baar"],
            ["App development", "Android, iPhone ya dono ke liye app banana", "Ek baar"],
            ["Backend aur admin panel", "Jahan se aap order, user aur content sambhalte hain", "Ek baar"],
            ["Server", "Jahan app ka data rehta hai", "Har mahine ya saal"],
            ["Play Store account", "Google ki registration fee", "Ek baar"],
            ["App Store account", "Apple ki membership fee", "Har saal"],
            ["Update aur maintenance", "Naye phone, naye Android version, chhote badlaav", "Zaroorat ke hisaab se"],
          ],
        },
        paras: [
          "Zyada tar log sirf development ka paisa jodte hain aur server, store fee aur update bhool jaate hain. Quote lete waqt poochhiye: pehle saal ka total kitna, aur doosre saal ka kitna?",
        ],
      },
      {
        id: "features",
        h2: "Kis feature se app ka kharcha badhta hai?",
        table: {
          columns: ["Feature", "Kaam kitna badhta hai", "Pehle version me chahiye?"],
          rows: [
            ["Product ya service ki list", "Kam", "Haan"],
            ["WhatsApp ya call button", "Bahut kam", "Haan"],
            ["OTP login", "Thoda", "Agar customer ka account chahiye"],
            ["Online payment", "Beech ka", "Agar app se hi bechna hai"],
            ["Live map aur delivery tracking", "Zyada", "Sirf delivery business me"],
            ["Chat ya video call", "Zyada", "Aam taur par baad me"],
            ["Alag-alag login: customer, delivery boy, dukaandaar", "Bahut zyada", "Sirf marketplace me"],
          ],
        },
      },
      {
        id: "app-ya-website",
        h2: "Aapko app chahiye ya website?",
        paras: [
          "Yeh sawaal aapka sabse zyada paisa bacha sakta hai. Agar customer saal me ek-do baar aata hai, to woh app download nahi karega. Uske liye website kaafi hai, jo SO Digital me ₹4,999 se shuru hoti hai.",
        ],
        table: {
          columns: ["Aapka kaam", "Sahi shuruaat"],
          rows: [
            ["Dukaan, clinic, salon", "Website aur Google Business Profile"],
            ["Tuition ya coaching", "Pehle website, roz ki class ho to app"],
            ["Tiffin, grocery, delivery", "App, kyunki customer baar-baar order karta hai"],
            ["Naya startup idea", "Clickable demo, phir chhota app"],
            ["Apne staff ke liye", "Web software, jo phone par bhi chale"],
          ],
        },
        links: [
          { href: "/website-banane-ka-kharcha", label: "Website banane ka kharcha" },
          { href: "/services/custom-software-development", label: "Custom software" },
        ],
      },
      {
        id: "tumyto",
        h2: "Humara banaya hua app: Tumyto",
        paras: [
          "Tumyto Kolkata ka tiffin aur ghar ke khaane ka delivery app hai. Isse SO Digital ne banaya hai. Kisi bhi company ko paisa dene se pehle unka ek live app apne phone me download karke zaroor chalaiye.",
        ],
        cases: ["tumyto"],
      },
      {
        id: "bachat",
        h2: "App ka kharcha kam kaise karein?",
        list: [
          "Pehle version me sirf woh ek kaam rakhiye jiske liye log app kholenge",
          "Android aur iPhone ke liye alag-alag app ki jagah ek hi code se dono banwaiye",
          "Development se pehle clickable design dekhiye. Design badalna sasta hai, bana hua app badalna mehnga",
          "Logo, photo, product list aur rate pehle se taiyaar rakhiye",
          "Jo feature “kabhi kaam aayega” lage, use doosre version ke liye likh lijiye",
        ],
      },
      {
        id: "savdhani",
        h2: "Paisa dene se pehle yeh paanch baatein likhwa lijiye",
        list: [
          "Play Store aur App Store account aapke naam par hoga",
          "Source code aapko milega",
          "Server ka kharcha kaun dega aur kitna",
          "Bug theek karne ka samay aur uska kharcha",
          "Payment kaam ke hisaab se kiston me hoga, poora pehle nahi",
        ],
      },
      {
        id: "kaise",
        h2: "Hum app kaise banate hain?",
        steps: [
          { title: "Idea bataiye", text: `${phone} par call ya WhatsApp kijiye. Hindi, Bangla ya English, jo aasaan lage.` },
          { title: "List aur quote", text: "Hum feature ki list banakar 24 ghante ke andar likhit quote dete hain." },
          { title: "Design chala kar dekhiye", text: "Code likhne se pehle poora app phone par demo ki tarah chalta hai." },
          { title: "App banta hai", text: "Beech-beech me test version milta hai, jo aap apne phone me install kar sakte hain." },
          { title: "Store par live", text: "Play Store aur App Store par submit karne ka kaam bhi hum karte hain." },
        ],
        links: [{ href: "/services/app-development", label: "App development ki poori jaankari (English)" }],
      },
    ],
    faqs: [
      { q: "Ek app banane ka kharcha kitna aata hai?", a: "Yeh screens, features aur platform par depend karta hai, isliye bina poochhe bataya gaya rate aksar galat nikalta hai. SO Digital ko apna idea WhatsApp kijiye, 24 ghante me har kharcha alag-alag likhkar quote milega." },
      { q: "Kya free me app ban sakta hai?", a: "App builder se ek simple app khud bana sakte hain, lekin free plan me aksar builder ka naam, kam features ya limit hoti hai. Play Store par daalne ke liye Google ki registration fee phir bhi lagti hai." },
      { q: "App banne me kitna time lagta hai?", a: "Kam screens wala simple app kuch hafton me ban sakta hai. Payment, tracking ya bada admin panel ho to zyada time lagta hai. Timeline kaam samajhne ke baad likhit me dete hain." },
      { q: "Pehle Android app banwayein ya iPhone?", a: "India me zyada log Android chalate hain, isliye kai business Android se shuru karte hain. Dono chahiye to ek hi code se dono app banane me aam taur par kam kharcha aata hai." },
      { q: "Kya website ko app me badal sakte hain?", a: "Aksar haan. Aapki website ka content, login aur orders app me bhi istemaal ho sakte hain. Website ka link bhejiye, hum dekhkar batayenge ki kitna dobara kaam aa sakta hai." },
    ],
    moreLinks: [
      { href: "/website-banane-ka-kharcha", label: "Website banane ka kharcha" },
      { href: "/services/app-development", label: "App development in Kolkata" },
      { href: "/works/tumyto", label: "Tumyto app case study" },
      { href: "/pricing", label: "Hamari price list" },
    ],
    ctaTitle: "Apne app ka sahi kharcha jaaniye",
  },

  // ───────────── Thumbnail price ─────────────
  {
    slug: "youtube-thumbnail-design-price",
    updated: "2026-12-27",
    name: "YouTube thumbnail design price",
    eyebrow: "Thumbnail design",
    metaTitle: "YouTube Thumbnail Design Price in India: ₹199",
    metaDescription:
      "YouTube thumbnail design price in India: from ₹199 each at SO Digital. See monthly costs, what to send, the right size and how to get more clicks.",
    h1: "YouTube Thumbnail Design Price in India: From ₹199",
    lead:
      "A YouTube thumbnail design starts at ₹199 at SO Digital, a digital marketing agency in Kolkata. You send the video link, a clear photo and the title, and we design it in your channel's style. Monthly packs cost less per thumbnail. Heavy photo editing or illustration is quoted before we start.",
    priceTag: { ...startingPrices["graphic-design"], unit: "per thumbnail" },
    service: { name: "YouTube thumbnail design", price: post, area: "india" },
    noAudit: true,
    sections: [
      {
        id: "monthly",
        h2: "What thumbnails cost per month",
        table: {
          columns: ["Your channel", "Thumbnails a month", "Starts at"],
          rows: [
            ["One video a week", "4", inr(4 * post)],
            ["Two videos a week", "8", inr(8 * post)],
            ["Three videos a week", "12", inr(12 * post)],
            ["Five videos a week", "20", inr(20 * post)],
          ],
        },
        paras: [
          `These are our single-design price multiplied out, so a monthly pack will cost less. If you need the video edited too, short edits start at ${inr(reel)} and long videos are quoted on the footage.`,
        ],
        links: [{ href: "/reel-editing-price", label: "Reel and video editing price" }],
      },
      {
        id: "what-changes",
        h2: "What makes a thumbnail cost more",
        table: {
          columns: ["Request", "Effect on price"],
          rows: [
            ["Your photo, cut out, with text and background", "Starting price"],
            ["Same layout for a whole series", "Less per design in a pack"],
            ["Two versions, to test which gets more clicks", "Counts as two designs, or ask for a pack"],
            ["Several people or products combined in one scene", "Quoted first"],
            ["Drawn characters or illustration", "Quoted first"],
          ],
        },
      },
      {
        id: "size",
        h2: "YouTube thumbnail size and safe areas",
        list: [
          "1280 × 720 pixels, in a 16:9 shape",
          "Keep the bottom right corner empty: YouTube puts the video length there",
          "Use three to five big words. Most viewers see it on a phone, smaller than a matchbox",
          "Don't repeat the title. The thumbnail should add something to it",
        ],
      },
      {
        id: "by-channel",
        h2: "What works for each kind of channel",
        table: {
          columns: ["Channel", "Show", "Avoid"],
          rows: [
            ["Teaching", "The teacher's face and the exact topic", "The whole syllabus in small text"],
            ["Audio stories", "One mood, one character, the episode name", "Five characters at once"],
            ["Food", "The finished dish, very close", "A table seen from far away"],
            ["Business or factory", "The product or machine in use", "A logo on a plain background"],
            ["Travel", "One place and one number: days or budget", "A collage of nine photos"],
          ],
        },
        links: [
          { href: "/sound-design-kolkata", label: "Sound design for audio stories" },
          { href: "/industries/influencers-creators", label: "For creators" },
        ],
      },
      {
        id: "send",
        h2: "What to send us",
        steps: [
          { title: "The video or its topic", text: "A link, a rough cut or two lines about what happens in it." },
          { title: "One sharp photo", text: "Your face, the dish or the product, in good light. A screenshot from the video is often blurred." },
          { title: "Two channels you like", text: "So we understand the style you want. We won't copy them." },
          { title: "Your approval", text: `WhatsApp it all to ${phone}. You see the design before it's final.` },
        ],
      },
      {
        id: "honest",
        h2: "Will a better thumbnail bring more views?",
        paras: [
          "It can bring more clicks from the same number of people who see it. It can't rescue a video that people leave after ten seconds, and a thumbnail that promises something the video doesn't show makes them leave faster. YouTube Studio shows your click-through rate, so change the thumbnail on an old video and compare the weeks before and after.",
        ],
      },
    ],
    faqs: [
      { q: "What is the price of one YouTube thumbnail in India?", a: `Every designer sets their own rate. At SO Digital a thumbnail starts at ${inr(post)}, and monthly packs cost less per design.` },
      { q: "How much do 10 thumbnails cost?", a: `At our single-design starting price, 10 thumbnails come to ${inr(10 * post)}. Ask for a pack price, which is lower per design.` },
      { q: "Can I get the editable file?", a: "Ask when you order, and we'll include it in the quote. You always get a ready-to-upload image." },
      { q: "Do you design thumbnails in Bengali and Hindi?", a: "Yes, in Bengali, Hindi and English. Send the exact spelling you want on the thumbnail." },
      { q: "Do you also handle the full YouTube channel?", a: "Yes: topic ideas, titles, thumbnails, editing, uploads and Shorts. Channel management is quoted on the number of videos a month." },
    ],
    moreLinks: [
      { href: "/poster-banner-design-price", label: "Poster and banner design price" },
      { href: "/reel-editing-price", label: "Video editing price" },
      { href: "/services/graphic-design", label: "Graphic design in Kolkata" },
      { href: "/social-media-handling-charges", label: "Page handling charges" },
    ],
    ctaTitle: "Get a thumbnail for your next video",
  },

  // ───────────── Coaching institute website ─────────────
  {
    slug: "coaching-institute-website",
    updated: "2026-12-28",
    name: "Coaching institute website",
    eyebrow: "Websites for coaching centres",
    metaTitle: "Coaching Institute Website Design from ₹4,999",
    metaDescription:
      "Coaching institute website design and development from ₹4,999: subject, board and area pages, results, enquiry forms and WhatsApp. See a real tuition website.",
    h1: "Coaching Institute Website Design That Brings Admissions",
    lead:
      "A website for a coaching institute or tutor starts at ₹4,999 at SO Digital, a web development agency in Kolkata. It should answer what parents ask first: which classes, which boards, where, when and what results. We manage the website of Sougata Sir's Edutorial, a Kolkata coaching centre, and build for institutes anywhere in India.",
    priceTag: { ...startingPrices["web-development"], unit: "one-time, starter website" },
    service: { name: "Coaching institute website development", price: startingPrices["web-development"].price, area: "india" },
    sections: [
      {
        id: "pages",
        h2: "The pages a coaching website needs",
        table: {
          columns: ["Page", "The question it answers", "Common mistake"],
          rows: [
            ["Home", "Is this for my child's class and board?", "A slider of stock photos"],
            ["One page per subject", "How do you teach English or Maths?", "All subjects squeezed into one list"],
            ["One page per board", "Do you follow the ICSE or CBSE pattern?", "Saying “all boards” and nothing more"],
            ["Results", "Do students actually improve?", "Marks with no name, year or marksheet"],
            ["Teachers", "Who will teach my child?", "No face and no qualification"],
            ["Contact and centres", "How far is it, and when are the batches?", "No map pin or timings"],
          ],
        },
      },
      {
        id: "example",
        h2: "A real example: Sougata Sir's Edutorial",
        paras: [
          "Parents don't search “best coaching website”. They search “English tuition in Belgharia”. So this site has a page for each subject, board and area it teaches in, a results gallery, and WhatsApp and call buttons. In its first weeks, the new website averaged position 5.1 on Google (Search Console, November 2026).",
        ],
        cases: ["sougato-edutorial"],
        links: [{ href: "https://sougataedutorial.com/", label: "Visit sougataedutorial.com ↗" }],
      },
      {
        id: "software",
        h2: "Exam and teaching software for coaching centres",
        paras: [
          "Once the website brings students in, the next problem is copies, notes and tests. For Sougata Sir we built a portal where students take exams on screen, write by hand and upload their answers. It automates copy checking, shows student insights and diagnosis, and helps him make branded notes and question papers.",
        ],
        image: {
          src: "/images/work/edutorial-exam-portal.webp",
          width: 1224,
          height: 688,
          alt: "Student sign-in page of the examination and learning portal SO Digital built for Sougata Sir's Edutorial",
          caption: "The student entrance to Sougata Sir's portal. What's inside is private to his students.",
        },
        links: [{ href: "/services/custom-software-development", label: "Custom software development" }],
      },
      {
        id: "cost",
        h2: "Coaching website cost",
        table: {
          columns: ["What you need", "Price"],
          rows: [
            ["Starter website for a tutor or one centre", `From ${inr(startingPrices["web-development"].price)}, one time`],
            ["Subject, board and area pages", "Quoted on the number of pages"],
            ["Online fee payment or test registration", "Quoted on features"],
            ["Student login, notes, tests and attendance", "Quoted as custom software"],
            ["Monthly SEO", `From ${inr(startingPrices["seo-services-india"].price)} a month`],
          ],
        },
        paras: ["Domain and hosting are separate and renew every year. Register both in your own name."],
        links: [
          { href: "/website-under-5000", label: "What ₹4,999 includes" },
          { href: "/services/custom-software-development", label: "School and coaching software" },
        ],
      },
      {
        id: "template",
        h2: "Free template or a proper website?",
        paras: [
          "A free template is fine if you teach one batch and get students by word of mouth. It stops being enough when parents compare you with two other centres, because the template looks the same as theirs and has no page for your subject or area. Start small, but start with real photos, real results and your own domain.",
        ],
      },
      {
        id: "timing",
        h2: "When to get it ready",
        list: [
          "Two to three months before the new session, so Google has time to find it",
          "Results page ready before board results come out, so you can add marks the same day",
          "Admission page live before you spend anything on ads",
          "Old results kept, not deleted: five years of marks is better proof than one",
        ],
      },
    ],
    faqs: [
      { q: "How much does a coaching institute website cost in India?", a: "At SO Digital, a starter website is ₹4,999, one time. More pages, online fees or a student login are quoted within 24 hours. Domain and hosting are separate." },
      { q: "How long does it take to make?", a: "A starter site usually takes one to three weeks once we have your photos, subjects, timings and results." },
      { q: "Can parents pay fees on the website?", a: "Yes. We can add a payment gateway. The gateway company charges its own fee on each payment, which goes to them, not to us." },
      { q: "Can you add online tests and notes for students?", a: "Yes, as custom software with student logins. Start with the website and add this when you know students will use it." },
      { q: "Will the website bring students by itself?", a: "Not on its own, and not straight away. It works with a Google Business Profile, reviews and admission ads. Nobody can guarantee a ranking or a number of admissions." },
    ],
    moreLinks: [
      { href: "/coaching-admission-banner-design", label: "Coaching admission banner design" },
      { href: "/industries/coaching-institutes", label: "Marketing for coaching institutes" },
      { href: "/industries/teachers-tutors", label: "Marketing for teachers and tutors" },
      { href: "/industries/schools-preschools", label: "Schools and preschools" },
      { href: "/services/web-development", label: "Website development" },
    ],
    ctaTitle: "Get a website for your institute",
  },

  // ───────────── Factory video shoot ─────────────
  {
    slug: "factory-video-shoot-kolkata",
    updated: "2026-12-27",
    name: "Factory video shoot",
    eyebrow: "Industrial video",
    metaTitle: "Factory Video Shoot in Kolkata & Howrah",
    metaDescription:
      "Factory video shoot in Kolkata and Howrah: plant films, process videos and product reels. Watch our SC Solar factory film and get a quote in 24 hours.",
    h1: "Factory Video Shoot in Kolkata and Howrah: Plant Films and Process Videos",
    lead:
      "SO Digital shoots and edits factory videos for manufacturers in Kolkata, Howrah and nearby. One planned visit can give you a company film, a process video and several reels. We filmed SC Solar's inverter factory, covering its team, production and testing. Send us your location and product for a quote within 24 hours.",
    service: { name: "Factory and industrial video shoots", area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "sc-solar",
        h2: "What one factory shoot gave SC Solar",
        paras: [
          "SC Solar makes solar inverters and power systems. From filming at its factory we made a brand film, a fast-cut product reel from the testing floor and a behind-the-scenes reel, then ran Meta Ads to bring in enquiries.",
        ],
        cases: ["sc-solar"],
      },
      {
        id: "films",
        h2: "Which factory video do you need?",
        table: {
          columns: ["Video", "Who watches it", "Length that works"],
          rows: [
            ["Company film", "New buyers, banks, investors", "60 to 120 seconds"],
            ["Process video", "Technical buyers and auditors", "Two to four minutes"],
            ["Machine or product video", "Buyers comparing suppliers", "30 to 60 seconds"],
            ["Testing and quality video", "Buyers worried about rejects", "Under a minute"],
            ["Safety or training video", "Your own workers", "Short parts, one topic each"],
            ["Reels", "Dealers and people searching for jobs", "15 to 40 seconds"],
          ],
        },
      },
      {
        id: "prepare",
        h2: "How to get your factory ready for a shoot",
        list: [
          "Choose a day when the line you're proudest of is running",
          "Sweep the floor and move scrap out of the main lanes. The camera notices what you've stopped seeing",
          "Give everyone clean uniforms, helmets and gloves. A missing helmet can lose you a foreign buyer",
          "Tell us what can't be shown: drawings, client names on cartons, a special process",
          "Pick one person who knows every machine to walk with us",
        ],
      },
      {
        id: "cost",
        h2: "What decides the cost of a factory video shoot?",
        table: {
          columns: ["We ask", "Because"],
          rows: [
            ["Where is the plant?", "Travel time comes out of the shooting day"],
            ["How many sections or units?", "Each needs its own lights and set-up"],
            ["Will anyone speak on camera?", "Machine noise means a separate sound set-up"],
            ["Do you want drone shots?", "They need permission and suitable weather"],
            ["How many final videos and languages?", "Editing often takes longer than filming"],
          ],
        },
        paras: ["You get one fixed quote, in writing, before the shoot. If you already have factory clips, we can edit those instead, from ₹299 for a reel."],
        links: [
          { href: "/services/drone-shoots", label: "Drone shoots" },
          { href: "/reel-editing-price", label: "Editing prices" },
        ],
      },
    ],
    reels: ["sc-solar-manufacturing-film", "sc-solar-product-reel", "sc-solar-shoot-behind-the-scenes"],
    reelsTitle: "Watch our factory videos",
    faqs: [
      { q: "How long does a factory video shoot take?", a: "A small unit can often be filmed in a day. Larger plants, or several locations, need more. We plan the order with your production team so work doesn't stop." },
      { q: "Will production have to stop?", a: "Usually not. We film the line as it runs, and ask for a short pause only when a shot needs it." },
      { q: "Do you shoot factories outside Kolkata?", a: "Yes. We're based in Krishnapur, Kolkata, and travel to Howrah and other places. Travel is included in the quote as a separate line." },
      { q: "Can you add Hindi or English voice-over?", a: "Yes. We edit in English, Hindi and Bengali, with captions, so one film can work for local dealers and buyers elsewhere." },
    ],
    moreLinks: [
      { href: "/services/videography-reels-shoots", label: "Video production company in Kolkata" },
      { href: "/expo-event-video-shoot-kolkata", label: "Expo stall video shoots" },
      { href: "/industries/manufacturing-plants", label: "Marketing for factories" },
      { href: "/digital-marketing-agency-howrah", label: "Digital marketing in Howrah" },
    ],
    ctaTitle: "Plan your factory shoot",
    ctaText: "Send us your location, what you make and which videos you need. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Expo and event video shoot ─────────────
  {
    slug: "expo-event-video-shoot-kolkata",
    updated: "2026-12-27",
    name: "Expo and event video shoot",
    eyebrow: "Expo, stall and event video",
    metaTitle: "Exhibition Stall & Event Video Shoot, Kolkata",
    metaDescription:
      "Exhibition stall and corporate event video shoot in Kolkata: expo films, launch and activation reels. See our IndusFood 2026 and BIB Expo films for Fortune.",
    h1: "Exhibition Stall and Corporate Event Video Shoot in Kolkata",
    lead:
      "SO Digital films exhibition stalls, product launches, brand activations and corporate events, then edits them into a film and short reels. We've made expo videos for Fortune, AWL Agri Business's food brand, at IndusFood 2026 and BIB Expo. Send us the date, venue and hours for a fixed quote within 24 hours.",
    service: { name: "Exhibition stall and corporate event video shoots", area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "fortune",
        h2: "Expo films we made for Fortune",
        paras: [
          "At a food expo, everyone has a stall, so a video of the stall alone says little. For IndusFood 2026 we covered the stall, business meetings, live cooking demos and visitors. For BIB Expo we made a stall reel, and for Fortune Rice Bran Health a product sampling reel.",
        ],
        cases: ["fortune-awl"],
      },
      {
        id: "shot-list",
        h2: "What we film at a stall",
        table: {
          columns: ["When", "What we film", "What you use it for"],
          rows: [
            ["Before the gates open", "The clean stall, branding and products", "Website and next year's brochure"],
            ["First hours", "The team, first visitors, the demo", "A same-week reel"],
            ["Peak time", "Crowd, sampling, conversations", "Proof for dealers and head office"],
            ["Quiet time", "Two or three visitors speaking to camera", "Testimonials"],
            ["Close", "Handshakes, awards, team photo", "LinkedIn and staff"],
          ],
        },
      },
      {
        id: "events",
        h2: "Corporate events, launches and activations",
        angles: [
          { heading: "Product launches", text: "The reveal happens once. We agree the camera positions with the event team beforehand.", href: "/services/videography-reels-shoots", label: "Corporate video production" },
          { heading: "Brand activations and sampling", text: "Real reactions from real people, cut into short reels for social media.", href: "/videos/fortune-brand-activation-reel", label: "Fortune activation reel" },
          { heading: "Annual days and staff events", text: "Awards, speeches and the dance nobody expected, in a film people will share.", href: "/videographer-kolkata", label: "Event videographer" },
        ],
      },
      {
        id: "cost",
        h2: "What decides the price",
        list: [
          "How many days and hours, and whether it starts before the gates open",
          "One camera or two. A stage programme usually needs two",
          "How many final videos: one film, or a film and five reels",
          "How quickly you need the first reel",
          "The venue and the city",
        ],
        paras: ["If your own team has filmed the event on phones, send us the clips. Reel edits start at ₹299."],
        links: [{ href: "/reel-editing-price", label: "Reel editing price" }],
      },
      {
        id: "before",
        h2: "Five things to sort out before the expo",
        list: [
          "Camera passes: many organisers issue them only in advance",
          "Two charging points at the stall",
          "The names of the three products that matter most",
          "One person who can say yes or no to a shot",
          "Permission from anyone who speaks on camera",
        ],
      },
    ],
    reels: ["fortune-indusfood-2026-stall-film", "fortune-bib-expo-reel", "fortune-brand-activation-reel"],
    reelsTitle: "Watch our expo and activation videos",
    faqs: [
      { q: "How much does an event video shoot cost in Kolkata?", a: "It depends on the hours, cameras and number of finished videos, so we quote each event. Send the date, venue and timings, and you'll have a fixed price within 24 hours." },
      { q: "Can we get a reel on the same day?", a: "Often, if you tell us before the event. We plan the shots for it and edit while the rest is being filmed. Same-day work is included in your quote." },
      { q: "Do you cover expos outside Kolkata?", a: "Yes. Tell us the city and dates as early as you can, and we'll include travel in the quote as its own line." },
      { q: "Do you also take photos?", a: "Yes. We can add a photographer. Ask when you request the quote, so the right people come." },
    ],
    moreLinks: [
      { href: "/factory-video-shoot-kolkata", label: "Factory video shoots" },
      { href: "/videographer-kolkata", label: "Videographer in Kolkata" },
      { href: "/industries/fmcg-food-brands", label: "Marketing for food brands" },
      { href: "/videos", label: "All our videos" },
    ],
    ctaTitle: "Book your expo or event shoot",
    ctaText: "Send us the date, venue, hours and what you're showing. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Pre-wedding shoot ─────────────
  // Google India suggests "pre wedding shoot in kolkata" with "price", "location", "rajbari", "places" (27 Dec 2026).
  // Venue rules and fees change, so none are quoted. Add couples' testimonials only when the owner sends real ones.
  {
    slug: "pre-wedding-shoot-kolkata",
    updated: "2026-12-28",
    name: "Pre-wedding shoot",
    eyebrow: "Pre-wedding films",
    metaTitle: "Pre-Wedding Shoot in Kolkata: Price & Places",
    metaDescription:
      "Pre-wedding shoot in Kolkata: what decides the price, the best places from Prinsep Ghat to rajbaris, a day plan and outfits. Watch our real pre-wedding film.",
    h1: "Pre-Wedding Shoot in Kolkata: Price, Places and How to Plan It",
    lead:
      "SO Digital shoots and edits pre-wedding films in Kolkata, at ghats, heritage streets, parks and rajbaris outside the city. The price depends on hours, locations and the films you want, and we send a fixed quote within 24 hours. You can watch a pre-wedding film we made on this page before you call.",
    priceTag: photoshoot,
    service: { name: "Pre-wedding shoots in Kolkata", price: photoshoot.price, area: "kolkata" },
    image: "/images/work/wedding-films-collage.webp",
    imageAlt: "Frames from SO Digital's pre-wedding and Bengali wedding films: a couple by a yellow heritage building and by the water, a bride in a white mukut, and a couple on a flower-arch stage",
    noAudit: true,
    sections: [
      {
        id: "price",
        h2: "Pre-wedding shoot price in Kolkata: what you're paying for",
        table: {
          columns: ["Plan", "Good for", "What raises the price"],
          rows: [
            ["Two or three hours, one place", "A save-the-date reel", "A venue fee, if there is one"],
            ["Half a day, two places", "A reel and a short film", "Travel between places, outfit changes"],
            ["Full day in the city", "A film with morning and evening light", "More crew and editing time"],
            ["Rajbari outside Kolkata", "A grand, traditional film", "Venue booking, travel and an early start"],
          ],
        },
        paras: [
          "A pre-wedding photoshoot starts at ₹4,999. Films and longer days are quoted, because three hours at a ghat and a day at a rajbari are very different jobs. Venue fees are always shown on their own line. If you book us for the wedding too, which starts at ₹9,999 a day, ask for one quote for both.",
        ],
        links: [{ href: "/services/wedding-videography", label: "Wedding videography from ₹9,999" }],
      },
      {
        id: "places",
        h2: "Pre-wedding shoot places in Kolkata",
        table: {
          columns: ["Place", "The look", "Best time"],
          rows: [
            ["Riverside by Howrah Bridge", "The bridge in mist, boats and pigeons", "Early morning"],
            ["Prinsep Ghat and the riverside", "White columns, boats, the bridge behind you", "Sunrise, before the crowd"],
            ["Maidan and around Victoria Memorial", "Open green, tram lines, winter mist", "Early winter morning"],
            ["North Kolkata lanes", "Old houses, green shutters, hand-pulled rickshaws", "Morning, in soft shade"],
            ["Park Street", "Lights, cafés, a night-out mood", "After sunset, and in December"],
            ["Eco Park and New Town", "Water, wide roads, modern lines", "Late afternoon"],
            ["Kumartuli", "Clay idols and studios, very Bengali", "Weeks before Durga Puja"],
          ],
        },
        paras: [
          "Many places have a ticket, a shoot fee or a rule about professional cameras, and these change. We check before we fix the date, so you aren't stopped at the gate in full make-up.",
        ],
        links: [{ href: "/pre-wedding-shoot-location-charges-kolkata", label: "Eco Park, Princep Ghat and rajbari charges" }],
      },
      {
        id: "photos",
        h2: "Couple photos we've taken",
        paras: ["We shoot stills as well as film, so one outing can give you both. Tap a photo to see it larger."],
        gallery: [photos.bridge, photos.redGown, photos.forestGown, photos.walkway, photos.closeUp, photos.forestKiss, photos.silhouette, photos.rings],
        links: [{ href: "/wedding-photographer-kolkata", label: "Wedding photography in Kolkata" }],
      },
      {
        id: "rajbari",
        h2: "Rajbari pre-wedding shoots near Kolkata",
        paras: [
          "Old family palaces such as Itachuna Rajbari in Hooghly and Rajbari Bawali, south of the city, give you courtyards, long verandas and thakurdalans that no studio can copy. Book the venue first, because wedding-season dates go early, and ask three things: the shoot fee, the hours you're allowed, and whether you get a room to change in.",
        ],
      },
      {
        id: "outfits",
        h2: "What to wear",
        list: [
          "Two outfits are enough for half a day. Each change takes about half an hour",
          "Match the mood, not the colour. Two people in identical red look like a uniform",
          "Plain fabrics film better than tiny checks and stripes",
          "Bring flat shoes for walking and the good shoes for the shot",
          "Dhuti and saree for a rajbari, simple western clothes for the riverside",
        ],
      },
      {
        id: "shy",
        h2: "“We're both camera-shy”",
        paras: [
          "Nearly every couple says it. So we don't ask you to pose for the first half hour. You walk, you talk, one of you tells the story of how you met, and the camera stays back. The best shot is usually the laugh after something goes wrong.",
        ],
      },
      {
        id: "how",
        h2: "How to book",
        steps: [
          { title: "Send your wedding date", text: `WhatsApp it to ${phone}, with two or three films you like.` },
          { title: "Choose places", text: "We suggest places for your budget and check the rules." },
          { title: "Get a fixed quote", text: "Within 24 hours, with venue fees shown separately." },
          { title: "Shoot, then relax", text: "Plan it four to eight weeks before the wedding, so the film is ready to share with the invitation." },
        ],
      },
    ],
    reels: ["pre-wedding-shoot-film", "bengali-wedding-film"],
    reelsTitle: "Our pre-wedding and wedding films",
    faqs: [
      { q: "How much does a pre-wedding shoot cost in Kolkata?", a: "A pre-wedding photoshoot with SO Digital starts at ₹4,999. The final price depends on the hours, the number of places, any venue fee and whether you want a reel, a film or both. Tell SO Digital your date and ideas, and we'll send a fixed quote within 24 hours." },
      { q: "Which is the best place for a pre-wedding shoot in Kolkata?", a: "For a riverside look, Prinsep Ghat at sunrise. For old Kolkata, the lanes of the north. For something grand, a rajbari outside the city. The best one is a place that already means something to both of you." },
      { q: "Do we need permission to shoot?", a: "Often, yes. Monuments, parks and private properties have their own rules and fees. We check for each place before confirming the date." },
      { q: "When is the best season?", a: "November to February has soft light and cool weather, but it's also wedding season, so dates fill up. The monsoon gives dramatic skies if you can keep a spare date." },
      { q: "Can you make a save-the-date video from it?", a: "Yes. We can cut a short vertical save-the-date reel from the same shoot, with titles in Bengali or English." },
    ],
    moreLinks: [
      { href: "/pre-wedding-shoot-location-charges-kolkata", label: "Pre-wedding shoot location charges" },
      { href: "/haldi-photography-kolkata", label: "Haldi and gaye holud photography" },
      { href: "/portfolio-photoshoot-kolkata", label: "Portfolio and model photoshoots" },
      { href: "/services/wedding-videography", label: "Wedding videography in Kolkata" },
      { href: "/videographer-kolkata", label: "Birthdays and family events" },
      { href: "/services/drone-shoots", label: "Drone shoots" },
      { href: "/reviews", label: "Client reviews" },
    ],
    ctaTitle: "Plan your pre-wedding shoot",
    ctaText: "Send us your wedding date and the places you like. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Wedding photography ─────────────
  {
    slug: "wedding-photographer-kolkata",
    updated: "2026-12-28",
    name: "Wedding photographer",
    eyebrow: "Wedding photography",
    metaTitle: "Wedding Photographer in Kolkata: Bengali & Candid",
    metaDescription:
      "Wedding photographer in Kolkata for Bengali weddings, candid portraits, engagements and couple shoots. See our real photos and get a fixed quote in 24 hours.",
    h1: "Wedding Photographer in Kolkata for Bengali Weddings and Candid Portraits",
    lead:
      "SO Digital photographs Bengali weddings, engagements and couple shoots across Kolkata and Howrah. We shoot photos and film with one team, so you don't have two crews standing in each other's way. Every photo on this page is our own work. Send your dates for a fixed quote within 24 hours.",
    image: "/images/work/wedding-photography-hero.webp",
    imageAlt: "Bengali wedding photography by SO Digital: the bride and groom offering khoi in a ritual, and laughing together in mukut and topor",
    service: { name: "Wedding photography in Kolkata", area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "photos",
        h2: "Our wedding photography",
        paras: ["Tap a photo to see it larger."],
        gallery: [photos.bride, photos.nightCouple, photos.khoi, photos.laughing, photos.haldiHands, photos.haldiPetals, photos.portrait, photos.redLight, photos.rings, photos.bridge],
      },
      {
        id: "moments",
        h2: "Bengali wedding moments we plan for",
        table: {
          columns: ["Moment", "Why it's easy to miss", "How we cover it"],
          rows: [
            ["Gaye holud", "Everyone moves, and turmeric gets on everything", "Wide shots first, then hands and faces"],
            ["Shubho drishti", "It lasts a few seconds", "One camera ready on the bride before the leaves come down"],
            ["Mala bodol", "Friends lift the couple and block the view", "We agree a side with the family beforehand"],
            ["Sindoor daan", "Low light, and heads bent close together", "Fast lens, no harsh flash in the face"],
            ["Khoi and saat paak", "Smoke, movement and a crowd", "We shoot from the edge of the mandap"],
            ["Bidaay", "People forget the camera, and so they should", "From a distance, quietly"],
          ],
        },
      },
      {
        id: "style",
        h2: "Candid or traditional photography?",
        table: {
          columns: ["", "Candid", "Traditional"],
          rows: [
            ["What you get", "Laughter, tears, small glances", "Every guest and group, properly lined up"],
            ["Who asks for it", "The couple", "The parents"],
            ["What goes wrong", "Your aunt isn't in any photo", "The album looks like an attendance sheet"],
            ["Our advice", "Choose both: candid through the rituals, a planned half hour for family groups", "Give us a list of the groups you must have"],
          ],
        },
      },
      {
        id: "price",
        h2: "Wedding photography price in Kolkata: what decides it",
        list: [
          "How many events: gaye holud, wedding, reception, pre-wedding",
          "How many hours, and how many photographers",
          "The number of edited photos, and whether you want a printed album",
          "Photos only, or photos and film together",
          "How soon you need the first pictures",
        ],
        paras: [
          "Our photoshoots start at ₹4,999, for example for a haldi or a couple shoot. Full wedding days are quoted on these five answers, in writing, within 24 hours. Our wedding videography starts at ₹9,999 a day, so ask for one quote if you want both. Whoever you hire, ask how many edited photos are included, not how many will be clicked.",
        ],
        links: [
          { href: "/services/wedding-videography", label: "Wedding videography from ₹9,999" },
          { href: "/pre-wedding-shoot-kolkata", label: "Pre-wedding shoots" },
        ],
      },
      {
        id: "colour",
        h2: "How we edit your photos",
        paras: [
          "Wedding halls mix red cloth, yellow bulbs and blue LEDs, and cameras struggle with all three. We correct the colour of each photo so whites look white and reds keep their detail. Skin stays the colour it is. We don't lighten faces or reshape anyone.",
        ],
      },
      {
        id: "book",
        h2: "How to book",
        steps: [
          { title: "Send your dates", text: `WhatsApp ${phone} with the dates, venues and events.` },
          { title: "Get a fixed quote", text: "Within 24 hours, with the number of edited photos and the delivery date." },
          { title: "Share the family list", text: "Who's who, which rituals your family follows, and the group photos you must have." },
          { title: "Choose your album photos", text: "You get the edited photos online, and pick your favourites for printing." },
        ],
      },
    ],
    reels: ["bengali-wedding-film", "pre-wedding-shoot-film"],
    reelsTitle: "Wedding films by the same team",
    faqs: [
      { q: "How much does a wedding photographer cost in Kolkata?", a: "Our photoshoots start at ₹4,999, and full wedding days are quoted. The price depends on the events, hours, number of photographers and edited photos. SO Digital sends a fixed quote within 24 hours of getting your dates, and one combined quote if you want film as well." },
      { q: "Do you do candid wedding photography?", a: "Yes. We shoot candid photos through the rituals and set aside time for family portraits, so the couple and the parents both get what they want." },
      { q: "Can one team do both photography and videography?", a: "Yes, and it usually works better. The photographer and videographer plan their positions together and don't block each other at the big moments." },
      { q: "Do you cover weddings in Howrah, Barasat and Dum Dum?", a: "Yes. Our office is in Krishnapur, Kolkata, and we travel across the city, to Howrah, Dum Dum, Barasat, Salt Lake and Behala. Travel further out is shown separately in the quote." },
      { q: "Will you post our photos online?", a: "Only if you agree. Tell us when you book, or at any time later." },
    ],
    moreLinks: [
      { href: "/pre-wedding-shoot-location-charges-kolkata", label: "Pre-wedding shoot location charges" },
      { href: "/services/wedding-videography", label: "Wedding videography" },
      { href: "/pre-wedding-shoot-kolkata", label: "Pre-wedding shoot: price and places" },
      { href: "/haldi-photography-kolkata", label: "Haldi photography" },
      { href: "/annaprashan-photography-kolkata", label: "Annaprashan photography" },
      { href: "/photographer-in-kolkata", label: "All our photography" },
      { href: "/reviews", label: "Client reviews" },
    ],
    ctaTitle: "Check your wedding date",
    ctaText: "Send us your dates, venues and events. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Rice ceremony photography ─────────────
  {
    slug: "annaprashan-photography-kolkata",
    updated: "2026-12-28",
    name: "Annaprashan photography",
    eyebrow: "Onnoprason · অন্নপ্রাশন",
    metaTitle: "Annaprashan Photography in Kolkata from ₹4,999",
    metaDescription:
      "Annaprashan (onnoprason) photography in Kolkata from ₹4,999: the first spoon, the topor and family portraits. See our rice ceremony photos and planning tips.",
    h1: "Annaprashan (Onnoprason) Photography in Kolkata",
    lead:
      "SO Digital photographs and films annaprashan, also written onnoprason, mukhe bhat or rice ceremony, at homes and halls across Kolkata and Howrah. We plan around the baby's sleep and feeding, get the first spoon from the right angle, and take the family portraits before anyone is tired. Photoshoots start at ₹4,999. Send the date and venue for a fixed quote within 24 hours.",
    priceTag: photoshoot,
    image: "/images/work/annaprashan-photography-hero.webp",
    imageAlt: "Annaprashan photography by SO Digital: a smiling baby in a topor and garland, and the baby with his parents on stage",
    service: { name: "Annaprashan (rice ceremony) photography in Kolkata", price: photoshoot.price, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "photos",
        h2: "Annaprashan photos we've taken",
        paras: ["Tap a photo to see it larger. Shared with the parents' permission."],
        gallery: [photos.babySmile, photos.babyTopor, photos.babyParents, photos.babyFather, photos.babyFunny, photos.babyFamily],
      },
      {
        id: "shots",
        h2: "Annaprashan photos you'll want from the day",
        table: {
          columns: ["Photo", "When", "Tip"],
          rows: [
            ["Baby in the topor", "Right after dressing", "Take it first. It may come off within minutes"],
            ["The first spoon of payesh", "The main ritual", "Keep other phones back for ten seconds"],
            ["The tray of choices: pen, soil, gold, book", "After the ritual", "Leave the front of the tray clear"],
            ["Parents and baby", "Before the guests arrive", "Ten quiet minutes is enough"],
            ["Grandparents", "Early", "They tire as quickly as the baby does"],
            ["Guests and blessings", "Lunch time", "Candid, so nobody has to queue"],
          ],
        },
      },
      {
        id: "work",
        h2: "Portraits, not only poses",
        paras: [
          "Some of the best pictures of the day aren't of the baby at all. This one is a mother in the middle of a conversation, at her child's annaprashan.",
        ],
        gallery: [photos.mother],
      },
      {
        id: "calm-baby",
        h2: "How to keep the baby happy",
        list: [
          "Fix the ritual close to the usual feeding time, not in the middle of a nap",
          "Change into a cotton outfit after the heavy one, and take the family photos in that",
          "Bring one favourite toy, and keep it hidden until we ask for it",
          "Keep the music low until the first spoon is over",
          "Choose soft lights for the stage. Flashing LEDs frighten babies and spoil photos",
        ],
      },
      {
        id: "price",
        h2: "Annaprashan photography cost: what decides it",
        list: [
          "Two or three hours for the ritual, or the whole day with lunch",
          "Photos only, or photos and a short film",
          "The number of edited photos, and an album if you want one",
          "The venue and the distance",
        ],
        paras: ["We quote within 24 hours, in writing. Photoshoots start at ₹4,999. For a small ceremony at home, one photographer is usually enough."],
        links: [
          { href: "/videographer-kolkata", label: "Annaprashan and birthday videography" },
          { href: "/reel-editing-price", label: "Turn your phone clips into a reel" },
        ],
      },
    ],
    faqs: [
      { q: "How much does annaprashan photography cost in Kolkata?", a: "SO Digital's photoshoots start at ₹4,999. The final price depends on the hours, whether you want film too, and the number of edited photos. Send SO Digital the date, venue and timings for a fixed quote within 24 hours." },
      { q: "অন্নপ্রাশনের ছবি তোলার জন্য কি বাড়িতে আসেন?", a: `হ্যাঁ। কলকাতা ও হাওড়ায় বাড়িতে বা হলে গিয়ে আমরা অন্নপ্রাশনের ছবি ও ভিডিও তুলি। তারিখ, জায়গা আর সময় জানিয়ে ${phone} নম্বরে WhatsApp করুন, ২৪ ঘণ্টার মধ্যে খরচ জানিয়ে দেব।` },
      { q: "Is annaprashan the same as a rice ceremony?", a: "Yes. Annaprashan, onnoprason, mukhe bhat and rice ceremony all mean the day a baby eats rice for the first time." },
      { q: "How many hours do we need a photographer?", a: "Two to three hours usually covers the dressing, the ritual and family portraits. Add time if you want the guests and lunch covered." },
      { q: "Will you put our baby's photos on your website or Instagram?", a: "Not unless you say yes. Tell us your choice when you book, and you can change it later." },
      { q: "Do you come home for a small ceremony?", a: "Yes. A room with one large window is enough. We'll ask for a phone photo of the space beforehand to plan the light." },
    ],
    moreLinks: [
      { href: "/birthday-photographer-kolkata", label: "Birthday photographer" },
      { href: "/wedding-photographer-kolkata", label: "Wedding photography" },
      { href: "/videographer-kolkata", label: "Videographer for family events" },
      { href: "/services/wedding-videography", label: "Wedding videography" },
      { href: "/reviews", label: "Client reviews" },
    ],
    ctaTitle: "Book your baby's big day",
    ctaText: "Send us the date, venue and timings. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Photography hub ─────────────
  {
    slug: "photographer-in-kolkata",
    updated: "2026-12-28",
    name: "Photographer in Kolkata",
    eyebrow: "Photography",
    metaTitle: "Photographer in Kolkata with Price, from ₹4,999",
    metaDescription:
      "Photographer in Kolkata for weddings, haldi, pre-wedding, annaprashan, portfolios, portraits and products. See real photos and get a quote in 24 hours.",
    h1: "Photographer in Kolkata for Weddings, Families, Portfolios and Products",
    lead:
      "SO Digital is a photography and video team in Krishnapur, Kolkata. We shoot weddings, haldi, pre-wedding and annaprashan, model portfolios, single portraits and products, across Kolkata and Howrah. Photoshoots start at ₹4,999, and the photos below are all our own work. Tell us the occasion, date and place for a fixed quote within 24 hours.",
    priceTag: photoshoot,
    service: { name: "Photography in Kolkata", price: photoshoot.price, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "photos",
        h2: "Photos we've taken",
        paras: ["Tap a photo to see it larger."],
        gallery: [photos.bride, photos.haldiLaugh, photos.bridge, photos.babySmile, photos.muralWalk, photos.redGown, photos.rain, photos.khoi, photos.nightCouple, photos.babyFather],
      },
      {
        id: "types",
        h2: "What do you need photographed?",
        angles: [
          { heading: "Weddings", text: "Rituals, candid moments and family portraits, with film by the same team if you want it.", href: "/wedding-photographer-kolkata", label: "Wedding photographer" },
          { heading: "Haldi and gaye holud", text: "Turmeric, petals and a lot of laughing, caught before everyone washes it off.", href: "/haldi-photography-kolkata", label: "Haldi photography" },
          { heading: "Pre-wedding and couples", text: "By the river, in a garden or at a rajbari, with a plan for the light.", href: "/pre-wedding-shoot-kolkata", label: "Pre-wedding shoots" },
          { heading: "Annaprashan (onnoprason)", text: "The first spoon, the topor and the grandparents, planned around nap time.", href: "/annaprashan-photography-kolkata", label: "Annaprashan photography" },
          { heading: "Birthdays", text: "First birthdays, children's parties and grown-up ones, at home or in a hall.", href: "/birthday-photographer-kolkata", label: "Birthday photographer" },
          { heading: "Models and portfolios", text: "Portfolio, saree and fashion shoots, and single portraits outdoors.", href: "/portfolio-photoshoot-kolkata", label: "Portfolio photoshoots" },
          { heading: "Products", text: "Jewellery, food, clothes and packshots for shops, websites and marketplaces.", href: "/services/product-photography", label: "Product photography" },
        ],
      },
      {
        id: "price",
        h2: "Photographer price in Kolkata: how to compare quotes",
        table: {
          columns: ["Ask", "A clear answer sounds like", "Be careful if"],
          rows: [
            ["How many hours?", "“Four hours, from 5 pm”", "“Full coverage”, with no times"],
            ["How many edited photos?", "A number, in writing", "They only count the clicks"],
            ["Who will come?", "A name, and that person's own photos", "“Someone from the team”"],
            ["When do I get them?", "A date", "“Very soon”"],
            ["What costs extra?", "Travel, album, extra hours", "“Nothing”, until the bill"],
          ],
        },
        paras: ["Our photoshoots start at ₹4,999. The final price depends on hours, place, people and edited photos, and comes in writing within 24 hours, with travel on its own line."],
      },
      {
        id: "near",
        h2: "Photographer near you",
        paras: [
          "Our office is in Krishnapur, close to VIP Road, Salt Lake, New Town, Lake Town and Dum Dum. We also travel to South Kolkata, Howrah, Barasat and Barrackpore. For a short portrait shoot, a place near you with open shade is often better than a studio, and we'll help you find one.",
        ],
        links: [{ href: "/areas-we-serve", label: "Areas we serve" }],
      },
    ],
    faqs: [
      { q: "How much does a photographer charge in Kolkata?", a: "With SO Digital, photoshoots start at ₹4,999. The final price depends on the occasion, hours, place and number of edited photos. A one-hour portrait shoot and a three-day wedding can't share a price. Send SO Digital the details and you'll have a fixed quote within 24 hours." },
      { q: "Which is the best photographer in Kolkata?", a: "The one whose past photos of your kind of event you love. Ask to see a full set from one event, not only the ten best pictures, and check who will actually come on the day." },
      { q: "Can I book a photographer for one or two hours?", a: "Yes, for portraits, portfolios, small family ceremonies and product shoots." },
      { q: "Do you shoot video as well?", a: "Yes. We're a photo and video team, so we can give you photos, a film and reels from the same day." },
      { q: "Do you share clients' photos online?", a: "Only with their permission, and with the parents' permission for children." },
    ],
    moreLinks: [
      { href: "/videographer-kolkata", label: "Videographer in Kolkata" },
      { href: "/services/wedding-videography", label: "Wedding videography" },
      { href: "/reel-shoot-kolkata", label: "Reel shoots" },
      { href: "/reviews", label: "Client reviews" },
    ],
    ctaTitle: "Tell us what you're celebrating",
    ctaText: "Send us the occasion, date and place. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Haldi ─────────────
  {
    slug: "haldi-photography-kolkata",
    updated: "2026-12-28",
    name: "Haldi photography",
    eyebrow: "Haldi and gaye holud",
    metaTitle: "Haldi & Gaye Holud Photography Kolkata, ₹4,999",
    metaDescription:
      "Haldi and gaye holud photography in Kolkata: real photos, poses that look natural, what to wear, the best time of day, and a fixed quote within 24 hours.",
    h1: "Haldi and Gaye Holud Photography in Kolkata",
    lead:
      "Haldi is the loudest, messiest and most honest part of a wedding, and it's over in an hour. SO Digital photographs haldi and gaye holud ceremonies across Kolkata and Howrah, for the bride, the groom or both. Photoshoots start at ₹4,999. See our photos below, then send your date for a fixed quote within 24 hours.",
    image: "/images/work/haldi-photography-hero.webp",
    imageAlt: "Haldi photography by SO Digital: hands putting turmeric on a smiling bride, and family showering her with petals",
    priceTag: photoshoot,
    service: { name: "Haldi photography in Kolkata", price: photoshoot.price, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "photos",
        h2: "Haldi photos we've taken",
        paras: ["Tap a photo to see it larger."],
        gallery: [photos.haldiHands, photos.haldiLaugh, photos.haldiPetals, photos.haldiGlasses],
      },
      {
        id: "poses",
        h2: "Haldi photo poses that don't look posed",
        table: {
          columns: ["Idea", "How to do it", "Who's in it"],
          rows: [
            ["Four hands", "Everyone reaches in at once, and the bride looks at the camera", "Mother, aunts, sisters"],
            ["The petal shower", "Count to three and throw up, not at the face", "Everyone"],
            ["Sunglasses on", "Turmeric on the cheeks, and an attitude", "Bride or groom"],
            ["The revenge", "Bride or groom puts haldi back on a cousin", "Whoever started it"],
            ["Only the hands", "Mehndi, bangles and turmeric, very close", "Bride and mother"],
            ["The quiet one", "Eyes closed while an elder gives a blessing", "Grandmother"],
          ],
        },
      },
      {
        id: "light",
        h2: "Time, place and clothes",
        list: [
          "Morning, before eleven, in open shade. Midday sun makes everyone squint",
          "A yellow cloth canopy turns every face yellow. White or cream above and colour behind works better",
          "Yellow on everyone hides the bride, so give her red, white or pink, or a gamcha over the shoulders",
          "Real flower jewellery wilts within hours. Take portraits before the ritual starts",
          "Keep a bowl of water and a towel nearby, for hands before anyone touches a phone",
        ],
      },
      {
        id: "book",
        h2: "Haldi only, or the whole wedding?",
        paras: [
          "You can book us for the haldi alone, usually two to three hours, or add it to wedding photography and film. If both families hold it at the same time in different houses, tell us early, because that needs two photographers.",
        ],
        links: [
          { href: "/wedding-photographer-kolkata", label: "Wedding photography" },
          { href: "/services/wedding-videography", label: "Wedding videography from ₹9,999" },
        ],
      },
    ],
    faqs: [
      { q: "How much does haldi photography cost in Kolkata?", a: "Our photoshoots start at ₹4,999. The final price depends on the hours, the place, the number of edited photos, and whether you want video too. Send SO Digital your date for a fixed quote within 24 hours. Booking it with the wedding means one combined quote." },
      { q: "What is the difference between haldi and gaye holud?", a: "They're the same idea. Gaye holud is the Bengali ceremony, with turmeric, gifts and its own rituals. Haldi is the common Hindi name for the turmeric ceremony." },
      { q: "Will turmeric damage your cameras?", a: "We keep a safe distance and use longer lenses, so throw as much as you like." },
      { q: "Can we get a haldi reel?", a: "Yes. We can film short clips during the ceremony and edit a reel. Ask when you book." },
    ],
    moreLinks: [
      { href: "/pre-wedding-shoot-location-charges-kolkata", label: "Pre-wedding shoot location charges" },
      { href: "/wedding-photographer-kolkata", label: "Wedding photographer" },
      { href: "/pre-wedding-shoot-kolkata", label: "Pre-wedding shoots" },
      { href: "/photographer-in-kolkata", label: "All our photography" },
      { href: "/reviews", label: "Client reviews" },
    ],
    ctaTitle: "Book your haldi",
    ctaText: "Send us the date, time and place. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Models, portfolios, portraits ─────────────
  {
    slug: "portfolio-photoshoot-kolkata",
    updated: "2026-12-28",
    name: "Portfolio photoshoot",
    eyebrow: "Models, portfolios and portraits",
    metaTitle: "Portfolio & Model Photoshoot Kolkata, from ₹4,999",
    metaDescription:
      "Portfolio photoshoot in Kolkata for models, actors and creators, plus saree, fashion and single portrait shoots. See our photos and get a quote in 24 hours.",
    h1: "Portfolio, Model and Saree Photoshoots in Kolkata",
    lead:
      "SO Digital shoots portfolios for new models and actors, saree and fashion looks for brands and boutiques, and single portraits for anyone who wants a good photo of themselves. Photoshoots start at ₹4,999, and we mostly shoot outdoors around Kolkata. Send us two or three photos you like, and we'll reply with a plan and a fixed quote within 24 hours.",
    image: "/images/work/model-photoshoot-hero.webp",
    imageAlt: "Saree photoshoot by SO Digital: a model in a black and white jamdani saree beside a wall painted with Durga's face",
    priceTag: photoshoot,
    service: { name: "Portfolio and model photoshoots in Kolkata", price: photoshoot.price, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "photos",
        h2: "Model, saree and portrait photos we've taken",
        paras: ["Tap a photo to see it larger. The upside-down one is a reflection on still water, shot that way on purpose."],
        gallery: [photos.muralWalk, photos.rain, photos.reflection, photos.muralGreen, photos.bride],
      },
      {
        id: "portfolio",
        h2: "What a first modelling portfolio needs",
        table: {
          columns: ["Photo", "Why agencies want it", "Common mistake"],
          rows: [
            ["Clean headshot", "To see your real face", "Heavy make-up and filters"],
            ["Full length, plain clothes", "To see your height and posture", "A gown that hides everything"],
            ["Side profile", "Camera angles differ", "Leaving it out"],
            ["Indian look", "Saree and jewellery work is common here", "Borrowed blouse that doesn't fit"],
            ["Western or casual look", "For catalogue and ads", "Loud logos"],
            ["One expression or action shot", "To see if you can act", "The same smile in every photo"],
          ],
        },
        paras: [
          "Eight to twelve strong photos beat fifty average ones. And one warning: a real agency doesn't ask a new model to pay for a job. You pay a photographer for photos, and that's all.",
        ],
      },
      {
        id: "saree",
        h2: "Saree and Durga Puja photoshoots",
        paras: [
          "A saree needs movement: a walk, a turn, a bit of wind. Old walls, ghats, tram lines and rain-wet roads all suit it better than a plain backdrop. Book Puja shoots by early September. By Mahalaya, good mornings are gone and so are the empty lanes.",
        ],
        links: [
          { href: "/services/product-photography", label: "Saree and jewellery photos for shops" },
          { href: "/industries/salons-makeup-artists", label: "Shoots for make-up artists" },
        ],
      },
      {
        id: "price",
        h2: "Portfolio shoot price in Kolkata: what changes it",
        list: [
          "The number of looks, because each change of clothes and hair takes time",
          "One place or several",
          "How many edited photos you need",
          "Make-up artist and outfits, if you'd like us to arrange them",
          "Personal use, or advertising by a brand",
        ],
        paras: ["Tell us your budget openly. With a small one, it's better to shoot two looks well than five in a hurry."],
      },
      {
        id: "safe",
        h2: "Feeling comfortable on a shoot",
        list: [
          "Bring a friend or a parent. Anyone under 18 must come with a parent",
          "You choose the clothes, and you can say no to any pose",
          "We agree the place and the look in writing before the day",
          "Nothing goes online without your permission",
        ],
      },
    ],
    faqs: [
      { q: "How much does a portfolio shoot cost in Kolkata?", a: "SO Digital's photoshoots start at ₹4,999. The final price depends on the number of looks, places and edited photos, and on whether you need a make-up artist. Tell SO Digital what you need and we'll send a fixed quote within 24 hours." },
      { q: "I've never modelled before. Can I still do a shoot?", a: "Yes, most people haven't. We show you how to stand and what to do with your hands, and the first twenty minutes are only for warming up." },
      { q: "Where do you shoot in Kolkata?", a: "Old lanes, ghats, parks and quiet roads, usually early in the morning. Some places need permission or a ticket, so we check first." },
      { q: "Do you shoot for fashion brands and boutiques?", a: "Yes. We shoot clothes and jewellery on models for shops and online stores, and can edit reels from the same day." },
      { q: "How many photos will I get?", a: "We agree the number of edited photos in the quote. You choose which ones from a preview." },
    ],
    moreLinks: [
      { href: "/birthday-photographer-kolkata", label: "Birthday photographer" },
      { href: "/photographer-in-kolkata", label: "All our photography" },
      { href: "/services/personal-branding", label: "Personal branding" },
      { href: "/reel-shoot-kolkata", label: "Reel shoots" },
      { href: "/industries/influencers-creators", label: "For creators" },
    ],
    ctaTitle: "Plan your shoot",
    ctaText: "Send us two or three photos you like and a date. We'll reply with a plan and a fixed price within 24 hours.",
  },
];
