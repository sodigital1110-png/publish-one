import { site } from "./site";
import { startingPrices, inr } from "./pricing";

// Two more price pages (7 Dec 2026), same format and rules as app/lib/gapPages.js. Phrases suggested by Google India:
//   "instagram / facebook page handling charges", "social media page management price", "instagram page handler near me"
//                                                                        → /social-media-handling-charges
//   "facebook page boost price", "instagram page promotion price", "instagram reel promotion price", "boost cost per day"
//                                                                        → /facebook-instagram-boosting-price
// Monthly totals are only our published single prices multiplied out. No Meta rates: they change and differ by account.
//
// /reviews (19 Dec 2026): Search Console showed "so digital kolkata reviews" (110 impressions in 3 months) answered by
// unrelated pages, so prospects checking us found no reviews page. Quotes come only from app/lib/caseStudies.js, and the
// review count is "40+", as the owner told us on 19 Dec 2026 (40 reviews); no star rating is stated. No Review or AggregateRating schema:
// Google doesn't show stars for reviews a business publishes about itself.

const post = startingPrices["graphic-design"].price;
const reel = startingPrices["video-editing"].price;
const plan = (posts, reels) => inr(posts * post + reels * reel);

export const gapPages2 = [
  // ───────────── Page handling charges ─────────────
  {
    slug: "social-media-handling-charges",
    updated: "2026-12-28",
    name: "Social media page handling charges",
    eyebrow: "Low-cost page management",
    metaTitle: "Instagram & Facebook Page Handling Charges",
    metaDescription:
      "Instagram and Facebook page handling charges in India: posts from ₹199, reels from ₹299, what's included each month and how to pay less. Kolkata and online.",
    h1: "Instagram and Facebook Page Management at Low Prices",
    lead:
      `Page handling charges depend on how many posts and reels you need and who makes them. At SO Digital, a digital marketing agency in Kolkata, a post design starts at ₹199 and a reel edit at ₹299, so 8 posts and 2 reels a month start at ${plan(8, 2)}. Posting, replies and ads are quoted on top, in writing, within 24 hours.`,
    priceTag: { ...startingPrices["graphic-design"], unit: "per post design" },
    service: { name: "Social media page management", area: "india" },
    noAudit: true,
    sections: [
      {
        id: "monthly-cost",
        h2: "Work out your monthly page cost",
        table: {
          columns: ["Each month", "Starts at", "Good for"],
          rows: [
            ["4 posts", plan(4, 0), "Just keeping the page alive"],
            ["8 posts + 2 reels", plan(8, 2), "A small shop or clinic"],
            ["12 posts + 4 reels", plan(12, 4), "A growing business"],
            ["20 posts + 8 reels", plan(20, 8), "A very active page"],
          ],
        },
        paras: [
          "These totals cover design and editing at our single-piece starting prices, using your own photos and clips. Monthly packs cost less for each design. Posting for you, replying to messages, shoots and ad management are added only if you want them.",
        ],
      },
      {
        id: "included",
        h2: "What “page handling” should include",
        table: {
          columns: ["Work", "Ask for it if", "Skip it if"],
          rows: [
            ["Monthly plan", "You never know what to post", "You already have ideas"],
            ["Post design", "Your photos need text, prices or offers", "Your photos speak for themselves"],
            ["Reel editing", "You want to reach new people", "You only need existing customers"],
            ["Captions", "You sell in two or three languages", "You enjoy writing"],
            ["Posting on schedule", "You forget, or you're busy", "Five minutes a day is easy for you"],
            ["Replies to comments and messages", "You get many enquiries", "You'd rather answer customers yourself"],
            ["Ads and boosting", "You have an offer worth paying to show", "Your page isn't ready yet"],
            ["Shoots", "You have no photos at all", "You have a decent phone and good light"],
          ],
        },
      },
      {
        id: "by-platform",
        h2: "Page management for every platform",
        table: {
          columns: ["Platform", "Best for", "What we handle"],
          rows: [
            ["Instagram page", "Fashion, food, beauty, fitness, coaching, interiors", "Reels, carousels, stories, highlights, bio and replies"],
            ["Facebook page", "Local shops, events, parents, older customers", "Posts, groups, events, reviews and Messenger"],
            ["YouTube channel", "Teachers, doctors, makers, musicians", "Editing, titles, thumbnails, Shorts and uploads"],
            ["LinkedIn page", "B2B companies, founders, consultants", "Posts, articles, founder profile and company page"],
            ["Google Business Profile", "Anyone with a local address", "Photos, weekly posts, reviews and questions"],
            ["WhatsApp Business", "Everyone", "Catalogue, replies, status and broadcasts"],
          ],
        },
        links: [
          { href: "/services/social-media-marketing", label: "Social media marketing" },
          { href: "/services/google-business-profile", label: "Google profile management" },
          { href: "/services/whatsapp-marketing", label: "WhatsApp marketing" },
          { href: "/industries/influencers-creators", label: "For influencers" },
        ],
      },
      {
        id: "pay-less",
        h2: "Seven ways to pay less for page handling",
        list: [
          "Run one platform well instead of four badly",
          "Shoot your own clips on your phone and pay only for editing",
          "Send a month's photos in one go, so nobody chases you",
          "Keep replying yourself: it's free, and customers prefer the owner",
          "Reuse every reel on Facebook, YouTube Shorts and WhatsApp status",
          "Choose two or three post layouts and repeat them",
          "Pay for ads only after you have ten good posts for visitors to see",
        ],
      },
      {
        id: "compare",
        h2: "Freelancer, full-time person or agency?",
        table: {
          columns: ["", "Freelancer", "Full-time employee", "SO Digital"],
          rows: [
            ["You pay", "By the post or month", "A salary, every month", "By the post, reel or month"],
            ["Design, video and ads", "Usually one of the three", "Usually one or two", "All three"],
            ["When they're ill or leave", "Work stops", "Work stops", "The team continues"],
            ["Best for", "Very small pages", "Brands posting all day", "Most small and mid-sized businesses"],
          ],
        },
      },
      {
        id: "warning",
        h2: "When a low price is too low",
        list: [
          "They ask for your password instead of page access",
          "They promise a number of followers, which usually means bought ones",
          "The same festival poster with a different logo goes to fifty clients",
          "The page is opened in their name, so you lose it if you leave",
          "You never see insights, only “reach is good”",
        ],
      },
      {
        id: "how",
        h2: "How to start",
        steps: [
          { title: "Send us your page", text: `WhatsApp your Instagram or Facebook link to ${site.phoneDisplay}. We'll look at it and tell you what to fix first.` },
          { title: "Choose a number", text: "Pick how many posts and reels a month. You get the price in writing within 24 hours." },
          { title: "Give access safely", text: "You add us through Meta Business Suite. We never need your password." },
          { title: "Approve and post", text: "You see each design before it goes up, and a simple report at the end of the month." },
        ],
      },
    ],
    reels: ["sougato-edutorial-teaching-reel", "carbonex-founder-reel", "blue-gen-ad-reel", "so-digital-meme-reel"],
    reelsTitle: "Reels we've made for pages",
    faqs: [
      { q: "What are Instagram page handling charges in India?", a: `There's no standard rate, because some pages need four posts and others need a full team. With SO Digital, posts start at ${inr(post)} and reels at ${inr(reel)}, so 8 posts and 2 reels begin at ${plan(8, 2)}. Posting and replies are quoted separately.` },
      { q: "How much does Facebook page management cost per month?", a: `If you need only designs, 8 posts start at ${plan(8, 0)} a month. Posting, replying and ads are extra and optional. Tell us what you need and we'll quote within 24 hours.` },
      { q: "Who has the cheapest social media page management in Kolkata?", a: "We can't see everyone's prices, so we publish ours: posts from ₹199 and reels from ₹299. Ask others for their price per post and per reel, then compare the quality too." },
      { q: "What does a social media account handling service include?", a: `Usually a monthly plan, post designs, reel editing, captions, posting and a report, with replies and ads as extras. Ask for each one separately. With SO Digital, 8 posts and 2 reels start at ${plan(8, 2)} a month, and posting and replies are quoted on top.` },
      { q: "Is there a social media handler near me?", a: "Our office is in Krishnapur, Kolkata 700101, and most work happens on WhatsApp, so it doesn't matter which part of the city you're in. We handle pages for businesses anywhere in India." },
      { q: "Do you need my Instagram password?", a: "No. You can give us access through Meta Business Suite and remove it any time. Please don't share your password with anyone." },
      { q: "How many posts a month does my page need?", a: "For most local businesses, two or three posts a week, with a reel among them, is plenty. Being regular matters more than being constant." },
      { q: "Will I get more followers?", a: "Usually, but slowly and honestly. We'd rather count messages, calls and visits, because followers don't pay the rent." },
    ],
    moreLinks: [
      { href: "/banner-design-kolkata", label: "Banner design in Kolkata" },
      { href: "/facebook-instagram-boosting-price", label: "Facebook and Instagram boosting price" },
      { href: "/reel-editing-price", label: "Reel editing price" },
      { href: "/services/graphic-design", label: "Post and banner design" },
      { href: "/services/influencer-marketing", label: "Influencer marketing" },
      { href: "/affordable-digital-marketing-company-kolkata", label: "Affordable digital marketing" },
    ],
    ctaTitle: "Get your page handled for less",
  },

  // ───────────── Boosting price ─────────────
  {
    slug: "facebook-instagram-boosting-price",
    updated: "2026-12-26",
    name: "Facebook and Instagram boosting price",
    eyebrow: "Boosting and page promotion",
    metaTitle: "Facebook & Instagram Boost Price in India",
    metaDescription:
      "Facebook page boost price and Instagram page promotion cost in India: how the daily budget works, what to spend first, and when not to boost at all.",
    h1: "Facebook Boost and Instagram Page Promotion Price in India",
    lead:
      "There's no fixed price for boosting a Facebook page or an Instagram post: you choose the daily budget. For a small shop in India, SO Digital, a digital marketing agency in Kolkata, suggests ₹100 to ₹500 a day for about five days as a first test. The app shows the smallest amount it will accept and the people you may reach before you pay. So the useful question isn't what a boost costs. It's what you should boost, for whom, and what you get back.",
    service: { name: "Facebook and Instagram post boosting and page promotion", area: "india" },
    noAudit: true,
    sections: [
      {
        id: "how-price-works",
        h2: "How boost pricing works",
        paras: [
          "You pay Meta, the company behind Facebook and Instagram, directly from your own card or UPI. Daily budget multiplied by days is the most you'll spend. If an agency manages it, their fee is separate, and you should always see both.",
        ],
        table: {
          columns: ["If you spend each day", "For 5 days", "For 10 days", "For 30 days"],
          rows: [
            ["₹100", "₹500", "₹1,000", "₹3,000"],
            ["₹200", "₹1,000", "₹2,000", "₹6,000"],
            ["₹300", "₹1,500", "₹3,000", "₹9,000"],
            ["₹500", "₹2,500", "₹5,000", "₹15,000"],
          ],
        },
      },
      {
        id: "what-changes",
        h2: "Why the same ₹500 reaches different numbers of people",
        list: [
          "Place: a crowded part of Kolkata costs more to reach than a small town",
          "People: the more narrowly you choose, the more each person costs",
          "Season: before Durga Puja and Diwali everyone is advertising, so prices rise",
          "Goal: views are cheap, messages cost more and sales cost the most",
          "The post itself: if people stop and watch, Meta charges you less to show it",
        ],
      },
      {
        id: "page-promotion",
        h2: "Instagram page promotion: three different things with one name",
        table: {
          columns: ["", "Boosting your own post", "Paying another page to post you", "Paying an influencer"],
          rows: [
            ["Who sets the price", "You do", "The page owner", "The creator"],
            ["Who sees it", "People you choose by area, age and interest", "That page's followers", "Their followers, who trust them"],
            ["Can you check results", "Yes, in the app", "Only what they show you", "Yes, with your own code or link"],
            ["Main risk", "Boosting a weak post", "Fake followers", "The wrong audience"],
            ["Try it when", "You have one clear offer", "The page is truly local and active", "You're launching something new"],
          ],
        },
        links: [{ href: "/services/influencer-marketing", label: "Influencer marketing in Kolkata" }],
      },
      {
        id: "boost-or-ads",
        h2: "Boost button or Ads Manager?",
        table: {
          columns: ["", "Boost button", "Meta Ads Manager"],
          rows: [
            ["Set up in", "Two minutes", "An hour, or ask us"],
            ["Good for", "More people seeing a post", "Leads, messages, sales and bookings"],
            ["Testing", "One post", "Several videos and audiences side by side"],
            ["Following up visitors", "Very limited", "Yes"],
            ["Use it when", "You're spending a few hundred rupees once", "You advertise every month"],
          ],
        },
        links: [
          { href: "/services/meta-ads", label: "Meta Ads management" },
          { href: "/works/sougato-edutorial", label: "How Sougata Sir's Edutorial reached 4.8x return" },
        ],
      },
      {
        id: "first-boost",
        h2: "Your first boost: a simple plan",
        steps: [
          { title: "Pick a winner", text: "Boost the post that already did best without money. Money makes a good post better. It can't rescue a bad one." },
          { title: "Choose Messages", text: "For a local business, pick “more messages” or WhatsApp chats instead of “more likes”." },
          { title: "Draw a small circle", text: "Two to five kilometres for a shop, ten to fifteen for a clinic or coaching centre." },
          { title: "Give it five days", text: "Short boosts end before Meta learns who responds. Keep the daily amount small instead." },
          { title: "Count customers", text: "Divide what you spent by the people who walked in or ordered. Repeat only if that number makes sense." },
        ],
      },
      {
        id: "save-money",
        h2: "Four mistakes that waste a boost",
        list: [
          "Boosting from an iPhone: Apple can add its own service charge, so use a computer or a browser instead",
          "Boosting a festival greeting. People like it, and nobody buys",
          "Choosing all of West Bengal for a shop in Dum Dum",
          "Not replying for a day. Messages are the thing you paid for",
        ],
      },
      {
        id: "with-us",
        h2: "What we charge",
        paras: [
          "Your ad money goes straight to Meta. We charge for making the post or reel and for running the ad. A post design starts at ₹199 and a reel edit at ₹299. Ad management is quoted within 24 hours, as a separate line, so you always know what reached your customers and what reached us.",
        ],
        links: [
          { href: "/social-media-handling-charges", label: "Page handling charges" },
          { href: "/pricing", label: "All our prices" },
        ],
      },
    ],
    faqs: [
      { q: "What is the Facebook page boost price per day in India?", a: "You decide. For a small shop, ₹100 to ₹500 a day for about five days is a sensible first test. Facebook shows the smallest amount it accepts for your account when you set the budget." },
      { q: "How much does it cost to promote an Instagram page or reel?", a: "As much as you choose to spend, daily budget multiplied by days. Before you pay, Instagram shows how many people it expects to reach. Design and editing cost extra if you need them, from ₹199 a post and ₹299 a reel." },
      { q: "How much is Facebook boosting per month?", a: "₹100 a day is ₹3,000 for 30 days, and ₹300 a day is ₹9,000. Most local businesses do better boosting for a week before an offer than every day of the month." },
      { q: "Is boosting a post worth it?", a: "Yes, if the post already does well, the area is small and you reply quickly. If you want leads or sales every month, use Ads Manager instead." },
      { q: "Can I buy Instagram followers instead?", a: "Please don't. They don't buy, they make your real reach fall, and any sensible customer can tell." },
      { q: "Can you boost my page for me?", a: "Yes. We'll choose the post, make it better, set the audience and watch it daily. The ad money is paid from your own account, so you can see every rupee." },
    ],
    moreLinks: [
      { href: "/banner-design-kolkata", label: "Banner design in Kolkata" },
      { href: "/services/meta-ads", label: "Meta Ads agency in Kolkata" },
      { href: "/social-media-handling-charges", label: "Instagram and Facebook page handling" },
      { href: "/services/social-media-marketing", label: "Social media marketing" },
      { href: "/industries/local-shops", label: "Marketing for local shops" },
    ],
    ctaTitle: "Ask us what to boost first",
  },

  // ───────────── Client reviews ─────────────
  {
    slug: "reviews",
    name: "Client reviews",
    eyebrow: "Reviews and testimonials",
    metaTitle: "Reviews: What Our Clients in Kolkata Say",
    metaDescription:
      "Read SO Digital reviews: 40+ on Google, plus what Waggish Travels, Sougata Sir's Edutorial and Biswas Retail Group say, with the result behind each.",
    h1: "SO Digital Reviews from Our Clients",
    lead:
      "Checking us before you hire? Here is what our clients have said about working with SO Digital, word for word, with the result behind each review. You can also read our 40+ reviews on Google.",
    sections: [
      {
        id: "google",
        h2: "40+ reviews on Google",
        paras: [
          "SO Digital has 40+ reviews on Google (December 2026). Clients post them on our Google Business Profile themselves, so we can't write, edit or remove them. Open our listing on Google Maps to read every review, the newest first.",
        ],
        links: [{ href: site.google.profile, label: "Read our 40+ Google reviews ↗" }],
      },
      {
        id: "waggish-travels",
        h2: "Waggish Travels: brand identity and travel website",
        quotes: [["waggish-travels", 0], ["waggish-travels", 1]],
        results: [{ slug: "waggish-travels", value: "+65%", label: "Tour package enquiries in the first month" }],
      },
      {
        id: "sougato-edutorial",
        h2: "Sougata Sir's Edutorial: Meta Ads, SEO and video",
        quotes: [["sougato-edutorial", 0], ["sougato-edutorial", 1]],
        results: [
          { slug: "sougato-edutorial", value: "4.8x", label: "Return on Meta Ads spend" },
          { slug: "sougato-edutorial", value: "3x", label: "Student enquiries" },
        ],
      },
      {
        id: "biswas-retail-group",
        h2: "Biswas Retail Group: Google Ads, video and social media",
        quotes: [["biswas-retail-group", 0], ["biswas-retail-group", 1]],
        results: [
          { slug: "biswas-retail-group", value: "−40%", label: "Cost per lead on Google Ads" },
          { slug: "biswas-retail-group", value: "2x", label: "Lead volume" },
        ],
      },
      {
        id: "kc-ghosh-associates",
        h2: "K.C. Ghosh & Associates: branding and website",
        quotes: [["kc-ghosh-associates", 0]],
      },
      {
        id: "sui-dhaga",
        h2: "Sui Dhaga: Meta Ads",
        quotes: [["sui-dhaga", 0], ["sui-dhaga", 1]],
        results: [{ slug: "sui-dhaga", value: "~12X", label: "Growth since May, in the founder's words" }],
      },
      {
        id: "check-any-agency",
        h2: "How to check any agency's reviews before you hire",
        paras: [
          "Reviews on an agency's own website are chosen by the agency, ours included. Before you pay anyone, check these:",
        ],
        list: [
          "Read their Google reviews, and look at the dates: real reviews arrive over months, not all in one week",
          "Look up the clients they name: is the website, page or app they mention live and working?",
          "Ask what result each client got, and how it was measured",
          "Ask to see a monthly report from a current client, with the private details hidden",
          "Make sure you will own your website, ad accounts and Google Business Profile, not the agency",
        ],
        links: [
          { href: "/blog/how-to-choose-digital-marketing-agency-kolkata", label: "How to choose a digital marketing agency in Kolkata" },
          { href: "/works", label: "All our case studies" },
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I read reviews of SO Digital?",
        a: "On Google, where we have 40+ reviews: search for SO Digital Kolkata on Google Maps and open the reviews. This page collects what our clients have told us, with the result behind each review and a link to the full case study.",
      },
      {
        q: "Is SO Digital a genuine agency?",
        a: `Yes. We have an office at ${site.address.streetLines.join(", ")}, ${site.address.locality} ${site.address.postalCode}, a verified Google Business Profile with reviews from clients, and work you can check for yourself, such as Sougata Sir's Edutorial's website and the Tumyto app on Google Play and the App Store.`,
      },
      {
        q: "Which businesses has SO Digital worked with?",
        a: "Clients include Waggish Travels, Sougata Sir's Edutorial, Biswas Retail Group, K.C. Ghosh & Associates, Sui Dhaga, SC Solar, Carbonex, Blue Gen, Tumyto, Sreedha and Sona Tour and Travels. Each has a case study on our Works page.",
      },
      {
        q: "How do I leave a review for SO Digital?",
        a: "Open our listing on Google Maps, scroll to Reviews and tap Write a review. Thank you: it helps other business owners decide.",
      },
    ],
    moreLinks: [
      { href: "/works", label: "Case studies" },
      { href: "/about", label: "About SO Digital" },
      { href: "/pricing", label: "Our prices" },
      { href: "/contact", label: "Contact us" },
    ],
    ctaTitle: "Talk to us about your business",
    ctaText: "Tell us what you'd like more of: calls, enquiries, sales or bookings. We'll reply within 24 hours.",
  },
];
