import { priceFor } from "./pricing";
import { site, SITE_URL, HOME_URL, absoluteUrl, serviceArea, topics } from "./site";

// Builds a complete metadata object for a page so every route gets a unique
// title, description, canonical URL, Open Graph and Twitter card.
export function pageMetadata({ title, description, path, type = "website", absoluteTitle = false, publishedTime, modifiedTime, authors, lang }) {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  // Next.js always drops the homepage's trailing slash (https://so-digital.in) from canonical and og:url, so for "/"
  // we leave both out here and app/page.jsx renders them itself with HOME_URL.
  const isHome = path === "/";
  const image = { url: site.ogImage, width: 1200, height: 630, alt: `${site.name}: digital marketing agency in Kolkata` };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    // hreflang: the site is in English for India, which is also the default for everyone else. The few pages written in
    // Bengali or Hindi (`lang`) aren't translations of another page, so they only carry a canonical.
    ...(isHome ? {} : { alternates: { canonical: path, ...(lang ? {} : { languages: { "en-IN": path, "x-default": path } }) } }),
    openGraph: {
      type,
      ...(isHome ? {} : { url: path }),
      title: fullTitle,
      description,
      siteName: site.name,
      locale: lang === "bn" ? "bn_IN" : lang ? "hi_IN" : site.locale,
      images: [image],
      ...(type === "article" ? { publishedTime, modifiedTime, authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [site.ogImage],
    },
  };
}

// Renders a JSON-LD block. "<" is escaped so content can never close the script tag.
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
// export const personId = (id) => `${SITE_URL}/about#${id}`;

export function organizationSchema(services = []) {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    url: HOME_URL,
    slogan: site.tagline,
    // Other companies use similar names (sodigital.in, sodigital.co.in), so say which one this is.
    disambiguatingDescription: `The ${site.name} in Krishnapur, ${site.address.locality}, ${site.address.region}, at ${new URL(HOME_URL).host}`,
    description: site.description,
    logo: { "@type": "ImageObject", url: absoluteUrl(site.logoMark), width: 512, height: 512 },
    image: absoluteUrl(site.ogImage),
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    // Office street address above; the wider reach across Kolkata is modelled here.
    areaServed: serviceArea,
    currenciesAccepted: "INR",
    priceRange: "From ₹199",
    knowsLanguage: ["en-IN", "bn-IN", "hi-IN"],
    foundingLocation: { "@type": "City", name: "Kolkata", sameAs: "https://www.wikidata.org/wiki/Q1348" },
    // founder: site.founders.map((f) => ({ "@id": personId(f.id) })),
    sameAs: [...Object.values(site.socials), `https://www.google.com/search?kgmid=${site.google.kgmid}`],
    hasMap: site.google.profile,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone,
      email: site.email,
      areaServed: "IN",
      availableLanguage: site.languages,
    },
    knowsAbout: topics,
    hasOfferCatalog: services.length
      ? {
          "@type": "OfferCatalog",
          name: "Digital marketing, design and development services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            ...(priceFor(s.slug) ? { priceCurrency: "INR", price: priceFor(s.slug).price, priceSpecification: { "@type": "PriceSpecification", minPrice: priceFor(s.slug).price, priceCurrency: "INR" } } : {}),
            itemOffered: { "@type": "Service", "@id": `${absoluteUrl(`/services/${s.slug}`)}#service`, name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
          })),
        }
      : undefined,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: HOME_URL,
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": ORG_ID },
  };
}

/* export function personSchemas() {
  return site.founders.map((f) => ({
    "@type": "Person",
    "@id": personId(f.id),
    name: f.name,
    jobTitle: f.role,
    description: f.bio,
    url: absoluteUrl(`/about#${f.id}`),
    image: absoluteUrl(f.image),
    worksFor: { "@id": ORG_ID },
    workLocation: { "@type": "City", name: "Kolkata" },
    knowsAbout: f.knowsAbout,
    sameAs: f.sameAs?.length ? f.sameAs : undefined,
  }));
} */

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// VideoObject for a video hosted on the site. It belongs on the video's own watch page (/videos/<slug>), the only
// page where the video is the main content: Google doesn't index videos from pages where they're one item of many.
export function videoSchema(v) {
  return {
    "@type": "VideoObject",
    "@id": `${absoluteUrl(v.watchPath)}#video`,
    name: v.seoTitle,
    description: v.description,
    thumbnailUrl: [absoluteUrl(v.poster)],
    contentUrl: absoluteUrl(v.src),
    url: absoluteUrl(v.watchPath),
    uploadDate: `${v.uploadDate}T09:00:00+05:30`,
    duration: v.duration,
    width: v.width,
    height: v.height,
    inLanguage: v.language, // only set where we know the spoken language (Bengali films)
    isFamilyFriendly: true,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

// ImageObject for a piece of creative work (helps it appear in Google Images for "banner design" etc.).
export function creativeSchema(c) {
  return {
    "@type": "ImageObject",
    contentUrl: absoluteUrl(c.src),
    name: `${c.client}: ${c.kind}`,
    caption: c.alt,
    width: c.width,
    height: c.height,
    creator: { "@id": ORG_ID },
    creditText: "SO Digital",
  };
}

export const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes.flat().filter(Boolean) });
