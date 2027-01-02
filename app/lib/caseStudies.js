// Case studies built only from facts already published on the site (client testimonials
// and project tags). Add new projects here; the /works pages and sitemap pick them up.

export const caseStudies = [
  {
    slug: "waggish-travels",
    client: "Waggish Travels",
    industry: "Travel & Tourism",
    // TBO API integration, Razorpay, the CRM module and custom features: from the owner, 27 Dec 2026. The booking types were
    // checked on the live site the same day. "Under 3 weeks" is the client's words about the brand and website only.
    updated: "2026-12-27",
    title: "Waggish Travels: Travel Portal Development with API Integration, CRM and Branding",
    cardTitle: "Travel portal with API integration and CRM",
    metaTitle: "Waggish Travels: Travel Portal Development",
    metaDescription:
      "How SO Digital built Waggish Travels' travel portal: flight, hotel, holiday and bus search, TBO API integration, Razorpay payments, a CRM and branding.",
    summary: "A travel portal with flight, hotel, holiday and bus search, TBO travel API integration, Razorpay payments, a CRM module and a complete brand identity. Tour package enquiries jumped 65% in the first month.",
    image: "/images/waggish-travel.webp",
    imageAlt: "Waggish Travels website homepage with hotel search, designed by SO Digital",
    services: ["travel-portal-development", "web-development", "custom-software-development", "crm-software", "ui-ux-design", "logo-brand-identity"],
    scope: ["Travel portal development", "TBO travel API integration", "Razorpay payments", "CRM module", "Custom features", "Portal UI/UX design", "Brand identity"],
    brief:
      "Waggish Travels needed to launch with a brand and a website that felt premium and trustworthy, and that would turn visitors into tour package enquiries. The whole identity and the site had to be ready fast.",
    approach: [
      "Designed the complete Waggish Travels brand identity.",
      "Planned and designed a travel portal around searching for destinations, hotels and travel options.",
      "Built the website end to end as a full-stack travel portal, with search for flights (one way, return and multi-city), hotels, holiday packages and buses.",
      "Integrated the TBO travel API into the portal, so search and booking run on the travel agency's own website.",
      "Connected the Razorpay payment gateway for online payments.",
      "Added a CRM module and custom features for the way a travel business works, alongside customer login and registration and a separate B2B section.",
    ],
    results: [
      { value: "< 3 weeks", label: "Brand identity and website delivered" },
      { value: "+65%", label: "Tour package enquiries in the first month" },
    ],
    quotes: [
      {
        text: "The team at SO Digital designed our entire brand identity and travel website in under 3 weeks. The quality was outstanding and our tour package enquiries jumped by 65% in the very first month.",
        name: "Atul",
        role: "Founder, Waggish Travels",
      },
      {
        text: "Working with SO Digital was seamless. They understood our travel brand vision immediately and delivered a premium website that our clients genuinely compliment. The bookings have been very strong.",
        name: "Atul",
        role: "Founder, Waggish Travels",
      },
    ],
  },
  {
    slug: "sougato-edutorial",
    client: "Sougata Sir's Edutorial",
    website: "https://sougataedutorial.com/",
    industry: "Education & EdTech",
    title: "Sougata Sir's Edutorial: 4.8x ROAS and Three Times the Student Enquiries",
    cardTitle: "4.8x ROAS and 3x student enquiries",
    metaTitle: "Sougata Sir's Edutorial: 4.8x ROAS on Meta Ads",
    // The exam and teaching software is from the owner (28 Dec 2026) and its public sign-in pages. Student data is private:
    // never publish names, marks or screens from inside it.
    updated: "2026-12-28",
    metaDescription:
      "How SO Digital's website, Meta Ads, SEO and video helped Sougata Sir's Edutorial reach 4.8x ROAS, triple enquiries and grow organic reach 3x.",
    summary: "A website, custom exam and teaching software, Meta Ads, SEO, video and graphic design for an education brand: a consistent 4.8x ROAS and student enquiries tripled.",
    image: "/images/sougata-testimonial.webp",
    imageAlt: "Sougata Sir's Edutorial social media profile designed and managed by SO Digital",
    services: ["meta-ads", "seo-geo-aeo", "web-development", "custom-software-development", "video-editing", "graphic-design", "social-media-marketing", "google-ads"],
    scope: ["Website development", "Custom exam and teaching software", "Meta & Google Ads", "SEO", "Social media strategy", "Video editing", "Graphic design"],
    brief:
      "Sougata Sir's Edutorial, an education brand led by teacher and founder Sougata Pal, wanted to attract more students online and turn its social media presence into a steady source of enquiries.",
    approach: [
      "Ran Meta Ads and Google Ads campaigns to reach prospective students.",
      "Revamped the brand's SEO and social media strategy.",
      "Produced video content and graphic design for social channels, end to end.",
      "Worked on the brand's new website, which we manage: separate pages for each subject, board and area, a results gallery, and WhatsApp and call buttons.",
      "Built custom software for his classes: students read the exam on screen, write by hand and upload photos of their answers, and the software automates copy checking and shows student insights and diagnosis.",
      "Gave the teacher a private workspace to make branded notes and question papers and organise students and schedules.",
      "Handled SEO for that website, launched in mid-November 2026: 548 Google impressions and 35 clicks at an average position of 5.1 in its first weeks (Google Search Console, 28 days to 27 November 2026).",
    ],
    results: [
      { value: "4.8x", label: "Consistent return on ad spend from Meta Ads" },
      { value: "3x", label: "Student enquiries" },
      { value: "3x", label: "Organic reach within 60 days" },
      { value: "5.1", label: "Average Google position for the new website in its first weeks (Search Console, Nov 2026)" },
    ],
    quotes: [
      {
        text: "SO Digital completely transformed our online presence. Our Meta Ads now generate a consistent 4.8x ROAS and our student enquiries tripled since they revamped our SEO and social media strategy. Exceptional work.",
        name: "Sougata Pal",
        role: "Teacher & Founder, Sougata Sir's Edutorial",
      },
      {
        text: "From SEO to video content, SO Digital handled everything end to end. Within 60 days our organic reach grew 3x and we started getting student enquiries we never had before. Highly recommended.",
        name: "Sougata Pal",
        role: "Teacher & Founder, Sougata Sir's Edutorial",
      },
    ],
  },
  {
    slug: "biswas-retail-group",
    client: "Biswas Retail Group",
    industry: "E-commerce & Retail",
    title: "Biswas Retail Group: 40% Lower Cost per Lead with Google Ads",
    cardTitle: "40% lower cost per lead, 2x leads",
    metaTitle: "Biswas Retail Group: 40% Lower Cost per Lead",
    metaDescription:
      "How SO Digital's Google Ads cut Biswas Retail Group's cost per lead by 40% while doubling leads, and how video reached younger buyers.",
    summary: "Data-driven Google Ads management cut cost per lead by 40% while doubling lead volume; video and social reached a younger audience.",
    services: ["google-ads", "video-editing"],
    scope: ["Google Ads management", "Video production", "Social media strategy"],
    brief:
      "Biswas Retail Group wanted more leads from its advertising without its acquisition costs rising, and a brand presence that would resonate with younger customers.",
    approach: [
      "Managed Google Ads with a data-driven approach focused on cost per lead.",
      "Produced video content for the brand's social channels.",
      "Shaped a social media strategy aimed at a younger audience.",
    ],
    results: [
      { value: "−40%", label: "Cost per lead" },
      { value: "2x", label: "Lead volume" },
    ],
    quotes: [
      {
        text: "Their Google Ads management cut our cost-per-lead by 40% while doubling our lead volume. SO Digital's data-driven approach is exactly what scaling Indian businesses need right now.",
        name: "Dhiren Biswas",
        role: "Director, Biswas Retail Group",
      },
      {
        text: "SO Digital's video production and social media strategy helped us connect with a younger audience we'd never reached before. Our brand feels modern and credible now. Brilliant team.",
        name: "Dhiren Biswas",
        role: "Director, Biswas Retail Group",
      },
    ],
  },
  {
    slug: "kc-ghosh-associates",
    client: "K.C. Ghosh & Associates",
    industry: "Professional Services",
    title: "K.C. Ghosh & Associates: Branding and Website for a Consultancy",
    cardTitle: "Branding to website for a consultancy",
    metaTitle: "K.C. Ghosh & Associates: Consultancy Branding",
    metaDescription:
      "How SO Digital handled K.C. Ghosh & Associates' digital presence end to end, from branding to website, to grow the firm's enquiries.",
    summary: "End-to-end digital presence for a consultancy, from branding to website, with client enquiries growing significantly.",
    services: ["logo-brand-identity", "web-development", "ui-ux-design"],
    scope: ["Branding", "Website design", "Website development"],
    brief:
      "K.C. Ghosh & Associates, a consultancy, wanted a professional digital presence that reflected its expertise and brought in new client enquiries.",
    approach: [
      "Created the consultancy's branding.",
      "Designed and built its website.",
      "Handled the full digital presence end to end.",
    ],
    results: [
      { value: "End to end", label: "Branding through to website" },
      { value: "↑", label: "Client enquiries grown significantly" },
    ],
    quotes: [
      {
        text: "We engaged SO Digital for our consultancy's digital presence. They handled everything from branding to the website with remarkable professionalism. Our client enquiries have grown significantly.",
        name: "Kalikima Chandra Ghosh",
        role: "Managing Partner, K.C. Ghosh & Associates",
      },
    ],
  },
  {
    slug: "sui-dhaga",
    client: "Sui Dhaga",
    industry: "Fashion & Retail",
    title: "Sui Dhaga: Meta Ads Behind Almost 12X Growth Since May",
    cardTitle: "Meta Ads behind almost 12X growth",
    metaTitle: "Sui Dhaga: Meta Ads and Almost 12X Growth",
    metaDescription:
      "How SO Digital's Meta Ads for Sui Dhaga built the foundation behind festive-season results its founder described as almost 12X growth since May.",
    summary: "Meta Ads on Facebook and Instagram for Sui Dhaga. By the festive season, the brand reported almost 12X growth since May.",
    services: ["meta-ads"],
    scope: ["Meta Ads on Facebook and Instagram"],
    brief:
      "Sui Dhaga brought in SO Digital to run its Meta Ads, with campaigns on Facebook and Instagram building up to the festive season.",
    approach: [
      "Planned and ran Meta Ads campaigns on Facebook and Instagram.",
      "Built the campaign foundation in the months leading up to the festive season.",
      "Kept optimising toward the audiences and creatives that brought in sales.",
    ],
    results: [
      { value: "~12X", label: "Growth since May, in Radhika's words" },
      { value: "Festive season", label: "Results reported from the brand's own sales report" },
    ],
    quotes: [
      {
        text: "Surprisingly well! Almost 12X growth since May. Honestly, we hadn't expected this much.",
        name: "Radhika",
        role: "Sui Dhaga (WhatsApp message, translated from Hinglish)",
      },
      {
        text: "You guys earned it. We'll plan the next campaign together too.",
        name: "Radhika",
        role: "Sui Dhaga",
      },
    ],
  },
  {
    slug: "blue-gen",
    client: "Blue Gen",
    industry: "E-commerce · Tea & Wellness",
    title: "Blue Gen: Ad Creatives and Video for an E-commerce Tea Brand",
    cardTitle: "Creatives and video for an e-commerce tea brand",
    metaTitle: "Blue Gen: E-commerce Tea Brand Creatives",
    metaDescription:
      "Ad creatives, banners, social posts and video ads SO Digital made for Blue Gen, an e-commerce brand selling butterfly pea flower tea.",
    summary: "Product ad creatives, banners, social media posts and a short video ad for Blue Gen, an e-commerce butterfly pea flower tea brand.",
    image: "/images/work/blue-gen-hero.webp",
    imageAlt: "Three Blue Gen butterfly pea flower tea ad creatives designed by SO Digital",
    services: ["graphic-design", "video-editing"],
    scope: ["Product ad creatives and banners", "Social media post design", "Short video ad"],
    brief:
      "Blue Gen is an e-commerce brand selling caffeine-free butterfly pea flower tea online, as sun-dried flowers in jars and as tea bags in pouches. SO Digital created its ad creatives, banners and social media posts, built around the tea's striking natural blue.",
    approach: [
      "Designed product ad creatives for Blue Gen's tea pouch and jar, each built around one clear message.",
      "Created social media posts showing the tea in use: iced teas, mocktails, desserts and a daily brewing ritual.",
      "Designed benefit-led creatives and infographics for the brand's product listings and ads.",
      "Produced a 10-second vertical video ad for Instagram Reels and Stories.",
    ],
  },
  {
    slug: "sc-solar",
    client: "SC Solar",
    industry: "Solar & Manufacturing",
    title: "SC Solar: Factory Shoot, Brand Film, Reels and Meta Ads Leads",
    cardTitle: "Factory shoot, brand film and reels",
    metaTitle: "SC Solar: Brand Film & Factory Shoot",
    metaDescription:
      "SO Digital filmed at SC Solar Solution Pvt Ltd's factory and edited a brand film and product reels showing how its solar equipment is made.",
    summary: "An on-location shoot at SC Solar's factory, a brand film and product reels, and Meta Ads lead generation for a solar equipment manufacturer.",
    image: "/images/work/sc-solar-hero.webp",
    imageAlt: "Frames from SO Digital's brand film, factory shoot and product reel for SC Solar",
    services: ["videography-reels-shoots", "video-editing", "meta-ads"],
    scope: ["On-location factory shoot", "Brand film editing", "Product reels", "Meta Ads lead generation"],
    brief:
      "SC Solar Solution Pvt Ltd manufactures solar inverters and power systems. SO Digital produced video content that shows the people, process and quality behind its products.",
    approach: [
      "Filmed on location at SC Solar's factory, covering the team, production and testing.",
      "Edited a brand film about the company and its manufacturing operations.",
      "Cut fast-paced product reels for social media from the same footage.",
      "Ran Meta Ads lead-generation campaigns to bring in enquiries.",
    ],
  },
  {
    slug: "kashmiri-assamese-jewellery",
    client: "Kashmiri Assamese Jewellery",
    industry: "Jewellery",
    title: "Kashmiri Assamese Jewellery: Jewellery Photoshoots for a Jewellery Brand",
    cardTitle: "Jewellery product and model photoshoots",
    metaTitle: "Kashmiri Assamese Jewellery Photoshoots",
    metaDescription:
      "Jewellery photoshoots for Kashmiri Assamese Jewellery: bangle and necklace close-ups, studio and outdoor model shoots, an Assamese poster.",
    summary: "Product and model photoshoots for Kashmiri Assamese Jewellery: bangles, necklace sets and earrings shot close up, styled on satin, worn by models indoors and outdoors, and used in a poster in Assamese.",
    image: "/images/work/kashmiri-assamese-jewellery-hero.webp",
    imageAlt: "Kashmiri Assamese Jewellery photos by SO Digital: ruby and white stone bangles in hand, a model wearing an Assamese-style jewellery set, and a lotus pendant necklace with studs",
    services: ["product-photography", "graphic-design"],
    scope: ["Jewellery product photography", "Close-up detail shots of bangles", "Styled flat lays of necklace and earring sets", "Studio and outdoor model shoots", "Poster in Assamese"],
    brief:
      "Kashmiri Assamese Jewellery is a jewellery brand whose range includes stone-set bangles, necklace sets and earrings, with Assamese-style designs in red and green stones. SO Digital does the brand's jewellery photoshoots.",
    approach: [
      "Shot the bangles close up, in hand and on display stands, so customers can see the stone settings and the open cut-out designs.",
      "Styled the necklace and earring sets as flat lays on cream satin with flowers and brass props, keeping the gold tones warm and true to life.",
      "Photographed a model wearing a full set (maang tikka, earrings, necklaces and bangles) so customers can see how the pieces look when worn.",
      "Shot outdoor portraits of a model in pink and purple silk in natural light, styling a crescent pendant necklace, a sunburst pendant on green beads, drop earrings and gold bangles.",
      "Used the shoot in a poster in Assamese, 'Asomiya Gohona: Amar Sanskriti, Amar Gourav' (Assamese jewellery: our culture, our pride), for Assamese-speaking customers.",
    ],
  },
  // From the owner's packaging presentation (28 Dec 2026). It shows mockups and print artwork, with the client's company
  // details and barcode still to come, so nothing here says the pack is printed or on sale.
  {
    slug: "stay-safe",
    updated: "2026-12-28",
    client: "Stay Safe",
    industry: "Personal Care · Packaging",
    title: "Stay Safe: Logo, Product Branding and Packaging Design for Sanitary Pads",
    cardTitle: "Logo, branding and packaging for sanitary pads",
    metaTitle: "Stay Safe: Product Branding & Packaging",
    metaDescription:
      "How SO Digital designed Stay Safe's sanitary pad packaging: logo in nine versions, illustration, patterns, front, back, inner wrapper and print artwork.",
    summary: "A complete product brand for a sanitary pad: the logo, an original illustration, colours, patterns, the outer pack, the inner wrapper and print-ready artwork.",
    image: "/images/work/stay-safe-hero.webp",
    imageAlt: "Stay Safe sanitary pad pack and pink inner wrapper designed by SO Digital, on a pink background",
    services: ["logo-brand-identity", "graphic-design"],
    scope: ["Logo design", "Product branding", "Packaging design", "Illustration", "Patterns", "Print artwork"],
    results: [
      { value: "9", label: "Logo versions, for every background and size" },
      { value: "4", label: "Repeating patterns for packs, cartons and leaflets" },
      { value: "308 × 332 mm", label: "Whole wrapper laid out flat as print artwork" },
    ],
    brief:
      "Sanitary pads are often bought quickly, from a crowded shelf, by someone who doesn't want to stand and read. The pack had to be found fast, feel calm and clean, and say the size and count without any searching.",
    approach: [
      "Drew an original illustration of a relaxed woman whose hair and ribbon form a heart around the name.",
      "Set the name in large navy letters on white, so it reads from a distance.",
      "Showed the product plainly, with its wings and blue core, instead of hiding it.",
      "Kept the size and pad count together in one badge, always in the same corner.",
      "Put the name on the base too, so stacked packs still sell.",
      "Made the inner wrapper pink, so a single pad is easy to spot in a bag.",
      "Added three simple steps on the back, with clear places for product details and the barcode.",
      "Prepared CMYK print files with bleed and cutting lines, editable artwork, patterns, colours and fonts.",
    ],
  },
  // Client confirmed by the owner, 28 Dec 2026. Everything below was checked on the live store that day; its footer says
  // "Website by SO Digital". No sales figures or quotes: add them only when the client or owner sends real ones.
  {
    slug: "luxekart",
    updated: "2026-12-28",
    client: "Luxekart",
    website: "https://luxekartt.shop/",
    websiteTerm: "Online store",
    industry: "E-commerce · Home & Kitchen",
    title: "Luxekart: Shopify Store for Home and Kitchen Essentials",
    cardTitle: "Shopify store for home and kitchen products",
    metaTitle: "Luxekart: Shopify Store for Home & Kitchen",
    metaDescription:
      "Luxekart's Shopify store by SO Digital: a calm homepage, clear product pages with quantity choices, cash on delivery and Shopify's secure checkout.",
    summary: "A Shopify store for a home and kitchen brand, with a calm homepage, clear product pages, cash on delivery and Shopify's secure checkout.",
    image: "/images/work/luxekart-store.webp",
    imageAlt: "Luxekart online store homepage by SO Digital: home and kitchen essentials on a warm cream background",
    services: ["ecommerce-website-development", "web-development", "ui-ux-design"],
    scope: ["Shopify store", "Homepage design", "Product pages", "Cart and checkout"],
    results: [{ value: "Live", label: "Home and kitchen store on Shopify" }],
    brief:
      "Luxekart sells low-priced, practical products such as oil dispensers, dusters and cleaning brushes. Shoppers decide on products like these in seconds, usually on a phone, so the store had to look trustworthy and make buying quick.",
    approach: [
      "Built the store on Shopify, so orders, stock and payments are managed from one dashboard.",
      "Designed a calm cream and green look that sets it apart from crowded discount stores.",
      "Put the bestsellers on the homepage, with an Add to cart button on each.",
      "Put price, quantity, Add to cart and Buy now together at the top of each product page.",
      "Answered the usual worries beside the buy button: returns, cash on delivery, dispatch and secure checkout.",
    ],
  },
  // Scope from the owner, 2 Jan 2027: full digital marketing (shoots, video editing, creatives, Meta Ads). Shop details from
  // the brand's own Facebook page. No results are published because none were given.
  {
    slug: "sreedha",
    updated: "2027-01-02",
    client: "Sreedha",
    website: "https://www.facebook.com/sreedhawow/",
    websiteTerm: "Facebook",
    websiteLabel: "Sreedha “womanly wow”",
    industry: "Fashion · Sarees",
    title: "Sreedha: Full Digital Marketing for a Saree Brand in Dum Dum Park",
    cardTitle: "Reels, banners and Meta Ads for a saree brand",
    metaTitle: "Sreedha: Saree Brand Marketing, Kolkata",
    metaDescription:
      "SO Digital handles full digital marketing for Sreedha, a saree brand in Dum Dum Park, Kolkata: video shoots, reel editing, festive banners and Meta Ads.",
    summary: "Full digital marketing for Sreedha, a saree and kurti brand in Dum Dum Park, Kolkata: video shoots, reel editing, festive banners and Meta Ads, all by one team.",
    image: "/images/work/sreedha-hero.webp",
    imageAlt: "Two Sreedha saree reels and a Christmas banner made by SO Digital",
    services: ["social-media-marketing", "videography-reels-shoots", "video-editing", "graphic-design", "meta-ads"],
    scope: ["Video shoots", "Reel editing", "Banners and creatives", "Meta Ads"],
    brief:
      "Sreedha sells sarees and kurtis for women of all ages from its shop at Dum Dum Park. Every saree shop can post photos of its stock, so the brand needed a reason for people to stop scrolling: stories Bengali women recognise, told in their own language.",
    approach: [
      "Shot the reels inside the shop, with a presenter speaking Bengali in front of the saree shelves.",
      "Built the “Fashion Twin” reel around a wedding-season fear: someone else turns up in the same saree.",
      "Edited “Own the Look” as a countdown of ten sarees, each with its own mood.",
      "Added bold Bengali titles and English subtitles, so the reels make sense with the sound off.",
      "Designed festive banners around the product: a Christmas tree made of sarees, and a New Year 2027 greeting with silks.",
      "Run the brand's Meta Ads on Facebook and Instagram.",
    ],
  },
  // From the owner, 2 Jan 2027: we edit videos for them. Film lengths read from the final files the same day; neither final cut
  // was on the channel yet, so no single film is linked. Place and business from the channel's own description.
  {
    slug: "sona-tour-and-travels",
    updated: "2027-01-02",
    client: "Sona Tour and Travels",
    website: "https://www.youtube.com/@SonaGroupOfIndia",
    websiteTerm: "YouTube",
    websiteLabel: "@SonaGroupOfIndia",
    industry: "Travel & Tourism",
    title: "Sona Tour and Travels: Travel Video Editing for a Howrah Tour Operator",
    cardTitle: "Long travel films for a Howrah tour operator",
    metaTitle: "Sona Tour and Travels: Travel Video Editing",
    metaDescription:
      "SO Digital edits travel films for Sona Tour and Travels, a tour operator in Ramrajatala, Howrah, including Darjeeling and Shimla Manali tour films.",
    summary: "Travel video editing for Sona Tour and Travels (Sona Group Of India), a tour operator in Ramrajatala, Howrah, including long films of its Darjeeling and Shimla Manali tours.",
    services: ["video-editing"],
    scope: ["Travel video editing", "Long-form YouTube films", "Logo and contact details on screen"],
    results: [{ value: "35 min", label: "Of finished travel film across two tours" }],
    brief:
      "Sona Tour and Travels runs tours from Ramrajatala, Howrah, to places such as Darjeeling, Sikkim, North Bengal and Bhutan, and shows real trips on its YouTube channel. Travellers want to see the road, the views and the places before they book, so the films have to be long enough to be honest and edited well enough to keep watching.",
    approach: [
      "Edited the Darjeeling tour film, 20 minutes 47 seconds long.",
      "Edited the Shimla and Manali tour film, 14 minutes 18 seconds long.",
      "Kept the Sona logo and booking number on screen, so a viewer can call while the trip is still on their mind.",
    ],
    episodesTitle: "Watch Sona's travel videos",
    episodes: [{ title: "Sona Group Of India on YouTube", href: "https://www.youtube.com/@SonaGroupOfIndia", note: "the client's own channel. The new Darjeeling and Shimla Manali films are coming soon" }],
  },
  {
    slug: "tumyto",
    client: "Tumyto",
    industry: "Food Delivery · Tiffin Service App",
    title: "Tumyto: Tiffin Service and Food Delivery App for Android and iOS",
    cardTitle: "Tiffin service app on Google Play and the App Store",
    metaTitle: "Tumyto: Tiffin & Food Delivery App",
    metaDescription:
      "SO Digital developed Tumyto, a Kolkata tiffin service and home-food delivery app, live on Google Play and the App Store for iPhone and iPad.",
    summary: "Tumyto is a tiffin service and home-food delivery app for Kolkata, developed by SO Digital and live on Google Play for Android and on the App Store for iPhone and iPad.",
    image: "/images/work/tumyto-hero.webp",
    imageAlt: "Tumyto logo, 'Tummy Matters', in white on orange: the tiffin service app developed by SO Digital",
    services: ["app-development"],
    scope: ["Android app", "iOS app for iPhone and iPad", "Tiffin subscriptions and meal plans", "Order tracking and payments"],
    results: [
      { value: "Android + iOS", label: "Live on Google Play and the App Store" },
    ],
    brief:
      "Tumyto connects people in Kolkata with home-style tiffin providers and local kitchens. Customers needed one simple app to find a tiffin service, try a meal, subscribe to a meal plan and manage it day to day, on both Android and iPhone.",
    approach: [
      "Developed the Tumyto app for Android (Google Play) and iOS (App Store, for iPhone and iPad).",
      "Built tiffin provider discovery, so customers can browse the tiffin services and kitchens near them.",
      "Added the option to try a meal before subscribing, then choose meals day by day on a subscription.",
      "Made it easy to skip or pause meals, so customers only pay for the days they need.",
      "Included live order tracking and several payment options.",
    ],
    // Store listings, shown as buttons on the case study and the app development page.
    app: {
      name: "Tumyto",
      category: "Food & Drink",
      operatingSystem: "Android, iOS",
      stores: [
        { label: "Get Tumyto on Google Play", platform: "Android", href: "https://play.google.com/store/apps/details?id=com.tumyto" },
        { label: "Download Tumyto on the App Store", platform: "iPhone & iPad", href: "https://apps.apple.com/in/app/tumyto/id6748837923" },
      ],
    },
  },
  {
    slug: "carbonex",
    client: "Carbonex",
    industry: "Automotive Services",
    title: "Carbonex: Google Business Profile and Reels for an Engine Care Brand",
    cardTitle: "Google Business Profile and Reels for engine care",
    metaTitle: "Carbonex: Google Business Profile & Reels",
    metaDescription:
      "SO Digital runs Carbonex's Google Business Profile (4.8★, 32 reviews) and edits its Reels: local visibility for a Kolkata engine care brand.",
    summary: "A Google Business Profile we created and maintain (4.8★ from 32 reviews), plus founder-led and presenter-led Reels, for Carbonex, an engine detox service in Kolkata.",
    image: "/images/work/carbonex-hero.webp",
    imageAlt: "Frames from SO Digital's founder and explainer Reels for Carbonex",
    services: ["google-business-profile", "video-editing"],
    scope: ["Google Business Profile setup and management", "Google posts in English, Hindi and Bengali", "Founder talking-head reels", "Presenter explainer reels", "On-screen graphics"],
    results: [
      { value: "4.8★", label: "Google rating from 32 reviews (November 2026)" },
      { value: "3 languages", label: "Google posts in English, Hindi and Bengali" },
    ],
    brief:
      "Carbonex offers professional engine detox and decarbonisation for car and bike owners in South Dumdum, Kolkata. SO Digital created and maintains its Google Business Profile so nearby drivers can find, call and WhatsApp the workshop, and edits its Reels to explain the service simply and put real faces to the brand.",
    approach: [
      "Created Carbonex's Google Business Profile and keep it maintained: photos, a workshop video, the business description, services, hours, WhatsApp and call buttons.",
      "Publish regular Google posts in English, Hindi and Bengali so the profile stays active for local searches.",
      "Edited a founder-led talking-head reel explaining engine decarbonisation.",
      "Edited a presenter-led explainer reel with car and engine B-roll and a location card.",
      "Added on-screen graphics and engine visuals to hold attention to the end.",
    ],
  },
  {
    slug: "fortune-awl",
    videoPagesOnly: true, // owner's request, Jan 2027: shown only from the video service, shoot and watch pages
    client: "Fortune (AWL Agri Business)",
    industry: "FMCG & Food",
    title: "Fortune: Expo and Brand Activation Videos for an FMCG Brand",
    cardTitle: "Expo and activation videos for an FMCG brand",
    metaTitle: "Fortune (AWL): Expo & Activation Videos",
    metaDescription:
      "Expo films and reels SO Digital made at Fortune's stalls at IndusFood 2026 and BIB Expo, plus a Fortune Rice Bran Health activation reel.",
    summary: "Expo films and activation reels for Fortune, AWL Agri Business's food brand, from IndusFood 2026, BIB Expo and a Fortune Rice Bran Health activation.",
    image: "/images/work/fortune-hero.webp",
    imageAlt: "Frames from SO Digital's videos at Fortune's IndusFood 2026 stall, BIB Expo and a product sampling activation",
    services: ["videography-reels-shoots", "video-editing"],
    scope: ["Expo and trade-show films", "Brand activation reels", "Event video editing"],
    brief:
      "Fortune is the edible oil and food brand of AWL Agri Business (formerly Adani Wilmar). SO Digital produced videos from Fortune's stalls at IndusFood 2026 and BIB Expo and from a Fortune Rice Bran Health brand activation.",
    approach: [
      "Produced a stall film from IndusFood 2026 covering the stall, meetings, live cooking demos and visitor moments.",
      "Produced an expo reel from Fortune's stall at BIB Expo.",
      "Produced a brand activation reel for Fortune Rice Bran Health, featuring product sampling.",
    ],
  },
  // Facts from the founders (25 Dec 2026): SO Digital does the sound design for Kolom Kolkata's audio dramas,
  // including "Third Person" and the "Anatabri" series (more Anatabri episodes done, to be posted), and delivers
  // each episode the same day. Episode titles and links checked on the channel the same day.
  {
    slug: "kolom-kolkata",
    updated: "2026-12-25",
    client: "Kolom Kolkata",
    industry: "Digital Media & Storytelling",
    title: "Kolom Kolkata: Sound Design for Bengali Audio Dramas on YouTube and Facebook",
    cardTitle: "Sound design for Bengali audio dramas",
    metaTitle: "Kolom Kolkata: Sound Design for Audio Dramas",
    metaDescription:
      "SO Digital designs the sound for Kolom Kolkata's Bengali audio dramas on YouTube, including Third Person and the Anatabri series, delivered the same day.",
    summary: "Sound design for Kolom Kolkata's Bengali audio dramas on YouTube and Facebook, including “Third Person” and the “Anatabri” series. Every episode is delivered on the same day we get it.",
    website: "https://www.youtube.com/@KolomKolkataOfficial",
    websiteTerm: "YouTube",
    websiteLabel: "@KolomKolkataOfficial",
    services: ["video-editing"],
    scope: ["Sound design for audio dramas", "Sound effects and ambience", "Background music", "Final audio for YouTube and Facebook"],
    results: [
      { value: "Same day", label: "Each episode delivered on the day we receive it" },
    ],
    brief:
      "Kolom Kolkata is a Bengali storytelling channel on YouTube and Facebook, with stories that range from culture and comedy to history, horror and mythology. An audio drama lives or dies on its sound: without it, a story is just a voice reading. SO Digital designs the sound for Kolom Kolkata's audio dramas, so every scene feels like a place the listener can step into.",
    approach: [
      "Designed the sound for “Third Person”, a Bengali emotional story of about 18 minutes.",
      "Designed the sound for the “Anatabri” series, starting with “Kyanchal Table (Part 1)”. We've finished the next episodes too, and Kolom Kolkata will post them soon.",
      "Built each scene with ambience, sound effects and music that follow the story's mood and setting.",
      "Balanced voices, music and effects so the dialogue stays clear on phone speakers and earphones.",
      "Delivered every episode on the same day we received it, so the channel can publish on schedule.",
    ],
    episodesTitle: "Listen to the episodes",
    episodes: [
      { title: "Third Person (থার্ড পার্সন)", href: "https://www.youtube.com/watch?v=KugblhTKWls", note: "Bengali emotional story, on YouTube" },
      { title: "Anatabri: Kyanchal Table (Part 1)", href: "https://www.youtube.com/watch?v=ZKOxStU8Frg", note: "on YouTube" },
      { title: "Kolom Kolkata Official on Facebook", href: "https://www.facebook.com/people/Kolom-Kolkata-Official/61579151897440/", note: "where the stories are also posted" },
    ],
  },
];

// What the general pages (Works, other case studies, llms.txt) may list.
export const publicCaseStudies = caseStudies.filter((c) => !c.videoPagesOnly);

// Three related projects for the foot of a case study: most services in common, then the same field of work.
// Ties go to the next project in the list, so every case study gets linked from others.
export function relatedCaseStudies(cs, count = 3) {
  const words = (c) => new Set(c.industry.split(/[^A-Za-z-]+/).filter((w) => w.length > 3));
  const mine = words(cs);
  const start = caseStudies.indexOf(cs);
  return publicCaseStudies
    .filter((c) => c.slug !== cs.slug)
    .map((c) => ({
      c,
      score: c.services.filter((s) => cs.services.includes(s)).length / Math.max(c.services.length, cs.services.length) + ([...words(c)].some((w) => mine.has(w)) ? 1 : 0),
      gap: (caseStudies.indexOf(c) - start + caseStudies.length) % caseStudies.length,
    }))
    .sort((a, b) => b.score - a.score || a.gap - b.gap)
    .slice(0, count)
    .map((r) => r.c);
}

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
