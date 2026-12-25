// Third pass (29 Nov 2026), from the SXO check: what Search Console shows people searching for that the page didn't
// answer yet, plus real proof from existing case studies. Same rules as the other keyword files: only the four
// published prices, no new client claims, nothing SO Digital doesn't offer. Merged in app/lib/services.js.

// Screenshot of the Sougata Sir's Edutorial Search Console performance report, shared by the SO Digital team (29 Nov 2026).
const SOUGATO_GSC = {
  src: "/images/work/sougato-search-console.webp",
  width: 1200,
  height: 602,
  alt: "Google Search Console performance report for the new Sougata Sir's Edutorial website: 35 clicks, 548 impressions, 6.4% average CTR and an average position of 5.1 over 28 days",
  caption: "The new Sougata Sir's Edutorial website in Google Search Console, 28 days to 27 November 2026.",
};

export const keywordAdditions3 = {
  // Shown for "affordable / cheap SEO services India" (311 impressions in 90 days, around position 92) and
  // "seo and aeo services in india", "cheap monthly seo plan", "affordable seo audit".
  "seo-services-india": {
    relatedCaseStudies: ["sougato-edutorial", "carbonex"],
    sections: [
      {
        id: "seo-aeo-geo-india",
        h2: "SEO, AEO and GEO services in India, in one plan",
        paras: [
          "People now find businesses in three places: Google's normal results, answer boxes and voice answers, and AI answers from ChatGPT, Gemini and Google AI Overviews. SEO gets your pages ranking. AEO (answer engine optimisation) shapes your pages so they can be quoted as the direct answer. GEO (generative engine optimisation) makes your business easy for AI tools to understand and cite.",
          "Our SEO service includes AI search optimisation alongside Google SEO, so you don't have to hire three different specialists. If AI search is your main goal, see our dedicated AI SEO, GEO and AEO service.",
        ],
        links: [
          { href: "/services/ai-seo-services-india", label: "AI SEO, GEO and AEO services in India" },
          { href: "/seo-charges-per-month", label: "SEO charges per month in India" },
        ],
      },
      {
        id: "first-three-months",
        h2: "What happens in the first three months of an SEO plan",
        list: [
          "Before you pay: a free SEO audit report showing what's holding your website back",
          "Month 1: technical fixes (speed, mobile, indexing and sitemaps) and your Google Business Profile",
          "Month 2: your most important pages improved around the searches your customers actually make",
          "Month 3: more content, local listings and links, with rankings tracked against where you started",
          "Every month: a short report on what we did, what moved and what's next",
        ],
        paras: [
          "This is the typical order of work for a small business website; your audit decides the exact plan. Competitive searches usually take three to six months to move, so judge the work on the monthly reports rather than the first few weeks.",
        ],
      },
      {
        id: "who-its-for",
        h2: "Who our affordable SEO plans suit",
        paras: [
          "Our plans are built for small and growing businesses: local shops and service businesses, coaching institutes, consultants and professional firms, travel agencies and online stores that want steady enquiries from Google without paying big-agency fees.",
          "They are not the right fit if you need to rank across India for a fiercely competitive term within weeks. No honest SEO plan, cheap or expensive, can promise that, and we'd rather tell you before you pay than after.",
        ],
      },
      {
        id: "what-you-can-check",
        h2: "What you can check every month",
        list: [
          "Access to your own Google Search Console and analytics, so you see the same data we do",
          "Rankings for the keywords we agreed at the start",
          "Traffic and enquiries coming from Google",
          "A plain list of what we changed that month",
        ],
        paras: [
          "That is the simplest way to tell genuine SEO work from cheap SEO: you can see what was done and what it changed.",
        ],
      },
      {
        id: "seo-results",
        h2: "SEO results from our clients",
        paras: [
          "Sougata Sir's Edutorial, an education brand we handle SEO for, launched a new website in mid-November 2026. In its first weeks on Google it earned 548 impressions and 35 clicks, at an average position of 5.1 and a 6.4% click-through rate (Google Search Console, 28 days to 27 November 2026). Before that, the brand's student enquiries tripled after we revamped its SEO and social media strategy.",
          "For Carbonex, an engine care workshop in Kolkata, we created and maintain the Google Business Profile, which is rated 4.8★ from 32 reviews (November 2026).",
        ],
        image: SOUGATO_GSC,
        links: [
          { href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial case study" },
          { href: "/works/carbonex", label: "Carbonex case study" },
        ],
      },
    ],
    faqs: [
      {
        q: "What does a cheap monthly SEO plan include?",
        a: "Our starter SEO plan, from ₹1,999 a month, is built for a small business website ranking in its own city. It covers on-page fixes, content and local SEO, shown in a monthly report, and it starts with a free SEO audit report of your website. Larger plans add more pages, keywords and locations.",
      },
      {
        q: "Is your SEO audit really free?",
        a: "Yes. Send us your website address with any enquiry and we'll send a free SEO audit report: what's stopping your site from ranking, how it shows up in AI answers, page speed, mobile issues and a prioritised fix list. There's no charge and no obligation.",
      },
    ],
  },

  // The Kolkata SEO page gets the same real result.
  "seo-geo-aeo": {
    sections: [
      {
        id: "seo-results",
        h2: "A recent SEO result: a new website on Google's first page within weeks",
        paras: [
          "Sougata Sir's Edutorial, an education brand we handle SEO for, launched a new website in mid-November 2026. In its first weeks on Google it earned 548 impressions and 35 clicks, at an average position of 5.1 and a 6.4% click-through rate (Google Search Console, 28 days to 27 November 2026).",
        ],
        image: SOUGATO_GSC,
        links: [{ href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial case study" }],
      },
    ],
  },
};
