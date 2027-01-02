// Fourth pass (7 Dec 2026), from the keyword-gap research: searches Google India suggests that fit a page the site already
// has, so they get a section or an answer there instead of a page of their own ("meta ads expert in kolkata", "jewellery
// website design company in kolkata", "gmb listing price", "reel shoot price", "wedding video mixing price"). Same rules as
// the other keyword files: only the published prices, no new client claims. Merged in app/lib/services.js.

export const keywordAdditions4 = {
  "social-media-marketing": {
    updated: "2026-12-28",
    sections: [
      {
        id: "management-company",
        h2: "Social media management company in Kolkata: profile and account handling",
        paras: [
          "Social media management means someone looks after your profile every week, so it never goes quiet. We handle Instagram, Facebook, LinkedIn, YouTube and your WhatsApp catalogue for businesses in Kolkata. For Sougata Sir's Edutorial, student enquiries tripled and organic reach grew three times within 60 days, through ads, SEO, content and social media together.",
        ],
        table: {
          columns: ["Part of the job", "What we do", "What you do"],
          rows: [
            ["Profile set-up", "Name, bio, highlights, contact buttons, cover", "Approve it once"],
            ["Monthly plan", "Topics, offers and festival dates", "Tell us what's new in your business"],
            ["Posts and reels", "Design from ₹199, reel edits from ₹299", "Send photos and phone clips, or book a shoot"],
            ["Posting", "On schedule, with captions", "Nothing"],
            ["Comments and messages", "Replies, if you want us to", "Answer price or stock questions"],
            ["Report", "Reach, messages and what to change", "Ten minutes on a call"],
          ],
        },
        links: [
          { href: "/social-media-handling-charges", label: "Page handling charges and monthly costs" },
          { href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial" },
        ],
      },
      {
        id: "youtube-channel-management",
        h2: "YouTube channel management",
        paras: [
          "If you have something to teach, show or explain, YouTube keeps bringing viewers long after a reel is forgotten. We can run your channel for you: topic ideas people search for, titles and thumbnails, editing, uploads, descriptions, Shorts cut from each video, and a monthly look at what worked. You record; we do the rest.",
        ],
        links: [
          { href: "/services/video-editing", label: "YouTube video editing" },
          { href: "/services/personal-branding", label: "Personal branding" },
        ],
      },
      {
        id: "content-creation",
        h2: "Content creation agency in Kolkata",
        paras: [
          "If you can post but have nothing to post, you need content rather than management. We plan, shoot, design and edit a month's photos, reels and posts in one go and hand them over ready to use. Posts start at ₹199, reel edits at ₹299, and shoots are quoted by the day.",
        ],
        links: [
          { href: "/social-media-handling-charges", label: "Instagram and Facebook page handling charges" },
          { href: "/facebook-instagram-boosting-price", label: "Boosting and promotion price" },
          { href: "/services/influencer-marketing", label: "Influencer marketing" },
          { href: "/industries/influencers-creators", label: "For influencers and creators" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which is the best social media management company in Kolkata?",
        a: "Pick the one whose client pages you'd follow yourself. Ask to see three live pages they manage now, who writes the replies, and what a normal month includes. SO Digital manages Sougata Sir's Edutorial's pages, and you can see the work and results in the case study.",
      },
      {
        q: "What are social media handling charges per month in India?",
        a: "They vary a lot, because “handling” can mean four posts or a full team. Ask what's included: number of posts and reels, who shoots and edits, replies to messages, and ad management. We quote on those within 24 hours. As a guide, our designs start at ₹199 and reel edits at ₹299 each.",
      },
    ],
  },

  "meta-ads": {
    sections: [
      {
        id: "meta-ads-expert",
        h2: "Hire a Meta Ads expert in Kolkata",
        paras: [
          "A Meta Ads expert does more than press Boost. The job is to choose the right objective, test several creatives, keep the pixel and lead tracking honest, and stop spending on ads that bring clicks but no customers. Before you hire anyone, ask to see a real Ads Manager screenshot with the cost per result, like the ones on this page, and ask who makes the ad videos and designs.",
          "If you need a Meta and Google Ads expert, the same team handles both: Google for people already searching for you, Facebook and Instagram for people who haven't heard of you yet.",
        ],
        links: [
          { href: "/services/google-ads", label: "Google Ads expert in Kolkata" },
          { href: "/facebook-instagram-boosting-price", label: "Facebook and Instagram boosting price" },
        ],
      },
    ],
  },

  "google-business-profile": {
    faqs: [
      {
        q: "What is the GMB listing price? How much are Google Map listing charges?",
        a: "Google charges nothing for a Google My Business or Google Map listing, in India or anywhere else. If someone calls and says you must pay Google to keep your listing, it's not Google. What an agency charges for is the work: setting the profile up properly, verification help, photos, posts and reviews. We quote that within 24 hours, after looking at your listing.",
      },
    ],
  },

  "ecommerce-website-development": {
    updated: "2026-12-28",
    sections: [
      {
        id: "luxekart",
        h2: "A Shopify store we built: Luxekart",
        paras: [
          "Luxekart sells home and kitchen products such as oil dispensers, dusters and cleaning brushes. Its Shopify store has quantity choices on the product page, cash on delivery and Shopify's secure checkout. You can open it and go through the whole buying process yourself.",
        ],
        links: [
          { href: "/works/luxekart", label: "Luxekart case study" },
          { href: "/shopify-developer-kolkata", label: "Shopify store cost" },
          { href: "https://luxekartt.shop/", label: "Visit the Luxekart store ↗" },
        ],
      },
      {
        id: "jewellery-website",
        h2: "Jewellery website design in Kolkata",
        paras: [
          "Nobody buys jewellery from a small, dark photo. A jewellery website has to let people look closely, trust the shop and ask a question before they spend. If the pieces are expensive, the best button is often not “Add to cart” but “Ask on WhatsApp” or “Book a visit”.",
        ],
        list: [
          "Large photos that zoom, with the piece worn by a model so the size is clear",
          "Weight, purity and stone details for every piece, and prices you can update as the gold rate changes",
          "Filters that match how people shop: bridal, daily wear, bangles, earrings, under a budget",
          "WhatsApp enquiry on each product, with the design code filled in",
          "Your shop's address, hours and photos, because many customers look online and buy in person",
        ],
        links: [
          { href: "/works/kashmiri-assamese-jewellery", label: "Our jewellery photoshoots" },
          { href: "/services/product-photography", label: "Jewellery photography" },
        ],
      },
    ],
  },

  "videography-reels-shoots": {
    updated: "2026-12-27",
    sections: [
      {
        id: "shoot-areas",
        h2: "Video shoots across Kolkata: where we film",
        paras: [
          "Our office is in Krishnapur, near VIP Road, and our crew comes to you. The area decides more than travel: light, noise, parking and permission are different in each one, so we plan for them before the day.",
        ],
        table: {
          columns: ["Area", "Shoots that suit it", "What we plan for"],
          rows: [
            ["Salt Lake and Sector 5", "Company profiles, founder interviews, office tours", "Building permission and quiet rooms"],
            ["New Town and Rajarhat", "Property videos, showrooms, cafés, car deliveries", "Wind on open roads, late afternoon light"],
            ["Park Street and central Kolkata", "Restaurants, showrooms, street-style reels", "Crowds and parking, so we start early"],
            ["South Kolkata: Gariahat, Behala, Garia", "Boutiques, jewellery, salons, coaching centres", "Small shops, so a small crew and compact lights"],
            ["Dum Dum, Lake Town and VIP Road", "Clinics, workshops, sweet shops, events", "Traffic noise when someone speaks"],
            ["Howrah", "Factories, warehouses, machinery", "Production timings and safety gear"],
            ["Barasat and Barrackpore", "Schools, nursing homes, showrooms", "One full day, so travel is worth it"],
          ],
        },
      },
      {
        id: "ad-shoot",
        h2: "Ad shoots and product videos for brands",
        paras: [
          "An ad has one job: make someone want one thing. For Blue Gen we made a 10-second video ad that shows a tired workday, the tea pouch and a cup turning bright blue, then a 56-second version with a presenter. We plan the hook first, then film several openings, so you can test which one sells.",
        ],
        links: [
          { href: "/works/blue-gen", label: "Blue Gen video ads" },
          { href: "/services/meta-ads", label: "Run the ad on Instagram and Facebook" },
        ],
      },
      {
        id: "reel-shoot",
        h2: "Just need a reel shoot?",
        paras: [
          "For a single Instagram reel, a car or bike delivery, a shop opening or a batch of reels from one visit, you don't need a full production. See how we price short reel shoots and what to send us for a quote.",
        ],
        links: [
          { href: "/reel-shoot-kolkata", label: "Reel shoot in Kolkata: price and ideas" },
          { href: "/factory-video-shoot-kolkata", label: "Factory and industrial video shoots" },
          { href: "/expo-event-video-shoot-kolkata", label: "Expo stall and corporate event shoots" },
          { href: "/videographer-kolkata", label: "Videographer for events, birthdays and family occasions" },
          { href: "/reel-editing-price", label: "Reel editing price list" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which is the best video production company in Kolkata?",
        a: "Watch finished films before you compare prices. Ask who will shoot and who will edit, how many final videos you'll get, and whether changes are included. SO Digital has made videos for Fortune (AWL Agri Business), SC Solar, Carbonex and Blue Gen, and you can watch them on this site.",
      },
      {
        q: "Is there a video shoot company near me in Kolkata?",
        a: "SO Digital's office is in Krishnapur, close to Salt Lake, New Town, Dum Dum and Lake Town. Our crew travels across Kolkata and Howrah, so tell us the place, date and what you want filmed, and we'll quote within 24 hours.",
      },
    ],
  },

  "video-editing": {
    updated: "2026-12-28",
    sections: [
      {
        id: "editor-near-me",
        h2: "Looking for a video editor near you in Kolkata?",
        paras: [
          "You don't have to sit beside your editor any more. Send clips on Google Drive or WhatsApp from Garia, Barasat or Howrah, and the first cut comes back to your phone. If you'd rather meet, our office is in Krishnapur, near VIP Road, close to Salt Lake, New Town, Dum Dum and Lake Town.",
        ],
        table: {
          columns: ["You need", "Send us", "You get"],
          rows: [
            ["A reel", "Phone clips and the song you like", "A vertical reel with captions, from ₹299"],
            ["A YouTube video", "The full recording and your channel link", "A tighter edit, titles, and Shorts from it"],
            ["An event or wedding edit", "All cards or a Drive folder", "A highlights film, a full video, or both"],
            ["An ad", "Product clips and the offer", "Several openings to test"],
          ],
        },
        links: [
          { href: "/reel-editing-price", label: "Editing price list" },
          { href: "/youtube-thumbnail-design-price", label: "YouTube thumbnails" },
        ],
      },
      {
        id: "recent-edits",
        h2: "What our video editors have worked on",
        paras: [
          "Judge an editor by finished videos, not a list of software. Every one of these is on our site, so you can watch it before you call.",
        ],
        table: {
          columns: ["Type of edit", "Made for", "What it does"],
          rows: [
            ["Brand film", "SC Solar", "Tells the story of a solar manufacturer from its factory floor"],
            ["Founder and explainer reels", "Carbonex", "Explain an engine service most drivers have never heard of"],
            ["Teaching and admission reels", "Sougata Sir's Edutorial", "Turn lessons and test series into student enquiries"],
            ["Video ads", "Blue Gen", "Sell a tea in 10 seconds, and again with a presenter in 56"],
            ["Saree and fashion reels", "Sreedha", "Turn a wedding-season worry into a reason to visit the shop"],
            ["Travel films", "Sona Tour and Travels", "Show the whole trip, in films of 14 and 20 minutes"],
            ["Expo films", "Fortune (AWL)", "Show the stall, demos and visitors at IndusFood 2026"],
            ["Audio dramas", "Kolom Kolkata", "Sound design for Bengali stories on YouTube"],
          ],
        },
        links: [
          { href: "/videos", label: "Watch all our videos" },
          { href: "/works/sc-solar", label: "SC Solar" },
          { href: "/works/carbonex", label: "Carbonex" },
          { href: "/works/blue-gen", label: "Blue Gen" },
          { href: "/works/sreedha", label: "Sreedha" },
          { href: "/works/sona-tour-and-travels", label: "Sona Tour and Travels" },
          { href: "/youtube-thumbnail-design-price", label: "YouTube thumbnails from ₹199" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the explainer video price in India?",
        a: "It depends on the length, whether it's animated or filmed, and the voice-over. A one-minute video cut from clips and screen recordings costs much less than full animation. Send us your script or your website link and we'll quote within 24 hours.",
      },
    ],
  },

  "lead-generation": {
    sections: [
      {
        id: "lead-follow-up",
        h2: "Real estate, B2B and healthcare lead generation in Kolkata",
        paras: [
          "Leads go cold quickly, and property, B2B and healthcare leads most of all, because people usually ask several companies at once. So we set up the follow-up along with the ads: an instant WhatsApp reply, an alert to the person who should call, and one list that shows who has been contacted and who hasn't.",
        ],
        links: [
          { href: "/services/crm-software", label: "CRM software" },
          { href: "/services/crm-marketing", label: "CRM and email marketing" },
          { href: "/services/whatsapp-marketing", label: "WhatsApp marketing" },
          { href: "/industries/real-estate", label: "Real estate marketing" },
          { href: "/industries/manufacturing-plants", label: "Factories and manufacturers" },
        ],
      },
    ],
  },

  "web-development": {
    updated: "2026-12-28",
    sections: [
      {
        id: "development-projects",
        h2: "Websites, portals and apps we've developed",
        paras: [
          "Hiring a developer? Look at the hardest thing they've built. For us that's a travel portal: flight, hotel, holiday and bus search, travel API integration, a CRM module and custom features on one site.",
        ],
        table: {
          columns: ["Project", "What we built", "Hard part"],
          rows: [
            ["Waggish Travels", "Travel portal, CRM module and brand identity", "TBO API, Razorpay payments and booking search"],
            ["Tumyto", "Tiffin and home-food delivery app for Android and iPhone", "One service, live on both app stores"],
            ["Luxekart", "Shopify store for home and kitchen products", "Making low-priced products quick to trust and buy"],
            ["Sougata Sir's Edutorial", "Coaching website, plus exam and teaching software", "Online exams with handwritten answers"],
            ["K.C. Ghosh & Associates", "Branding and website for a consultancy", "Earning trust before the first call"],
          ],
        },
        links: [
          { href: "/works/waggish-travels", label: "Waggish Travels portal" },
          { href: "/works/tumyto", label: "Tumyto app" },
          { href: "/works/luxekart", label: "Luxekart store" },
          { href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial" },
          { href: "/works/kc-ghosh-associates", label: "K.C. Ghosh & Associates" },
          { href: "/coaching-institute-website", label: "Websites for coaching institutes" },
        ],
      },
    ],
  },

  "travel-portal-development": {
    updated: "2026-12-27",
    sections: [
      {
        id: "waggish-portal",
        h2: "A travel portal we built: Waggish Travels",
        paras: [
          "Waggish Travels sells flights, hotels, holidays and bus tickets. We designed the brand, built the portal, integrated the TBO travel API, connected Razorpay for payments, and added a CRM module and custom features. It's the most demanding kind of website we make, because prices change by the minute and a failed booking costs real money.",
        ],
        list: [
          "Flight search: one way, return and multi-city, with traveller, class and fare type",
          "Hotel, holiday package and bus search in the same place",
          "Customer login and registration, plus a separate B2B section",
          "Offers, packages and blog pages",
          "A CRM module and custom features built for the agency",
        ],
        links: [{ href: "/works/waggish-travels", label: "Waggish Travels case study" }],
      },
      {
        id: "api-integration",
        h2: "Travel API integration: flights, hotels, buses and payments",
        paras: [
          "An API is how your website asks a supplier for live prices and seats. You sign up with the supplier, and we connect its API to your portal. Connecting is half the job. The rest is what happens when something goes wrong.",
        ],
        table: {
          columns: ["Step", "What can go wrong", "What a good portal does"],
          rows: [
            ["Search", "The supplier answers slowly", "Shows results as they arrive, with a time limit"],
            ["Price check", "The fare changes before payment", "Checks again and tells the customer first"],
            ["Payment", "Money is taken, but the ticket fails", "Flags the booking and starts a refund"],
            ["Ticket", "A name is misspelt", "Makes the customer confirm names before paying"],
            ["Cancellation", "Airline and agency charges are confused", "Shows both before the customer agrees"],
          ],
        },
        links: [
          { href: "/services/custom-software-development", label: "Custom software development" },
          { href: "/services/crm-software", label: "CRM software" },
        ],
      },
      {
        id: "portal-cost",
        h2: "What decides travel portal development cost?",
        list: [
          "How many products you sell: flights only, or hotels, buses and packages too",
          "How many supplier APIs we connect, and how good their documentation is",
          "Whether agents log in, with markups, wallets and sub-agents",
          "The CRM, reports and accounts your staff need",
          "Supplier deposits and payment gateway fees, which you pay to those companies, not to us",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you do travel API integration?",
        a: "Yes. We integrated the TBO travel API and Razorpay payments into the portal we built for Waggish Travels. You hold the contract with the supplier, and we connect its API to your website, test bookings and handle errors such as a changed fare or a failed ticket.",
      },
      {
        q: "Can you do TBO flight API integration?",
        a: "Yes. We've worked with the TBO API on the Waggish Travels portal. You open the account with TBO and get the API access in your company's name, and we connect it to your website and payment gateway, then test bookings before launch. TBO's own charges and deposits are paid to TBO, not to us.",
      },
      {
        q: "Can the travel portal include a CRM?",
        a: "Yes. We built a CRM module for Waggish Travels along with its portal. A travel CRM keeps enquiries, customers and follow-ups in one place, so your staff don't copy details from the website into a spreadsheet.",
      },
    ],
  },

  "custom-software-development": {
    updated: "2026-12-28",
    sections: [
      {
        id: "coaching-software",
        h2: "Coaching and exam software: what we built for Sougata Sir",
        paras: [
          "Ready-made exam software usually means multiple choice. Sougata Sir teaches English and the arts, where students must write. So we built his portal around handwriting: students read the paper on screen, write on real answer sheets, and upload photos or a scan before time runs out.",
        ],
        image: {
          src: "/images/work/edutorial-exam-portal.webp",
          width: 1224,
          height: 688,
          alt: "Student sign-in page of the examination and learning portal SO Digital built for Sougata Sir's Edutorial",
          caption: "The student entrance to Sougata Sir's portal. What's inside is private to his students.",
        },
        list: [
          "Online exams with timing and handwritten answer uploads",
          "Automated copy checking",
          "Student insights and diagnosis, to see where each student is weak",
          "Branded notes and print-ready question papers",
          "A class organiser for students and schedules",
          "Separate private logins for students and the teacher",
        ],
        links: [
          { href: "/works/sougato-edutorial", label: "Sougata Sir's Edutorial case study" },
          { href: "/coaching-institute-website", label: "Websites for coaching institutes" },
        ],
      },
      {
        id: "software-proof",
        h2: "Custom development we've done",
        paras: [
          "For Waggish Travels we built a travel portal with TBO API integration, Razorpay payments, a CRM module and custom features. For Tumyto we developed a tiffin delivery app that's live on Google Play and the App Store. For Sougata Sir's Edutorial we built the exam and teaching portal above.",
        ],
        links: [
          { href: "/works/waggish-travels", label: "Waggish Travels portal" },
          { href: "/works/tumyto", label: "Tumyto app" },
          { href: "/services/travel-portal-development", label: "Travel portal development" },
          { href: "/software-banane-ka-kharcha", label: "Software banane ka kharcha (Hindi)" },
        ],
      },
    ],
  },

  "crm-software": {
    updated: "2026-12-27",
    sections: [
      {
        id: "travel-crm",
        h2: "CRM for travel agencies and tour operators",
        paras: [
          "A travel enquiry has dates, passengers, a budget and three rounds of changes, and most ready-made CRMs have one box for all of it. We built a CRM module for Waggish Travels as part of its portal. A travel CRM should hold:",
        ],
        list: [
          "Enquiry with destination, dates, travellers and budget",
          "Every quotation sent, and which one the customer accepted",
          "Reminders for payment dates, visas and documents",
          "Repeat customers, and when they usually travel",
        ],
        links: [
          { href: "/works/waggish-travels", label: "Waggish Travels case study" },
          { href: "/services/travel-portal-development", label: "Travel portal development" },
        ],
      },
    ],
  },

  // Pages closest to page 1, strengthened 28 Dec 2026 from Search Console and Google's suggestions: "affordable seo
  // services in kolkata" (on page 1 that day), "local seo services in kolkata", "drone photography near me" (9.3), "product
  // photographer in kolkata" (32), "video editor near me" (10.6), "google ads management cost in india". Positions in
  // the SEO table are Search Console averages for the dates shown: update the numbers and dates together.
  "seo-geo-aeo": {
    updated: "2026-12-28",
    sections: [
      {
        id: "local-seo",
        h2: "Local SEO services in Kolkata: Google Maps and “near me” searches",
        paras: [
          "Local SEO is for businesses whose customers come from a few kilometres around: clinics, shops, salons, coaching centres and workshops. Google decides these results differently. It looks at how close you are, how complete your profile is, and what your reviews say. Our local SEO starts at ₹1,999 a month.",
        ],
        table: {
          columns: ["What we do", "What it helps with"],
          rows: [
            ["Google Business Profile: categories, services, photos, posts", "Showing up on the map"],
            ["A page for each service and area you truly serve", "Searches such as “dentist in Dum Dum”"],
            ["Same name, address and phone everywhere online", "Google trusting that you're real"],
            ["A simple way to ask every customer for a review", "Being chosen, not only seen"],
            ["A monthly look at calls, directions and enquiries", "Knowing whether it's working"],
          ],
        },
        links: [
          { href: "/services/google-business-profile", label: "Google Business Profile" },
          { href: "/works/carbonex", label: "Carbonex: a local profile we run" },
        ],
      },
      {
        id: "our-own-seo",
        h2: "We do our own SEO too: here are our numbers",
        paras: [
          "Our website's domain was registered in October 2026, so it started with no history. These are average Google positions from our own Search Console, for the 28 days to 25 December 2026. They're the smaller, specific searches. Big ones such as “SEO company in Kolkata” take far longer, for us as for anyone, and an agency that says otherwise is guessing.",
        ],
        table: {
          columns: ["Search", "Our average position"],
          rows: [
            ["facebook post boost price", "5.2"],
            ["digital marketing agency in dum dum", "5.3"],
            ["digital marketing agency in salt lake", "7.0"],
            ["1 reel edit price in india", "7.0"],
            ["website banane mein kitna kharcha aata hai", "7.6"],
          ],
        },
        links: [
          { href: "/seo-charges-per-month", label: "SEO charges per month" },
          { href: "/services/seo-services-india", label: "Affordable SEO services" },
        ],
      },
    ],
  },

  "seo-services-india": {
    updated: "2026-12-28",
    sections: [
      {
        id: "affordable-kolkata",
        h2: "Affordable SEO services in Kolkata, from ₹1,999 a month",
        paras: [
          "Our team is in Krishnapur, Kolkata, so local businesses get the same low price with one advantage: we know the city. We know that Dumdum and Dum Dum are both typed, that Sector 5 and Sector V are the same place, and that many of your customers search in Bengali or Hinglish.",
        ],
        table: {
          columns: ["In the first month", "In months two and three", "After that"],
          rows: [
            ["Free audit, then we fix what blocks Google", "Pages for your main services and areas", "New pages, reviews and links, month by month"],
            ["Google Business Profile completed", "Prices, photos and questions answered", "Report: what moved, what didn't, what's next"],
          ],
        },
        links: [
          { href: "/services/seo-geo-aeo", label: "SEO company in Kolkata" },
          { href: "/seo-charges-per-month", label: "What ₹1,999 a month includes" },
          { href: "/free-seo-audit", label: "Free SEO audit" },
        ],
      },
    ],
    faqs: [
      {
        q: "Who offers affordable SEO services in Kolkata?",
        a: "Many agencies do, so compare what's included. SO Digital's plans start at ₹1,999 a month for a starter local SEO plan, with a free audit first, access to your own Search Console, and a monthly report on calls and enquiries as well as rankings.",
      },
    ],
  },

  "drone-shoots": {
    updated: "2026-12-28",
    sections: [
      {
        id: "drone-price",
        h2: "Drone shoot price: what you're paying for",
        paras: [
          "Most quotes for a drone shoot near you are for time on site, not minutes in the air. Batteries last a short while, so a one-hour booking is several short flights. Ask for the price with editing included, because raw drone clips on their own are rarely useful.",
        ],
        table: {
          columns: ["What changes the price", "Costs less", "Costs more"],
          rows: [
            ["Place", "Open private land outside the city", "Near an airport, or anywhere that needs permission"],
            ["Time", "One or two hours", "Sunrise and sunset on the same day"],
            ["With what?", "Added to a shoot we're already doing", "A separate visit only for the drone"],
            ["Final result", "Edited clips and photos", "A finished film with music and titles"],
          ],
        },
        links: [
          { href: "/services/wedding-videography", label: "Drone with wedding films" },
          { href: "/factory-video-shoot-kolkata", label: "Drone with factory shoots" },
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I find a drone photographer or drone operator near me?",
        a: "SO Digital's office is in Krishnapur, Kolkata, and we shoot across Kolkata, Howrah and nearby districts. Dum Dum, New Town and parts of Salt Lake are close to the airport, where flying is restricted, so send us the exact place first and we'll tell you what's possible.",
      },
    ],
  },

  "product-photography": {
    updated: "2026-12-28",
    sections: [
      {
        id: "product-photo-price",
        h2: "Product photography price in Kolkata: how to keep it low",
        paras: [
          "Product photographers charge by the photo, by the product or by the day. For more than about ten products, a day usually works out cheaper. We quote after seeing your list, within 24 hours.",
        ],
        list: [
          "Send every product together. Setting up the lights takes longer than taking the photo",
          "Clean, iron and remove stickers before they reach us",
          "Decide the shots first: white background for marketplaces, one lifestyle photo for Instagram",
          "Shoot all colours of one product in the same session",
          "Use models only for clothes and jewellery that need them",
        ],
        links: [
          { href: "/works/kashmiri-assamese-jewellery", label: "Our jewellery shoots" },
          { href: "/shopify-developer-kolkata", label: "Need a store for the photos?" },
          { href: "/photographer-in-kolkata", label: "All our photography" },
          { href: "/portfolio-photoshoot-kolkata", label: "Portfolio and model photoshoots" },
        ],
      },
      {
        id: "ecommerce-photography",
        h2: "Ecommerce photography for Amazon, Flipkart, Meesho and your own store",
        table: {
          columns: ["Photo", "Used for", "Tip"],
          rows: [
            ["Main photo on white", "Marketplace search results", "Fill most of the frame with the product"],
            ["Back, side and close-up", "Answering doubts", "Show the stitching, clasp or label"],
            ["In a hand or on a person", "Showing the size", "The most useful photo, and the most often missed"],
            ["In use", "Instagram and ads", "One clear idea, not a crowded table"],
          ],
        },
      },
    ],
  },

  "google-ads": {
    updated: "2026-12-28",
    sections: [
      {
        id: "management-charges",
        h2: "Google Ads management charges: two separate bills",
        paras: [
          "You pay Google for the clicks, from your own card, and you pay an agency for running the account. Ask for both as separate lines. If someone gives you a single monthly amount, you can't tell how much of it reached Google.",
        ],
        table: {
          columns: ["Ask your agency", "A good answer"],
          rows: [
            ["Whose name is the account in?", "Yours, with the agency as manager"],
            ["Is there a set-up fee?", "Yes or no, in writing"],
            ["What's the fee based on?", "The work, or a clear share of the ad budget"],
            ["What will the report show?", "Calls and forms, and the cost of each one"],
            ["What happens if I stop?", "You keep the account and its history"],
          ],
        },
        links: [{ href: "/digital-marketing-charges", label: "Digital marketing charges" }],
      },
    ],
  },

  "logo-brand-identity": {
    updated: "2026-12-28",
    sections: [
      {
        id: "product-branding",
        h2: "Product branding: from the name to the pack on the shelf",
        paras: [
          "A service business can live with a logo and a website. A product can't: its packet is the salesperson. For Stay Safe, a sanitary pad brand, we designed the logo, an illustration, colours, four patterns, the outer pack and the inner wrapper as one family, so any piece is recognisable without the others. Full product branding starts at ₹9,999.",
        ],
        table: {
          columns: ["Stage", "What we design", "Why it matters"],
          rows: [
            ["1. The mark", "Logo in colour, one colour, and on dark", "It has to work on a tiny wrapper and a banner"],
            ["2. The look", "Colours, fonts, illustration, pattern", "Customers remember colour before the name"],
            ["3. The pack", "Front, back, sides and inner wrapper", "This is what people pick up"],
            ["4. The launch", "Product photos, banners, social posts", "The ad and the shelf should match"],
          ],
        },
        links: [
          { href: "/works/stay-safe", label: "Stay Safe branding case study" },
          { href: "/packaging-design-kolkata", label: "Packaging design in Kolkata" },
          { href: "/logo-design-price-kolkata", label: "Logo design price" },
        ],
      },
    ],
  },

  "graphic-design": {
    updated: "2026-12-28",
    sections: [
      {
        id: "packaging-proof",
        h2: "Packaging we've designed: Stay Safe",
        paras: [
          "For Stay Safe sanitary pads we designed the whole pack: front, back, base and a pink inner wrapper, plus print files with bleed and cutting lines. The name also sits on the base, so the packs still sell when they're stacked.",
        ],
        links: [
          { href: "/works/stay-safe", label: "See the Stay Safe packaging" },
          { href: "/packaging-design-kolkata", label: "Packaging design: process and price" },
        ],
      },
    ],
  },

  "wedding-videography": {
    updated: "2026-12-27",
    sections: [
      {
        id: "wedding-films",
        h2: "Two wedding films we shot and edited",
        paras: [
          "Watch these before you ask anyone for a price. Look at whether the faces are sharp in low light, whether you can follow the rituals, and whether you'd watch it twice.",
        ],
        table: {
          columns: ["Film", "Length", "What to look for"],
          rows: [
            ["Bengali wedding highlights", "75 seconds", "The bride getting ready, the rituals, family moments and the night stage"],
            ["Pre-wedding film", "4 minutes 14 seconds", "Heritage buildings, banyan trees and the waterside, in traditional and western outfits"],
          ],
        },
        links: [
          { href: "/videos/bengali-wedding-film", label: "Watch the Bengali wedding film" },
          { href: "/videos/pre-wedding-shoot-film", label: "Watch the pre-wedding film" },
        ],
      },
      {
        id: "wedding-cost",
        h2: "Wedding videography cost in Kolkata: what changes the price",
        paras: [
          "Our wedding videography starts at ₹9,999 a day. These are the choices that move the price, so you can decide where to spend.",
        ],
        table: {
          columns: ["Choice", "Costs less", "Costs more"],
          rows: [
            ["Events", "Wedding night only", "Gaye holud, wedding, reception and pre-wedding"],
            ["Crew", "One videographer", "Two or more, for rituals and guests at once"],
            ["Final films", "A highlights film", "Highlights, a full-length film and reels"],
            ["Drone", "None", "Venue and procession, where flying is allowed"],
            ["Delivery", "Normal schedule", "A next-day reel or edit"],
          ],
        },
        links: [
          { href: "/wedding-photographer-kolkata", label: "Wedding photography: see our photos" },
          { href: "/pre-wedding-shoot-kolkata", label: "Pre-wedding shoot: price and places" },
          { href: "/haldi-photography-kolkata", label: "Haldi and gaye holud photography" },
          { href: "/pre-wedding-shoot-location-charges-kolkata", label: "Pre-wedding shoot location charges" },
        ],
      },
    ],
    faqs: [
      {
        q: "Do you have a wedding content creator in Kolkata?",
        a: "Yes. Besides the film, we can shoot short vertical clips during the day and turn them into reels for you to post while guests are still talking about it. Ask for it when you book and we'll add it to your quote.",
      },
      {
        q: "What is the price of wedding video mixing?",
        a: "Wedding video mixing means editing the footage: putting every camera in order and adding songs, titles and colour. We quote it on the hours of footage, the number of events and the films you'd like, such as a highlights film, a long video or both. Send us those details and you'll have a price within 24 hours.",
      },
    ],
  },
};
