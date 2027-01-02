import { moreIndustries } from "./industriesMore";
import { moreIndustries2 } from "./industriesMore2";

// Industry landing pages (/industries/[slug]). The eight below are each backed by a real SO Digital client in that sector.
// The rest (app/lib/industriesMore.js, industriesMore2.js) were added on 7 Dec 2026 because SO Digital takes on every kind of business.

const clientIndustries = [
  {
    slug: "coaching-institutes",
    name: "Coaching Institutes & EdTech",
    shortName: "coaching institutes",
    metaTitle: "Marketing for Coaching Institutes in Kolkata",
    metaDescription:
      "Digital marketing and websites for coaching institutes, tutors and edtech in Kolkata: admission ads, Reels, Google My Business, follow-up.",
    h1: "Digital Marketing and Websites for Coaching Institutes in Kolkata",
    intro:
      "Digital marketing for coaching institutes means filling batches with the right students: being found when parents and students search, staying visible on Instagram and YouTube between exams, and following up every enquiry fast. SO Digital runs admission campaigns, Reels and websites for coaching centres, tutors and edtech brands in Kolkata.",
    image: "/images/sougata-testimonial.webp",
    imageAlt: "Instagram profile of Sougata Sir's Edutorial, designed and managed by SO Digital",
    caseStudy: "sougato-edutorial",
    proof: ["Consistent 4.8x return on ad spend from Meta Ads", "Student enquiries tripled", "Organic reach tripled within 60 days"],
    challenges: [
      "Admissions come in waves around board results and the start of new sessions, so marketing has to peak at the right weeks.",
      "Parents compare several institutes before calling, so trust signals such as results, teachers and reviews decide who gets the call.",
      "Enquiries arrive on Instagram DMs, WhatsApp, phone and Google, and slow replies lose students to competitors.",
      "Big national edtech brands outspend local institutes, so targeting has to be local and precise.",
    ],
    plays: [
      { title: "Plan around the admission calendar", text: "We build a yearly plan around WBCHSE, WBBSE, CBSE and ICSE result windows and new-session dates, increasing ad budgets and content in the weeks parents decide, and keeping spend low in between." },
      { title: "Meta lead ads plus Google Search", text: "Meta Ads reach parents and students by age, interest and neighbourhood before they search; Google Search ads capture people actively looking for coaching near them. Running both, with clear course offers, fills batches faster than either alone." },
      { title: "Teacher-led Reels and YouTube", text: "Short lessons, exam tips and results stories from your own teachers build trust faster than any poster. We script, shoot and edit Reels and Shorts that showcase how you teach." },
      { title: "Landing pages and fast follow-up", text: "Every campaign sends people to a course page with fees, timings, a demo-class booking form and a WhatsApp button, and every enquiry reaches your counsellor straight away." },
      { title: "Google My Business for every centre", text: "Each branch gets an optimised Google Business Profile with photos, courses, timings and a steady flow of reviews from students and parents, so you appear for 'coaching near me' searches." },
    ],
    essentials: {
      title: "What a coaching institute website needs",
      items: [
        "A page for each course or class with syllabus, batch timings and fees",
        "Demo-class or counselling booking, plus WhatsApp and call buttons",
        "Results, toppers and student and parent testimonials",
        "Teacher profiles that show qualifications and experience",
        "Branch locations with maps, linked to each Google Business Profile",
        "Fast loading on mobile, where most parents and students will find you",
      ],
    },
    serviceAngles: [
      { service: "seo-geo-aeo", heading: "SEO for coaching institutes and tutors", text: "Course and branch pages that rank for searches like 'English coaching near me' and 'class 10 tuition in Kolkata', plus answers to parents' questions that show up in Google and AI search." },
      { service: "meta-ads", heading: "Meta Ads for coaching admissions", text: "Admission-season Facebook and Instagram campaigns targeted to parents and students by area and class. Our Meta Ads for Sougata Sir's Edutorial delivered a consistent 4.8x return on ad spend." },
      { service: "video-editing", heading: "Video editing for teachers and coaching classes", text: "Teaching Reels, topper and parent testimonial edits and event films with Bengali captions, like our Bijoya Sammilani and grammar Reels for Sougata Sir's Edutorial." },
      { service: "graphic-design", heading: "Banner and poster design for coaching institutes", text: "Admission banners, result posters, batch timetables and festival greetings designed for Instagram, WhatsApp, flex and print." },
      { service: "social-media-marketing", heading: "Social media account handling for coaching institutes", text: "We run your Instagram and Facebook end to end: content calendar, Reels, posts, replies to comments and DMs, and monthly reports. For Sougata Sir's Edutorial, organic reach tripled within 60 days." },
      { service: "web-development", heading: "Website development for coaching institutes", text: "Course pages with fees and timings, demo-class booking, results and testimonials, built fast for mobile." },
      { service: "google-business-profile", heading: "Google My Business for coaching centres", text: "Optimised profiles for every branch so you appear for 'coaching near me' searches on Google Maps." },
    ],
    faqs: [
      {
        q: "How do I get a website for my tuition or coaching classes?",
        a: "Start with one clear page per subject or class: what you teach, batch timings, fees or how to ask for them, your results, and a WhatsApp button. Parents check these on a phone in a minute or two. SO Digital builds starter websites for tutors and coaching centres from ₹4,999, with the domain and hosting quoted separately.",
      },
      {
        q: "Does social media marketing work for coaching classes?",
        a: "Yes, when it's planned around admissions. Instagram and YouTube let students see how you teach before they enquire, and Meta lead ads target parents and students by area and age. For Sougata Sir's Edutorial, our mix of Meta Ads, social media and video tripled student enquiries.",
      },
      {
        q: "How do I create a website for my coaching institute?",
        a: "Start with what parents and students need to decide: courses, fees, timings, results, teachers and an easy way to book a demo class. We design and build coaching websites around those pages, connect them to WhatsApp and your Google Business Profile, and make sure they load fast on phones.",
      },
      {
        q: "Should I use a template or a custom website for my coaching institute?",
        a: "A template can work for a single tutor, but institutes with several courses, branches and admission campaigns benefit from a custom site with proper course pages and landing pages for ads. It also makes local SEO much easier, because each course and branch can have its own page.",
      },
      {
        q: "When should a Kolkata coaching institute start admission marketing?",
        a: "Start building awareness with content a few weeks before board results and the new academic session, then increase ad spend as results are announced and parents start comparing options. Planning ahead also gives time to collect reviews and refresh your Google Business Profile.",
      },
      {
        q: "What is a good cost per lead for coaching admissions?",
        a: "It varies with the course fee, the class level and how competitive your area is, so there's no single number. What matters is cost per admission: we track every lead through to enrolment so budgets move toward the ads and audiences that actually fill batches.",
      },
    ],
    services: ["meta-ads", "social-media-marketing", "video-editing", "web-development", "google-business-profile", "seo-geo-aeo"],
  },
  {
    slug: "travel-agencies",
    name: "Travel Agencies & Tour Operators",
    shortName: "travel agencies",
    metaTitle: "Travel Agency Website & Marketing, Kolkata",
    metaDescription:
      "Websites and marketing for travel agencies and tour operators in Kolkata: package pages, WhatsApp enquiries, Meta Ads, seasonal campaigns.",
    h1: "Websites and Marketing for Travel Agencies in Kolkata",
    intro:
      "A travel agency website has one job: turn people dreaming about a trip into enquiries for your packages. SO Digital designs and builds travel websites for Kolkata agencies and tour operators, with package pages, enquiry and WhatsApp flows and the branding and ads that make travellers trust you before they call.",
    image: "/images/waggish-travel.webp",
    imageAlt: "Waggish Travels website homepage with hotel search, designed by SO Digital",
    caseStudy: "waggish-travels",
    moreCaseStudies: ["sona-tour-and-travels"],
    proof: ["Complete brand identity and travel website delivered in under three weeks", "Tour package enquiries up 65% in the first month"],
    challenges: [
      "Travellers compare many agencies and online travel apps, so a dated website loses the enquiry before the first call.",
      "Demand swings with the seasons, so campaigns need to start before people book, not after.",
      "Packages change often, and a site that's hard to update quickly goes out of date.",
      "Trust is everything when people pay in advance, so reviews, real photos and clear policies matter.",
    ],
    plays: [
      { title: "Package pages that sell", text: "Each tour gets its own page with the itinerary, inclusions, photos, price guide and a clear 'Enquire now' and WhatsApp button, so visitors can decide without calling first." },
      { title: "Campaigns timed to Bengali travel seasons", text: "We plan around the Puja holidays, winter breaks and summer hill trips, with ads and content starting weeks before people book, so your packages are what they see when they're deciding." },
      { title: "Meta Ads for packages", text: "Carousel and Reel ads show destinations and offers to travellers by interest and location, with lead forms or WhatsApp click-to-chat for quick enquiries." },
      { title: "A brand that feels trustworthy", text: "A professional identity, consistent across your website, social media and documents, makes a new agency feel established. Waggish Travels launched with a complete identity and website in under three weeks." },
      { title: "Google My Business and reviews", text: "An optimised Google Business Profile with photos and genuine traveller reviews helps you appear for 'travel agency near me' searches in Kolkata." },
    ],
    essentials: {
      title: "What a travel agency website needs",
      items: [
        "Package pages with itineraries, inclusions, photos and dates",
        "Enquiry forms and WhatsApp click-to-chat on every package",
        "Destination search, or hotel and booking integrations if you sell online",
        "Downloadable itinerary PDFs and clear booking and cancellation policies",
        "Reviews and real trip photos from past travellers",
        "Easy editing, so your team can add and update packages quickly",
      ],
    },
    serviceAngles: [
      { service: "web-development", heading: "Travel agency website development", text: "Package pages, itineraries, enquiry and WhatsApp flows and optional booking, like the travel portal we built for Waggish Travels in under three weeks." },
      { service: "seo-geo-aeo", heading: "SEO for travel agencies", text: "Destination and package pages that rank for searches like 'Darjeeling tour package from Kolkata', plus travel guides that AI assistants quote." },
      { service: "meta-ads", heading: "Meta Ads for tour packages", text: "Carousel and Reel ads that show destinations to travellers before peak seasons, with lead forms and click-to-WhatsApp." },
      { service: "social-media-marketing", heading: "Social media management for travel agencies", text: "Trip Reels, traveller stories and offer posts that keep your agency in mind until people are ready to book." },
      { service: "video-editing", heading: "Video editing for travel brands", text: "Destination Reels and full tour films edited from your footage and travellers' clips, like the Darjeeling and Shimla Manali films we edited for Sona Tour and Travels." },
      { service: "graphic-design", heading: "Banner and offer design for travel agencies", text: "Package posters, itinerary PDFs and seasonal offer banners for social media and WhatsApp." },
    ],
    faqs: [
      {
        q: "What is the best website for a travel agency?",
        a: "The best travel agency websites make it easy to browse packages, see what's included and enquire in one tap. That means fast-loading package pages with itineraries and photos, WhatsApp and enquiry buttons everywhere, and visible reviews. Booking engines are optional; many agencies close more sales by talking to travellers first.",
      },
      {
        q: "Do I need an online booking portal?",
        a: "Not always. If you sell fixed-date group tours or hotels, online booking and payment can save time. If most trips are customised, a strong enquiry flow with WhatsApp follow-up usually converts better. We'll recommend the right setup for how you sell.",
      },
      {
        q: "Should I use a website builder for my travel agency?",
        a: "A builder can get a basic site online, but travel agencies usually outgrow it as packages, destinations and campaigns multiply. A custom site gives you proper package pages, better SEO and faster loading, which matters when travellers compare several agencies.",
      },
      {
        q: "What digital marketing works best for a travel agency?",
        a: "A combination of an enquiry-focused website, Meta Ads showing packages to the right travellers, Google My Business for local searches, and regular Reels from real trips. Timing campaigns ahead of peak seasons is what separates busy agencies from quiet ones.",
      },
      {
        q: "How long does it take to build a travel agency website?",
        a: "It depends on the number of packages and features. As one example, SO Digital delivered Waggish Travels' complete brand identity and travel website in under three weeks. We'll give you a timeline once we understand your scope.",
      },
    ],
    services: ["web-development", "logo-brand-identity", "ui-ux-design", "meta-ads", "google-business-profile", "social-media-marketing"],
  },
  {
    slug: "retail-stores",
    name: "Retail, Jewellery & Saree Stores",
    shortName: "retail stores",
    metaTitle: "Marketing for Retail & Jewellery Shops, Kolkata",
    metaDescription:
      "Digital marketing for retail, jewellery, saree and boutique stores in Kolkata: Google Ads, Google My Business, product shoots, Puja offers.",
    h1: "Digital Marketing for Retail, Jewellery and Saree Shops in Kolkata",
    intro:
      "Digital marketing for retail stores means bringing more people through the door and into your online catalogue: appearing on Google Maps when they search nearby, showing new collections on Instagram and WhatsApp, and running ads that turn festive demand into visits and orders. SO Digital does this for retail, jewellery, saree and boutique businesses in Kolkata.",
    caseStudy: "biswas-retail-group",
    moreCaseStudies: ["sreedha", "sui-dhaga", "kashmiri-assamese-jewellery"],
    proof: ["Cost per lead cut by 40% with Google Ads", "Lead volume doubled", "Video and social reached a younger audience"],
    challenges: [
      "Most sales still happen in store, so online marketing has to drive footfall, calls and WhatsApp orders, not just likes.",
      "Durga Puja, Poila Baisakh, Dhanteras and the wedding season drive a huge share of yearly sales, and every store competes for attention at once.",
      "New stock arrives constantly, and without good photos it never reaches customers online.",
      "Younger shoppers discover brands on Instagram and YouTube, not in newspapers.",
    ],
    plays: [
      { title: "Google Ads that drive store visits and calls", text: "Search ads with location and call extensions put your store in front of people searching for what you sell nearby. For Biswas Retail Group, data-driven Google Ads management cut cost per lead by 40% while doubling lead volume." },
      { title: "Google My Business for every outlet", text: "Each outlet gets a complete profile with photos, timings, products and weekly posts, plus a simple system for collecting reviews, so you show up when shoppers search on Google Maps." },
      { title: "Product and collection shoots", text: "Regular product photography and Reels shoots turn new arrivals into posts, WhatsApp catalogue updates and ads, so customers see the collection before they visit. We do the jewellery photoshoots for Kashmiri Assamese Jewellery: close-ups of stone-set bangles, styled necklace sets and model shots." },
      { title: "A festive calendar planned in advance", text: "We plan Puja, Poila Baisakh, Dhanteras and wedding-season campaigns weeks ahead, with offers, creatives and budgets ready before the rush, rather than competing at the last minute." },
      { title: "Social content for younger shoppers", text: "Styling Reels, try-ons and behind-the-counter stories make a traditional store feel current. Video and social helped Biswas Retail Group reach a younger audience." },
    ],
    essentials: {
      title: "Ideas for jewellery, saree and boutique stores",
      items: [
        "Jewellery: close-up detail shots, gold-rate and offer posts, and Dhanteras and wedding-season campaigns",
        "Sarees: drape and styling Reels, weave and fabric close-ups, and Puja collection launches",
        "Boutiques: try-on videos, new-arrival WhatsApp broadcasts and Instagram shopping",
        "All stores: a WhatsApp catalogue, Google reviews from happy customers and store photos on Google Maps",
      ],
    },
    serviceAngles: [
      { service: "meta-ads", heading: "Meta Ads for retail and fashion brands", text: "Collection launches, festive offers and retargeting on Facebook and Instagram. For Sui Dhaga, our Meta Ads built the foundation behind almost 12X growth since May, in the founder's words." },
      { service: "google-ads", heading: "Google Ads for retail stores", text: "Search ads with location and call extensions that bring shoppers searching nearby. We cut Biswas Retail Group's cost per lead by 40%." },
      { service: "google-business-profile", heading: "Google My Business for shops and showrooms", text: "Complete profiles for every outlet with photos, products, posts and reviews, so you show up on Google Maps." },
      { service: "product-photography", heading: "Product photography for jewellery, sarees and fashion", text: "Catalogue, close-up and model shots for your website, WhatsApp catalogue and Instagram." },
      { service: "social-media-marketing", heading: "Social media account handling for retail stores", text: "New-arrival posts, styling Reels and festive content, plus replies to every DM, so enquiries turn into store visits and orders." },
      { service: "graphic-design", heading: "Festive banner and creative design for retailers", text: "Durga Puja, Poila Baisakh, Dhanteras and sale creatives for social media, ads, in-store displays and print, like the Christmas and New Year banners we made for Sreedha." },
      { service: "video-editing", heading: "Video editing for fashion and retail brands", text: "Try-on Reels, collection films and offer videos edited for Instagram and ads, like our two Bengali saree reels for Sreedha in Dum Dum Park." },
    ],
    faqs: [
      {
        q: "How can a retail store use digital marketing to get more customers?",
        a: "Focus on what drives visits and orders: an optimised Google Business Profile so you appear on Maps, Google Ads for people searching nearby, Instagram and WhatsApp to show new stock, and ads timed to festivals. Track calls, direction requests and WhatsApp enquiries so you know what works.",
      },
      {
        q: "What are good marketing ideas for a jewellery shop?",
        a: "Show the detail people can't see on a phone screen: close-up photos and Reels of craftsmanship, styling ideas for weddings and festivals, transparent information about making charges and purity, and offers timed to Dhanteras, Akshaya Tritiya and the wedding season. Reviews on Google build the trust jewellery buyers need.",
      },
      {
        q: "How should a saree business market itself online?",
        a: "Sarees sell through visuals: drape Reels, close-ups of weaves and borders, styling for different occasions and real customers wearing your sarees. Launch collections before Durga Puja and Poila Baisakh, share them by WhatsApp broadcast, and use Instagram ads to reach new buyers in Kolkata and beyond.",
      },
      {
        q: "When should a Kolkata retailer start Durga Puja marketing?",
        a: "Plan several weeks before Mahalaya, when Puja shopping begins in earnest. That gives time to shoot the collection, prepare creatives and offers, warm up audiences with content, and have ads running when shoppers start comparing stores.",
      },
      {
        q: "How do I get more reviews on Google for my shop?",
        a: "Ask every happy customer at the counter, with a short link or QR code that opens your review form, and reply to every review. Never pay for or filter reviews; Google treats that as fake engagement. A steady flow of genuine reviews helps both ranking and trust.",
      },
    ],
    services: ["google-ads", "google-business-profile", "product-photography", "social-media-marketing", "meta-ads", "videography-reels-shoots"],
  },
  {
    slug: "professional-services",
    name: "Consultancies & Professional Services",
    shortName: "consultancies and professional firms",
    metaTitle: "Websites & Marketing for Consultancies, Kolkata",
    metaDescription:
      "Websites, branding, local SEO and Google My Business for consultancies and professional firms in Kolkata, built to win client enquiries.",
    h1: "Websites and Marketing for Consultancies and Professional Firms in Kolkata",
    intro:
      "Consultancies, agencies, clinics, architects and other professional firms win clients on trust and referrals, so their online presence has to look credible, explain services clearly and make it easy to get in touch. SO Digital builds websites, branding and Google My Business profiles for consultancies and professional firms in Kolkata, as we did for K.C. Ghosh & Associates.",
    caseStudy: "kc-ghosh-associates",
    proof: ["Branding and website delivered end to end", "Client enquiries grew significantly, in the managing partner's words"],
    challenges: [
      "Prospective clients check you online even after a referral, and an outdated or missing website costs trust.",
      "Expertise is hard to show in an ad, so your website, profiles and content have to do the convincing.",
      "Most new clients search locally, for example 'consultant near me' or 'architect in Salt Lake', where Google Maps results dominate.",
      "Specialist services need clear, jargon-free explanations so visitors understand what you do and why it matters.",
    ],
    plays: [
      { title: "A credible, informative website", text: "Clear service pages, team profiles with experience, client stories, and contact and appointment options, designed to build trust before the first call." },
      { title: "Google My Business for local searches", text: "An accurate, complete Google Business Profile helps your firm appear when people nearby search for your services, with correct timings, services, photos and reviews." },
      { title: "Branding that signals expertise", text: "A refined logo, typography and colour system applied to your website, letterheads and presentations. K.C. Ghosh & Associates got its branding and website from us end to end." },
      { title: "Content that answers questions", text: "Short, helpful pages and posts that answer the questions clients ask before hiring you, so Google and AI search can show and cite your firm." },
      { title: "Useful tools for clients", text: "Appointment booking, enquiry forms and simple client portals give visitors a reason to contact you and make your site more useful than a digital brochure." },
    ],
    essentials: {
      title: "What a consultancy website needs",
      items: [
        "A page for each service you offer, in plain language",
        "Team profiles with experience and specialisms",
        "Client stories or case studies that show results",
        "Office address, timings, map and a simple contact or appointment form",
        "Fast, mobile-friendly pages linked to your Google Business Profile",
      ],
    },
    serviceAngles: [
      { service: "web-development", heading: "Website development for consultancies", text: "Service pages, team profiles, client stories and appointment booking, designed to build trust and bring in enquiries." },
      { service: "seo-geo-aeo", heading: "SEO for consultants and professional firms", text: "Local SEO and service pages for searches like 'consultant near me', plus clear answers to client questions that AI search can cite." },
      { service: "google-business-profile", heading: "Google My Business for professional firms", text: "An accurate, complete profile so your firm appears when people nearby search for your services." },
      { service: "logo-brand-identity", heading: "Branding for professional firms", text: "Logo, typography and stationery that signal expertise, as we created for K.C. Ghosh & Associates." },
      { service: "social-media-marketing", heading: "LinkedIn and social media management for professional firms", text: "Informative posts, client stories and updates on LinkedIn and Facebook that keep your firm front of mind." },
      { service: "graphic-design", heading: "Design for professional services firms", text: "Presentations, brochures and social creatives in a consistent, professional style." },
    ],
    faqs: [
      {
        q: "Why does a consultancy need a website if most clients come from referrals?",
        a: "Because referred clients still check you online before they call. A clear, professional website and Google Business Profile confirm the referral, show your expertise and make it easy to get in touch.",
      },
      {
        q: "What should a consultancy website include?",
        a: "Clear pages for each service, team profiles with experience, client stories, office details and a simple way to book an appointment or send an enquiry, all working well on phones.",
      },
      {
        q: "How do I get my firm on Google Maps?",
        a: "Create and verify a Google Business Profile with your exact firm name, address, phone number and timings, choose the right categories, add photos and keep it updated. Consistent details across your website and directories help Google trust and show your listing.",
      },
      {
        q: "How long does a professional services website take?",
        a: "Most professional services websites take a few weeks, depending on the number of service pages and features like appointment booking. We'll share a timeline once we know your scope.",
      },
    ],
    services: ["web-development", "logo-brand-identity", "google-business-profile", "seo-geo-aeo", "ui-ux-design"],
  },
  {
    slug: "ecommerce-brands",
    name: "E-commerce & D2C Brands",
    shortName: "e-commerce brands",
    metaTitle: "E-commerce Marketing, SEO & Video, Kolkata",
    metaDescription:
      "SEO, product videography, video editing, banner design, Meta Ads and Google Ads for e-commerce and D2C brands, from SO Digital in Kolkata.",
    h1: "Digital Marketing, SEO and Product Videos for E-commerce Brands in Kolkata",
    intro:
      "E-commerce marketing means getting the right shoppers to your product pages and convincing them to buy: product pages that rank on Google, product photos and videos that sell, banners and ad creatives for every sale, and Meta and Google Ads that bring buyers at a profitable cost. SO Digital does all of this for e-commerce and D2C brands from Kolkata.",
    image: "/images/work/blue-gen-hero.webp",
    imageAlt: "Ad creatives SO Digital designed for Blue Gen, an e-commerce tea brand",
    caseStudy: "biswas-retail-group",
    proof: ["Biswas Retail Group (e-commerce & retail): cost per lead cut by 40% and lead volume doubled with Google Ads", "Blue Gen (e-commerce tea brand): 9 product ad creatives and banners plus a video ad"],
    moreCaseStudies: ["blue-gen"],
    challenges: [
      "Shoppers can't touch the product, so photos, videos and copy have to do the selling.",
      "Ad costs rise every sale season, so creatives and targeting must keep improving to stay profitable.",
      "Marketplaces and big brands dominate generic searches; your product and category pages need to win specific ones.",
      "Every sale, festival and launch needs fresh banners and creatives, fast.",
    ],
    plays: [
      { title: "Make the product the hero", text: "Product photos, short product videos and Reels that show texture, size and use, so shoppers understand what they're buying before they click." },
      { title: "Creatives built for each channel", text: "Banners, carousel ads and Reels sized and written for your website, Instagram, Meta Ads and marketplaces, with one clear offer each." },
      { title: "Ads that track to sales", text: "Meta Ads and Google Shopping and Search campaigns with conversion tracking, so budgets move toward the products and audiences that actually sell." },
      { title: "Product and category pages that rank", text: "E-commerce SEO: product schema, keyword-mapped category pages, fast pages and helpful content that wins searches marketplaces don't." },
    ],
    essentials: {
      title: "What an e-commerce brand needs from its agency",
      items: [
        "Product photography and short product videos for listings, ads and Reels",
        "Banner and ad creative design for every sale, festival and launch",
        "Meta Ads and Google Shopping campaigns with proper conversion tracking",
        "E-commerce SEO for product and category pages, plus AI-search visibility",
        "A fast, mobile-first store with a smooth checkout",
        "Social media account handling that keeps new products in front of buyers",
      ],
    },
    serviceAngles: [
      { service: "seo-geo-aeo", heading: "SEO for e-commerce websites", text: "We optimise product and category pages around what shoppers search, add product structured data, fix site speed and indexing, and write buying guides that rank on Google and get cited by AI assistants like ChatGPT and Perplexity." },
      { service: "product-photography", heading: "Product photography for e-commerce", text: "White-background packshots that meet Amazon and Flipkart rules, plus lifestyle and detail shots for your own store, ads and Instagram, shot in Kolkata and delivered ready to upload." },
      { service: "videography-reels-shoots", heading: "Product videography and Reels shoots for e-commerce", text: "Short product videos, unboxing and how-to-use clips and Reels shoots that show your product in action, planned for listings, ads and social media." },
      { service: "video-editing", heading: "Video editing for e-commerce ads", text: "We cut product footage into scroll-stopping video ads, Reels and Stories in every aspect ratio, like the 10-second video ad we made for Blue Gen's tea." },
      { service: "graphic-design", heading: "Banner and ad creative design for e-commerce", text: "Website hero banners, sale and festival banners, carousel ads and product infographics in your brand style. We designed Blue Gen's full set of product creatives." },
      { service: "meta-ads", heading: "Meta Ads for e-commerce brands", text: "Facebook and Instagram campaigns with catalogue ads, retargeting of visitors and cart abandoners, and constant creative testing to keep cost per purchase down." },
      { service: "google-ads", heading: "Google Shopping and Search ads for e-commerce", text: "Shopping, Performance Max and Search campaigns that catch shoppers ready to buy. Our data-driven Google Ads management cut Biswas Retail Group's cost per lead by 40%." },
      { service: "social-media-marketing", heading: "Social media account management for e-commerce", text: "We handle your Instagram and Facebook: content calendars around launches and sales, product Reels, replies to comments and DMs, and monthly reports." },
      { service: "web-development", heading: "E-commerce website development", text: "Fast, mobile-first storefronts with clear product pages, filters, payments and a smooth checkout, built to rank and convert." },
    ],
    faqs: [
      { q: "How do I choose the best digital marketing agency for an e-commerce brand?", a: "Look for an agency that can show real e-commerce work (product creatives, ads and results you can verify), tracks campaigns to sales rather than likes, and can produce content in-house so your ads never run out of fresh creatives. Ask who owns your ad accounts and store; it should always be you." },
      { q: "Do you do SEO for e-commerce websites?", a: "Yes. E-commerce SEO covers product and category page optimisation, product schema, internal linking, site speed and content such as buying guides. It helps your own store win searches that marketplaces and big brands don't target." },
      { q: "Do you shoot product photos and videos for e-commerce?", a: "Yes. We shoot marketplace-ready product photos, lifestyle images and short product videos and Reels in Kolkata, then edit them for listings, ads and social media." },
      { q: "Can you design banners for our sales and festival campaigns?", a: "Yes. We design website banners, sale and festival creatives, carousel ads and product infographics, sized for every platform and delivered on deadline for each campaign." },
      { q: "Which ads work best for e-commerce: Meta or Google?", a: "Google Shopping and Search catch people already looking for your product; Meta Ads create demand and retarget visitors. Most e-commerce brands get the best return running both, with conversion tracking deciding where the budget goes." },
    ],
    services: ["seo-geo-aeo", "product-photography", "videography-reels-shoots", "video-editing", "graphic-design", "meta-ads", "google-ads", "web-development"],
  },
  {
    slug: "automobile",
    name: "Automobile & Car Care",
    shortName: "automobile businesses",
    metaTitle: "Automobile & Car Care Marketing, Kolkata",
    metaDescription:
      "Video editing, Reels, Meta Ads, Google My Business and SEO for car care, garage, detailing and automobile businesses in Kolkata, by SO Digital.",
    h1: "Digital Marketing and Video for Automobile and Car Care Businesses in Kolkata",
    intro:
      "Digital marketing for automobile businesses means getting car owners to trust you with their vehicle: explaining technical services simply, showing real work on real cars, appearing on Google Maps when people search nearby, and running local ads that bring bookings. SO Digital creates Reels, ads and local SEO for car care and automobile businesses in Kolkata.",
    image: "/images/work/carbonex-hero.webp",
    imageAlt: "Frames from SO Digital's Reels for Carbonex, a Kolkata engine care brand",
    caseStudy: "carbonex",
    proof: ["Carbonex's Google Business Profile, created and maintained by SO Digital: 4.8★ from 32 Google reviews", "Founder-led and presenter-led Reels for Carbonex, a Kolkata engine detox and decarbonisation service", "Engine visuals and on-screen graphics that explain a technical service in simple terms"],
    challenges: [
      "Car owners are wary of upselling, so trust and clear explanations decide who gets the booking.",
      "Services like engine decarbonisation or ceramic coating are hard to understand without seeing them.",
      "Most customers search for a garage or service centre near them, where Google Maps rankings decide everything.",
      "Before-and-after proof is powerful, but only if it's filmed and edited well.",
    ],
    plays: [
      { title: "Explain the service on camera", text: "Founder and expert talking-head Reels that explain what the service does and why it matters, in plain language, with engine and car visuals to keep viewers watching." },
      { title: "Show real work", text: "Before-and-after videos, workshop footage and customer handovers that prove quality better than any claim." },
      { title: "Win the map pack", text: "An optimised Google Business Profile with photos, services and genuine reviews, so you appear when car owners search nearby." },
      { title: "Local ads that bring bookings", text: "Meta and Google Ads targeted to car owners around your workshop, with WhatsApp and call buttons for instant enquiries." },
    ],
    essentials: {
      title: "What an automobile business needs online",
      items: [
        "Short explainer Reels for each service you offer",
        "Before-and-after videos and photos of real jobs",
        "A complete Google Business Profile with reviews and photos",
        "Local Meta and Google Ads with WhatsApp and call buttons",
        "A simple website with services, prices or ranges, and booking",
        "Consistent social media posting that builds trust over time",
      ],
    },
    serviceAngles: [
      { service: "video-editing", heading: "Video editing for automobile and car care brands", text: "We edit founder explainers, presenter Reels and before-and-after videos with engine visuals, captions and graphics, as we did for Carbonex's engine detox service." },
      { service: "videography-reels-shoots", heading: "Videography and Reels shoots for garages and car care", text: "We shoot your workshop, technicians and real jobs in Kolkata, turning a single shoot day into a month of Reels and ad videos." },
      { service: "meta-ads", heading: "Meta Ads for automobile and car service businesses", text: "Facebook and Instagram ads that reach car owners near your workshop with offers, explainer videos and click-to-WhatsApp buttons for quick bookings." },
      { service: "google-business-profile", heading: "Google My Business for garages and service centres", text: "Categories, services, photos, posts and a steady review flow so your garage shows up in the Google Maps local pack for nearby searches. We created and maintain Carbonex's profile, now rated 4.8★ from 32 Google reviews." },
      { service: "seo-geo-aeo", heading: "SEO for automobile and car care websites", text: "Service pages for each job (servicing, detailing, decarbonisation and more), local SEO and answers to common car questions that rank on Google and get cited by AI search." },
      { service: "social-media-marketing", heading: "Social media account handling for automobile businesses", text: "We plan and post Reels, tips and customer stories on Instagram and Facebook, and handle comments and DMs so enquiries don't slip away." },
      { service: "graphic-design", heading: "Banner and offer creative design for car care", text: "Service offer banners, seasonal campaign creatives and price-list designs for social media, ads and your workshop." },
    ],
    faqs: [
      { q: "What is the best way to market a car service or garage business?", a: "Combine an optimised Google Business Profile with genuine reviews, short videos that explain your services and show real work, and local Meta or Google Ads with WhatsApp booking. Trust and proximity drive most car service decisions." },
      { q: "Do you make Reels for automobile businesses?", a: "Yes. We edit founder and presenter explainer Reels, before-and-after videos and workshop clips. For Carbonex, a Kolkata engine detox service, we edited founder-led and presenter-led Reels with engine visuals and graphics." },
      { q: "Can Meta Ads bring bookings for a car care business?", a: "Yes, when targeting is local and the offer is clear. Ads that show the service in action and let people book on WhatsApp in one tap work well for workshops and detailing studios." },
      { q: "How do I get my garage to show on Google Maps?", a: "Create and verify your Google Business Profile with the exact business name, address and phone, choose the right categories, add photos of your workshop and work, post regularly and ask happy customers for reviews." },
    ],
    services: ["video-editing", "videography-reels-shoots", "meta-ads", "google-business-profile", "seo-geo-aeo", "social-media-marketing"],
  },
  {
    slug: "solar-renewable-energy",
    name: "Solar & Renewable Energy",
    shortName: "solar and renewable energy companies",
    metaTitle: "Solar & Renewable Energy Marketing, Kolkata",
    metaDescription:
      "Meta Ads leads, corporate videos, factory shoots, SEO and websites for solar and renewable energy companies, from SO Digital in Kolkata.",
    h1: "Lead Generation, Video and SEO for Solar and Renewable Energy Companies in Kolkata",
    intro:
      "Marketing for solar and renewable energy companies is mostly about leads: homeowners, businesses and dealers asking for a quote. That takes lead-generation ads, video that proves the quality behind your products, and a website that ranks and converts. SO Digital runs Meta Ads, factory shoots, corporate videos and SEO for solar and renewable energy companies.",
    image: "/images/work/sc-solar-hero.webp",
    imageAlt: "Frames from SO Digital's brand film, factory shoot and product reel for SC Solar",
    caseStudy: "sc-solar",
    proof: ["On-location shoot at SC Solar Solution Pvt Ltd's factory", "A brand film and product reels about how SC Solar's equipment is made", "Meta Ads lead generation for SC Solar"],
    challenges: [
      "Solar is a considered purchase, so buyers need proof of quality and reliability before they enquire.",
      "Leads must be qualified: location, roof or load requirement and budget all matter.",
      "Technical products like inverters and batteries need simple explanations.",
      "Subsidy and savings questions come up in every conversation and should be answered online first.",
    ],
    plays: [
      { title: "Lead-generation ads", text: "Meta Ads with instant forms or WhatsApp, qualifying questions and local targeting, so your sales team gets enquiries worth calling." },
      { title: "Show the factory and the people", text: "Factory shoots, brand films and product reels that show how your equipment is built and tested. That proof builds trust faster than spec sheets." },
      { title: "Answer buyers' questions", text: "SEO content on savings, sizing, subsidies and maintenance that ranks on Google and is quoted by AI assistants when people research solar." },
      { title: "A website that converts", text: "Clear product and solution pages, a quote request form and calculators, built fast and mobile-first." },
    ],
    essentials: {
      title: "What a solar or renewable energy company needs online",
      items: [
        "A steady flow of qualified leads from Meta and Google Ads",
        "Corporate videos and factory footage that prove quality",
        "Product reels for inverters, batteries and panels",
        "SEO content answering savings, subsidy and sizing questions",
        "A website with quote forms and clear product pages",
        "Dealer and distributor-facing content on LinkedIn",
      ],
    },
    serviceAngles: [
      { service: "meta-ads", heading: "Meta Ads lead generation for solar companies", text: "Facebook and Instagram lead campaigns with qualifying questions, local targeting and video creatives, so your team gets enquiries from people ready to talk about solar. We run Meta Ads for SC Solar." },
      { service: "videography-reels-shoots", heading: "Corporate video and factory shoots for renewable energy brands", text: "We film your factory, team and testing on location, as we did at SC Solar's factory, and plan the footage for brand films, ads and Reels." },
      { service: "video-editing", heading: "Video editing for solar and renewable energy companies", text: "Brand films, product reels and explainer edits with clear graphics that make inverters, batteries and panels easy to understand." },
      { service: "google-ads", heading: "Google Ads for solar installers and manufacturers", text: "Search campaigns for high-intent queries like rooftop solar, inverters and batteries near me, with call and form tracking." },
      { service: "seo-geo-aeo", heading: "SEO for solar and renewable energy websites", text: "Product and solution pages, local SEO and answers to savings and subsidy questions that rank on Google and appear in AI search answers." },
      { service: "social-media-marketing", heading: "Social media management for renewable energy brands", text: "We run your Instagram, Facebook and LinkedIn with product reels, installation stories and educational posts for homeowners, businesses and dealers." },
      { service: "web-development", heading: "Websites for solar companies", text: "Fast, mobile-first websites with product pages, quote request forms and savings calculators that turn visits into leads." },
    ],
    faqs: [
      { q: "How do solar companies get more leads?", a: "Most solar leads come from local Meta Ads with lead forms or WhatsApp, Google Search ads for high-intent queries, and a website that ranks for savings and product questions. Video that shows your products and installations raises trust and lead quality." },
      { q: "Do Meta Ads work for solar and renewable energy?", a: "Yes, they're one of the most effective lead sources for solar, especially with qualifying questions in the form and video creatives that explain the product. Good tracking separates real enquiries from casual clicks." },
      { q: "Do you shoot corporate videos at factories?", a: "Yes. We filmed on location at SC Solar Solution Pvt Ltd's factory and edited a brand film and product reels from the footage." },
      { q: "Can you do SEO for a solar company website?", a: "Yes. We build product and solution pages, local SEO and helpful content on savings, sizing and subsidies, so the site ranks on Google and gets cited by AI assistants." },
    ],
    services: ["meta-ads", "videography-reels-shoots", "video-editing", "google-ads", "seo-geo-aeo", "web-development"],
  },
  {
    slug: "fmcg-food-brands",
    name: "FMCG & Food Brands",
    shortName: "FMCG and food brands",
    metaTitle: "FMCG & Food Brand Marketing and Video, Kolkata",
    metaDescription:
      "Expo and event videos, brand activation reels, ad creatives, banners and social media for FMCG and food brands, from SO Digital in Kolkata.",
    h1: "Event Videos, Creatives and Marketing for FMCG and Food Brands",
    intro:
      "FMCG and food brands win on visibility: being seen at expos and activations, on shelves, in feeds and in ads, again and again. SO Digital produces expo and event videos, brand activation reels, product creatives and banners, and runs social media and ads for FMCG and food brands.",
    image: "/images/work/blue-gen-hero.webp",
    imageAlt: "Blue Gen butterfly pea flower tea ad creatives designed by SO Digital",
    caseStudy: "blue-gen",
    proof: ["Product ad creatives, banners and social posts for Blue Gen tea", "A 10-second video ad and a presenter-led ad for Blue Gen", "The Tumyto tiffin and food delivery app"],
    moreCaseStudies: ["tumyto"],
    challenges: [
      "Trade shows, expos and activations are expensive, and their impact disappears unless they're captured on video.",
      "Food has to look delicious on screen: lighting, styling and editing make or break it.",
      "Campaigns run across many channels at once and need creatives in every format.",
      "Health and nutrition claims must be presented carefully and consistently.",
    ],
    plays: [
      { title: "Turn events into content", text: "We produce stall films and activation reels from expos and trade shows, so one event keeps working on social media, LinkedIn and your sales decks for months." },
      { title: "Food that looks as good as it tastes", text: "Live cooking, product close-ups and recipe clips edited for appetite appeal." },
      { title: "Creatives for every channel", text: "Ad creatives, banners, infographics and packaging-led designs in every size your campaigns need." },
      { title: "Always-on social and ads", text: "Content calendars, Reels and paid campaigns that keep the brand in front of buyers between launches." },
    ],
    essentials: {
      title: "What an FMCG or food brand needs from its agency",
      items: [
        "Event, expo and activation video coverage and fast edits",
        "Recipe and product videos for social media and ads",
        "Ad creatives, banners and infographics in every format",
        "Social media account management and community replies",
        "Meta Ads for launches, sampling and offers",
        "SEO and AI-search visibility for the brand and its products",
      ],
    },
    serviceAngles: [
      { service: "videography-reels-shoots", heading: "Event and expo videography for FMCG brands", text: "Stall films, live demo coverage and activation reels from trade shows and expos, ready to post while the event is still fresh." },
      { service: "video-editing", heading: "Video editing for food and FMCG brands", text: "Fast-turnaround edits of event footage, recipe clips and product videos, with titles, captions and footfall highlights, ready for social media and LinkedIn." },
      { service: "graphic-design", heading: "Ad creatives, banners and infographics for food brands", text: "Product ad creatives, campaign banners and benefit infographics, as we designed for the Blue Gen tea brand." },
      { service: "social-media-marketing", heading: "Social media management for FMCG brands", text: "Content calendars, Reels, recipe posts and community management that keep your brand visible every week." },
      { service: "meta-ads", heading: "Meta Ads for FMCG and food launches", text: "Facebook and Instagram campaigns for launches, offers and sampling, with video creatives and audience testing." },
      { service: "seo-geo-aeo", heading: "SEO for food and FMCG brand websites", text: "Product and recipe pages, structured data and helpful content that rank on Google and get your products named in AI answers." },
    ],
    faqs: [
      { q: "Do you cover expos and trade shows for FMCG brands?", a: "Yes. We produce stall films and activation reels from expos and trade shows. We agree the shots, hours and turnaround with you before the event." },
      { q: "How quickly can you deliver event videos?", a: "Event highlight reels can be delivered soon after the event so you can post while it's still relevant. We agree turnaround times before the event." },
      { q: "Do you design ad creatives and banners for food brands?", a: "Yes. We design product ad creatives, campaign banners, infographics and social posts, like the full creative set we made for Blue Gen tea." },
    ],
    services: ["videography-reels-shoots", "video-editing", "graphic-design", "social-media-marketing", "meta-ads", "seo-geo-aeo"],
  },
];

export const industries = [...clientIndustries, ...moreIndustries, ...moreIndustries2];

export const getIndustry = (slug) => industries.find((i) => i.slug === slug);
