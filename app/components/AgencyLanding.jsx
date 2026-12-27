import Link from "next/link";
import styles from "./content.module.css";
import { SectionFooter } from "../Main/SectionFooter";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqList } from "./FaqList";
import { ContactCta } from "./ContactCta";
import { ReelGallery } from "./ReelGallery";
import { CreativeGallery } from "./CreativeGallery";
import { agencyPages, getAgencyPage } from "../lib/agencyPages";
import { getCaseStudy } from "../lib/caseStudies";
import { videos } from "../lib/videos";
import { responsiveImage, imageSize } from "../lib/images";
import { headlinePrices, inr, freeAudit } from "../lib/pricing";
import { site, absoluteUrl, serviceArea } from "../lib/site";
import { CONTENT_UPDATED, longDate } from "../lib/updated";
import { pageMetadata, JsonLd, graph, breadcrumbSchema, faqSchema, ORG_ID } from "../lib/seo";

// Shared layout for the landing pages at the root of the site: "… digital marketing agency in Kolkata" (app/lib/agencyPages.js)
// and the price, local and Bengali/Hindi pages (app/lib/gapPages.js).
// Server-rendered, no client JavaScript.

export function agencyMetadata(slug) {
  const p = getAgencyPage(slug);
  return pageMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/${p.slug}`, lang: p.lang });
}

// Interface words, replaced page by page for Bengali and Hindi (`ui` in app/lib/gapPages.js).
const UI = {
  home: "Home",
  by: "SO Digital team",
  updated: "Updated",
  reply: "Reply time",
  replyValue: "Within 24 hours",
  free: "Free with every enquiry",
  freeValue: freeAudit.short.replace(/ with every enquiry$/, ""),
  call: "Call or WhatsApp",
  startsAt: "Starts at",
  faq: "Frequently asked questions",
  more: "More about how we work",
  swipe: "Swipe sideways to see more →",
};

function CaseCards({ slugs }) {
  const cases = slugs.map(getCaseStudy).filter(Boolean);
  return (
    <div className={styles.cardGrid}>
      {cases.map((c) => (
        <Link key={c.slug} href={`/works/${c.slug}`} className={styles.card}>
          <span className={styles.cardMeta}>{c.industry}</span>
          <h3 className={styles.cardTitle}>{c.client}</h3>
          <p className={styles.cardText}>{c.summary}</p>
          <span className={styles.cardCta}>Read the {c.client} case study →</span>
        </Link>
      ))}
    </div>
  );
}

function Section({ sec, ui }) {
  return (
    <section id={sec.id} className={styles.section} aria-labelledby={`${sec.id}-h`}>
      <h2 id={`${sec.id}-h`} className={styles.h2}>{sec.h2}</h2>
      {(sec.paras || []).map((t, i) => (
        <p key={i} className={styles.text}>
          {t}
        </p>
      ))}
      {sec.image && (
        <>
          <figure className={styles.heroImage} style={{ margin: "20px 0 0", maxWidth: sec.image.width, aspectRatio: `${sec.image.width} / ${sec.image.height}` }}>
            <img src={sec.image.src} alt={sec.image.alt} width={sec.image.width} height={sec.image.height} loading="lazy" decoding="async" />
          </figure>
          {sec.image.caption && <p className={styles.meta} style={{ margin: "10px 0 20px" }}>{sec.image.caption}</p>}
        </>
      )}
      {sec.gallery && (
        <div style={{ margin: "24px 0" }}>
          <CreativeGallery items={sec.gallery} label={sec.h2} />
        </div>
      )}
      {sec.list && (
        <ul className={styles.checkList}>
          {sec.list.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
      {sec.results && (
        <dl className={styles.stats} style={{ marginTop: sec.paras ? 20 : 0 }}>
          {sec.results.map((r) => (
            <div key={r.label} className={styles.stat}>
              <dt>{r.value}</dt>
              <dd>
                <Link href={`/works/${r.slug}`} className={styles.inlineLink}>
                  {r.label}
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      )}
      {sec.table && (
        <>
          <p className={styles.tableHint} aria-hidden="true">{ui.swipe}</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {sec.table.columns.map((c) => (
                    <th key={c} scope="col">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sec.table.rows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {sec.steps && (
        <ol className={styles.steps}>
          {sec.steps.map((s) => (
            <li key={s.title}>
              <h3 className={styles.h3}>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      )}
      {sec.angles && (
        <div className={styles.angles}>
          {sec.angles.map((a) => (
            <div key={a.heading} className={styles.angle}>
              <h3 className={styles.h3}>{a.heading}</h3>
              <p>{a.text}</p>
              <Link href={a.href} className={styles.inlineLink}>
                {a.label} →
              </Link>
            </div>
          ))}
        </div>
      )}
      {sec.quotes &&
        sec.quotes.map(([slug, i]) => {
          const cs = getCaseStudy(slug);
          const q = cs?.quotes?.[i];
          return q ? (
            <figure key={q.text} className={styles.quote}>
              <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption>
                <strong>{q.name}</strong>, {q.role} ·{" "}
                <Link href={`/works/${cs.slug}`} className={styles.inlineLink}>
                  case study
                </Link>
              </figcaption>
            </figure>
          ) : null;
        })}
      {sec.cases && <CaseCards slugs={sec.cases} />}
      {sec.links && (
        <ul className={styles.pills} style={{ marginTop: 16 }}>
          {sec.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function AgencyLanding({ slug }) {
  const p = getAgencyPage(slug);
  const path = `/${p.slug}`;
  const ui = { ...UI, ...p.ui };
  const translated = Boolean(p.lang);
  // A page can carry its own `updated` date (ISO) when it changed after the site-wide CONTENT_UPDATED.
  const modified = p.updated || CONTENT_UPDATED;
  const updated = translated && p.lang === "bn"
    ? new Date(`${modified}T00:00:00Z`).toLocaleDateString("bn-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : longDate(modified);
  const crumbs = [
    { name: ui.home, path: "/" },
    ...(p.places ? [{ name: "Areas we serve", path: "/areas-we-serve" }] : []),
    { name: p.name, path },
  ];
  const related = (p.related || []).map(getAgencyPage).filter(Boolean);
  const reels = (p.reels || []).map((s) => videos.find((v) => v.slug === s)).filter(Boolean);
  const places = p.places?.map((name) => ({ "@type": "Place", name: `${name}, West Bengal` }));
  const area = places || (p.service?.area === "india" ? { "@type": "Country", name: "India" } : serviceArea);

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "WebPage",
            "@id": `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name: p.h1,
            description: p.metaDescription,
            dateModified: modified,
            about: { "@id": ORG_ID },
            // Price and service pages are about the service; the agency pages are about the business.
            mainEntity: { "@id": p.service ? `${absoluteUrl(path)}#service` : ORG_ID },
            inLanguage: p.lang || site.language,
            areaServed: area,
          },
          p.service && {
            "@type": "Service",
            "@id": `${absoluteUrl(path)}#service`,
            name: p.service.name,
            serviceType: p.service.name,
            description: p.metaDescription,
            url: absoluteUrl(path),
            provider: { "@id": ORG_ID },
            areaServed: area,
            offers: p.service.price
              ? {
                  "@type": "Offer",
                  url: absoluteUrl(path),
                  priceCurrency: "INR",
                  price: p.service.price,
                  priceSpecification: { "@type": "PriceSpecification", minPrice: p.service.price, priceCurrency: "INR" },
                  availability: "https://schema.org/InStock",
                }
              : undefined,
          },
          breadcrumbSchema(crumbs),
          p.faqs?.length && faqSchema(p.faqs)
        )}
      />
      <main id="main-content" className={styles.page} lang={p.lang}>
        <article className={styles.container}>
          <Breadcrumbs items={crumbs} />
          <p className={styles.eyebrow}>{p.eyebrow || `Digital marketing agency in ${site.address.locality}`}</p>
          <h1 className={styles.title}>{p.h1}</h1>
          <p className={styles.lead}>{p.lead}</p>
          {p.priceTag && (
            <p className={styles.priceTag}>
              <span>{ui.startsAt}</span> <strong>{inr(p.priceTag.price)}</strong> <span>{p.priceTag.unit}</span>
            </p>
          )}
          <p className={styles.meta}>
            {translated ? "" : "By the "}
            <Link href="/about">{ui.by}</Link>{translated ? "" : `, ${site.address.locality}`} · {ui.updated}{" "}
            <time dateTime={modified}>{updated}</time>
          </p>

          <dl className={styles.glance}>
            <div>
              <dt>{ui.reply}</dt>
              <dd>{ui.replyValue}</dd>
            </div>
            {!p.noAudit && (
              <div>
                <dt>{ui.free}</dt>
                <dd>{ui.freeValue}</dd>
              </div>
            )}
            {p.places && (
              <div>
                <dt>Office</dt>
                <dd>{site.address.streetLines[1].split(", ").pop()}, {site.address.locality} {site.address.postalCode}</dd>
              </div>
            )}
            <div>
              <dt>{ui.call}</dt>
              <dd>
                <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
              </dd>
            </div>
          </dl>

          {p.image && (
            <div className={styles.heroImage}>
              <img
                {...responsiveImage(p.image, "(max-width: 960px) 100vw, 1036px")}
                {...imageSize(p.image)}
                alt={p.imageAlt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          )}

          {p.showPrices && (
            <section id="prices" className={styles.section} aria-labelledby="prices-h">
              <h2 id="prices-h" className={styles.h2}>Our starting prices</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">Service</th>
                      <th scope="col">Starts at</th>
                      <th scope="col">What it covers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {headlinePrices.map((h) => (
                      <tr key={h.slug}>
                        <th scope="row">
                          <Link href={`/services/${h.slug}`}>{h.label}</Link>
                        </th>
                        <td>
                          {inr(h.price)} {h.unit}
                        </td>
                        <td>{h.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.text} style={{ marginTop: 16 }}>
                Other services, such as ads management, social media management, apps, shoots and hosting, are quoted on
                scope with an itemised quote within 24 hours. See{" "}
                <Link href="/pricing" className={styles.inlineLink}>
                  all our prices
                </Link>
                .
              </p>
            </section>
          )}

          {p.sections.map((sec) => (
            <Section key={sec.id} sec={sec} ui={ui} />
          ))}

          {reels.length > 0 && (
            <section className={styles.section} aria-labelledby="reels">
              <h2 id="reels" className={styles.h2}>{p.reelsTitle}</h2>
              <p className={styles.text} style={{ marginBottom: 24 }}>Real work by SO Digital. Tap the speaker on a video to hear it.</p>
              <ReelGallery videos={reels} label={p.reelsTitle} columns={4} />
            </section>
          )}

          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq" className={styles.h2}>{ui.faq}</h2>
            <FaqList faqs={p.faqs} />
          </section>

          <section className={styles.section} aria-labelledby="more">
            <h2 id="more" className={styles.h2}>{p.moreLinks && !p.ui ? "Related pages" : ui.more}</h2>
            <ul className={styles.pills}>
              {(p.moreLinks || []).map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`}>{r.metaTitle}</Link>
                </li>
              ))}
              <li>
                <Link href="/">Digital marketing agency in Kolkata</Link>
              </li>
              {!p.moreLinks && (
                <li>
                  <Link href="/works">All case studies</Link>
                </li>
              )}
              {!translated && (
                <li>
                  <Link href="/services">All services</Link>
                </li>
              )}
            </ul>
          </section>

          <ContactCta
            title={p.ctaTitle || "Talk to SO Digital about your goals"}
            text={ui.ctaText || p.ctaText}
            button={ui.ctaButton}
            call={ui.ctaCall}
            audit={!translated && !p.noAudit}
          />
        </article>
      </main>
      <SectionFooter />
    </>
  );
}

export const agencySlugs = agencyPages.map((p) => p.slug);
