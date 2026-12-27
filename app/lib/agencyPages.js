import { site } from "./site";
import { gapPages } from "./gapPages";
import { gapPages2 } from "./gapPages2";
import { gapPages3 } from "./gapPages3";
import { gapPages4 } from "./gapPages4";
import { gapPages5 } from "./gapPages5";

// Landing pages for the ways people qualify "digital marketing agency in Kolkata" (keyword research, 29 Nov 2026).
// Google India autocomplete confirms each phrase is searched: "affordable digital marketing company in kolkata" (Google
// also suggests it for "budget friendly", "cheap" and "low cost"), "trusted digital marketing agency in kolkata",
// "data driven digital marketing agency in kolkata" / "data driven roi focus digital marketing company in kolkata" and
// "b2b digital marketing agency in kolkata". Their results are mostly directory listings, with almost no agency page
// built for the exact phrase. "Genuine", "honest", "sales focused" and "result oriented" showed no autocomplete demand
// of their own, so they are used in the copy of the closest page rather than given pages.
// Rules: only the four published prices, only clients and results from app/lib/caseStudies.js, nothing SO Digital
// doesn't offer, no guarantees. Rendered by app/components/AgencyLanding.jsx.
// 20 Dec 2026: Search Console (3 months) had the affordable page at position 19 for "affordable digital marketing
// company in kolkata", 30 for "… services in kolkata" and 5 for "cheap digital marketing". The "services" section
// and the FAQs below answer those searches; the review links point to /reviews and the 40+ Google reviews.

const office = `${site.address.streetLines[1].split(", ").pop()}, ${site.address.locality} ${site.address.postalCode}`;

const corePages = [
  {
    slug: "affordable-digital-marketing-company-kolkata",
    updated: "2026-12-25",
    name: "Affordable digital marketing",
    metaTitle: "Affordable Digital Marketing Company in Kolkata",
    metaDescription:
      "Affordable digital marketing services in Kolkata with published prices: banners from ₹199, Reels from ₹299, SEO from ₹1,999 a month and websites from ₹4,999.",
    h1: "Affordable Digital Marketing Company in Kolkata, with Prices You Can See",
    lead:
      "Looking for a budget-friendly digital marketing agency in Kolkata? Many agencies only give a price after a call. SO Digital publishes its starting prices, so you can see what fits your budget before you get in touch: banner designs from ₹199, Reels editing from ₹299, SEO from ₹1,999 a month and business websites from ₹4,999.",
    showPrices: true,
    sections: [
      {
        id: "affordable-vs-cheap",
        h2: "Affordable, not cheap: what the difference means for you",
        paras: [
          "A cheap agency wins on price and quietly cuts the work you can't see. An affordable agency keeps the price low by doing only the work that moves your results, and shows you that work. Before you hire any low-cost digital marketing company in Kolkata, ask these questions:",
        ],
        list: [
          "Are the prices written down, with what each one includes?",
          "Will you get access to your own Google Search Console and analytics?",
          "Does the monthly report show enquiries and sales, not just likes and clicks?",
          "Can you start with one service instead of a big monthly retainer?",
          "Can they show real client results that you can look up?",
        ],
      },
      {
        id: "services",
        h2: "Affordable digital marketing services in Kolkata, and what each one costs",
        paras: [
          "You don't need a full package to start. Pick the one service your business needs most this month. Each link below shows the price and exactly what it includes.",
        ],
        angles: [
          { heading: "SEO from ₹1,999 a month", text: "A starter local SEO plan, so customers in your area find you on Google and in AI answers. It starts with a free audit of your website.", href: "/seo-charges-per-month", label: "SEO charges explained" },
          { heading: "Websites from ₹4,999", text: "A one-time price for a starter business website with call and WhatsApp buttons. Domain and hosting are separate yearly costs.", href: "/website-under-5000", label: "What ₹4,999 gets you" },
          { heading: "Social media page handling", text: "Post designs from ₹199 and reel edits from ₹299, so you can work out most of your monthly cost before you call us.", href: "/social-media-handling-charges", label: "Page handling charges" },
          { heading: "Reels editing from ₹299", text: "Short videos edited for Instagram, Facebook and YouTube Shorts, with Bengali, Hindi or English captions.", href: "/reel-editing-price", label: "Reel editing prices" },
          { heading: "Banner and poster design from ₹199", text: "Social media posts, offer banners and posters. Monthly packs cost less per design.", href: "/poster-banner-design-price", label: "Design price list" },
          { heading: "Facebook and Instagram ads", text: "You set the daily budget and pay Meta directly. We show you what to boost, for whom, and when not to boost at all.", href: "/facebook-instagram-boosting-price", label: "Boosting price guide" },
        ],
      },
      {
        id: "how-we-keep-it-affordable",
        h2: "How we keep digital marketing affordable for small businesses",
        list: [
          "Start small: one banner, one Reel edit or a starter SEO plan, then add services as the results come in",
          "Every enquiry gets a free SEO audit report, so you know what needs fixing before you spend anything",
          "Anything without a published price gets an itemised quote within 24 hours, so you pay only for what you need",
          "One team for design, video, ads, SEO and websites, so you aren't paying several agencies to coordinate",
          "Ads are tracked from click to enquiry, and we cut what doesn't bring customers",
        ],
      },
      {
        id: "value",
        h2: "What clients got for their budget",
        paras: [
          "Affordable doesn't mean small results. A few of the outcomes our clients have reported:",
        ],
        results: [
          { slug: "sougato-edutorial", value: "4.8x", label: "Return on Meta Ads spend for Sougata Sir's Edutorial" },
          { slug: "biswas-retail-group", value: "−40%", label: "Cost per lead on Google Ads for Biswas Retail Group" },
          { slug: "waggish-travels", value: "+65%", label: "Tour enquiries in the first month for Waggish Travels" },
        ],
        cases: ["sougato-edutorial", "biswas-retail-group", "waggish-travels"],
        links: [
          { href: "/digital-marketing-charges", label: "Sample monthly packages and charges" },
          { href: "/reviews", label: "Read what our clients say" },
          { href: site.google.profile, label: "Read our 40+ Google reviews ↗" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which is the most affordable digital marketing company in Kolkata?",
        a: "Prices vary a lot between agencies and most only quote after a call, so compare what is included rather than the headline number alone. SO Digital publishes its starting prices: banner designs from ₹199, Reels editing from ₹299, SEO from ₹1,999 a month and business websites from ₹4,999, and every enquiry gets a free SEO audit report.",
      },
      {
        q: "How much does digital marketing cost a small business in Kolkata?",
        a: "It depends on which services you need. With SO Digital, SEO starts at ₹1,999 a month, banner designs at ₹199 and Reels editing at ₹299. Social media management, ads management, shoots and apps are quoted on scope, and we send an itemised quote within 24 hours.",
      },
      {
        q: "Can I start with just one service?",
        a: "Yes. Many small businesses start with one thing, such as a starter SEO plan, a set of banners or Reels editing, and add services once they see results.",
      },
      {
        q: "Is a budget-friendly agency good enough for my business?",
        a: "If it does the work that matters and shows you that work, yes. Check for written prices, access to your own data, monthly reports on enquiries and real client results, whichever agency you choose.",
      },
      {
        q: "Is a cheap digital marketing service worth it?",
        a: "Only if you can see what you're paying for. A very low monthly price often means posts nobody plans, ads nobody tracks and no report. Ask for the price in writing, what's included each month and how results will be measured. At SO Digital every price is written down, and you can start with one service.",
      },
      {
        q: "Where can I read reviews of SO Digital?",
        a: "On Google, where we have 40+ reviews from clients, and on our reviews page, which shows what clients such as Waggish Travels and Sougata Sir's Edutorial say, with the result behind each one.",
      },
    ],
    related: ["trusted-digital-marketing-agency-kolkata", "data-driven-digital-marketing-agency-kolkata", "b2b-digital-marketing-agency-kolkata"],
  },

  {
    slug: "trusted-digital-marketing-agency-kolkata",
    name: "Trusted digital marketing",
    metaTitle: "Trusted Digital Marketing Agency in Kolkata",
    metaDescription:
      "How to check that a digital marketing agency in Kolkata is genuine, and the proof SO Digital gives you: named clients, real results and published prices.",
    h1: "A Trusted Digital Marketing Agency in Kolkata: Proof You Can Check",
    lead:
      "Any agency can call itself the most trusted digital marketing company in Kolkata. Trust should be something you can check for yourself. This page lists what a genuine agency should be able to show you, and the proof SO Digital gives for each.",
    sections: [
      {
        id: "how-to-check",
        h2: "How to tell if a digital marketing agency is genuine",
        list: [
          "A real office address and a phone number that a person answers",
          "Named clients and case studies with numbers, not just a wall of logos",
          "Client reviews you can read on Google, not only on the agency's own website",
          "Prices or itemised quotes in writing before you commit",
          "Access to your own accounts and data, and monthly reports in plain language",
          "No promises of guaranteed first-page rankings or overnight sales",
        ],
        links: [{ href: "/blog/how-to-choose-digital-marketing-agency-kolkata", label: "Read: how to choose a digital marketing agency in Kolkata" }],
      },
      {
        id: "our-proof",
        h2: "The proof SO Digital gives you",
        table: {
          columns: ["What to check", "At SO Digital"],
          rows: [
            ["Office", `${office}, ${site.address.region}`],
            ["Phone and WhatsApp", `${site.phoneDisplay}; we reply to every enquiry within 24 hours`],
            ["Named clients", "Fortune (AWL Agri Business), SC Solar, Carbonex, Blue Gen, Sougata Sir's Edutorial, Biswas Retail Group, Waggish Travels and more, each with a case study"],
            ["Results with numbers", "4.8x return on Meta Ads spend, 40% lower cost per lead on Google Ads, 65% more tour enquiries in a month, and a new website averaging position 5.1 on Google within weeks"],
            ["Prices", "Published starting prices, and itemised quotes within 24 hours for everything else"],
            ["Your data", "Access to your own Google Search Console and analytics, and a report every month"],
            ["Promises", "We don't guarantee number-one rankings. Nobody honestly can."],
          ],
        },
      },
      {
        id: "client-words",
        h2: "What our clients say",
        quotes: [
          ["sougato-edutorial", 0],
          ["biswas-retail-group", 0],
          ["kc-ghosh-associates", 0],
          ["waggish-travels", 1],
        ],
      },
      {
        id: "work",
        h2: "Case studies you can read",
        cases: ["fortune-awl", "sc-solar", "carbonex", "kc-ghosh-associates"],
      },
    ],
    faqs: [
      {
        q: "How do I know a digital marketing agency in Kolkata is trustworthy?",
        a: "Ask for an office address, named clients with case studies, reviews on Google, written prices, access to your own data and monthly reports. Be wary of anyone who guarantees first-page rankings or overnight sales.",
      },
      {
        q: "Can I talk to you before paying anything?",
        a: `Yes. Call or WhatsApp ${site.phoneDisplay}, or send an enquiry through the contact page. We reply within 24 hours, and every enquiry gets a free SEO audit report with no obligation.`,
      },
      {
        q: "Who owns my website and my data?",
        a: "The website we build is yours, and you get access to your own Google Search Console and analytics, so you can always see your own numbers.",
      },
      {
        q: "Do you guarantee results?",
        a: "No honest agency can guarantee rankings or sales. We agree the targets with you at the start, then report every month on what we did and what moved, so you can judge the work yourself.",
      },
    ],
    related: ["affordable-digital-marketing-company-kolkata", "data-driven-digital-marketing-agency-kolkata", "b2b-digital-marketing-agency-kolkata"],
  },

  {
    slug: "data-driven-digital-marketing-agency-kolkata",
    name: "Data-driven digital marketing",
    metaTitle: "Data-Driven Digital Marketing Agency in Kolkata",
    metaDescription:
      "ROI-focused, sales-led digital marketing in Kolkata: conversion tracking, cost per lead and ROAS. Results include 4.8x ROAS and 40% lower cost per lead.",
    h1: "Data-Driven, ROI-Focused Digital Marketing Agency in Kolkata",
    lead:
      "Likes and impressions don't pay salaries. SO Digital runs sales-focused digital marketing: we track each campaign from the ad to the enquiry or sale, report on cost per lead and return on ad spend, and move your budget to what's working.",
    sections: [
      {
        id: "results",
        h2: "Results measured in leads and sales",
        results: [
          { slug: "sougato-edutorial", value: "4.8x", label: "Consistent return on Meta Ads spend, Sougata Sir's Edutorial" },
          { slug: "biswas-retail-group", value: "−40%", label: "Cost per lead, with lead volume doubled, Biswas Retail Group" },
          { slug: "sui-dhaga", value: "~12X", label: "Growth since May, in the founder's words, Sui Dhaga" },
          { slug: "waggish-travels", value: "+65%", label: "Tour package enquiries in the first month, Waggish Travels" },
        ],
      },
      {
        id: "what-we-measure",
        h2: "What we measure, and why it matters",
        table: {
          columns: ["Metric", "What it tells you"],
          rows: [
            ["Cost per lead", "What you pay for each enquiry. This is the number we work to bring down."],
            ["Return on ad spend (ROAS)", "How much revenue each rupee of ad spend brings back."],
            ["Conversion rate", "How many visitors become enquiries or buyers."],
            ["Lead volume", "How many enquiries come in each week or month."],
            ["Lead source", "Which ads, keywords and pages bring enquiries, so the budget follows what works."],
          ],
        },
      },
      {
        id: "how-we-work",
        h2: "How a data-driven campaign works with us",
        steps: [
          { title: "Tracking first", text: "We set up Google Analytics 4, Google Ads conversion tracking and the Meta pixel before spending a rupee, so every enquiry can be traced to the ad that brought it." },
          { title: "Agree the target", text: "Cost per lead, return on ad spend or the number of enquiries a month: we agree what success means for your business." },
          { title: "Test creatives", text: "Our own team makes the ad designs, Reels and videos, so we can test several versions quickly." },
          { title: "Cut what doesn't convert", text: "We review campaigns every week and move budget away from ads, keywords and audiences that don't bring customers." },
          { title: "Report on leads and sales", text: "You get reports on enquiries, cost per lead and sales, not just clicks and likes." },
        ],
      },
      {
        id: "sales-focused",
        h2: "Sales-focused and result-oriented, not vanity metrics",
        paras: [
          "Many campaigns are judged on reach, followers and clicks because those numbers are easy to grow. A result-oriented agency judges them on enquiries and sales. That is why we set up tracking before launch and report on cost per lead, and why our case studies quote leads, enquiries and return on ad spend rather than impressions.",
          "Performance marketing is the work that drives those numbers: Meta Ads, Google Ads, lead generation campaigns and SEO, supported by the creatives and landing pages that convert the traffic they bring.",
        ],
        links: [
          { href: "/services/meta-ads", label: "Meta Ads" },
          { href: "/services/google-ads", label: "Google Ads" },
          { href: "/services/lead-generation", label: "Lead generation" },
          { href: "/services/seo-geo-aeo", label: "SEO, GEO and AEO" },
        ],
      },
      {
        id: "work",
        h2: "Case studies with the numbers",
        cases: ["sougato-edutorial", "biswas-retail-group", "sui-dhaga", "sc-solar"],
      },
    ],
    faqs: [
      {
        q: "What does a data-driven digital marketing agency do differently?",
        a: "It decides with numbers instead of opinions: tracking is set up before launch, every campaign has a target such as cost per lead or return on ad spend, and budget moves each week toward the ads, keywords and audiences that bring customers.",
      },
      {
        q: "What is a good cost per lead or ROAS?",
        a: "It depends on your industry, your prices and your margins. A higher-priced product can afford a higher cost per lead. We work out a target from your numbers at the start and report against it every month.",
      },
      {
        q: "How soon will I see leads?",
        a: "Ads can start bringing enquiries soon after launch once tracking is in place, and we then work to lower the cost per lead week by week. SEO builds more slowly: meaningful ranking gains usually take three to six months.",
      },
      {
        q: "Which services count as performance marketing?",
        a: "Meta Ads, Google Ads, lead generation campaigns and SEO, measured on enquiries and sales. Design, video and landing pages support them by turning more of that traffic into customers.",
      },
    ],
    related: ["affordable-digital-marketing-company-kolkata", "trusted-digital-marketing-agency-kolkata", "b2b-digital-marketing-agency-kolkata"],
  },

  {
    slug: "b2b-digital-marketing-agency-kolkata",
    name: "B2B digital marketing",
    metaTitle: "B2B Digital Marketing Agency in Kolkata",
    metaDescription:
      "B2B digital marketing in Kolkata for manufacturers, FMCG brands and consultancies: factory shoots, expo films, lead-generation ads, websites and branding.",
    h1: "B2B Digital Marketing Agency in Kolkata",
    lead:
      "Selling to other businesses is different: fewer, bigger deals, longer decisions and buyers who check you out online before they ever call. SO Digital helps Kolkata manufacturers, FMCG brands and professional firms look credible and win enquiries, with B2B work for SC Solar, Fortune (AWL Agri Business) and K.C. Ghosh & Associates.",
    sections: [
      {
        id: "b2b-different",
        h2: "What makes B2B marketing different",
        list: [
          "Longer decisions: buyers compare suppliers over weeks or months, so they need to keep seeing you",
          "Several people decide, from the owner to purchase and technical teams, and each wants different proof",
          "Buyers research online first, so your website, Google listing and videos do the early selling",
          "Trade shows and expos still matter, and the films from them keep working long after the event",
          "Credibility wins: real footage of your factory, team and process builds more trust than stock images",
        ],
      },
      {
        id: "b2b-services",
        h2: "Our B2B marketing services",
        angles: [
          { heading: "Factory and on-location shoots", text: "Brand films and product reels shot at your factory or site, like our on-location shoot for SC Solar, a solar equipment manufacturer.", href: "/services/videography-reels-shoots", label: "Corporate video and reels shoots" },
          { heading: "Expo and brand activation films", text: "Trade-show and activation videos edited for social media and sales teams, like our IndusFood 2026 and BIB Expo films for Fortune.", href: "/services/video-editing", label: "Video editing" },
          { heading: "Lead generation campaigns", text: "Meta Ads and Google Ads aimed at business buyers, tracked to the enquiry, like the Meta Ads lead generation we handled for SC Solar.", href: "/services/lead-generation", label: "Lead generation" },
          { heading: "Websites and branding for firms", text: "A brand identity and a website that earn a buyer's trust, like the end-to-end branding and website for K.C. Ghosh & Associates.", href: "/services/web-development", label: "Website design and development" },
          { heading: "SEO and Google Business Profile", text: "So buyers who search for your product or service in Kolkata, or across India, find you before a competitor.", href: "/services/seo-geo-aeo", label: "SEO, GEO and AEO" },
        ],
      },
      {
        id: "b2b-work",
        h2: "B2B work for Kolkata brands",
        cases: ["sc-solar", "fortune-awl", "kc-ghosh-associates"],
      },
      {
        id: "b2b-industries",
        h2: "B2B industries we work with",
        links: [
          { href: "/industries/manufacturing-plants", label: "Factories and manufacturing plants" },
          { href: "/industries/saas-startups", label: "SaaS, software and startups" },
          { href: "/industries/solar-renewable-energy", label: "Solar and renewable energy" },
          { href: "/industries/fmcg-food-brands", label: "FMCG and food brands" },
          { href: "/industries/professional-services", label: "Professional services" },
          { href: "/industries/automobile", label: "Automobile" },
        ],
      },
    ],
    faqs: [
      {
        q: "Do you work with manufacturers and industrial companies?",
        a: "Yes. For SC Solar, a solar equipment manufacturer, we shot on location at the factory, edited the brand film and product reels, and handled Meta Ads lead generation.",
      },
      {
        q: "Can you make videos for trade shows and expos?",
        a: "Yes. We have made expo and brand activation films for Fortune (AWL Agri Business) at IndusFood 2026 and BIB Expo, edited for social media.",
      },
      {
        q: "How do B2B companies get leads from digital marketing?",
        a: "By being easy to find and easy to trust: a credible website and Google Business Profile, SEO for the searches buyers make, videos that show your capability, and targeted Meta Ads or Google Ads that send enquiries to a page built to convert.",
      },
      {
        q: "Do you also build the website and branding?",
        a: "Yes. We designed the brand identity and built the website for K.C. Ghosh & Associates, a consultancy, end to end.",
      },
    ],
    related: ["data-driven-digital-marketing-agency-kolkata", "trusted-digital-marketing-agency-kolkata", "affordable-digital-marketing-company-kolkata"],
  },
];

// Every landing page that lives at the root of the site: the four above plus the keyword-gap pages (app/lib/gapPages.js, gapPages2.js, gapPages3.js, gapPages4.js, gapPages5.js).
export const agencyPages = [...corePages, ...gapPages, ...gapPages2, ...gapPages3, ...gapPages4, ...gapPages5];

export const getAgencyPage = (slug) => agencyPages.find((p) => p.slug === slug);
