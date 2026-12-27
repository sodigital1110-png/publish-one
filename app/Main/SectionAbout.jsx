import { Zap } from "lucide-react";
import Link from "next/link";
import { site } from "../lib/site";

// A self-contained answer to "who is SO Digital?": the passage search engines and AI assistants quote.
// Facts only (founders, area, services, client results), kept in sync with app/lib/site.js and the case studies.
export const SectionAbout = () => (
  <section className="so-about-block" aria-labelledby="about-so-digital">
    <div className="so-about-block-inner">
      <div className="subheadline-box">
        <Zap className="subheadline-box-icon" />
        <p className="small-description grey">About SO Digital</p>
      </div>
      <h2 id="about-so-digital" className="subheadline white so-about-block-title">
        A digital marketing agency in Kolkata that builds, ranks and grows brands
      </h2>
      <p className="big-description grey so-about-block-text">
        SO Digital is a full-service (360°) digital marketing agency in {site.address.locality}, {site.address.region}{/* , founded by Diganta Das
        and Swatyik Kundu */}. We work with businesses across Kolkata, from Salt Lake, Sector V and New Town to Park Street,
        Ballygunge and Howrah. We also work with brands across India online. One team builds your website and apps, runs
        your SEO, GEO and AEO, Meta Ads, Google Ads and Google Business Profile, and handles social media, video editing,
        shoots, UI/UX, branding and graphic design. Our clients include e-commerce, education, solar, automobile, FMCG,
        fashion, travel and professional-services brands, such as Fortune (AWL Agri Business), SC Solar, Carbonex and Blue
        Gen. Recent results: a consistent 4.8x return on Meta Ads spend for{" "}
        <Link href="/works/sougato-edutorial" className="so-about-block-link">Sougata Sir&apos;s Edutorial</Link>, a 40% lower cost per
        lead for <Link href="/works/biswas-retail-group" className="so-about-block-link">Biswas Retail Group</Link>, and a
        full brand identity and travel website for{" "}
        <Link href="/works/waggish-travels" className="so-about-block-link">Waggish Travels</Link> in under three weeks. We
        reply to every enquiry within 24 hours. Call{" "}
        <a href={`tel:${site.phone}`} className="so-about-block-link">{site.phoneDisplay}</a>.
      </p>
      <p className="big-description grey so-about-block-text">
        Looking for an advertising agency, a creative agency, a branding agency or a performance marketing agency in Kolkata?
        It&apos;s the same team. We plan the campaign, make the creatives and videos, run the ads and report on leads and
        sales. Small businesses can start small: banner designs from ₹199, Reels editing from ₹299, SEO from ₹1,999 a month
        and websites from ₹4,999. Every enquiry gets a free SEO audit report. See the{" "}
        <Link href="/areas-we-serve" className="so-about-block-link">areas we serve</Link>.
      </p>
      <p className="big-description grey so-about-block-text">
        Choosing an agency? See why businesses pick us as an{" "}
        <Link href="/affordable-digital-marketing-company-kolkata" className="so-about-block-link">affordable digital marketing company in Kolkata</Link>,
        how to check we&apos;re a{" "}
        <Link href="/trusted-digital-marketing-agency-kolkata" className="so-about-block-link">trusted, genuine agency</Link>, how our{" "}
        <Link href="/data-driven-digital-marketing-agency-kolkata" className="so-about-block-link">data-driven, ROI-focused marketing</Link>{" "}
        works, and our{" "}
        <Link href="/b2b-digital-marketing-agency-kolkata" className="so-about-block-link">B2B digital marketing</Link> for
        manufacturers and brands.
      </p>
      <p className="big-description grey so-about-block-text">
        Most asked for: a <Link href="/website-under-5000" className="so-about-block-link">website under ₹5,000</Link>, our{" "}
        <Link href="/reel-editing-price" className="so-about-block-link">reel editing price list</Link>,{" "}
        <Link href="/social-media-handling-charges" className="so-about-block-link">low-cost page management</Link>, a{" "}
        <Link href="/reel-shoot-kolkata" className="so-about-block-link">reel shoot in Kolkata</Link> and{" "}
        <Link href="/brochure-design-kolkata" className="so-about-block-link">brochure and catalogue design</Link>. Building something bigger? We develop{" "}
        <Link href="/services/travel-portal-development" className="so-about-block-link">travel portals with API integration</Link>,{" "}
        <Link href="/coaching-institute-website" className="so-about-block-link">coaching websites</Link> and{" "}
        <Link href="/services/app-development" className="so-about-block-link">apps</Link>, and we&apos;re a{" "}
        <Link href="/services/videography-reels-shoots" className="so-about-block-link">video production company</Link> filming{" "}
        <Link href="/wedding-photographer-kolkata" className="so-about-block-link">weddings</Link>,{" "}
        <Link href="/factory-video-shoot-kolkata" className="so-about-block-link">factories</Link> and{" "}
        <Link href="/expo-event-video-shoot-kolkata" className="so-about-block-link">expo stalls</Link>. Nearby? See
        our work for <Link href="/digital-marketing-agency-salt-lake" className="so-about-block-link">Salt Lake and Sector 5</Link>,{" "}
        <Link href="/digital-marketing-agency-new-town-rajarhat" className="so-about-block-link">New Town and Rajarhat</Link>,{" "}
        <Link href="/digital-marketing-agency-dum-dum" className="so-about-block-link">Dum Dum</Link>,{" "}
        <Link href="/digital-marketing-agency-howrah" className="so-about-block-link">Howrah</Link>,{" "}
        <Link href="/digital-marketing-agency-south-kolkata" className="so-about-block-link">South Kolkata</Link> and{" "}
        <Link href="/digital-marketing-agency-barasat" className="so-about-block-link">Barasat and Barrackpore</Link>.
      </p>
      <p className="big-description grey so-about-block-text">
        Whatever you do, we can market it: <Link href="/industries/doctors-clinics" className="so-about-block-link">doctors and clinics</Link>,{" "}
        <Link href="/industries/gyms-fitness" className="so-about-block-link">gyms</Link>,{" "}
        <Link href="/industries/yoga-dance-music-classes" className="so-about-block-link">yoga and dance classes</Link>,{" "}
        <Link href="/industries/teachers-tutors" className="so-about-block-link">teachers</Link>,{" "}
        <Link href="/industries/local-shops" className="so-about-block-link">local shops</Link>,{" "}
        <Link href="/industries/restaurants-cafes" className="so-about-block-link">restaurants</Link>,{" "}
        <Link href="/industries/interior-designers-architects" className="so-about-block-link">interior designers</Link>,{" "}
        <Link href="/industries/real-estate" className="so-about-block-link">real estate</Link>,{" "}
        <Link href="/industries/salons-makeup-artists" className="so-about-block-link">salons and makeup artists</Link>,{" "}
        <Link href="/industries/ticket-booking-agents" className="so-about-block-link">ticket counters</Link>,{" "}
        <Link href="/industries/saas-startups" className="so-about-block-link">SaaS and startups</Link>,{" "}
        <Link href="/industries/plant-nurseries" className="so-about-block-link">plant nurseries</Link>,{" "}
        <Link href="/industries/manufacturing-plants" className="so-about-block-link">factories</Link>,{" "}
        <Link href="/industries/influencers-creators" className="so-about-block-link">influencers</Link> and{" "}
        <Link href="/industries" className="so-about-block-link">many more</Link>. Building your own name? See{" "}
        <Link href="/services/personal-branding" className="so-about-block-link">personal branding</Link>. Need a camera? Book a{" "}
        <Link href="/videographer-kolkata" className="so-about-block-link">videographer in Kolkata</Link>.
      </p>
    </div>
  </section>
);
