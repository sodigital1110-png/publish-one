// Four more industries (added 7 Dec 2026 at the owner's request): SaaS and startups, plant nurseries, factories ("plant
// marketing" can mean either kind of plant, so each has its own page) and influencers. Phrases Google India suggests: "saas
// marketing agency india", "digital marketing agency for startups in india", "how to sell plants online in india", "plant nursery
// banner", "digital marketing agency for manufacturing companies", "factory video production company", "influencer management
// agency india", "instagram collaboration charges". Same fields and rules as app/lib/industriesMore.js.

export const moreIndustries2 = [
  // ───────────── SaaS and startups ─────────────
  {
    slug: "saas-startups",
    name: "SaaS, Software & Startups",
    shortName: "SaaS companies and startups",
    metaTitle: "SaaS & Startup Marketing Agency in Kolkata",
    metaDescription:
      "SaaS marketing from Kolkata for startups, software and app companies in India: SEO, demo and explainer videos, Google and LinkedIn content, websites.",
    h1: "SaaS Marketing Agency in Kolkata for Startups, Software and Apps",
    intro:
      "SaaS marketing is getting the right people to try your software, understand it quickly and keep paying. SO Digital does it for early-stage startups, software firms and app companies that can't afford a big SaaS agency yet: search pages for buyers who are comparing, demo and explainer videos, a website that says what you do in one line, and ads that stop when they don't pay back.",
    challenges: [
      "Nobody wakes up wanting software. They search for the problem, or for an alternative to the tool they already hate.",
      "Visitors don't understand what the product does, and founders are too close to it to see why.",
      "Signups look good in a report, but few people come back after the first day.",
      "Agencies that know SaaS are priced for funded companies.",
    ],
    plays: [
      { title: "Say it in one line", text: "Who it's for, what it replaces and what gets better. If a stranger can't repeat it, no advertising will fix it." },
      { title: "Show, don't describe", text: "A short screen-recorded demo on the first screen, and one clip for each main feature." },
      { title: "Own the comparing searches", text: "Pages for “alternative to”, “versus”, “price” and “software for”. Fewer visitors, far more buyers." },
      { title: "Ask for a small step", text: "A free trial, a sample report or a 15-minute call. Not a form with twelve boxes." },
      { title: "Keep them", text: "Welcome emails, how-to videos and a message when someone goes quiet. Keeping a customer is cheaper than finding one." },
    ],
    sections: [
      {
        id: "by-stage",
        h2: "What to spend on at each stage of a startup",
        table: {
          columns: ["Stage", "Do this", "Don't do this yet"],
          rows: [
            ["Idea", "One-page website, waiting list, 20 customer conversations", "Ads"],
            ["First users", "Demo video, founder's LinkedIn, replies in communities", "A rebrand"],
            ["First paying customers", "Case stories, comparison pages, Google Ads on two or three exact searches", "Wide, general keywords"],
            ["Growing", "SEO every month, retargeting, email sequences, reviews on software directories", "Ten channels at once"],
          ],
        },
      },
      {
        id: "saas-seo",
        h2: "SaaS SEO: the pages that bring buyers, not readers",
        list: [
          "“Best software for [type of business]”: be honest about who yours isn't for",
          "“[Big competitor] alternative”: what you do better, what they do better, and the price",
          "“[Feature] software”: one page for each thing people search for by name",
          "Pricing page with real numbers, because people search for it by name and leave if it's hidden",
          "Integrations: a page for each tool you connect to",
          "Help articles Google can read, so support questions bring new visitors too",
          "Clear facts on each page, so ChatGPT and Google's AI answers can quote you",
        ],
        links: [
          { href: "/services/seo-geo-aeo", label: "SEO, GEO and AEO" },
          { href: "/services/ai-seo-services-india", label: "AI SEO in India" },
        ],
      },
      {
        id: "saas-video",
        h2: "SaaS explainer and product demo videos",
        paras: [
          "You need three videos before anything else: a 60-second explainer for the homepage, a two- or three-minute demo for people who are nearly convinced, and a set of 20-second feature clips for ads and LinkedIn. We write the script, record or animate the screens, add captions and cut every size from the same material. The price depends on length, animation and voice-over, and we quote it within 24 hours.",
        ],
        links: [{ href: "/services/video-editing", label: "Video editing and motion graphics" }],
      },
      {
        id: "app-marketing",
        h2: "App marketing for new Android and iPhone apps",
        paras: [
          "For an app, the store page is your website. We improve the title, the first two screenshots and the preview video, then bring installs with Instagram reels, Meta and Google app ads and local tie-ups. The number we watch isn't installs. It's how many people open the app again a week later.",
        ],
        links: [{ href: "/services/app-development", label: "App development" }],
      },
    ],
    work: {
      text: "We build products as well as market them: Tumyto, a tiffin and home-food app for Kolkata, was developed by SO Digital and is live on Google Play and the App Store.",
      cases: ["tumyto"],
    },
    essentials: {
      title: "SaaS launch checklist",
      items: [
        "One-line promise at the top of the website",
        "Demo video that works without sound",
        "Price, or a clear starting price, on its own page",
        "Analytics that track signup, first use and payment separately",
        "Three comparison or “alternative to” pages",
        "Welcome emails for the first seven days",
        "A founder's LinkedIn profile that mentions the product",
      ],
    },
    serviceAngles: [
      { service: "seo-geo-aeo", heading: "SEO for SaaS companies", text: "Comparison, pricing and feature pages for people ready to choose. SEO plans start at ₹1,999 a month." },
      { service: "web-development", heading: "SaaS website design", text: "A fast site that explains the product in seconds. Starter websites from ₹4,999." },
      { service: "video-editing", heading: "SaaS explainer and demo videos", text: "Scripted, captioned and cut for your homepage, ads and LinkedIn." },
      { service: "google-ads", heading: "Google Ads for software companies", text: "A small budget on the exact searches buyers make, and nothing else." },
      { service: "ui-ux-design", heading: "UI/UX design for SaaS products", text: "Onboarding and dashboards people understand without a call." },
      { service: "crm-marketing", heading: "Email onboarding for SaaS", text: "Welcome, how-to and win-back emails that keep users from drifting away." },
    ],
    faqs: [
      { q: "What is SaaS marketing?", a: "Marketing for software sold as a subscription. The work doesn't stop at the sale: you have to get people to try it, use it and keep renewing, so product videos, search pages and emails matter more than a single campaign." },
      { q: "Is there a SaaS marketing agency in Kolkata?", a: "Yes. SO Digital is in Krishnapur, close to Salt Lake Sector V and New Town, where many of Kolkata's software companies are. We work with startups elsewhere in India online." },
      { q: "How much does a SaaS marketing agency charge in India?", a: "It varies hugely with the scope. At SO Digital, SEO starts at ₹1,999 a month, a starter website is ₹4,999, reel edits are ₹299 and the rest is quoted within 24 hours. Start with one or two things that match your stage." },
      { q: "Have you marketed SaaS products before?", a: "Our published client work is mainly for brands, institutes and manufacturers, along with the Tumyto app, which we developed. If you need a team with a long list of funded SaaS clients, we'll tell you so. If you need good pages, videos and ads at a startup's budget, that's what we do." },
      { q: "Do you work with early-stage startups?", a: "Yes. We'd rather do one small job well, such as a demo video or a landing page, and grow with you than sell a large plan you can't afford." },
    ],
    services: ["seo-geo-aeo", "web-development", "video-editing", "google-ads", "ui-ux-design", "app-development", "crm-marketing"],
  },

  // ───────────── Plant nurseries ─────────────
  {
    slug: "plant-nurseries",
    name: "Plant Nurseries, Florists & Garden Shops",
    shortName: "plant nurseries and florists",
    metaTitle: "Plant Nursery Marketing in Kolkata",
    metaDescription:
      "Plant marketing for nurseries, florists and garden shops in Kolkata: sell plants online, WhatsApp catalogues, reels from ₹299, banners from ₹199, websites.",
    h1: "Plant Nursery Marketing in Kolkata: Sell More Plants, Online and at the Gate",
    intro:
      "People buy plants with their eyes, then worry they'll kill them. Good plant marketing handles both: photos and reels that make someone want the plant, and simple care advice that makes them brave enough to take it home. SO Digital does this for nurseries, florists, garden shops, terrace gardeners and landscapers in and around Kolkata.",
    challenges: [
      "Your stock changes every week, so a website nobody updates is out of date by Sunday.",
      "Plants photographed at noon under a green net look dull, even the beautiful ones.",
      "Most buying happens in a few months of the year, and the rest is quiet.",
      "Customers compare your price with a big online nursery without seeing that your plant is three times the size.",
    ],
    plays: [
      { title: "Be on the map", text: "A Google profile with the gate, the parking and this week's plants. People search “nursery near me” on a Sunday morning and go." },
      { title: "Show the size", text: "Put a hand, a chair or a person in every photo. It's the fastest way to justify your price against a tiny courier plant." },
      { title: "Teach in 30 seconds", text: "One reel, one plant: how much sun, how much water, what goes wrong. Those get saved and shared." },
      { title: "Sell on WhatsApp", text: "A catalogue of what's in stock today, with pot size and price. Update it on Friday, before the weekend rush." },
      { title: "Sell to buildings, not only people", text: "Offices, cafés, schools, housing complexes and event decorators buy fifty plants at a time and come back." },
    ],
    sections: [
      {
        id: "sell-plants-online",
        h2: "How to sell plants online in India, step by step",
        list: [
          "Start with ten hardy plants that travel well: snake plant, ZZ, pothos, jade, aloe, rubber plant, peace lily, areca, adenium and succulents",
          "Sell inside your own city first, on your own bike or van, before you try couriers",
          "Photograph each in soft morning light, with something to show its size",
          "Write what people fear: how much sun, how often to water, is it safe for pets",
          "Sell sets, such as “five for a dark room” or “balcony starter”. They're easier to choose and worth delivering",
          "Promise a replacement if it arrives damaged, and say what photo you need",
          "Add care cards in Bengali or English, with your WhatsApp number, to every pot",
        ],
        paras: ["You can start on WhatsApp and Instagram for free, and build a website once you're getting more orders than you can track by hand."],
      },
      {
        id: "website-or-marketplace",
        h2: "Plant selling website, WhatsApp or marketplace?",
        table: {
          columns: ["", "WhatsApp and Instagram", "Your own website", "Online marketplace"],
          rows: [
            ["Cost to start", "Free", "From ₹4,999 for a starter site; an online store is quoted", "Often free to list, then a cut of each sale"],
            ["You get", "Chats and local orders", "Google visitors, orders while you sleep, your own brand", "Their customers"],
            ["You lose", "Time answering “price?”", "A few weeks to build it", "Part of your margin, and the customer's phone number"],
            ["Best for", "Every nursery, from day one", "Nurseries with delivery sorted out", "Pots, seeds, tools and fertiliser"],
          ],
        },
        links: [
          { href: "/services/ecommerce-website-development", label: "Online store development" },
          { href: "/website-under-5000", label: "A website for ₹4,999" },
        ],
      },
      {
        id: "season",
        h2: "A Kolkata nursery's marketing calendar",
        table: {
          columns: ["Months", "People want", "Post and promote"],
          rows: [
            ["October–November", "Winter seedlings, chrysanthemum, dahlia, marigold", "“Plant now” reels and seedling price lists"],
            ["December–February", "Flowering plants, flower shows, gifts", "Colour. Your busiest photos and weekend timings"],
            ["March–May", "Plants that survive the heat, shade nets, pots", "Summer care tips, indoor plants, terrace cooling"],
            ["June–August", "Fruit trees, creepers, Rath Yatra and Banamahotsav planting", "Monsoon planting offers and school or club orders"],
            ["September", "Puja gifting and home decoration", "Gift hampers, office orders, decorators"],
          ],
        },
      },
      {
        id: "banner",
        h2: "Plant nursery banners, boards and logo design",
        paras: [
          "A nursery board has to be read from a moving auto. Use the name, one word that says “plants” in Bengali and English, and a phone number big enough to copy. Inside, small price tags and care signs sell more than one big banner. We design banners, flex boards, plant tags, care cards and logos, from ₹199 a design.",
        ],
        links: [
          { href: "/services/graphic-design", label: "Banner and poster design" },
          { href: "/services/logo-brand-identity", label: "Logo design" },
        ],
      },
      {
        id: "florist-landscaping",
        h2: "Flower shop and landscaping marketing",
        paras: [
          "Florists live on dates: Valentine's Day, wedding season, anniversaries and Puja. Collect customers' important dates and message them three days before. Landscapers and terrace-garden designers should film the same terrace on day one and day sixty, because that one video can bring work for a year.",
        ],
        links: [
          { href: "/services/whatsapp-marketing", label: "WhatsApp marketing" },
          { href: "/reel-shoot-kolkata", label: "Book a reel shoot" },
        ],
      },
    ],
    essentials: {
      title: "Plant nursery checklist",
      items: [
        "Google profile with the right pin: nurseries are often marked on the wrong lane",
        "Opening hours, especially Sunday",
        "WhatsApp catalogue updated every week",
        "Photos with something to show size",
        "Price and name tag on every plant",
        "Care card with your phone number in every bag",
        "Delivery areas and charge, written clearly",
      ],
    },
    serviceAngles: [
      { service: "google-business-profile", heading: "Google Maps for plant nurseries", text: "Be the nursery people find on Sunday morning." },
      { service: "whatsapp-marketing", heading: "WhatsApp catalogue for nurseries", text: "This week's plants, sizes and prices, ready to forward." },
      { service: "video-editing", heading: "Plant care reels", text: "Send phone clips in Bengali, Hindi or English and get finished reels from ₹299." },
      { service: "graphic-design", heading: "Nursery banners and plant tags", text: "Boards, price tags, care cards and festival posters from ₹199." },
      { service: "ecommerce-website-development", heading: "Plant selling websites", text: "Sell plants, pots and hampers with delivery areas built in." },
      { service: "meta-ads", heading: "Facebook ads for nurseries", text: "Show winter flowers to people within ten kilometres, in November." },
    ],
    faqs: [
      { q: "How can I promote my plant nursery?", a: "Fix your Google Maps listing first, then keep a weekly WhatsApp catalogue and post one short plant-care reel at a time. Add a small local ad before the winter season. All of it can start on a small budget." },
      { q: "How do I sell plants online from home?", a: "Pick ten hardy plants, photograph them well, list them on WhatsApp and Instagram with size and price, and deliver inside your own city first. Move to a website when orders become hard to track." },
      { q: "How much does a plant selling website cost?", a: "A starter website that shows your plants and takes WhatsApp orders is ₹4,999. A full online store with payments and delivery charges is quoted on the number of products, within 24 hours." },
      { q: "Can you design a plant nursery banner in Bengali?", a: "Yes. Banners, flex boards, plant tags and posters in Bengali, English or Hindi, from ₹199 a design." },
      { q: "Do you market landscapers and terrace-garden designers?", a: "Yes. Before-and-after reels, a portfolio website and Google Ads for people searching for terrace gardens in Kolkata." },
    ],
    services: ["google-business-profile", "whatsapp-marketing", "video-editing", "graphic-design", "ecommerce-website-development", "meta-ads"],
  },

  // ───────────── Factories ─────────────
  {
    slug: "manufacturing-plants",
    name: "Factories & Manufacturing Plants",
    shortName: "factories and manufacturers",
    metaTitle: "Manufacturing & Factory Marketing in Kolkata",
    metaDescription:
      "Marketing for factories and manufacturing plants in Kolkata: factory video shoots, product catalogues, B2B leads, dealer enquiries, websites and SEO.",
    h1: "Digital Marketing for Manufacturing Plants and Factories in Kolkata",
    intro:
      "A buyer who has never visited your plant has to decide whether you're real. Industrial marketing answers that before the first call: a film of the factory floor, a website with proper specifications, a catalogue they can forward to their boss, and enquiries from dealers and purchase managers. SO Digital does this for manufacturers in Kolkata, Howrah and across West Bengal.",
    image: "/images/work/sc-solar-hero.webp",
    imageAlt: "Frames from SO Digital's brand film, factory shoot and product reel for SC Solar",
    challenges: [
      "Your best proof, the plant itself, is behind a gate where buyers can't see it.",
      "The website is ten years old, or it's a listing on a B2B portal next to your competitors.",
      "Portal leads go to five suppliers at once, so every call starts with “What's your lowest price?”",
      "The sales team sends blurred phone photos on WhatsApp because there's nothing better.",
    ],
    plays: [
      { title: "Film the plant", text: "Machines, people, testing and packing. One day's shoot gives you a company film, product reels and photos for two years." },
      { title: "Put the specifications online", text: "A page per product with sizes, capacity, materials and a photo. Engineers search by specification, not by slogan." },
      { title: "Make a catalogue that travels", text: "A light PDF and a printed one. Purchase managers forward it, so the phone number goes on every page." },
      { title: "Go and find buyers", text: "Google Ads on exact product searches, and Meta Ads for dealers and distributors by district." },
      { title: "Follow up for months", text: "Industrial orders are slow. A simple CRM and a monthly update keep you in the room." },
    ],
    sections: [
      {
        id: "by-plant",
        h2: "Marketing ideas by type of plant",
        table: {
          columns: ["Your plant", "Who you need to reach", "Start with"],
          rows: [
            ["Packaged drinking water or RO plant", "Offices, caterers, dealers, housing complexes", "Google Maps, WhatsApp ordering, vehicle and jar branding"],
            ["Solar equipment", "Installers, institutions, homeowners", "Factory film and lead ads"],
            ["Rice, flour, oil or food processing", "Distributors, exporters, retail chains", "Hygiene and process film, packaging design"],
            ["Plastic, packaging or printing", "Other factories", "Specification pages, Google Ads, catalogue"],
            ["Engineering, casting or fabrication", "Purchase managers in other cities", "Machine list, capacity page, project photos"],
            ["Ready-mix, bricks or cement products", "Builders and contractors nearby", "Google profile, site reels, dealer board"],
            ["Garments, hosiery or leather", "Wholesalers and brands", "Product photography, catalogue, WhatsApp"],
            ["Chemicals, paints or pharma", "Stockists and institutions", "Product pages and explainer videos"],
          ],
        },
      },
      {
        id: "factory-video",
        h2: "Factory video shoot and plant film production",
        paras: [
          "We plan the shoot with your plant manager so production doesn't stop. We film when the light and the machines are right, keep to your safety rules, and leave out anything you don't want a rival to see. From the same day you get a company film for meetings and expos, short product reels, a recruitment clip and still photographs.",
        ],
        list: [
          "The raw material coming in, the process, the testing and the dispatch",
          "The people who make it, by name if they agree",
          "Close-ups of quality checks, because that's what buyers pause on",
          "Versions with Bengali, Hindi or English titles",
          "A vertical cut for WhatsApp and a wide one for the meeting room",
        ],
        links: [
          { href: "/videos/sc-solar-manufacturing-film", label: "Watch the SC Solar manufacturing film" },
          { href: "/services/drone-shoots", label: "Drone shoots" },
          { href: "/services/videography-reels-shoots", label: "Corporate video shoots" },
        ],
      },
      {
        id: "dealers",
        h2: "Finding dealers, distributors and bulk buyers",
        paras: [
          "To appoint dealers, advertise the opportunity instead of the product: what they invest, what they sell, which areas are open and what support you give. A Meta lead ad shown district by district works well for this. For bulk buyers, Google Ads on exact product names bring fewer calls, but from people with a requirement in hand.",
        ],
        links: [
          { href: "/services/lead-generation", label: "Lead generation" },
          { href: "/b2b-digital-marketing-agency-kolkata", label: "B2B digital marketing" },
          { href: "/services/crm-software", label: "CRM for dealers and orders" },
        ],
      },
      {
        id: "expo",
        h2: "Before, during and after a trade expo",
        list: [
          "Before: catalogue, standees, a short film for the stall screen and messages inviting old customers",
          "During: a reel every day from the stall, and every visiting card saved the same evening",
          "After: a stall film on LinkedIn within the week, and a follow-up to every visitor while they still remember you",
        ],
        links: [
          { href: "/brochure-design-kolkata", label: "Brochure and catalogue design" },
          { href: "/works/fortune-awl", label: "Our expo films for Fortune" },
        ],
      },
    ],
    caseStudy: "sc-solar",
    proof: [
      "Filmed on location at SC Solar's factory: the team, production and testing",
      "Edited a brand film and product reels from the same footage",
      "Ran Meta Ads lead-generation campaigns to bring in enquiries",
    ],
    moreCaseStudies: ["fortune-awl"],
    essentials: {
      title: "Manufacturer's marketing checklist",
      items: [
        "Company film under two minutes",
        "A page for each product, with specifications",
        "Catalogue as a light PDF, with the phone number on every page",
        "Google profile for the plant and the office",
        "Photos of machines, testing and dispatch taken this year",
        "One person responsible for replying to enquiries the same day",
      ],
    },
    serviceAngles: [
      { service: "videography-reels-shoots", heading: "Factory video shoots", text: "Company films, product reels and photographs from one planned day." },
      { service: "web-development", heading: "Websites for manufacturers", text: "Product and specification pages buyers can search, from ₹4,999 for a starter site." },
      { service: "lead-generation", heading: "Lead generation for manufacturers", text: "Dealer, distributor and bulk enquiries, sent to your team at once." },
      { service: "seo-geo-aeo", heading: "SEO for manufacturing companies", text: "Found by product name and specification, not only by your company name." },
      { service: "graphic-design", heading: "Catalogues and packaging design", text: "Brochures, data sheets, boxes, labels and expo panels." },
      { service: "crm-software", heading: "CRM for manufacturers", text: "Dealers, quotations, orders and follow-ups in one place." },
    ],
    faqs: [
      { q: "Does digital marketing work for manufacturing companies?", a: "Yes, but differently. You won't get a hundred orders from a reel. You'll get buyers who already trust you when they call, dealers from districts you've never visited, and enquiries that weren't sent to five rivals at the same time." },
      { q: "How much does a factory video shoot cost in Kolkata?", a: "It depends on the location, the number of days, drone shots and how many videos you want from it. Tell us about your plant and we'll send a fixed quote within 24 hours." },
      { q: "Will filming stop our production?", a: "It shouldn't. We plan the order of shots with your plant manager and film around the work." },
      { q: "Can you market a mineral water or RO plant?", a: "Yes. A Google Maps listing, WhatsApp ordering, label and jar design, vehicle branding and small local ads to offices and housing complexes suit it well." },
      { q: "Do you shoot outside Kolkata?", a: "Yes, across West Bengal, and further on request. Travel is shown as a separate line in the quote." },
    ],
    services: ["videography-reels-shoots", "web-development", "lead-generation", "seo-geo-aeo", "graphic-design", "crm-software"],
  },

  // ───────────── Influencers and creators ─────────────
  {
    slug: "influencers-creators",
    name: "Influencers, YouTubers & Artists",
    shortName: "influencers and content creators",
    metaTitle: "Influencer Page Management in Kolkata",
    metaDescription:
      "Influencer page marketing and management in Kolkata: reel editing from ₹299, posts from ₹199, media kits, YouTube channel and song promotion support.",
    h1: "Influencer Page Management and Marketing in Kolkata",
    intro:
      "You became a creator to make things, and now half your day goes on captions, editing and replying to “price please”. SO Digital takes that half. We edit reels, design posts and thumbnails, plan the calendar, build your media kit and website, and help influencers, YouTubers, singers, dancers and artists in Kolkata turn a following into paid work.",
    challenges: [
      "Editing takes longer than filming, so you post less than you'd like.",
      "Brands message you, ask your rate and disappear, because there's nothing to send them.",
      "Views jump one week and vanish the next, and you don't know why.",
      "Your whole income sits on one app that can change its mind.",
    ],
    plays: [
      { title: "Pick a lane", text: "People follow someone for one reason. Choose yours and let everything else be seasoning." },
      { title: "Batch it", text: "Film eight reels in one afternoon. We edit them through the month, so you never post in a panic." },
      { title: "Look bookable", text: "A bio that says what you do and where, a highlight called “Collabs”, and a media kit in one link." },
      { title: "Own something", text: "A website, an email list or a YouTube channel, so a blocked account isn't the end of your career." },
      { title: "Ask properly", text: "A list of twenty brands you already use, and a short message to each. Waiting isn't a strategy." },
    ],
    sections: [
      {
        id: "page-management",
        h2: "What influencer page management includes",
        table: {
          columns: ["Work", "What we do", "Price"],
          rows: [
            ["Reel editing", "Cuts, captions, music, hook and cover", "From ₹299 a reel"],
            ["Posts, carousels and thumbnails", "Designed in your own style", "From ₹199 a design"],
            ["Calendar and captions", "Ideas, captions, hashtags and posting times", "Quoted by the month"],
            ["Inbox", "Sorting brand messages from the rest, with replies you approve", "Quoted by the month"],
            ["Media kit", "Who follows you, what you offer, past work and contact", "Quoted"],
            ["Website in your name", "Portfolio, press and booking form", "From ₹4,999"],
            ["Filming", "A videographer for a half or full day", "Quoted"],
          ],
        },
        links: [
          { href: "/reel-editing-price", label: "Reel editing price list" },
          { href: "/social-media-handling-charges", label: "Page handling charges" },
          { href: "/videographer-kolkata", label: "Book a videographer" },
        ],
      },
      {
        id: "collaboration-charges",
        h2: "Instagram collaboration charges: how to set your price",
        paras: [
          "Don't price by followers alone. Work it out from what you give:",
        ],
        list: [
          "Your time: planning, travel, filming, editing and changes. Give your hour a value and add it up",
          "Your reach: the average views of your last ten reels, not your best one",
          "The format: a story disappears, a reel stays. Charge differently",
          "Reuse: if the brand wants to run your face as an ad, that costs extra, for a fixed number of weeks",
          "Exclusivity: if you can't work with a rival for a month, that month has a price",
          "A minimum you won't go below, decided before they ask",
        ],
      },
      {
        id: "youtube",
        h2: "YouTube channel management for creators",
        paras: [
          "YouTube pays back slowly and for longer. We help with topics people search for, titles, thumbnails, editing, Shorts cut from long videos, descriptions and a monthly look at where viewers leave. You keep the channel, the login and the income.",
        ],
        links: [
          { href: "/services/social-media-marketing#youtube-channel-management", label: "YouTube channel management" },
          { href: "/services/video-editing", label: "YouTube video editing" },
        ],
      },
      {
        id: "song-promotion",
        h2: "Song, music video and artist promotion",
        paras: [
          "For singers, bands, dancers, theatre groups and independent film-makers, we cut ten or more short clips from one song or performance, find the five seconds people will hum, design the poster and lyric video, run small ads to listeners of similar artists, and brief dance and lip-sync creators. We don't sell views. Bought views leave, and the platform notices.",
        ],
        links: [
          { href: "/services/influencer-marketing", label: "Work with other creators" },
          { href: "/industries/yoga-dance-music-classes", label: "Dance and music schools" },
        ],
      },
    ],
    essentials: {
      title: "Creator's page checklist",
      items: [
        "Bio: what you make, where you are, how to book you",
        "Business email in the bio, checked every day",
        "Three pinned posts that show your best work",
        "Media kit ready to send within a minute",
        "Two-step login switched on, and the recovery phone in your own name",
        "Your reels backed up somewhere that isn't Instagram",
      ],
    },
    serviceAngles: [
      { service: "video-editing", heading: "Reel editing for influencers", text: "Send clips on WhatsApp or Drive. Finished reels from ₹299, usually in 24 to 48 hours." },
      { service: "social-media-marketing", heading: "Instagram page handling for creators", text: "Calendar, captions, posting and inbox, so you can go and make things." },
      { service: "personal-branding", heading: "Personal branding for creators", text: "Know what you're known for, and look like it everywhere." },
      { service: "graphic-design", heading: "Thumbnails, carousels and media kits", text: "A style people recognise before they see your name. From ₹199." },
      { service: "web-development", heading: "Websites for influencers and artists", text: "Portfolio, press and bookings under your own name, from ₹4,999." },
      { service: "influencer-marketing", heading: "Brand collaborations", text: "We also run campaigns for brands. Send us your page and city so we know you exist." },
    ],
    faqs: [
      { q: "What does an influencer management agency do?", a: "It handles the work around your content: editing, design, posting, replying, a media kit and pitching to brands. Some agencies sign you exclusively and take a share of your deals. We work the other way: you pay only for the work you want done." },
      { q: "How much does influencer page management cost?", a: "Reel editing starts at ₹299 and post designs at ₹199. Monthly handling is quoted on how many reels, posts and messages you have, within 24 hours." },
      { q: "Will you grow my followers?", a: "We can't promise a number, and nobody honest can. Better hooks, steady posting and a clear subject usually raise views, and followers come after. We never buy followers." },
      { q: "Can you get me brand deals?", a: "We'll prepare your media kit, rate card and pitch messages, and we keep creators in mind for our own clients' campaigns. We can't guarantee deals." },
      { q: "Do I have to give you my password?", a: "Not for most work. You can send clips and post yourself, or give access through Meta Business Suite without sharing your password." },
    ],
    services: ["video-editing", "social-media-marketing", "personal-branding", "graphic-design", "web-development", "influencer-marketing"],
  },
];
