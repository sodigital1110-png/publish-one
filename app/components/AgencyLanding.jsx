import Link from "next/link";
import styles from "./content.module.css";
import { SectionFooter } from "../Main/SectionFooter";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqList } from "./FaqList";
import { ContactCta } from "./ContactCta";
import { agencyPages, getAgencyPage } from "../lib/agencyPages";
import { getCaseStudy } from "../lib/caseStudies";
import { headlinePrices, inr, freeAudit } from "../lib/pricing";
import { site, absoluteUrl, serviceArea } from "../lib/site";
import { CONTENT_UPDATED, longDate } from "../lib/updated";
import { pageMetadata, JsonLd, graph, breadcrumbSchema, ORG_ID } from "../lib/seo";

// Shared layout for the "… digital marketing agency in Kolkata" landing pages (app/lib/agencyPages.js).
// Server-rendered, no client JavaScript.

export function agencyMetadata(slug) {
  const p = getAgencyPage(slug);
  return pageMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/${p.slug}` });
}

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

function Section({ sec }) {
  return (
    <section id={sec.id} className={styles.section} aria-labelledby={`${sec.id}-h`}>
      <h2 id={`${sec.id}-h`} className={styles.h2}>{sec.h2}</h2>
      {(sec.paras || []).map((t, i) => (
        <p key={i} className={styles.text}>
          {t}
        </p>
      ))}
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
          <p className={styles.tableHint} aria-hidden="true">Swipe sideways to see more →</p>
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
  const crumbs = [
    { name: "Home", path: "/" },
    { name: p.name, path },
  ];
  const related = p.related.map(getAgencyPage).filter(Boolean);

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
            dateModified: CONTENT_UPDATED,
            about: { "@id": ORG_ID },
            mainEntity: { "@id": ORG_ID },
            areaServed: serviceArea,
          },
          breadcrumbSchema(crumbs)
        )}
      />
      <main id="main-content" className={styles.page}>
        <article className={styles.container}>
          <Breadcrumbs items={crumbs} />
          <p className={styles.eyebrow}>Digital marketing agency in {site.address.locality}</p>
          <h1 className={styles.title}>{p.h1}</h1>
          <p className={styles.lead}>{p.lead}</p>
          <p className={styles.meta}>
            By the <Link href="/about">SO Digital team</Link>, {site.address.locality} · Updated{" "}
            <time dateTime={CONTENT_UPDATED}>{longDate(CONTENT_UPDATED)}</time>
          </p>

          <dl className={styles.glance}>
            <div>
              <dt>Reply time</dt>
              <dd>Within 24 hours</dd>
            </div>
            <div>
              <dt>Free with every enquiry</dt>
              <dd>{freeAudit.short.replace(/ with every enquiry$/, "")}</dd>
            </div>
            <div>
              <dt>Call or WhatsApp</dt>
              <dd>
                <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
              </dd>
            </div>
          </dl>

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
            <Section key={sec.id} sec={sec} />
          ))}

          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq" className={styles.h2}>Frequently asked questions</h2>
            <FaqList faqs={p.faqs} />
          </section>

          <section className={styles.section} aria-labelledby="more">
            <h2 id="more" className={styles.h2}>More about how we work</h2>
            <ul className={styles.pills}>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`}>{r.metaTitle}</Link>
                </li>
              ))}
              <li>
                <Link href="/">Digital marketing agency in Kolkata</Link>
              </li>
              <li>
                <Link href="/works">All case studies</Link>
              </li>
              <li>
                <Link href="/services">All services</Link>
              </li>
            </ul>
          </section>

          <ContactCta title="Talk to SO Digital about your goals" />
        </article>
      </main>
      <SectionFooter />
    </>
  );
}

export const agencySlugs = agencyPages.map((p) => p.slug);
