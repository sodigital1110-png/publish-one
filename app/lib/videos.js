// Client videos shown on the site (homepage strip, /works, service pages and case studies). Each one also has its
// own watch page at /videos/<slug> (app/videos/[slug]/page.jsx): Google only indexes a video on a page whose main
// content is that video, so the galleries link there and the VideoObject markup lives there.
// Files: /public/videos/work/<slug>.mp4 (540x960 H.264, compressed for the web) and /public/images/work/<slug>.webp
// (poster). `videoPagesOnly: true` keeps a video off the general pages (homepage, /works, /videos, case studies and other
// videos' "More videos"); it still plays on the video service and shoot pages and on its own watch page.
// The homepage strip shows the reels listed in `homepageReels` (bottom of this file). Add new work the same way.
const UPLOADED = "2026-11-15"; // date these were published on so-digital.in

// Short, unique names for each video's watch page (its <title> and H1).
const SEO_TITLES = {
  "so-digital-meme-reel": "Meme Reel: When a Failed Agency Breaks Your Brand",
  "sc-solar-manufacturing-film": "SC Solar Brand Film: Inside the Factory",
  "sougato-edutorial-bijoya-2026": "Sougata Sir's Edutorial Bijoya 2026 Film",
  "blue-gen-ad-reel": "Blue Gen 10-Second Tea Video Ad",
  "fortune-indusfood-2026-stall-film": "Fortune IndusFood 2026 Stall Film",
  "fortune-bib-expo-reel": "Fortune BIB Expo Stall Reel",
  "fortune-brand-activation-reel": "Fortune Brand Activation and Sampling Reel",
  "carbonex-founder-reel": "Carbonex Founder Reel: Engine Decarbonisation",
  "sougato-edutorial-parent-testimonial": "Sougata Sir's Edutorial Parent Testimonial Reel",
  "sc-solar-shoot-behind-the-scenes": "SC Solar Factory Shoot: Behind the Scenes",
  "carbonex-explainer-reel": "Carbonex Explainer Reel for Car Owners",
  "sc-solar-product-reel": "SC Solar Product Reel: Inverter Testing",
  "sougato-edutorial-teaching-reel": "Sougata Sir's Edutorial English Grammar Reel",
  "blue-gen-presenter-ad": "Blue Gen Presenter-Led Tea Video Ad",
  "so-digital-promo-reel": "SO Digital Web Development Promo Reel",
  "pre-wedding-shoot-film": "Cinematic Pre-Wedding Film: Heritage and Water",
  "bengali-wedding-film": "Bengali Wedding Highlights Film",
  "sougato-edutorial-10-ka-dum-reel": "Sougata Sir's Edutorial 10 Ka Dum Mock Test Reel",
  "sougato-edutorial-board-exam-reel": "Sougata Sir's Edutorial Board Exam Reel",
  "toxic-baabu-after-dark-reel": "Toxic Baabu After Dark: Cinematic Night Bike Reel",
  "sreedha-fashion-twin-reel": "Sreedha Saree Reel: Fashion Twin at a Wedding",
  "sreedha-own-the-look-reel": "Sreedha Saree Reel: Own the Look",
  "shaadi-season-gifting-ad": "Shaadi Season Gifting Ad: Dry Fruits and Seeds",
};

const reel = (v) => ({
  watchPath: `/videos/${v.slug}`,
  seoTitle: SEO_TITLES[v.slug] || v.title,
  src: `/videos/work/${v.slug}.mp4`,
  poster: `/images/work/${v.slug}.webp`,
  thumb: `/images/work/${v.slug}-thumb.webp`, // 360 px wide (640 for landscape films) for the video grids
  width: 540,
  height: 960,
  uploadDate: UPLOADED,
  ...v,
});

export const videos = [
  reel({
    slug: "so-digital-meme-reel",
    services: ["video-editing", "social-media-marketing"],
    client: "SO Digital",
    title: "Meme reel: when a failed agency breaks your brand",
    type: "Meme reel",
    description:
      "A meme-style reel SO Digital edited for its own brand: punchy captions cut to film clips tell the story of a brand let down by a failed marketing agency, then rebuilt with digital marketing, web development, sales strategy, video editing and UI/UX design.",
    duration: "PT1M1S",
    uploadDate: "2026-11-16",
  }),
  reel({
    slug: "sc-solar-manufacturing-film",
    services: ["video-editing", "videography-reels-shoots", "social-media-marketing"],
    caseStudy: "sc-solar",
    client: "SC Solar",
    title: "Brand film: the story behind SC Solar's manufacturing",
    type: "Brand film",
    description:
      "A brand film for SC Solar Solution Pvt Ltd, edited by SO Digital: the company's story, its manufacturing operations and the solar inverters and power systems built on its factory floor.",
    duration: "PT1M26S",
  }),
  reel({
    slug: "sougato-edutorial-bijoya-2026",
    services: ["video-editing", "social-media-marketing"],
    client: "Sougata Sir's Edutorial",
    caseStudy: "sougato-edutorial",
    title: "Bijoya Sammilani 2026 event film",
    type: "Event film",
    description:
      "Event film of Bijoya Sammilani 2026 at Sougata Sir's Edutorial, edited by SO Digital with Bengali titles, moments with students and parents, and a class 6–12 admissions message.",
    duration: "PT58S",
    language: "bn",
  }),
  reel({
    slug: "blue-gen-ad-reel",
    services: ["video-editing", "meta-ads", "social-media-marketing"],
    client: "Blue Gen",
    caseStudy: "blue-gen",
    title: "10-second video ad for a butterfly pea flower tea",
    type: "Video ad",
    description:
      "A 10-second vertical video ad SO Digital made for Blue Gen's butterfly pea flower tea: a tired workday, the tea pouch, and a cup turning bright blue.",
    duration: "PT10S",
    width: 464,
    height: 832,
  }),
  reel({
    slug: "fortune-indusfood-2026-stall-film",
    services: ["videography-reels-shoots", "video-editing"],
    client: "Fortune (AWL)",
    caseStudy: "fortune-awl",
    videoPagesOnly: true,
    title: "IndusFood 2026 stall film",
    type: "Expo film",
    description:
      "A stall film from AWL Agri Business's Fortune stall at IndusFood 2026, produced by SO Digital: the stall, business meetings, live cooking demos and visitor moments.",
    duration: "PT1M17S",
  }),
  reel({
    slug: "fortune-bib-expo-reel",
    services: ["videography-reels-shoots", "video-editing"],
    client: "Fortune (AWL)",
    caseStudy: "fortune-awl",
    videoPagesOnly: true,
    title: "BIB Expo stall reel",
    type: "Expo reel",
    description: "An expo reel from Fortune's stall at BIB Expo, produced by SO Digital for social media.",
    duration: "PT37S",
  }),
  reel({
    slug: "fortune-brand-activation-reel",
    services: ["videography-reels-shoots", "video-editing"],
    client: "Fortune Rice Bran Health",
    caseStudy: "fortune-awl",
    videoPagesOnly: true,
    title: "Brand activation and sampling reel",
    type: "Activation reel",
    description: "A brand activation reel for Fortune Rice Bran Health featuring product sampling, produced by SO Digital.",
    duration: "PT24S",
  }),
  reel({
    slug: "carbonex-founder-reel",
    services: ["video-editing", "social-media-marketing", "meta-ads"],
    caseStudy: "carbonex",
    client: "Carbonex",
    title: "Founder reel explaining engine decarbonisation",
    type: "Talking-head reel",
    description:
      "A founder-led talking-head reel for Carbonex, a professional engine detox and decarbonisation service, edited by SO Digital with engine visuals and on-screen graphics.",
    duration: "PT1M26S",
  }),
  reel({
    slug: "sougato-edutorial-parent-testimonial",
    services: ["video-editing", "social-media-marketing", "meta-ads"],
    client: "Sougata Sir's Edutorial",
    caseStudy: "sougato-edutorial",
    title: "Parent testimonial reel with a results-first hook",
    type: "Testimonial reel",
    description:
      "A 30-second parent testimonial reel for Sougata Sir's Edutorial, edited by SO Digital with a results-first hook and Bengali captions.",
    duration: "PT30S",
    language: "bn",
  }),
  reel({
    slug: "sc-solar-shoot-behind-the-scenes",
    services: ["videography-reels-shoots", "social-media-marketing"],
    caseStudy: "sc-solar",
    client: "SC Solar",
    title: "Behind the scenes: on-location shoot at SC Solar's factory",
    type: "On-location shoot",
    description:
      "Behind-the-scenes reel of SO Digital's team filming on location at SC Solar Solution Pvt Ltd's factory for the brand's video content.",
    duration: "PT25S",
  }),
  reel({
    slug: "carbonex-explainer-reel",
    services: ["video-editing", "social-media-marketing", "meta-ads"],
    caseStudy: "carbonex",
    client: "Carbonex",
    title: "Presenter-led explainer reel for car owners",
    type: "Explainer reel",
    description:
      "A presenter-led explainer reel for Carbonex's engine detox service in Kolkata, edited by SO Digital with car and engine B-roll and a location card.",
    duration: "PT38S",
  }),
  reel({
    slug: "sc-solar-product-reel",
    services: ["video-editing", "social-media-marketing", "meta-ads"],
    caseStudy: "sc-solar",
    client: "SC Solar",
    title: "Product reel: inverters from the testing floor",
    type: "Product reel",
    description:
      "A fast-cut product reel for SC Solar showing its solar inverters and power systems being built and tested, edited by SO Digital for social media.",
    duration: "PT39S",
  }),
  reel({
    slug: "sougato-edutorial-teaching-reel",
    services: ["video-editing", "social-media-marketing"],
    client: "Sougata Sir's Edutorial",
    caseStudy: "sougato-edutorial",
    title: "English grammar teaching reel",
    type: "Teaching reel",
    description:
      "A teacher-led English grammar reel for Sougata Sir's Edutorial on interrogative sentences, edited by SO Digital with on-screen text and classroom footage.",
    duration: "PT1M43S",
  }),
  reel({
    slug: "sougato-edutorial-10-ka-dum-reel",
    services: ["video-editing", "social-media-marketing"],
    client: "Sougata Sir's Edutorial",
    caseStudy: "sougato-edutorial",
    title: "10 Ka Dum mock test series admissions reel",
    type: "Promo reel",
    description:
      "A Bengali promo reel SO Digital edited for the 10 Ka Dum mock test series at Sougata Sir's Edutorial: Sougata Sir on camera, bold gold titles for the chapter-wise and full-length tests, and an admissions card for classes V–XII (ICSE, CBSE and WBBSE) in Birati and Belgharia.",
    duration: "PT45S",
    language: "bn",
    uploadDate: "2026-11-29",
  }),
  reel({
    slug: "sougato-edutorial-board-exam-reel",
    services: ["video-editing", "social-media-marketing"],
    client: "Sougata Sir's Edutorial",
    caseStudy: "sougato-edutorial",
    title: "Board exam marking scheme reel",
    type: "Educational reel",
    description:
      "A Bengali reel SO Digital edited for Sougata Sir's Edutorial: Sougata Sir explains why a correct answer can still lose marks and how examiners follow the board exam marking scheme, with animated titles for each question type, closing on small batches, personal attention, regular tests and strict copy checking.",
    duration: "PT51S",
    language: "bn",
    uploadDate: "2026-11-29",
  }),
  reel({
    slug: "blue-gen-presenter-ad",
    services: ["video-editing", "meta-ads", "social-media-marketing"],
    client: "Blue Gen",
    caseStudy: "blue-gen",
    title: "Presenter-led video ad for butterfly pea flower tea",
    type: "Creator-style ad",
    description:
      "A 56-second vertical video ad SO Digital made for Blue Gen: a presenter talks to camera with the butterfly pea flower tea pouch, cut with close-ups of the tea brewing bright blue and the Blue Gen logo.",
    duration: "PT56S",
  }),
  reel({
    slug: "so-digital-promo-reel",
    services: ["video-editing"],
    client: "SO Digital",
    title: "Our own ad for SO Digital's web development service",
    type: "Ad creative",
    description:
      "A short promotional reel SO Digital made for its own brand, with presenters, motion graphics and a web development message.",
    duration: "PT39S",
  }),
  // Published without its soundtrack on purpose: the rights to the music and film dialogue aren't confirmed. Don't
  // replace this file with a version that has sound until they are.
  reel({
    slug: "toxic-baabu-after-dark-reel",
    services: ["video-editing", "social-media-marketing"],
    client: "Toxic Baabu",
    title: "After Dark: a cinematic night bike reel",
    type: "Cinematic reel",
    description:
      "A 24-second cinematic bike reel SO Digital edited for Toxic Baabu: night road shots, split screens, a dark steel-blue grade, glowing helmet eyes and bold “After Dark” titles. Shown here without sound.",
    duration: "PT24S",
    uploadDate: "2026-12-28",
  }),
  reel({
    slug: "sreedha-fashion-twin-reel",
    services: ["video-editing", "videography-reels-shoots", "social-media-marketing"],
    client: "Sreedha",
    caseStudy: "sreedha",
    title: "Fashion Twin: a wedding-season saree reel",
    type: "Brand reel",
    description:
      "A one-minute Bengali reel for Sreedha, a saree brand in Dum Dum Park, Kolkata. You reach a wedding and someone is wearing the same saree: the presenter plays the moment for laughs, then shows the collection, with bold Bengali titles and English subtitles.",
    duration: "PT1M",
    language: "bn",
    uploadDate: "2027-01-02",
  }),
  reel({
    slug: "sreedha-own-the-look-reel",
    services: ["video-editing", "videography-reels-shoots", "social-media-marketing"],
    client: "Sreedha",
    caseStudy: "sreedha",
    title: "Own the Look: ten sarees, ten moods",
    type: "Collection reel",
    description:
      "A 70-second Bengali reel for Sreedha, shot among the saree shelves. Ten numbered sarees each get a mood, from royal to sweet to fashion diva, with Bengali titles, English subtitles and a closing card with booking details.",
    duration: "PT1M10S",
    language: "bn",
    uploadDate: "2027-01-02",
  }),
  // Video editing work of our own, not made for a client: listed under SO Digital, with no case study.
  reel({
    slug: "shaadi-season-gifting-ad",
    services: ["video-editing"],
    client: "SO Digital",
    title: "Shaadi season gifting ad for dry fruits and seeds",
    type: "Video ad edit",
    description:
      "A 63-second wedding-season (shaadi season) gifting ad edited by SO Digital: haldi, mehendi, sangeet, an office party and a family table, cut to a Hinglish voice-over and captions, with slow-motion close-ups of cashews, almonds and walnuts and a closing shot of the gift jars.",
    duration: "PT1M3S",
    language: "hi",
    uploadDate: "2026-11-29",
  }),
  // Wedding films are landscape (16:9); ReelGallery shows them in their own wide grid.
  reel({
    slug: "pre-wedding-shoot-film",
    services: ["wedding-videography", "videography-reels-shoots"],
    client: "Pre-wedding shoot",
    title: "A cinematic pre-wedding film among heritage buildings, trees and the water",
    type: "Pre-wedding film",
    description:
      "A 4-minute cinematic pre-wedding film shot and edited by SO Digital: the couple in traditional and western outfits, walking past old yellow heritage buildings with green shutters, under banyan trees and by the water.",
    duration: "PT4M14S",
    width: 960,
    height: 540,
  }),
  reel({
    slug: "bengali-wedding-film",
    services: ["wedding-videography", "video-editing"],
    client: "Bengali wedding",
    title: "Wedding highlights film: getting ready, the rituals and the night",
    type: "Wedding film",
    description:
      "A 75-second Bengali wedding highlights film shot and edited by SO Digital: the bride getting ready, Bengali titles, the wedding rituals, family moments and the couple under the night lights and at the flower-arch stage.",
    duration: "PT1M15S",
    width: 960,
    height: 540,
    language: "bn",
  }),
];

// What the general pages may show: everything not marked `videoPagesOnly`.
export const publicVideos = videos.filter((v) => !v.videoPagesOnly);

export const getVideo = (slug) => videos.find((v) => v.slug === slug);

// "PT1M26S" -> 86 seconds, and a reader-friendly "1 min 26 s".
export const durationSeconds = (iso = "") => {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso) || [];
  return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
};
export const durationLabel = (iso) => {
  const t = durationSeconds(iso);
  const min = Math.floor(t / 60), sec = t % 60;
  return [min ? `${min} min` : "", sec ? `${sec} s` : ""].filter(Boolean).join(" ");
};

// A meta description from the video's description: the whole thing when it fits, else cut at a word boundary.
export const videoMetaDescription = (v) => {
  const d = v.description;
  if (d.length <= 155) return d;
  const cut = d.slice(0, 150);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
};

// Other videos for a watch page: same client first, then the same services, then the rest.
export const relatedVideos = (v, n = 6) => {
  const score = (o) => (o.caseStudy && o.caseStudy === v.caseStudy ? 2 : 0) + (o.services || []).filter((s) => (v.services || []).includes(s)).length * 0.1;
  return (v.videoPagesOnly ? videos : publicVideos).filter((o) => o.slug !== v.slug).sort((a, b) => score(b) - score(a)).slice(0, n);
};

export const videosFor = (slugs) => slugs.map((s) => videos.find((v) => v.slug === s)).filter(Boolean);

// Homepage "Content That Stops The Scroll" strip, in this order: one row of six on desktop.
export const homepageReels = videosFor([
  "so-digital-meme-reel",
  "sc-solar-manufacturing-film",
  "sougato-edutorial-bijoya-2026",
  "blue-gen-ad-reel",
  "sreedha-fashion-twin-reel",
  "carbonex-founder-reel",
]);
const extraRules = {
  "ecommerce-website-development": (v) => v.caseStudy === "blue-gen",
  // Founder- and teacher-led reels: one person, speaking to camera, building trust in their own name.
  "personal-branding": (v) => ["carbonex-founder-reel", "sougato-edutorial-teaching-reel", "sougato-edutorial-board-exam-reel", "sougato-edutorial-10-ka-dum-reel"].includes(v.slug),
  // Presenter and customer videos: the style an influencer or UGC campaign uses.
  "influencer-marketing": (v) => ["blue-gen-presenter-ad", "carbonex-explainer-reel", "sougato-edutorial-parent-testimonial", "carbonex-founder-reel"].includes(v.slug),
  "lead-generation": (v) => v.services?.includes("meta-ads") && ["sc-solar", "sougato-edutorial", "blue-gen"].includes(v.caseStudy),
};
export const videosForService = (slug) => videos.filter((v) => v.services?.includes(slug) || extraRules[slug]?.(v));
export const videosForCaseStudy = (slug) => publicVideos.filter((v) => v.caseStudy === slug);
