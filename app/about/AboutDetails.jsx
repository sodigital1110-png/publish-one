import Link from "next/link";
import styles from "../components/content.module.css";
import { FaqList } from "../components/FaqList";
import { site } from "../lib/site";
import { getCaseStudy } from "../lib/caseStudies";
import { headlinePrices, inr } from "../lib/pricing";
import { aboutFaqs } from "../lib/faqs";

// The facts on /about, server-rendered. Results come from app/lib/caseStudies.js and prices from app/lib/pricing.js,
// so this page can't drift from the rest of the site. No individual is named, at the owner's request.
const proof = [
  ["sougato-edutorial", 0, "return on ad spend from Meta Ads"],
  ["waggish-travels", 1, "tour package enquiries in the first month"],
  ["biswas-retail-group", 0, "cost per lead from Google Ads"],
  ["tumyto", 0, "food delivery app, live in both stores"],
];

export function AboutDetails() {
  return (
    <div>
      <section className={styles.section} aria-labelledby="facts">
        <h2 id="facts" className={styles.h2}>SO Digital in brief</h2>
        <dl className={styles.glance}>
          <div>
            <dt>Office</dt>
            <dd>{site.address.street}, {site.address.locality} {site.address.postalCode}</dd>
          </div>
          <div>
            <dt>We work in</dt>
            <dd>Kolkata and Howrah in person, the rest of India online</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>{site.languages.join(", ")}</dd>
          </div>
          <div>
            <dt>Reply time</dt>
            <dd>Within 24 hours</dd>
          </div>
          <div>
            <dt>Call or WhatsApp</dt>
            <dd><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></dd>
          </div>
          <div>
            <dt>Starting prices</dt>
            <dd>
              {headlinePrices.map((p) => `${p.label} ${inr(p.price)}`).join(", ")}. <Link href="/pricing">Full price list</Link>
            </dd>
          </div>
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="proof">
        <h2 id="proof" className={styles.h2}>Results from named clients</h2>
        <p className={styles.text}>
          Every number below belongs to a client you can look up, and each one links to the full story. We don&apos;t publish
          invented results or reviews. Our <Link href="/editorial-policy">editorial policy</Link> explains where our facts come from.
        </p>
        <dl className={styles.stats}>
          {proof.map(([slug, i, label]) => {
            const cs = getCaseStudy(slug);
            return (
              <div key={slug} className={styles.stat}>
                <dt>{cs.results[i].value}</dt>
                <dd><Link href={`/works/${slug}`} className={styles.inlineLink}>{cs.client}</Link>: {label}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="how">
        <h2 id="how" className={styles.h2}>What working with us is like</h2>
        <ol className={styles.steps}>
          <li>
            <h3 className={styles.h3}>You tell us the goal</h3>
            <p>Send a message in English, Bengali or Hindi. If you have a website, we also send you a free SEO audit report.</p>
          </li>
          <li>
            <h3 className={styles.h3}>You get an itemised quote</h3>
            <p>It lists what&apos;s included and what isn&apos;t, so you can remove what you don&apos;t need before we start.</p>
          </li>
          <li>
            <h3 className={styles.h3}>You see the work early</h3>
            <p>Designs come as clickable Figma screens, websites as a private test link and videos as a first cut, so changes happen before launch.</p>
          </li>
          <li>
            <h3 className={styles.h3}>We measure what matters</h3>
            <p>For ads and SEO we report on enquiries, sales and search positions, not only likes and views.</p>
          </li>
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="who">
        <h2 id="who" className={styles.h2}>Who we work with</h2>
        <p className={styles.text}>
          Our clients include a travel company, a coaching institute, a solar manufacturer, a tea brand, a saree brand and a car
          care business. Some need one banner; others hand us the website, ads, reels and social media together. Having the
          designers, developers, editors and marketers in one team means your ad, your landing page and your video say the same thing.
        </p>
        <p className={styles.text}>
          You can see the work on our <Link href="/works">client work page</Link>, watch it on the <Link href="/videos">videos page</Link>,
          or find your own kind of business under <Link href="/industries">industries</Link>.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="honest">
        <h2 id="honest" className={styles.h2}>What we won&apos;t promise</h2>
        <ul className={styles.checkList}>
          <li>A number one spot on Google. Nobody controls Google&apos;s results, so we promise the work and show you the progress.</li>
          <li>Fake reviews, bought followers or made-up numbers.</li>
          <li>One price for every business. We publish starting prices, and your quote follows what you need.</li>
          <li>Ad budgets hidden in our fee. What you pay Meta or Google is shown separately.</li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="about-faq">
        <h2 id="about-faq" className={styles.h2}>Questions people ask about us</h2>
        <FaqList faqs={aboutFaqs} />
      </section>
    </div>
  );
}
