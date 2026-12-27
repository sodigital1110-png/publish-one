// Starting prices published on the site. Set by the SO Digital team (15 Nov 2026).
// One source of truth: service pages, /pricing, the homepage offer strip, schema and llms.txt all read from here.
// Add a service here only once the team has confirmed its starting price.

export const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

export const startingPrices = {
  "graphic-design": {
    price: 199,
    unit: "per banner",
    label: "Banner & poster design",
    note: "Starts at ₹199 for a single social media banner or post design. The final price depends on the size, the number of designs and how much copy, illustration or photo editing is involved. Bulk packs for monthly social posts cost less per design.",
  },
  // Logo, label, pack and branding prices agreed by the owner on 28 Dec 2026, with what each one includes.
  "logo-brand-identity": {
    price: 1999,
    unit: "per logo",
    label: "Logo design",
    note: "Logo design starts at ₹1,999 with two ideas, two rounds of changes, vector and PNG files, and colour and one-colour versions. Full product branding starts at ₹9,999 and adds colours, a pattern, one complete pack and mockups. Extra ideas, languages and stationery are quoted before we start.",
  },
  "video-editing": {
    price: 299,
    unit: "per video",
    label: "Video & reel editing",
    note: "Starts at ₹299 for a short reel or short-form video edit. Longer videos, YouTube edits, motion graphics, colour grading and subtitles in Bengali, Hindi or English are quoted on the length and effects you need.",
  },
  "seo-geo-aeo": {
    price: 1999,
    unit: "per month",
    label: "SEO services",
    note: "Starts at ₹1,999 a month for a starter local SEO plan. Plans grow with the number of pages, keywords and locations you want to rank for, and every plan starts with a free SEO audit report of your website.",
  },
  "seo-services-india": {
    price: 1999,
    unit: "per month",
    label: "Affordable SEO plans",
    note: "Starts at ₹1,999 a month for a starter SEO plan for a small business website anywhere in India. Plans grow with the number of pages, keywords and locations you want to rank for, and every plan starts with a free SEO audit report.",
  },
  "web-development": {
    price: 4999,
    unit: "one-time",
    label: "Website development",
    note: "Starts at ₹4,999 for a starter business website. Extra pages, e-commerce, booking, custom features, domain and hosting are quoted separately, so you only pay for what your business needs.",
  },
  "website-development-india": {
    price: 4999,
    unit: "one-time",
    label: "Affordable websites, India",
    note: "Starts at ₹4,999 for a starter business website delivered remotely anywhere in India. Extra pages, e-commerce, booking, custom features, domain and hosting are quoted separately.",
  },
  "ecommerce-website-development": {
    price: 4999,
    unit: "starting, one-time",
    label: "E-commerce websites",
    note: "Our websites start at ₹4,999. An online store costs more than a starter site because of the product catalogue, payment gateway, shipping and order setup, so we quote it on the number of products and features you need.",
  },
  // Set 29 Nov 2026 at the owner's request: just under ₹10,000 a day, between Kolkata's freelance listings
  // (₹4,000–8,000 a day) and studio packages (₹23,000–70,000). Pre-wedding shoots are still quoted on request.
  "wedding-videography": {
    price: 9999,
    unit: "per day",
    label: "Wedding videography",
    note: "Starts at ₹9,999 for one day of wedding videography in Kolkata or Howrah. The final price depends on the number of days and events (gaye holud, the wedding, the reception), the hours of coverage, the crew, drone shots, the length of the films and the delivery time. Pre-wedding shoots and editing of footage shot by someone else are quoted separately within 24 hours.",
  },
  "travel-website-design": {
    price: 4999,
    unit: "starting, one-time",
    label: "Travel websites",
    note: "Our websites start at ₹4,999. A travel agency site with tour package pages, itineraries and enquiry forms is quoted on the number of packages, destinations and features such as online payment.",
  },
};

// Photoshoots: set by the owner on 28 Dec 2026. Covers haldi, annaprashan, pre-wedding and couple photos, portfolios and
// portraits. Full wedding-day photography is still quoted on events and hours.
export const photoshoot = { price: 4999, unit: "per photoshoot", label: "Photoshoots" };

// Product design prices (owner, 28 Dec 2026). Design only: printing is paid to the printer.
export const designPrices = {
  label: { price: 2999, unit: "per label design", label: "Label or sticker design" },
  pack: { price: 4999, unit: "per pouch or box design", label: "Pouch or box design" },
  branding: { price: 9999, unit: "per product", label: "Full product branding" },
};

export const priceFor = (slug) => startingPrices[slug];

// Shown on the homepage, /pricing and llms.txt (the four headline prices).
export const headlinePrices = [
  { slug: "graphic-design", label: "Banner design", ...startingPrices["graphic-design"] },
  { slug: "video-editing", label: "Video editing", ...startingPrices["video-editing"] },
  { slug: "seo-geo-aeo", label: "SEO services", ...startingPrices["seo-geo-aeo"] },
  { slug: "web-development", label: "Website", ...startingPrices["web-development"] },
];

export const freeAudit = {
  title: "Free SEO audit report for everyone who contacts us",
  short: "Free SEO audit report with every enquiry",
  text: "Send us your website address with any enquiry and we'll send you a free SEO audit report: what's stopping your site from ranking on Google in Kolkata, how it shows up in AI answers like ChatGPT, page speed, mobile issues and a prioritised fix list. No charge and no obligation.",
};
