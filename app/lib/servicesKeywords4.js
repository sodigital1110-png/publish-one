// Fourth pass (7 Dec 2026), from the keyword-gap research: searches Google India suggests that fit a page the site already
// has, so they get a section or an answer there instead of a page of their own ("meta ads expert in kolkata", "jewellery
// website design company in kolkata", "gmb listing price", "reel shoot price", "wedding video mixing price"). Same rules as
// the other keyword files: only the published prices, no new client claims. Merged in app/lib/services.js.

export const keywordAdditions4 = {
  "social-media-marketing": {
    sections: [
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
    sections: [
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
    sections: [
      {
        id: "reel-shoot",
        h2: "Just need a reel shoot?",
        paras: [
          "For a single Instagram reel, a car or bike delivery, a shop opening or a batch of reels from one visit, you don't need a full production. See how we price short reel shoots and what to send us for a quote.",
        ],
        links: [
          { href: "/reel-shoot-kolkata", label: "Reel shoot in Kolkata: price and ideas" },
          { href: "/videographer-kolkata", label: "Videographer for events, birthdays and family occasions" },
          { href: "/reel-editing-price", label: "Reel editing price list" },
        ],
      },
    ],
  },

  "video-editing": {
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

  "wedding-videography": {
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
