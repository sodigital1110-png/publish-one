import { site } from "./site";
import { startingPrices, photoshoot, designPrices, inr } from "./pricing";
import { gapPages } from "./gapPages";
import { photos } from "./photography";
import { creatives } from "./portfolio";

// Five gap pages (28 Dec 2026), same format and rules as app/lib/gapPages.js to gapPages4.js. Google India suggests each
// phrase, and the results on that day were weak for it:
//   "software banane ka kharcha (kitna aata hai)": translated English articles and Quora    → /software-banane-ka-kharcha
//   "ecommerce website banane me kitna kharcha aata hai": Shopify's guide, then translated
//   articles                                                                 → /ecommerce-website-banane-ka-kharcha
//   "eco park pre wedding shoot charges", "princep ghat pre wedding shoot price", "victoria memorial …", "bawali rajbari
//   pre wedding cost": blogs and Facebook posts, many with old fees    → /pre-wedding-shoot-location-charges-kolkata
//   "birthday photographer near me with price": directories and booking sites    → /birthday-photographer-kolkata
//   "shopify developer in kolkata", "shopify store cost in india"                       → /shopify-developer-kolkata
// Banners (28 Dec 2026): in 3 months Search Console shows almost no banner searches for the site, only "poster banner
// price" (11). "banner design in kolkata" shows directories and printers only.
//   "banner design in kolkata", "banner designer near me", "shop banner design", "flex banner design price"
//                                                                                        → /banner-design-kolkata
//   "coaching / tuition / admission banner design (bangla)"                      → /coaching-admission-banner-design
//   "packaging design company in kolkata", "product packaging design price in india"      → /packaging-design-kolkata
//   "logo design price in kolkata / india", "logo designer near me"                     → /logo-design-price-kolkata
// Logo ₹1,999, label ₹2,999, pouch or box ₹4,999, full branding ₹9,999 (owner, 28 Dec 2026): change them in pricing.js, and
// in the titles and descriptions here.
// Many "… banner design" searches want free templates, so the pages aim at people who want one made for them.
// SO Digital designs banners; it doesn't print them.
// Venue fees are quoted only from the venue's own website, with the date checked. Recheck Eco Park's page before each
// wedding season: https://ecoparknewtown.com/event-booking/photovideoshoot

const phone = site.phoneDisplay;
const web = startingPrices["web-development"].price;
const hindiUi = gapPages.find((p) => p.slug === "website-banane-ka-kharcha").ui;
const day = "2026-12-28";
const post = startingPrices["graphic-design"].price;
const designs = (...names) => names.map((n) => {
  const c = creatives.find((x) => x.src.endsWith(`/${n}.webp`));
  if (!c) throw new Error(`No design called ${n} in app/lib/portfolio.js`);
  return c;
});

export const gapPages5 = [
  // ───────────── Hindi: software cost ─────────────
  {
    slug: "software-banane-ka-kharcha",
    updated: day,
    name: "Software banane ka kharcha",
    lang: "hi-Latn",
    ui: hindiUi,
    eyebrow: "Custom software ka kharcha",
    metaTitle: "Software Banane Ka Kharcha Kitna Aata Hai?",
    metaDescription:
      "Software banane me kitna kharcha aata hai? Billing, CRM, booking aur school software ka kharcha kis cheez se badhta hai, aur kab ready-made lena sahi hai.",
    h1: "Software Banane Me Kitna Kharcha Aata Hai?",
    lead:
      "Software ka koi ek rate nahi hota. Kharcha is baat par depend karta hai ki kitne log use karenge, kitni screens hongi, aur usse kya-kya jodna hai, jaise payment, WhatsApp ya purana data. SO Digital Kolkata ki team hai jo custom software banati hai. Apna kaam bataiye, 24 ghante ke andar har kharcha alag-alag likhkar quote milega.",
    service: { name: "Custom software development", area: "india" },
    sections: [
      {
        id: "type",
        h2: "Kis software me kitna kaam lagta hai?",
        table: {
          columns: ["Software", "Kaam kitna", "Kharcha kis cheez se badhta hai"],
          rows: [
            ["Enquiry aur follow-up (chhota CRM)", "Kam", "Staff ke alag-alag login, reports"],
            ["Appointment ya booking", "Kam se beech ka", "Online payment, SMS ya WhatsApp reminder"],
            ["Billing aur stock", "Beech ka", "GST, barcode, kai dukaan ya godown"],
            ["School ya coaching software", "Beech ka se zyada", "Fees, exam, parents ka login"],
            ["Travel booking portal", "Zyada", "Flight aur hotel API, refund, agent login"],
            ["Mobile app ke saath software", "Zyada", "Android aur iPhone dono ka kaam"],
          ],
        },
        links: [
          { href: "/services/crm-software", label: "CRM software" },
          { href: "/app-banane-ka-kharcha", label: "App banane ka kharcha" },
        ],
      },
      {
        id: "ready-made",
        h2: "Pehle yeh sochiye: ready-made lein ya banwayein?",
        table: {
          columns: ["", "Ready-made software", "Custom software"],
          rows: [
            ["Paisa kaise jaata hai", "Har mahine ya saal, aksar har user ke hisaab se", "Banane ka ek baar, phir server aur support"],
            ["Kab milta hai", "Aaj hi", "Kuch hafte ya mahine baad"],
            ["Aapke kaam me fit", "Aapko software ke hisaab se chalna padta hai", "Software aapke hisaab se chalta hai"],
            ["Kiske liye sahi", "Seedhi billing, chhoti dukaan", "Jiska kaam alag tareeke ka hai"],
          ],
        },
        paras: [
          "Agar aapko sirf GST bill banana hai, to custom software mat banwaiye. Ready-made sasta padega. Custom tab lijiye jab staff ek hi data teen jagah likhta ho, ya har mahine Excel me ghante barbaad hote ho.",
        ],
      },
      {
        id: "chhupa-kharcha",
        h2: "Woh kharcha jo log poochhna bhool jaate hain",
        list: [
          "Server ka kharcha, har mahine ya har saal",
          "Purana data (Excel, register) naye software me daalna",
          "Staff ko sikhana",
          "SMS, WhatsApp aur payment gateway ki company ki fees",
          "Ek saal baad koi naya option jodna ho to uska rate",
        ],
      },
      {
        id: "humara-kaam",
        h2: "Humne kya banaya hai?",
        paras: [
          "Waggish Travels ke liye humne travel portal banaya, jisme TBO API, Razorpay payment aur CRM module hai. Tumyto ka tiffin delivery app bhi humne banaya hai, jo Play Store aur App Store par live hai.",
        ],
        cases: ["waggish-travels", "tumyto"],
      },
      {
        id: "bachat",
        h2: "Kharcha kam karne ka sahi tareeka",
        steps: [
          { title: "Ek dikkat chuniye", text: "Sabse zyada time kis kaam me jaata hai? Pehla version sirf usi ke liye banaiye." },
          { title: "Kaagaz par dikhaiye", text: "Apna register, bill ya Excel ki photo bhejiye. Isse humara aur aapka dono ka time bachta hai." },
          { title: "Pehle demo chalaiye", text: "Code se pehle clickable demo dekhiye. Galti yahin pakad me aaye to sasti padti hai." },
          { title: "Do mahine use kijiye", text: "Uske baad hi tay kijiye ki aage kya jodna hai. Aadhe features ki zaroorat hi nahi padti." },
        ],
      },
    ],
    faqs: [
      { q: "Software banane ka kharcha kitna aata hai?", a: "Yeh screens, users aur features par depend karta hai. Jo bina poochhe rate bata de, uska rate baad me badhega. SO Digital ko apna kaam WhatsApp kijiye, 24 ghante me likhit quote milega." },
      { q: "Software banne me kitna time lagta hai?", a: "Chhota software kuch hafton me ban sakta hai. Payment, API ya kai branch wala software zyada time leta hai. Time quote me likhkar dete hain." },
      { q: "Source code kiska hoga?", a: "Yeh pehle hi likhit me tay kijiye. Aap jis company se bhi banwayein, code, server aur domain aapke naam par hone chahiye." },
      { q: "Kya software phone par bhi chalega?", a: "Haan, web software phone ke browser me chal sakta hai. Alag app tabhi banwaiye jab staff ya customer use roz khole." },
      { q: "Kya Hindi ya Bangla me software ban sakta hai?", a: "Haan. Screen, bill aur message Hindi, Bangla ya English me ho sakte hain." },
    ],
    moreLinks: [
      { href: "/website-banane-ka-kharcha", label: "Website banane ka kharcha" },
      { href: "/app-banane-ka-kharcha", label: "App banane ka kharcha" },
      { href: "/ecommerce-website-banane-ka-kharcha", label: "E-commerce website ka kharcha" },
      { href: "/services/custom-software-development", label: "Custom software (English)" },
    ],
    ctaTitle: "Apne software ka sahi kharcha jaaniye",
  },

  // ───────────── Hindi: e-commerce cost ─────────────
  {
    slug: "ecommerce-website-banane-ka-kharcha",
    updated: day,
    name: "E-commerce website ka kharcha",
    lang: "hi-Latn",
    ui: hindiUi,
    eyebrow: "Online store ka kharcha",
    metaTitle: "Ecommerce Website Banane Ka Kharcha Kitna?",
    metaDescription:
      "Ecommerce website banane me kitna kharcha aata hai? Store banane, Shopify, payment gateway, courier aur ads ka poora hisaab aasaan Hindi me samjhiye.",
    h1: "Ecommerce Website Banane Me Kitna Kharcha Aata Hai?",
    lead:
      `SO Digital me website ${inr(web)} se shuru hoti hai. Online store ka kharcha usse zyada hota hai, kyunki usme product, cart, payment aur delivery ka kaam jud jaata hai. Sahi rate product ki ginti aur features dekhkar milta hai. Product list bhejiye, 24 ghante me likhit quote milega.`,
    service: { name: "Ecommerce website development", area: "india" },
    sections: [
      {
        id: "hisaab",
        h2: "Online store ka poora hisaab",
        table: {
          columns: ["Kharcha", "Kisko dete hain", "Kitni baar"],
          rows: [
            ["Store banana", "Developer ya agency", "Ek baar"],
            ["Domain", "Domain company", "Har saal"],
            ["Shopify plan ya hosting", "Shopify ya hosting company", "Har mahine ya saal"],
            ["Payment gateway", "Razorpay jaisi company", "Har online payment par"],
            ["Courier aur packing", "Courier company", "Har order par"],
            ["Product photo", "Photographer, ya khud phone se", "Har naye product par"],
            ["Ads", "Meta ya Google", "Jab tak aap chalayein"],
          ],
        },
        paras: [
          "Nuksaan aksar store banane me nahi hota, baad ke kharche me hota hai. ₹200 ke product par courier, packing, return aur ad ka kharcha jodkar dekhiye ki haath me kya bachta hai.",
        ],
      },
      {
        id: "shopify-ya-custom",
        h2: "Shopify, WordPress ya custom: kaun sa sahi?",
        table: {
          columns: ["", "Shopify", "WordPress + WooCommerce", "Custom website"],
          rows: [
            ["Shuru karna", "Sabse aasaan", "Beech ka", "Zyada time"],
            ["Har mahine ka plan", "Lagta hai", "Hosting lagti hai", "Server lagta hai"],
            ["Sambhalna", "Khud kar sakte hain", "Update ka dhyaan rakhna padta hai", "Developer chahiye"],
            ["Kiske liye", "Naya brand, jaldi bechna", "Blog aur store dono", "Alag tareeke ka business"],
          ],
        },
      },
      {
        id: "pehle",
        h2: "Store banwane se pehle taiyaar rakhiye",
        list: [
          "Pehle 10 se 20 product, poori list nahi",
          "Har product ki teen saaf photo, ek haath me pakdi hui, taaki size samajh aaye",
          "Rate, weight aur kitne din me delivery",
          "Return ka niyam, do line me",
          "Cash on delivery denge ya nahi. Isme return zyada aate hain, to rate usi hisaab se rakhiye",
        ],
      },
      {
        id: "bina-website",
        h2: "Kya bina website ke bech sakte hain?",
        paras: [
          "Haan. Agar mahine me 20 se kam order aate hain, to WhatsApp Business catalogue aur Instagram se shuru kijiye. Website tab banwaiye jab reply karte-karte raat ho jaaye, ya log poochhein ki “website hai kya?”",
        ],
        links: [
          { href: "/services/whatsapp-marketing", label: "WhatsApp marketing" },
          { href: "/website-under-5000", label: "₹5,000 se kam me website" },
        ],
      },
    ],
    faqs: [
      { q: "Ecommerce website banane me kitna kharcha aata hai?", a: `SO Digital me website ${inr(web)} se shuru hoti hai, aur online store ka kharcha product aur features ke hisaab se zyada hota hai. Domain, Shopify plan ya hosting, aur payment gateway ki fees alag hoti hai.` },
      { q: "Shopify store free me ban sakta hai?", a: "Trial me banakar dekh sakte hain, lekin customer ko bechne ke liye paid plan lena padta hai. Aaj ka rate Shopify ki website par dekhiye." },
      { q: "Payment gateway lagane ke liye kya chahiye?", a: "Aam taur par PAN, bank account, business ki jaankari, aur website par refund, shipping aur privacy ke page. Yeh page na ho to approval atak sakta hai." },
      { q: "Online store kitne din me ban jaata hai?", a: "Photo aur product list taiyaar ho to chhota store kuch hafton me ban sakta hai. Sabse zyada der photo aur rate milne me lagti hai." },
      { q: "Kya GST number zaroori hai?", a: "Yeh aapke business aur bechne ke tareeke par depend karta hai. Shuru karne se pehle apne CA se zaroor poochhiye." },
    ],
    moreLinks: [
      { href: "/shopify-developer-kolkata", label: "Shopify store (English)" },
      { href: "/website-banane-ka-kharcha", label: "Website banane ka kharcha" },
      { href: "/software-banane-ka-kharcha", label: "Software banane ka kharcha" },
      { href: "/services/ecommerce-website-development", label: "E-commerce website (English)" },
    ],
    ctaTitle: "Apne online store ka kharcha jaaniye",
  },

  // ───────────── Pre-wedding venue charges ─────────────
  {
    slug: "pre-wedding-shoot-location-charges-kolkata",
    updated: day,
    name: "Pre-wedding location charges",
    eyebrow: "Eco Park, Princep Ghat, Victoria, rajbaris",
    metaTitle: "Pre-Wedding Shoot Charges: Eco Park, Princep Ghat",
    metaDescription:
      "Pre-wedding shoot charges in Kolkata: Eco Park's official fee, Princep Ghat, Victoria Memorial and Bawali Rajbari, with who to call and what to ask.",
    h1: "Pre-Wedding Shoot Charges at Eco Park, Princep Ghat and Other Kolkata Places",
    lead:
      "Eco Park in New Town charges ₹10,000 plus GST for a pre-wedding shoot, according to its own website (checked 28 December 2026). Princep Ghat is a public riverfront, and we found no published shoot fee for it. Below is what each popular place says officially, so an old Instagram post doesn't spoil your day.",
    priceTag: { ...photoshoot, unit: "per photoshoot, venue fee separate" },
    service: { name: "Pre-wedding photoshoots in Kolkata", price: photoshoot.price, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "charges",
        h2: "Pre-wedding location charges in Kolkata",
        table: {
          columns: ["Place", "Shoot fee", "Before you go"],
          rows: [
            ["Eco Park, New Town", "₹10,000 + GST, up to 3 cameras (official website)", "Book on its website and choose your start time. Phone: 033-2962-3273 or 3274"],
            ["Princep Ghat (Prinsep Ghat)", "We found no published fee", "Go at sunrise with a small crew. Security may still stop big lights or drones"],
            ["Victoria Memorial gardens", "No pre-wedding fee published on its website", "Ask the office for permission first. An entry ticket isn't the same as permission to shoot"],
            ["The Rajbari Bawali", "Quoted on request by the hotel", "Ask about the hours, a changing room and food"],
            ["Itachuna Rajbari, Hooghly", "Ask the rajbari directly", "It's a long drive, so plan a full day"],
            ["North Kolkata lanes, tram lines", "Public streets", "Early morning, and ask before using someone's doorway"],
          ],
        },
        paras: [
          "Checked on 28 December 2026. Fees change, usually before the wedding season, so call the place before you pay for make-up.",
        ],
        links: [{ href: "https://ecoparknewtown.com/event-booking/photovideoshoot", label: "Eco Park's official shoot page ↗" }],
      },
      {
        id: "eco-park",
        h2: "Is Eco Park worth ₹10,000 plus GST?",
        paras: [
          "It is if you want many looks without driving: water, wide lawns and gardens in one place. With that fee, take at least half a day and two or three outfits. If you want just one good hour by the water, the riverside gives you that for far less.",
        ],
      },
      {
        id: "river",
        h2: "Princep Ghat: how to shoot it well",
        list: [
          "Reach before sunrise. By eight, the joggers and the other couples have arrived",
          "Start with the white columns, then go down to the river with the bridge behind you",
          "A boat ride is arranged with the boatmen on the spot, so agree the price before you step in",
          "Avoid Sunday evenings and holidays",
          "Leave the drone at home unless you have written permission",
        ],
      },
      {
        id: "photos",
        h2: "Couple photos we've taken",
        gallery: [photos.bridge, photos.redGown, photos.walkway, photos.forestGown],
        links: [{ href: "/pre-wedding-shoot-kolkata", label: "How to plan a pre-wedding shoot" }],
      },
      {
        id: "questions",
        h2: "Five questions to ask any venue",
        list: [
          "Is the fee per hour, per shoot or per camera, and is GST extra?",
          "How many people and how many outfit changes are allowed?",
          "Is there a changing room?",
          "Are lights, smoke or drones allowed?",
          "What happens if it rains?",
        ],
      },
    ],
    faqs: [
      { q: "What are Eco Park's pre-wedding shoot charges?", a: "₹10,000 plus GST for pre-wedding photography or videography, with up to three cameras, according to Eco Park's website on 28 December 2026. Commercial shoots are ₹15,000 plus GST per hour. Your photographer's fee is separate." },
      { q: "What is the pre-wedding shoot price at Princep Ghat?", a: "We found no published venue fee for Princep Ghat. You mainly pay your photographer: SO Digital's photoshoots start at ₹4,999. A boat ride is extra and paid to the boatman." },
      { q: "Can we do a pre-wedding shoot at Victoria Memorial?", a: "Ask the Victoria Memorial office first. Its website doesn't list a pre-wedding fee, and buying a garden ticket doesn't mean a professional shoot is allowed." },
      { q: "Which places in Kolkata have no fee?", a: "Public places such as the riverside ghats, North Kolkata's lanes and quiet tree-lined roads. Keep the crew small, go early and don't block anyone." },
    ],
    moreLinks: [
      { href: "/pre-wedding-shoot-kolkata", label: "Pre-wedding shoot in Kolkata" },
      { href: "/wedding-photographer-kolkata", label: "Wedding photographer" },
      { href: "/services/wedding-videography", label: "Wedding videography" },
      { href: "/photographer-in-kolkata", label: "All our photography" },
    ],
    ctaTitle: "Plan your shoot with us",
    ctaText: "Send us your wedding date and the place you like. We'll check the current fee and reply with a fixed price within 24 hours.",
  },

  // ───────────── Birthday ─────────────
  {
    slug: "birthday-photographer-kolkata",
    updated: day,
    name: "Birthday photographer",
    eyebrow: "Birthday photography",
    metaTitle: "Birthday Photographer in Kolkata from ₹4,999",
    metaDescription:
      "Birthday photographer in Kolkata from ₹4,999: first birthdays, kids' parties and adult celebrations at home or in a hall. What to plan and a 24-hour quote.",
    h1: "Birthday Photographer in Kolkata, with Price",
    lead:
      "SO Digital photographs birthdays at homes, cafés and halls across Kolkata and Howrah, from ₹4,999. We cover first birthdays, children's parties and grown-up ones, and can film a short reel on the same day. Send the date, place and timings for a fixed quote within 24 hours.",
    priceTag: photoshoot,
    service: { name: "Birthday photography in Kolkata", price: photoshoot.price, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "plan",
        h2: "What a birthday photographer should cover",
        table: {
          columns: ["Part", "When", "Why it matters"],
          rows: [
            ["Decoration and cake", "Before guests arrive", "Ten minutes later, someone has leaned on the balloons"],
            ["Birthday child alone", "Right after dressing", "Clean clothes and a good mood won't last"],
            ["Family portraits", "Before the cake", "After it, half the family is serving food"],
            ["Cake cutting", "The main moment", "One photographer in front, and phones to the sides"],
            ["Games and dancing", "After the cake", "The most natural photos of the day"],
            ["Grandparents and gifts", "Near the end", "Quiet, and often the family's favourites"],
          ],
        },
      },
      {
        id: "first-birthday",
        h2: "First birthday photos",
        paras: [
          "A one-year-old gives you about twenty good minutes. Start the party close to nap time and you'll lose them. We shoot the portraits first, near a window, with one toy the child already loves. If you want a cake-smash photo, use a separate small cake.",
        ],
        gallery: [photos.babySmile, photos.babyFather, photos.babyParents],
        links: [{ href: "/annaprashan-photography-kolkata", label: "Those photos are from an annaprashan: see more" }],
      },
      {
        id: "price",
        h2: "Birthday photography price: what changes it",
        list: [
          "Two hours or the whole evening",
          "Photos only, or photos with a reel or film",
          "How many edited photos you'd like",
          "The number of guests and the distance",
        ],
        paras: ["Our photoshoots start at ₹4,999. You get the final price in writing before you book, and extra hours are never a surprise on the day."],
      },
      {
        id: "hall",
        h2: "Small tips that make a big difference",
        list: [
          "Put the cake table away from the window, so faces aren't dark",
          "Ask the decorator for white or warm lights, not colour-changing LEDs",
          "Keep the name board behind the cake, at the child's height",
          "Tell guests when the cake will be cut, and stick to it",
        ],
      },
    ],
    faqs: [
      { q: "How much does a birthday photographer cost in Kolkata?", a: "SO Digital's photoshoots start at ₹4,999. The final price depends on the hours, place, edited photos, and whether you want video. You'll have a fixed quote within 24 hours." },
      { q: "Can I book a photographer for one or two hours?", a: "Yes. Two hours is usually enough for portraits, the cake and family photos at a home party." },
      { q: "Do you make birthday videos and reels too?", a: "Yes. We're a photo and video team. If you've filmed clips on your phone, we can also edit those, from ₹299 for a reel." },
      { q: "Will you post our child's photos online?", a: "Not without your permission." },
    ],
    moreLinks: [
      { href: "/portfolio-photoshoot-kolkata", label: "Portfolio and model photoshoots" },
      { href: "/annaprashan-photography-kolkata", label: "Annaprashan photography" },
      { href: "/videographer-kolkata", label: "Birthday videographer" },
      { href: "/photographer-in-kolkata", label: "All our photography" },
      { href: "/reviews", label: "Client reviews" },
    ],
    ctaTitle: "Book a birthday photographer",
    ctaText: "Send us the date, place and timings. We'll reply with a fixed price within 24 hours.",
  },

  // ───────────── Shopify ─────────────
  {
    slug: "shopify-developer-kolkata",
    updated: day,
    name: "Shopify developer",
    eyebrow: "Shopify stores",
    metaTitle: "Shopify Developer in Kolkata: Store Cost & Setup",
    metaDescription:
      "Shopify developer in Kolkata: what a Shopify store costs in India, what you pay Shopify and what you pay us, and a real store we built. Quote in 24 hours.",
    h1: "Shopify Developer in Kolkata: What a Store Costs and Includes",
    lead:
      `SO Digital builds Shopify stores for brands and shops in Kolkata and across India. You pay for two things: building the store once, and Shopify's own monthly plan. Our websites start at ${inr(web)}, and a store is quoted on your products and features. Send your product list for a written quote within 24 hours.`,
    service: { name: "Shopify store development", area: "india" },
    sections: [
      {
        id: "cost",
        h2: "Shopify website cost in India: who gets paid for what",
        table: {
          columns: ["Cost", "Paid to", "How often"],
          rows: [
            ["Design and set-up of the store", "Your developer", "Once"],
            ["Shopify plan", "Shopify", "Monthly or yearly. See today's price on its website"],
            ["Domain", "Domain company", "Yearly"],
            ["Payment gateway fee", "The gateway, such as Razorpay", "On each online payment"],
            ["Paid apps", "App makers", "Monthly, only if you need them"],
            ["Changes and support", "Your developer", "When you ask, or monthly"],
          ],
        },
        paras: ["Watch the apps. Five small monthly apps can cost more in a year than the store itself. We use Shopify's built-in features first."],
      },
      {
        id: "example",
        h2: "A Shopify store we built: Luxekart",
        paras: ["Luxekart sells home and kitchen products such as oil dispensers, dusters and cleaning brushes. Its product pages keep the price, quantity, Add to cart and Buy now together, with cash on delivery and Shopify's secure checkout."],
        cases: ["luxekart"],
      },
      {
        id: "right",
        h2: "Is Shopify right for you?",
        table: {
          columns: ["Choose Shopify if", "Choose something else if"],
          rows: [
            ["You want to start selling soon", "You sell only a handful of times a month: use WhatsApp"],
            ["You'll add products yourself", "You need unusual booking or pricing rules: go custom"],
            ["You ship across India", "You want no monthly plan at all: consider WooCommerce"],
          ],
        },
      },
      {
        id: "before-launch",
        h2: "Check these before you launch",
        list: [
          "Every menu link opens a real page",
          "Refund, shipping, privacy and terms pages are filled in. Payment gateways ask for them",
          "The store name in Google's title is your brand, not the theme's default",
          "One real test order, paid and refunded",
          "Photos load quickly on mobile data",
        ],
      },
    ],
    faqs: [
      { q: "How much does a Shopify store cost in India?", a: `It's the build cost plus Shopify's monthly plan, a domain and the gateway's fee on each payment. SO Digital's websites start at ${inr(web)}, and stores are quoted on products and features within 24 hours.` },
      { q: "Will the store be in my name?", a: "It should be. Open the Shopify account with your own email, then add your developer as staff. You can remove that access any time." },
      { q: "Can you fix or redesign my existing Shopify store?", a: "Yes. Send us the link. We'll tell you what to fix first, such as slow pages, broken links or a confusing product page." },
      { q: "Can customers pay by UPI and cash on delivery?", a: "Yes. UPI comes through the payment gateway, and cash on delivery can be switched on in Shopify." },
    ],
    moreLinks: [
      { href: "/services/ecommerce-website-development", label: "E-commerce website development" },
      { href: "/ecommerce-website-banane-ka-kharcha", label: "Ecommerce website ka kharcha (Hindi)" },
      { href: "/services/product-photography", label: "Product photography" },
      { href: "/services/meta-ads", label: "Ads for online stores" },
    ],
    ctaTitle: "Get a Shopify store quote",
  },

  // ───────────── Banner design ─────────────
  {
    slug: "banner-design-kolkata",
    updated: day,
    name: "Banner design in Kolkata",
    eyebrow: "Banner and poster design",
    metaTitle: "Banner Design in Kolkata from ₹199: Shop & Ads",
    metaDescription:
      "Banner design in Kolkata from ₹199: shop banners, offers, festival posts, ad banners and flex artwork in Bengali, Hindi or English. See real designs.",
    h1: "Banner Design in Kolkata for Shops, Offers and Ads, from ₹199",
    lead:
      `SO Digital designs banners for shops, brands and coaching centres in Kolkata, from ${inr(post)} for a social media or web banner. We write them in Bengali, Hindi or English, and send print-ready files for flex, standees and hoardings, quoted by size. Send your text on WhatsApp and you'll have the price before we start.`,
    priceTag: { ...startingPrices["graphic-design"] },
    service: { name: "Banner design in Kolkata", price: post, area: "kolkata" },
    noAudit: true,
    sections: [
      {
        id: "designs",
        h2: "Banners we've designed for clients",
        paras: ["Tap a design to see it larger. All of these were made for real businesses."],
        gallery: designs("christmas-saree-gift-post", "new-year-2027-post", "high-bills-show-them-the-door", "one-tea-endless-creations", "educate-your-child-admissions", "power-cut-keep-life-on", "natures-blue-elixir", "cross-the-bridge", "grid-vs-solar", "independence-day"),
        links: [
          { href: "/works/sreedha", label: "Sreedha" },
          { href: "/works/sc-solar", label: "SC Solar" },
          { href: "/works/blue-gen", label: "Blue Gen" },
          { href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial" },
        ],
      },
      {
        id: "price",
        h2: "Banner design price in Kolkata",
        table: {
          columns: ["Banner", "Design price", "What you get"],
          rows: [
            ["Offer or product banner for Instagram and Facebook", `From ${inr(post)}`, "Image ready to post"],
            ["Festival or greeting banner", `From ${inr(post)}`, "With your logo, phone and address"],
            ["Website banner or ad creative", `From ${inr(post)}`, "The sizes your ad needs"],
            ["Shop front, flex or standee artwork", "Quoted by size", "Print-ready file for your printer"],
            ["Hoarding artwork", "Quoted by size", "Checked for reading from a distance"],
          ],
        },
        paras: ["This is the price for design. We don't print, so you can use any flex printer near you and pay them by the square foot. Regular monthly banners cost less for each one."],
        links: [{ href: "/poster-banner-design-price", label: "Full design price list and sizes" }],
      },
      {
        id: "making",
        h2: "Banner maker near you: design and printing are two jobs",
        paras: [
          "“Banner making” usually means both the design and the flex print. We're the design half. Many flex shops add a free design, and you get what you pay for: the same background as the shop next door. Get the design right once, then print it wherever is nearest and cheapest.",
        ],
        table: {
          columns: ["", "Design (us)", "Printing (your flex shop)"],
          rows: [
            ["How it's charged", "Per design, from ₹199 for social and web banners", "Usually per square foot"],
            ["To work out the size", "Tell us width × height in feet", "Width × height = square feet, so 6 × 3 ft is 18"],
            ["Check before paying", "Spelling, phone number, readable from far", "Material, eyelets, frame and fitting, each with its own price"],
            ["Next time", "Reuse the file with a new offer", "Print again from the same file"],
          ],
        },
      },
      {
        id: "shop",
        h2: "What makes a shop banner work",
        list: [
          "Say what you sell first, in the biggest letters. The shop's name can come second",
          "Seven words or fewer. People pass at walking speed, or on a bus",
          "One phone number, large enough to read from across the road",
          "Dark letters on a light background, or the reverse. Red on green disappears",
          "Bengali first if your customers read Bengali first",
          "One good photo of your own product, not five from Google",
        ],
      },
      {
        id: "types",
        h2: "Banners for every kind of business",
        angles: [
          { heading: "Coaching and tuition", text: "Admission, results and new batch banners in Bengali or English.", href: "/coaching-admission-banner-design", label: "Admission banner design" },
          { heading: "Restaurants and sweet shops", text: "Menu boards, combo offers and festival specials that make people hungry.", href: "/industries/restaurants-cafes", label: "For restaurants" },
          { heading: "Online brands", text: "Product banners for ads, websites and marketplaces, in every size.", href: "/industries/ecommerce-brands", label: "For e-commerce" },
        ],
      },
      {
        id: "how",
        h2: "How to order",
        steps: [
          { title: "Send the words", text: `WhatsApp your text, logo, photo and size to ${phone}. A photo of handwritten notes is fine.` },
          { title: "Get the price", text: "We confirm it in writing before starting." },
          { title: "Check it on your phone", text: "Read every number and spelling twice, and ask for changes." },
          { title: "Post it or print it", text: "You get the right file for each: an image for posting, or a print-ready file for flex." },
        ],
      },
    ],
    faqs: [
      { q: "What is the banner design price in Kolkata?", a: `At SO Digital, a social media, offer or web banner design starts at ${inr(post)}. Flex, standee and hoarding artwork is quoted by size. Printing is separate and paid to your printer.` },
      { q: "What is the banner making price per square foot?", a: "That's the printing charge, and it depends on the material, the size and the shop, so ask two flex printers near you. Our part is the design, from ₹199 for a social media or web banner. Print artwork is quoted by size." },
      { q: "Is there a banner designer near me?", a: "Our office is in Krishnapur, Kolkata, but you don't need to visit. Send the details on WhatsApp from any part of the city and approve the design on your phone." },
      { q: "Do you design banners in Bengali?", a: "Yes, in Bengali, Hindi and English, or two languages together. Please send the exact spelling of names." },
      { q: "Do you also print flex banners?", a: "No, we design them. You get a print-ready file in the right size, which any flex printer can use." },
      { q: "Can I use a free template instead?", a: "For a one-day notice, yes. For a shop front or an ad you pay to show, a template that ten other shops also use won't help people remember yours." },
    ],
    moreLinks: [
      { href: "/services/graphic-design", label: "Graphic design company" },
      { href: "/poster-banner-design-price", label: "Poster and banner prices" },
      { href: "/brochure-design-kolkata", label: "Brochure and catalogue design" },
      { href: "/youtube-thumbnail-design-price", label: "YouTube thumbnails" },
    ],
    ctaTitle: "Get your banner designed",
    ctaText: "Send the text, size and a photo if you have one. We'll confirm the price before we start.",
  },

  // ───────────── Coaching and admission banners ─────────────
  {
    slug: "coaching-admission-banner-design",
    updated: day,
    name: "Coaching and admission banners",
    eyebrow: "Coaching, tuition and school banners",
    metaTitle: "Coaching & Admission Banner Design from ₹199",
    metaDescription:
      "Coaching, tuition and admission banner design in Bengali, Hindi or English from ₹199. See real admission posters, what to write, and mistakes to avoid.",
    h1: "Coaching, Tuition and Admission Banner Design",
    lead:
      `An admission banner has three seconds to tell a parent the class, the subject and the phone number. SO Digital designs them for tutors, coaching centres and schools from ${inr(post)}, in Bengali, Hindi or English. The posters below were made for Sougata Sir's Edutorial, a coaching centre in Kolkata.`,
    priceTag: { ...startingPrices["graphic-design"], unit: "per design" },
    service: { name: "Coaching and admission banner design", price: post, area: "india" },
    noAudit: true,
    sections: [
      {
        id: "designs",
        h2: "Admission posters we've designed",
        paras: ["Tap a design to see it larger."],
        gallery: designs("educate-your-child-admissions", "speak-with-confidence-admissions", "doubt-to-confidence", "cross-the-bridge", "board-exams-milestones", "independence-day"),
        links: [{ href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial case study" }],
      },
      {
        id: "write",
        h2: "What to write on a coaching banner",
        table: {
          columns: ["Line", "Good example", "Why"],
          rows: [
            ["Top line", "English tuition, Class 5 to 12", "Parents look for their child's class first"],
            ["Boards", "ICSE, CBSE, Madhyamik", "The wrong board means the wrong tutor"],
            ["One reason", "Small batches, weekly tests", "Pick one or two, not ten"],
            ["Proof", "A real result, with the year", "With the student's permission"],
            ["Place", "Near a known landmark", "“Beside the post office” beats a full address"],
            ["Action", "Call or WhatsApp, one number", "Two numbers split the calls"],
          ],
        },
      },
      {
        id: "bengali",
        h2: "ভর্তি চলছে: Bengali tuition banners",
        paras: [
          "“ভর্তি চলছে” is on every lamp post in the city, so it can't be your headline any more. Lead with the class and subject, and put it in the corner instead. Bengali letters also need more space than English ones: joined letters turn into blots when they're small, especially on flex.",
        ],
      },
      {
        id: "season",
        h2: "Which banner, and when",
        table: {
          columns: ["When", "Banner"],
          rows: [
            ["Before the new session", "Admission open, with the class and subjects"],
            ["After board results", "Results and thank-you, with permission"],
            ["Two to three months before exams", "Mock test series and crash course"],
            ["Saraswati Puja and Teachers' Day", "A greeting that carries your number quietly"],
          ],
        },
      },
      {
        id: "mistakes",
        h2: "Mistakes that cost you admissions",
        list: [
          "“100% success guaranteed”. Parents don't believe it, and you can't promise it",
          "Fifteen subjects in small print",
          "A foreign stock photo of students, in a banner for Birati",
          "A phone number with one wrong digit. Call it from the proof before printing",
          "The same design on the flex and on Instagram. Each needs its own shape",
        ],
      },
    ],
    faqs: [
      { q: "How much does a coaching banner design cost?", a: `SO Digital's designs start at ${inr(post)} for a social media or WhatsApp banner. Flex and hoarding artwork is quoted by size, and printing is paid to your printer.` },
      { q: "Can you make a tuition banner in Bengali?", a: "Yes. Send the text in Bengali or English, and we'll set it so it reads clearly from a distance." },
      { q: "Can you make a full set for admission season?", a: "Yes: a flex, a WhatsApp image, Instagram posts and a leaflet that match. A set costs less for each design than ordering one by one." },
      { q: "Can you also bring students with ads?", a: "Yes. For Sougata Sir's Edutorial, our ads, SEO and content tripled student enquiries. Results differ by course and area, and nobody can promise admissions." },
    ],
    moreLinks: [
      { href: "/banner-design-kolkata", label: "Banner design in Kolkata" },
      { href: "/coaching-institute-website", label: "Coaching institute website" },
      { href: "/industries/coaching-institutes", label: "Marketing for coaching centres" },
      { href: "/industries/teachers-tutors", label: "For tutors" },
    ],
    ctaTitle: "Get your admission banner",
    ctaText: "Send the class, subjects, place and phone number. We'll confirm the price before we start.",
  },

  // ───────────── Packaging ─────────────
  {
    slug: "packaging-design-kolkata",
    updated: day,
    name: "Packaging design in Kolkata",
    eyebrow: "Product packaging",
    metaTitle: "Packaging Design Company in Kolkata from ₹2,999",
    metaDescription:
      "Packaging design company in Kolkata: labels from ₹2,999, pouches and boxes from ₹4,999, full product branding from ₹9,999. See a complete pack we designed.",
    h1: "Packaging Design Company in Kolkata for Pouches, Boxes and Labels",
    lead:
      "SO Digital designs product packaging in Kolkata: pouches, boxes, labels and wrappers, with the logo and print files included if you need them. Below is a complete pack we designed for Stay Safe, a sanitary pad brand. Labels start at ₹2,999, and pouches and boxes at ₹4,999.",
    priceTag: designPrices.label,
    image: "/images/work/stay-safe-hero.webp",
    imageAlt: "Stay Safe sanitary pad packaging designed by SO Digital",
    service: { name: "Product packaging design", price: designPrices.label.price, area: "india" },
    noAudit: true,
    sections: [
      {
        id: "stay-safe",
        h2: "A full pack we designed: Stay Safe",
        paras: ["Tap any image to see it larger. The heart made by the woman's hair and ribbon holds the name, and the size and count stay together in one badge."],
        gallery: designs("packs-on-shelf", "pack-front", "logo-versions", "pad-wrapper", "pack-back", "blossom-patterns", "flat-wrapper-artwork"),
        links: [{ href: "/works/stay-safe", label: "Read the Stay Safe case study" }],
      },
      {
        id: "price",
        h2: "Product packaging design price in India",
        table: {
          columns: ["Design", "Starts at", "What you get"],
          rows: [
            ["Label or sticker", inr(designPrices.label.price), "One label, two rounds of changes, print-ready file"],
            ["Pouch or box", inr(designPrices.pack.price), "One pack, front and back, print-ready file, one mockup"],
            ["Full product branding", inr(designPrices.branding.price), "Logo, colours, pattern, one complete pack and mockups"],
            ["Another flavour or size", "Quoted, and costs less", "The first design adapted, not started again"],
          ],
        },
        paras: ["These are design prices. Printing, plates or cylinders are paid to your printer, so ask them for that price too before you choose five colours."],
      },
      {
        id: "price-factors",
        h2: "What makes a pack cost more or less",
        table: {
          columns: ["Question", "Costs less", "Costs more"],
          rows: [
            ["How many products?", "One pack", "Many flavours or sizes, though each extra one costs less than the first"],
            ["What shape?", "A label or simple pouch", "A box with six sides, or an outer and inner pack"],
            ["Do you have a logo?", "Yes, as a vector file", "No, so we design that first"],
            ["Illustration or photos?", "Your own good photos", "Original drawing or a product shoot"],
            ["Do you want 3D pictures?", "Flat design only", "Realistic mockups for your website and dealers"],
          ],
        },
      },
      {
        id: "labels",
        h2: "Product label, sticker and listing image design",
        paras: ["Not every product needs a new box. A good label on a plain jar, or better pictures on Amazon, can be the cheaper first step."],
        table: {
          columns: ["Design", "Good for", "Send us"],
          rows: [
            ["Label or sticker", "Pickles, honey, oils, candles, cosmetics", "The jar's height and the distance around it"],
            ["Pouch front and back", "Masala, tea, snacks, dry fruits", "The pouch maker's size sheet"],
            ["Marketplace listing images", "Amazon, Flipkart and Meesho sellers", "Product photos and five selling points"],
            ["Product poster or shelf card", "Dealers, counters and expos", "One photo and one message"],
          ],
        },
        links: [
          { href: "/services/product-photography", label: "Product photography" },
          { href: "/banner-design-kolkata", label: "Product banners from ₹199" },
        ],
      },
      {
        id: "shelf",
        h2: "What a pack must do in three seconds",
        list: [
          "Say what it is. A beautiful pack nobody understands stays on the shelf",
          "Be found again. One strong colour, used on every size and flavour",
          "Show the number people compare: weight, count or size",
          "Work small, because most people will first see it as a tiny picture on a phone",
          "Leave honest space for the details the law asks for",
        ],
      },
      {
        id: "details",
        h2: "Keep these ready before we design",
        table: {
          columns: ["From you", "Notes"],
          rows: [
            ["The printer's cutter guide", "Also called a dieline. Ask your pouch or box maker"],
            ["Product name, weight, price and ingredients", "Exact spelling, in each language"],
            ["Company name, address and customer care contact", "Goes on the back"],
            ["Licence numbers", "Such as FSSAI for food. Ask your consultant what your product needs"],
            ["Barcode number", "The real one, before printing"],
          ],
        },
        paras: ["We place these details where they belong. We're designers, not lawyers, so please have your consultant check the final label before you print."],
      },
      {
        id: "files",
        h2: "What you get at the end",
        list: [
          "Print files in CMYK with bleed and cutting lines",
          "Editable artwork, so the next flavour doesn't start from zero",
          "Colours, fonts and patterns used on the pack",
          "Mockup pictures for your website, dealers and marketplaces",
        ],
      },
    ],
    faqs: [
      { q: "How much does packaging design cost in Kolkata?", a: "At SO Digital, a label design starts at ₹2,999, a pouch or box at ₹4,999, and full product branding with a logo at ₹9,999. The final price depends on the shape, the number of products and any illustration, and you get it in writing within 24 hours." },
      { q: "What is the product label design price in India?", a: "At SO Digital, a product label or sticker design starts at ₹2,999 for one label, with two rounds of changes and a print-ready file. Extra flavours cost less than the first. Printing is separate." },
      { q: "Do you print the packets too?", a: "No. We design and give print-ready files. Your pouch, box or label maker prints them, and we can answer their questions about the file." },
      { q: "Can you design packaging for food, masala or tea?", a: "Yes. We'll need your ingredients, weight and licence details for the back of the pack." },
      { q: "Can you design only a label for a jar or bottle?", a: "Yes. Send the jar's height and the distance around it, or its photo with a ruler beside it." },
      { q: "Why does the printed colour look duller than on my phone?", a: "Screens make colour with light, and printers use ink. Bright pinks, greens and blues change most. Always ask your printer for a proof before the full run." },
    ],
    moreLinks: [
      { href: "/logo-design-price-kolkata", label: "Logo design price" },
      { href: "/services/logo-brand-identity", label: "Branding company in Kolkata" },
      { href: "/services/product-photography", label: "Product photography" },
      { href: "/banner-design-kolkata", label: "Banner design" },
    ],
    ctaTitle: "Get your product packed right",
    ctaText: "Send a photo of the product, its size and your logo if you have one. We'll reply with a quote within 24 hours.",
  },

  // ───────────── Logo price ─────────────
  {
    slug: "logo-design-price-kolkata",
    updated: day,
    name: "Logo design price",
    eyebrow: "Logo design",
    metaTitle: "Logo Design Price in Kolkata: From ₹1,999",
    metaDescription:
      "Logo design price in Kolkata from ₹1,999: two ideas, two rounds of changes and vector files. Full product branding from ₹9,999. See real logos we designed.",
    h1: "Logo Design Price in Kolkata, and What You Should Get for It",
    lead:
      "Logo prices vary so much because the word covers two different things: a ready-made icon with your name typed below it, and a mark drawn for your business. SO Digital does the second, from ₹1,999, with two ideas, two rounds of changes and all the files you need.",
    priceTag: startingPrices["logo-brand-identity"],
    service: { name: "Logo design", price: startingPrices["logo-brand-identity"].price, area: "india" },
    noAudit: true,
    sections: [
      {
        id: "compare",
        h2: "What you get at each level",
        table: {
          columns: ["", "Free logo maker", "Logo designed for you", "Full product branding"],
          rows: [
            ["Starts at", "Free", inr(startingPrices["logo-brand-identity"].price), inr(designPrices.branding.price)],
            ["Is it yours alone?", "Often not: others can pick the same icon", "Yes, drawn for you", "Yes"],
            ["What you get", "An image", "Vector files, colour and one-colour versions", "Logo, colours, fonts, patterns, pack or stationery"],
            ["Good for", "Testing an idea this week", "A shop, clinic, brand or company", "A product that will sit on a shelf"],
            ["Trademark", "Risky, because the icon is shared", "A better starting point", "A better starting point"],
          ],
        },
      },
      {
        id: "work",
        h2: "Logos and brands we've designed",
        paras: ["For Stay Safe, the logo came in nine versions, because it had to work on a white pack, a navy base and a small pink wrapper."],
        gallery: designs("logo-versions", "woman-illustration", "colours-and-type", "pad-wrapper"),
        cases: ["stay-safe", "waggish-travels", "kc-ghosh-associates"],
      },
      {
        id: "price",
        h2: "What changes the price of a logo",
        list: [
          "How many different ideas you want to see",
          "Letters only, or an original drawing",
          "Bengali, Hindi and English versions",
          "Extras such as a visiting card, shop board or packaging",
          "How many people have to approve it. Five partners take longer than one owner",
        ],
      },
      {
        id: "files",
        h2: "Files you must receive",
        table: {
          columns: ["File", "Used for"],
          rows: [
            ["SVG, AI or PDF (vector)", "Shop boards, hoardings, printing at any size"],
            ["PNG with no background", "Website, videos, documents"],
            ["White version", "Dark backgrounds and photos"],
            ["One-colour version", "Stamps, bills, embroidery"],
          ],
        },
        paras: ["If someone gives you only a JPG, you don't have a finished logo yet. The first sign-board painter will ask you for the vector file."],
      },
      {
        id: "copied",
        h2: "How to check that a logo isn't copied",
        steps: [
          { title: "Search the picture", text: "Upload the logo to Google Lens and see what comes back." },
          { title: "Ask for the sketch", text: "A designer who drew it can show the rough versions." },
          { title: "Check trademarks", text: "Search the name on India's official trademark website, or ask a trademark lawyer." },
        ],
      },
    ],
    faqs: [
      { q: "What is the logo design price in Kolkata?", a: "SO Digital's logo design starts at ₹1,999. That includes two ideas, two rounds of changes, and vector and PNG files in colour and one colour. Full product branding, with a complete pack, starts at ₹9,999." },
      { q: "Is there a logo designer near me?", a: "SO Digital's office is in Krishnapur, Kolkata, and most logo work happens over WhatsApp and calls. You see each version on your phone, wherever you are." },
      { q: "Can you make a Bengali logo?", a: "Yes. We can draw a Bengali version that matches the English one, which looks better than typing the name in a standard font." },
      { q: "Will you register my trademark?", a: "No, that's a lawyer's job. We give you the clean artwork they'll ask for." },
      { q: "Can you redraw my old logo?", a: "Yes. If you only have a photo or a blurred JPG, we can redraw it as a proper vector file." },
    ],
    moreLinks: [
      { href: "/services/logo-brand-identity", label: "Logo and branding company" },
      { href: "/packaging-design-kolkata", label: "Packaging design" },
      { href: "/brochure-design-kolkata", label: "Brochure and visiting card design" },
      { href: "/blog/logo-is-not-your-brand", label: "Why your logo isn't your brand" },
    ],
    ctaTitle: "Get a logo quote",
    ctaText: "Tell us your business name, what you sell and two logos you like. We'll reply with a quote within 24 hours.",
  },
];
