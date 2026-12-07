// Natural wording for the section headings on service pages (app/services/[slug]/page.jsx).
// The service names are written as titles ("E-commerce Websites", "Wedding & Pre-Wedding Films"), which read badly
// inside a sentence ("What does our E-commerce Websites service include?"). Each entry gives:
//   noun:  the singular form used in "What's included in our ___ service?" and "How our ___ process works"
//   topic: the form used in "Why choose SO Digital for ___ in Kolkata?", "___ across Kolkata and Howrah" and the FAQ
// A service missing from this list falls back to its name.
const HEADINGS = {
  "ai-seo-services-india": { noun: "AI SEO", topic: "AI SEO, GEO and AEO" },
  "app-development": { noun: "app development", topic: "app development" },
  "crm-marketing": { noun: "CRM marketing", topic: "CRM and email marketing" },
  "crm-software": { noun: "CRM software", topic: "CRM software development" },
  "custom-software-development": { noun: "custom software", topic: "custom software development" },
  "drone-shoots": { noun: "drone shoot", topic: "drone shoots" },
  "ecommerce-website-development": { noun: "e-commerce website", topic: "e-commerce website development" },
  "google-ads": { noun: "Google Ads", topic: "Google Ads management" },
  "google-business-profile": { noun: "Google My Business", topic: "Google My Business (GMB) optimisation" },
  "graphic-design": { noun: "graphic design", topic: "graphic design" },
  "influencer-marketing": { noun: "influencer marketing", topic: "influencer marketing" },
  "lead-generation": { noun: "lead generation", topic: "lead generation" },
  "logo-brand-identity": { noun: "logo and branding", topic: "logo and brand identity design" },
  "meta-ads": { noun: "Meta Ads", topic: "Meta Ads management" },
  "personal-branding": { noun: "personal branding", topic: "personal branding" },
  "product-photography": { noun: "product photography", topic: "product photography" },
  "seo-geo-aeo": { noun: "SEO", topic: "SEO, GEO and AEO" },
  "seo-services-india": { noun: "affordable SEO", topic: "affordable SEO services" },
  "social-media-marketing": { noun: "social media marketing", topic: "social media marketing" },
  "travel-portal-development": { noun: "travel portal", topic: "travel portal development" },
  "travel-website-design": { noun: "travel website", topic: "travel website design" },
  "ui-ux-design": { noun: "UI/UX design", topic: "UI/UX design" },
  "video-editing": { noun: "video editing", topic: "video editing" },
  "videography-reels-shoots": { noun: "video and reels shoot", topic: "corporate video and reels shoots" },
  "web-development": { noun: "website design and development", topic: "website design and development" },
  "website-development-india": { noun: "website development", topic: "website development" },
  "website-hosting": { noun: "website hosting", topic: "website hosting" },
  "whatsapp-marketing": { noun: "WhatsApp marketing", topic: "WhatsApp marketing" },
  "wedding-videography": { noun: "wedding film", topic: "wedding videography and pre-wedding shoots" },
};

export function serviceHeadings(service) {
  const h = HEADINGS[service.slug] || { noun: service.name, topic: service.name };
  const Topic = h.topic.charAt(0).toUpperCase() + h.topic.slice(1);
  return { noun: h.noun, topic: h.topic, Topic };
}
