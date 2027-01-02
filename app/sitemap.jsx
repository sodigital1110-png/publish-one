import { SITE_URL } from "./lib/site";
import { services } from "./lib/services";
import { posts } from "./lib/posts";
import { caseStudies } from "./lib/caseStudies";
import { industries } from "./lib/industries";
import { agencyPages } from "./lib/agencyPages";
import { videos, durationSeconds } from "./lib/videos";

import { CONTENT_UPDATED } from "./lib/updated";

export default function sitemap() {
  const page = (path, priority, changeFrequency = "monthly", lastModified = CONTENT_UPDATED, extra = {}) => {
    const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    const { lang, ...rest } = extra;
    // Pages in Bengali or Hindi have no English twin, so no hreflang.
    const alternates = lang ? {} : { alternates: { languages: { "en-IN": url, "x-default": url } } };
    return { url, lastModified, changeFrequency, priority, ...alternates, ...rest };
  };
  // Next.js writes these fields into the XML as they are, so escape the characters XML reserves.
  const xml = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  const videoEntry = (v) => ({
    title: xml(v.seoTitle),
    thumbnail_loc: `${SITE_URL}${v.poster}`,
    description: xml(v.description),
    content_loc: `${SITE_URL}${v.src}`,
    duration: durationSeconds(v.duration),
    publication_date: `${v.uploadDate}T09:00:00+05:30`,
    family_friendly: "yes",
  });

  return [
    page("/", 1, "weekly"), // https://so-digital.in/ (with the slash, matching the canonical and every Home link)
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9, "monthly", s.updated || CONTENT_UPDATED)),
    page("/industries", 0.8),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.8, "monthly", i.updated || CONTENT_UPDATED)),
    page("/works", 0.8),
    page("/videos", 0.8),
    ...videos.map((v) => page(v.watchPath, 0.6, "yearly", v.uploadDate, { videos: [videoEntry(v)] })),
    ...caseStudies.map((c) => page(`/works/${c.slug}`, 0.7, "monthly", c.updated || CONTENT_UPDATED)),
    ...agencyPages.map((p) => page(`/${p.slug}`, 0.8, "monthly", p.updated || CONTENT_UPDATED, { lang: p.lang })),
    page("/about", 0.7, "monthly", "2027-01-02"),
    page("/contact", 0.7),
    page("/pricing", 0.8),
    page("/free-seo-audit", 0.8),
    page("/areas-we-serve", 0.7),
    page("/editorial-policy", 0.3),
    page("/privacy-policy", 0.2),
    page("/terms", 0.2),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.6, "yearly", p.datePublished)),
  ];
}
