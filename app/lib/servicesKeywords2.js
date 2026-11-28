// Second keyword-coverage pass (29 Nov 2026). Every real Google India search from the keyword research
// (seo-audit/kolkata-searches and cheap-near-me-searches CSVs, 4,648 searches) was checked against the page that should
// rank for it. These additions use the words people actually type that the pages didn't contain yet: "ecommerce"
// without the hyphen, US spellings such as "optimization" and "jewelry" (the site uses UK spelling), "logo maker",
// "GMB optimization", "Google AdWords", "Facebook advertising", "SEO checker" and so on.
// Same rules as servicesKeywords.js: only the four published prices, no new client claims, no services SO Digital
// doesn't offer. Merged into each service in app/lib/services.js.

export const keywordAdditions2 = {
  // Search Console (29 Nov 2026): this page is shown for "affordable SEO agency / company / packages / consultant /
  // expert India", words it didn't use.
  "seo-services-india": {
    sections: [
      {
        id: "seo-packages-india",
        h2: "Affordable SEO packages for small businesses in India",
        paras: [
          "Our SEO packages start at ₹1,999 a month for a starter plan for a small business website anywhere in India. Each package grows with the number of pages, keywords and locations you want to rank for, and every package starts with a free SEO audit report, so you see what needs fixing before you pay.",
        ],
        list: [
          "From ₹1,999 a month: a starter plan for a small business website ranking in its own city",
          "Larger plans as you add pages, keywords and more cities or states",
          "Product and category page SEO for online stores",
          "Every plan covers on-page fixes, content and local SEO, shown in a monthly report",
        ],
      },
    ],
    faqs: [
      {
        q: "Is SO Digital an SEO agency, an SEO company or an SEO consultant?",
        a: "We're an affordable SEO agency (an SEO company, if you prefer) based in Kolkata, working with small businesses across India. Unlike a single SEO consultant or freelance SEO expert, you get technical SEO, content, local SEO and reporting from one team, with plans from ₹1,999 a month.",
      },
      {
        q: "How do I choose a cheap SEO company in India without getting scammed?",
        a: "Avoid anyone who guarantees first-page rankings, sells thousands of backlinks or won't show you what they changed. A good affordable SEO company shows you an audit first, explains what it will fix, reports every month on rankings, traffic and enquiries, and is clear about the contract length before you sign.",
      },
    ],
  },

  "web-development": {
    faqs: [
      {
        q: "Should I use a website builder like Wix or a website designing company?",
        a: "A website builder such as Wix, Squarespace or GoDaddy's builder is fine for a very simple site you're happy to make and maintain yourself, but it costs a monthly fee forever and limits speed and SEO. A website designing company like ours builds a faster site that you own, set up for Google from day one, starting at ₹4,999 one-time.",
      },
      {
        q: "What is the average cost of making a website in Kolkata?",
        a: "Website making costs in Kolkata range widely: template sites from freelancers can be a few thousand rupees, while custom business websites and online stores cost more. Our starter business websites start at ₹4,999 one-time; bigger sites, online stores and web apps are quoted on the pages and features you need, with domain and hosting listed separately.",
      },
    ],
  },

  "custom-software-development": {
    faqs: [
      {
        q: "Is SO Digital a software company or a digital agency?",
        a: "Both. We're a Kolkata digital agency that also develops software: besides websites and marketing we build custom software, web applications and mobile apps: CRMs, booking systems, dashboards and internal tools. If you're comparing software houses and IT companies in Kolkata, we're a good fit for small and medium businesses that want one team for the software and the marketing around it.",
      },
    ],
  },

  "ecommerce-website-development": {
    sections: [
      {
        id: "ecommerce-shopping-websites",
        h2: "Ecommerce website development for small shops and brands",
        paras: [
          "Whether you call it an ecommerce website, an e-commerce site, an online store or a shopping website, it does the same job: customers browse your products, pay online or choose cash on delivery, and you get the order on your phone. SO Digital builds ecommerce websites for every kind of shop: clothing and saree stores, jewellery, sweets, groceries, gifts and home goods.",
          "If you have only a few products, a simple store is enough to start. As orders grow we add categories, filters, discount codes, delivery zones and integrations with couriers and payment gateways.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use a website builder like Shopify or Wix, or get a custom ecommerce website?",
        a: "A website builder such as Shopify, Wix or WooCommerce is quick to start and suits most small stores, but you pay monthly platform and app fees and work within its limits. A custom ecommerce website costs more to build but fits unusual products, pricing or delivery rules exactly. We set up stores on Shopify and WooCommerce as well as build custom ones, and we'll tell you which suits your products and budget.",
      },
      {
        q: "Can you build an online shopping website for my clothing or saree shop?",
        a: "Yes. We set up the product catalogue with sizes, colours and fabric details, product photos, UPI and card payments, cash on delivery and shipping, and we can shoot the product photos and make the launch ads too.",
      },
    ],
  },

  "google-business-profile": {
    sections: [
      {
        id: "gmb-optimization",
        h2: "Google Business Profile optimization (GMB optimization) in Kolkata",
        paras: [
          "Google Business Profile optimization is what makes a profile show up in the map pack when someone nearby searches for what you sell. Creating the profile is free; getting it to rank is the work.",
        ],
        list: [
          "The right primary and secondary categories, so Google knows exactly what you do",
          "Services, products, opening hours, service areas and a description written around what people in Kolkata search for",
          "Real photos and videos of your shop, team and work, added regularly",
          "Weekly Google posts with offers, updates and festive greetings",
          "A steady flow of genuine customer reviews, and a reply to every review",
          "The same name, address and phone number on your website, Justdial, IndiaMART and other listings",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I set up and claim a Google Business Profile for my business?",
        a: "Search for your business name on Google Maps. If a listing already exists, choose 'Own this business?' to claim it; if not, add it at google.com/business. Google then verifies that you run the business, usually by a phone call, SMS, email or a short video of your premises. We can do the setup and verification with you and complete the profile so it's ready to rank.",
      },
      {
        q: "Do I need a Google account to create a Google business account?",
        a: "Yes. A Google Business Profile (sometimes called a Google business account or Google My Business account) is managed from a normal Google account. Use one your business owns rather than an employee's personal account, and add us as a manager so you always keep ownership.",
      },
      {
        q: "Can a Google Business Profile be removed, or a duplicate listing taken down?",
        a: "An owner can mark a business as permanently closed or remove a profile they manage. Duplicate or wrong listings can be reported to Google from Maps with 'Suggest an edit'. If an old duplicate is splitting your reviews, we can help you report it and keep one accurate profile.",
      },
      {
        q: "Is Google My Business worth it for a small business?",
        a: "Yes, for any business that serves customers in a local area. The profile is free, it appears in Google Maps and in the map pack for 'near me' searches, and it lets customers call, WhatsApp or get directions in one tap. For a small business it's usually the cheapest way to get found locally.",
      },
    ],
  },

  "logo-brand-identity": {
    sections: [
      {
        id: "logo-maker-vs-designer",
        h2: "Logo maker app or a professional logo designer?",
        table: {
          columns: ["", "Free logo maker or generator", "Logo designer at SO Digital"],
          rows: [
            ["How it's made", "Picks from ready-made templates", "Designed from scratch for your business"],
            ["Will others have the same logo?", "Often: the same templates are used by thousands of businesses", "No: an original design"],
            ["Files you get", "Usually a low-resolution image", "Vector files for print, signboards and the web, plus colour and font guidance"],
            ["Best for", "A placeholder while you test an idea", "A business you plan to grow"],
          ],
        },
      },
      {
        id: "small-business-logos",
        h2: "Logo design for small businesses and startups in Kolkata",
        paras: [
          "A small business doesn't need a big branding budget to look professional. We design one strong logo with a few variations (full, icon-only and one-colour) and simple colour and font guidance, so your shop sign, visiting card, Instagram and website all look like the same business. You can add a full brand identity later as you grow.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is it worth paying for a logo when free logo makers exist?",
        a: "A free logo maker is fine for testing an idea, but its templates are shared by thousands of other businesses, the files are rarely good enough for print or signboards, and customers may have seen the same design elsewhere. If you plan to grow the business, an original logo is worth it.",
      },
    ],
  },

  "graphic-design": {
    sections: [
      {
        id: "graphic-design-ideas",
        h2: "Graphic design ideas for small businesses in Kolkata",
        paras: ["Not sure what to design first? From banner making and poster making to menu cards, these are the designs that bring small businesses the most enquiries for the least money:"],
        list: [
          "A set of social media post templates in your colours, so every post looks like your brand",
          "Offer and festive banners for Durga Puja, Diwali, Poila Baisakh, Eid and Christmas",
          "A menu card, rate card or price list customers can save on their phone",
          "A one-page brochure or flyer to send on WhatsApp",
          "Visiting cards and a shop signboard that match your logo",
          "Product posts and banners for Instagram, Facebook and your website",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I hire a freelance graphic designer or a design agency?",
        a: "A freelance graphic designer can be cheaper for a one-off design. A design team like ours suits regular work: there's always someone available, the designs stay consistent, and the same team can also run your ads, social media and website. Our banner and post designs start at ₹199 each, so even one-off designs are affordable.",
      },
    ],
  },

  "video-editing": {
    faqs: [
      {
        q: "Do you charge for video editing per minute?",
        a: "Short Reels and video ads are priced per video, from ₹299. Longer videos such as YouTube videos, event films and brand films are quoted on the finished length, how much footage there is and the effects, captions and graphics needed. Send us the footage or a sample and we'll quote within 24 hours.",
      },
      {
        q: "Do you only edit videos, or do you also handle video production?",
        a: "Both. If you already have footage we edit it; if you don't, our video and Reels shoot service covers the full video production, from planning and shooting to editing, music and captions.",
      },
      {
        q: "Can a small business outsource video editing to you every month?",
        a: "Yes. Many small businesses send us their raw clips on WhatsApp or Google Drive and get edited Reels back every week, without hiring an editor. Monthly Reel packs cost less per video than single edits.",
      },
    ],
  },

  "product-photography": {
    faqs: [
      {
        q: "Do you do commercial photography for brands and advertising?",
        a: "Yes. We shoot commercial product photography for e-commerce listings, catalogues, ads and social media: products on white backgrounds, styled lifestyle shots, food, and jewellery (jewelry) close-ups and model shoots, edited to match your brand.",
      },
    ],
  },

  "seo-geo-aeo": {
    faqs: [
      {
        q: "What is search engine optimization (SEO) and how does it work?",
        a: "Search engine optimization (SEO) is improving your website so Google shows it higher for the searches your customers make. It works on three fronts: technical health (speed, mobile, crawlable pages), content that answers what people search for, and trust signals such as links, reviews and a complete Google Business Profile. Our plans start at ₹1,999 a month.",
      },
      {
        q: "Is there a free SEO checker for my website?",
        a: "Free tools such as Google Search Console and PageSpeed Insights show indexing and speed issues. For a fuller check, send us your website address with any enquiry: we'll send a free SEO audit report covering rankings, speed, mobile issues, how your site shows up in AI answers like ChatGPT, and a prioritised fix list.",
      },
      {
        q: "Should I hire an SEO specialist or an SEO agency in Kolkata?",
        a: "A single SEO specialist can do good work but rarely covers everything SEO needs: technical fixes, content, local SEO, links and reporting. An agency brings those together. With SO Digital you also get the website, Google Business Profile and content team under one roof, from ₹1,999 a month.",
      },
    ],
  },

  "google-ads": {
    faqs: [
      {
        q: "Is Google AdWords the same as Google Ads?",
        a: "Yes. Google renamed Google AdWords to Google Ads in 2018. It covers search ads, YouTube ads, display ads, shopping ads and call ads. If someone offers you 'AdWords management', they mean Google Ads.",
      },
      {
        q: "Should I hire a Google Ads specialist, a freelancer or an agency?",
        a: "What matters is that whoever runs your account sets up conversion tracking, chooses keywords and negative keywords carefully and reports on leads, not just clicks. A freelancer may be cheaper for a single small campaign; an agency like ours also creates the ads and landing pages and can run Meta Ads alongside, so everything works from one plan.",
      },
    ],
  },

  "meta-ads": {
    faqs: [
      {
        q: "Is Facebook advertising the same as Meta Ads?",
        a: "Yes. Meta Ads is the new name for Facebook advertising. The same Ads Manager runs ads on Facebook, Instagram and Messenger, and click-to-WhatsApp ads that start a chat with you, so one campaign can reach people across all of them.",
      },
      {
        q: "What is the minimum budget for Facebook and Instagram ads in India?",
        a: "Meta lets you start with a small daily budget; the exact minimum depends on your currency and how the campaign is set up. In practice, a small business should plan a test budget that's large enough to get results for one or two weeks, then scale what works. We'll suggest a starting budget for your goal and city before you spend anything.",
      },
    ],
  },

  "social-media-marketing": {
    faqs: [
      {
        q: "Do you also run social media advertising?",
        a: "Yes. Alongside organic posts and Reels we run social media advertising on Facebook and Instagram through Meta Ads, from boosted posts to lead and sales campaigns, so your best content reaches new people in Kolkata and beyond.",
      },
      {
        q: "Do you offer monthly social media packages?",
        a: "Yes. A monthly social media package is planned around how many posts, Reels and stories you need and which platforms you're on. Banner and post designs start at ₹199 each and Reel edits at ₹299, and we quote a full monthly package within 24 hours.",
      },
    ],
  },

  "website-hosting": {
    faqs: [
      {
        q: "Do you offer website maintenance along with hosting?",
        a: "Yes. With hosting we can also look after the website itself: updates, backups, security, speed checks and small content changes, on a monthly or yearly maintenance plan.",
      },
      {
        q: "Do I need separate hosting if I use a website builder?",
        a: "No. Website builders such as Wix and Shopify include hosting in their monthly fee, but you can't move the site elsewhere easily. A website we build is hosted separately, which means you own it and can move it to any host later.",
      },
      {
        q: "Should I host my website on GoDaddy or Hostinger, or with you?",
        a: "Shared hosting from providers such as GoDaddy or Hostinger is cheap and fine if you're comfortable managing the server, updates and backups yourself. Hosting with us costs a little more but includes setup, SSL, regular backups, on-time renewals and help over WhatsApp and phone when something breaks. Either way, the domain and website stay in your name.",
      },
    ],
  },

  "wedding-videography": {
    faqs: [
      {
        q: "Do you shoot marriage videos and cinematic wedding films?",
        a: "Yes. We shoot and edit marriage videos as cinematic wedding films: a short highlights film for sharing, plus a longer film of the rituals and family moments. We also shoot pre-wedding films and edit wedding footage shot by other photographers.",
      },
    ],
  },
};
