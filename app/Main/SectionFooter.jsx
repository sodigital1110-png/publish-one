"use client";
import React, { useEffect, useRef } from "react";
import { Instagram, Facebook, Linkedin } from "lucide-react";
import Link from "next/link";
import { CONTENT_UPDATED, longDate } from "../lib/updated";
import { site } from "../lib/site";
import { serviceIndex as services } from "../lib/serviceIndex";

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/areas-we-serve", label: "Areas We Serve" },
  { href: "/works", label: "Works" },
  { href: "/reviews", label: "Reviews" },
  { href: "/videos", label: "Videos" },
  { href: "/pricing", label: "Pricing" },
  { href: "/free-seo-audit", label: "Free SEO Audit" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

// Pages people search for by profession, price or place, so every page on the site links to them.
const popularLinks = [
  { href: "/website-under-5000", label: "Website under ₹5,000" },
  { href: "/reel-editing-price", label: "Reel editing price" },
  { href: "/social-media-handling-charges", label: "Page management" },
  { href: "/facebook-instagram-boosting-price", label: "Boosting price" },
  { href: "/reel-shoot-kolkata", label: "Reel shoot" },
  { href: "/videographer-kolkata", label: "Videographer" },
  { href: "/brochure-design-kolkata", label: "Brochure design" },
  { href: "/industries/doctors-clinics", label: "Doctors" },
  { href: "/industries/teachers-tutors", label: "Teachers" },
  { href: "/industries/gyms-fitness", label: "Gyms" },
  { href: "/industries/yoga-dance-music-classes", label: "Yoga & dance" },
  { href: "/industries/local-shops", label: "Local shops" },
  { href: "/industries/restaurants-cafes", label: "Restaurants" },
  { href: "/industries/salons-makeup-artists", label: "Salons" },
  { href: "/industries/interior-designers-architects", label: "Interior designers" },
  { href: "/industries/real-estate", label: "Real estate" },
  { href: "/industries/ticket-booking-agents", label: "Ticket counters" },
  { href: "/industries/saas-startups", label: "SaaS & startups" },
  { href: "/industries/plant-nurseries", label: "Plant nurseries" },
  { href: "/industries/manufacturing-plants", label: "Factories" },
  { href: "/industries/influencers-creators", label: "Influencers" },
  { href: "/photographer-in-kolkata", label: "Photography" },
  { href: "/banner-design-kolkata", label: "Banner design" },
  { href: "/digital-marketing-agency-salt-lake", label: "Salt Lake" },
  { href: "/digital-marketing-agency-new-town-rajarhat", label: "New Town" },
  { href: "/digital-marketing-agency-dum-dum", label: "Dum Dum" },
  { href: "/digital-marketing-agency-barasat", label: "Barasat" },
  { href: "/digital-marketing-agency-howrah", label: "Howrah" },
  { href: "/digital-marketing-agency-south-kolkata", label: "South Kolkata" },
];

// Every service page, straight from app/lib/services.js, so new services appear here automatically.
const serviceLinks = services.map((s) => ({ href: `/services/${s.slug}`, label: s.name }));

export const SectionFooter = () => {

  const topRef1 = useRef();
  const topRef2 = useRef();
  const topRef3 = useRef();
  const centerRef1 = useRef();
  const bottomRef1 = useRef();
  const bottomRef2 = useRef();

  // Blur-in reveal as the footer scrolls into view: an IntersectionObserver plus CSS transitions
  // (globals.css, .reveal), so pages that don't otherwise need GSAP never download it.
  useEffect(() => {
    const groups = [
      [topRef1.current, [[topRef1.current, 0], [topRef2.current, 0.2], [topRef3.current, 0.4]]],
      [centerRef1.current, [[centerRef1.current, 0]]],
      [bottomRef1.current, [[bottomRef1.current, 0]]],
      [bottomRef2.current, [[bottomRef2.current, 0.2]]],
    ];
    const reveal = new Map(groups.map(([trigger, els]) => [trigger, els]));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal.get(entry.target).forEach(([el, delay]) => {
          el.style.transitionDelay = `${delay}s`;
          el.classList.add("is-visible");
        });
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -5% 0px" });
    groups.forEach(([trigger]) => observer.observe(trigger));
    return () => observer.disconnect();
  }, [])

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-content-left reveal" ref={topRef1}>
          <Link href="/" className="link-reset" aria-label="SO Digital home">
            <img src="/images/so-logo-sm.webp" className="footer-logo so-footer-logo" alt="SO Digital logo" width={320} height={111} loading="lazy" />
          </Link>
          <p className="subheadline white" style={{ fontWeight: "bold" }}>SO Digital</p>
          <p className="description grey">Strategy · Design · Growth · Success. <br />Your full-service digital partner in {site.address.locality}.</p>
          <address className="description grey" style={{ fontStyle: "normal", lineHeight: 1.6 }}>
            {site.address.streetLines.map((line) => (
              <React.Fragment key={line}>{line}<br /></React.Fragment>
            ))}
            {site.address.locality} {site.address.postalCode}, {site.address.region}, {site.address.countryName}
            <br />
            <a href={`tel:${site.phone}`} className="link-reset hover-text-grey">{site.phoneDisplay}</a>
            {" · "}
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="link-reset hover-text-grey">WhatsApp</a>
            <br />
            <a href={`mailto:${site.email}`} className="link-reset hover-text-grey">{site.email}</a>
            <br />
            <a href={site.google.profile} target="_blank" rel="noopener noreferrer" className="link-reset hover-text-grey">Google Maps &amp; reviews ↗</a>
          </address>
        </div>
        <div className="footer-content-right reveal" ref={topRef2}>
          <nav className="footer-content-right-column" aria-label="Company">
            <h2 className="description white">Company</h2>
            <div className="footer-column-contents">
              {companyLinks.map((l) => (
                <div className="footer-column-contents-item" key={l.href}>
                  <Link href={l.href} className="description grey hover-text-grey link-reset">{l.label}</Link>
                </div>
              ))}
            </div>
          </nav>
          <nav className="footer-content-right-column reveal" ref={topRef3} aria-label="Services">
            <h2 className="description white">Services</h2>
            <div className="footer-column-contents footer-services">
              {serviceLinks.map((l) => (
                <div className="footer-column-contents-item" key={l.href}>
                  <Link href={l.href} className="description grey hover-text-grey link-reset">{l.label}</Link>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </div>
      <nav className="footer-popular" aria-label="Popular pages">
        <span className="small-description white">Popular</span>
        {popularLinks.map((l) => (
          <Link key={l.href} href={l.href} className="small-description grey" prefetch={false}>{l.label}</Link>
        ))}
      </nav>
      <div className="footer-divider reveal" ref={centerRef1} />
      <div className="footer-content-bottom">
        <div className="footer-meta reveal" ref={bottomRef1}>
          <p className="small-description grey">© {new Date().getFullYear()} SO Digital, {site.address.locality}. All Rights Reserved.</p>
          <nav className="footer-policies" aria-label="Policies">
            <Link href="/privacy-policy" className="small-description grey">Privacy Policy</Link>
            <Link href="/terms" className="small-description grey">Terms of Use</Link>
            <Link href="/editorial-policy" className="small-description grey">Editorial Policy</Link>
            <span className="small-description grey">Updated <time dateTime={CONTENT_UPDATED}>{longDate(CONTENT_UPDATED)}</time></span>
          </nav>
        </div>
        <div className="footer-socials reveal" ref={bottomRef2}>
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="SO Digital on Instagram" style={{ display: 'flex', alignItems: 'center' }}>
            <Instagram strokeWidth={1.25} className="footer-socials-icon" aria-hidden="true" />
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="SO Digital on LinkedIn" style={{ display: 'flex', alignItems: 'center' }}>
            <Linkedin strokeWidth={1.25} className="footer-socials-icon" aria-hidden="true" />
          </a>
          {site.socials.facebook && (
            <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="SO Digital on Facebook" style={{ display: 'flex', alignItems: 'center' }}>
              <Facebook strokeWidth={1.25} className="footer-socials-icon" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};