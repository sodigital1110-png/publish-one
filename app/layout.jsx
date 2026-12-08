import "./globals.css";
import Script from "next/script";
import { Navigation } from "./Navigation";
import { HydrationFlag } from "./HydrationFlag";
import { ContactBar } from "./components/ContactBar";
import { site, SITE_URL } from "./lib/site";
import { services } from "./lib/services";
import { JsonLd, graph, organizationSchema, websiteSchema /*, personSchemas */ } from "./lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Marketing Agency in Kolkata, SEO & Ads | SO Digital",
    template: "%s | SO Digital",
  },
  description: site.description,
  applicationName: site.name,
  // Named people behind the content (E-E-A-T): their bios are on /about.
  // authors: site.founders.map((f) => ({ name: f.name, url: `${SITE_URL}/about#${f.id}` })),
  creator: site.name,
  publisher: site.name,
  category: "Digital Marketing Agency",
  // Canonical URLs are set per page (via pageMetadata) so no page inherits the homepage's.
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    title: "Digital Marketing Agency in Kolkata, SEO & Ads | SO Digital",
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "SO Digital: digital marketing agency in Kolkata" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Kolkata, SEO & Ads | SO Digital",
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    // "max-snippet" is left out: unlimited is already Google's default, and some checkers misread "-1" as blocking snippets.
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1 },
  },
  formatDetection: { telephone: false },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into these env vars before deploying.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050507",
  colorScheme: "dark",
};

// Google tag for Google Analytics (container GTM-WWC3BRX8, set up in Google Analytics on 29 Nov 2026).
// Started on first interaction or 3.5 s after load (see the <Script> at the end of <body>), so it never slows the page.
// The privacy policy (app/privacy-policy/page.jsx) describes it; update both together.
const GOOGLE_TAG_ID = "GTM-WWC3BRX8";

// - Runs only on the live domain and never in automated browsers, so our own tests don't count as visitors.
// - A page Chrome prerenders (speculation rules, below) is counted only once the visitor actually opens it.
// - Every tap on a call, WhatsApp or email link, anywhere on the site, is sent as "contact_click", which is a key event
//   (a lead) in Google Analytics. The enquiry form sends "generate_lead" (app/Main/SectionContact.jsx).
const GOOGLE_TAG_SCRIPT = `(function(){
if(location.hostname!=='${new URL(SITE_URL).hostname}'||navigator.webdriver)return;
var done=false;
function load(){if(done)return;done=true;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}';document.head.appendChild(s);}
function start(){['pointerdown','keydown','scroll','touchstart'].forEach(function(e){addEventListener(e,load,{once:true,passive:true});});if(document.readyState==='complete'){setTimeout(load,3500);}else{addEventListener('load',function(){setTimeout(load,3500);});}}
if(document.prerendering){document.addEventListener('prerenderingchange',start,{once:true});}else{start();}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var m=a.protocol==='tel:'?'call':a.protocol==='mailto:'?'email':a.hostname==='wa.me'?'whatsapp':'';if(!m)return;load();window.gtag('event','contact_click',{method:m,page_path:location.pathname});},true);
})();`;

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the inline script below may add a class to <html> before React hydrates.
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Marks <html> as JS-enabled, and removes host-injected comments from <head> (Netlify adds one),
            which would break React hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{for(var n=document.head.firstChild,x;n;n=x){x=n.nextSibling;if((n.nodeType===8&&n.data.trim().length>3)||(n.nodeType===3&&!n.data.trim()))n.remove()}}catch(e){}",
          }}
        />
        {/* Fonts used above the fold: start downloading them before the CSS asks for them */}
        <link rel="preload" href="/fonts/inter-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/causten-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* Chrome/Edge: start loading a page when a visitor hovers or presses on its link, so it opens instantly.
            Matched by selector, not by an href pattern: Google read the pattern "/*" as a link and reported it as a 404. */}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prerender: [{ source: "document", where: { selector_matches: "a[href^='/']" }, eagerness: "moderate" }],
            }),
          }}
        />
        {/* A plain-text guide to the site for AI assistants (see /llms.txt). */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt: guide to this site for AI assistants" />
      </head>
      <body>
        {/* Cloudflare's Email Address Obfuscation rewrote every email and mailto: link on the page into
            /cdn-cgi/l/email-protection links, which return 404 to crawlers (reported as broken links) and changed the
            HTML React hydrates. Its email_off markers exclude the whole page; the address is public anyway. */}
        <span hidden dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <JsonLd data={graph(organizationSchema(services), websiteSchema() /*, personSchemas() */)} />
        <HydrationFlag />
        <Navigation />
        {children}
        <ContactBar />
        <span hidden dangerouslySetInnerHTML={{ __html: "<!--/email_off-->" }} />
        {/* Starts the Google tag on the visitor's first tap, scroll or key press, or 3.5 s after the page has loaded,
            whichever comes first: analytics never competes with the page loading (it cost ~200 ms of main-thread
            time on phones), and almost every real visit is still counted. */}
        <Script id="google-tag" strategy="afterInteractive">
          {GOOGLE_TAG_SCRIPT}
        </Script>
      </body>
    </html>
  );
}
