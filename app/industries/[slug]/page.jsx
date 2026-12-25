import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../../components/content.module.css";
import { SectionFooter } from "../../Main/SectionFooter";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { FaqList } from "../../components/FaqList";
import { ContactCta } from "../../components/ContactCta";
import { industries, getIndustry } from "../../lib/industries";
import { services } from "../../lib/services";
import { getCaseStudy } from "../../lib/caseStudies";
import { site, absoluteUrl, serviceArea } from "../../lib/site";
import { responsiveImage, imageSize } from "../../lib/images";
import { CONTENT_UPDATED, longDate } from "../../lib/updated";
import { pageMetadata, JsonLd, graph, breadcrumbSchema, faqSchema, ORG_ID } from "../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({ title: industry.metaTitle, description: industry.metaDescription, path: `/industries/${industry.slug}` });
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  const modified = industry?.updated || CONTENT_UPDATED; // a page can carry its own later `updated` date
  if (!industry) notFound();

  const path = `/industries/${industry.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: industry.name, path },
  ];
  const caseStudy = getCaseStudy(industry.caseStudy);
  const related = industry.services.map((slug) => services.find((s) => s.slug === slug)).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "WebPage",
            "@id": `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name: industry.h1,
            description: industry.metaDescription,
            dateModified: modified,
            about: { "@id": ORG_ID },
            audience: { "@type": "BusinessAudience", name: industry.name },
            mainEntity: {
              "@type": "Service",
              name: `Digital marketing for ${industry.shortName}`,
              provider: { "@id": ORG_ID },
              areaServed: serviceArea,
              audience: { "@type": "BusinessAudience", name: industry.name },
              hasOfferCatalog: industry.serviceAngles?.length
                ? {
                    "@type": "OfferCatalog",
                    name: `Services for ${industry.shortName}`,
                    itemListElement: industry.serviceAngles.map((a) => ({
                      "@type": "Offer",
                      itemOffered: { "@type": "Service", name: a.heading, description: a.text, url: absoluteUrl(`${path}#${a.service}`) },
                    })),
                  }
                : undefined,
            },
          },
          breadcrumbSchema(crumbs),
          faqSchema(industry.faqs)
        )}
      />
      <main id="main-content" className={styles.page}>
        <article className={styles.container}>
          <Breadcrumbs items={crumbs} />
          <p className={styles.eyebrow}>{industry.name}</p>
          <h1 className={styles.title}>{industry.h1}</h1>
          <p className={styles.lead}>{industry.intro}</p>
          <p className={styles.meta}>
            By the <Link href="/about">SO Digital team</Link>, {site.address.locality} · Updated <time dateTime={modified}>{longDate(modified)}</time>
          </p>
          <div className={styles.ctaRow} style={{ margin: "0 0 36px" }}>
            <Link href="/contact" className={styles.button}>Get a free quote</Link>
            <a href={`tel:${site.phone}`} className={styles.buttonGhost}>Call {site.phoneDisplay}</a>
          </div>

          {industry.image && (
            <div className={styles.heroImage}>
              <img
                {...responsiveImage(industry.image, "(max-width: 960px) 100vw, 1036px")}
                {...imageSize(industry.image)}
                alt={industry.imageAlt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          )}

          <section className={styles.section} aria-labelledby="challenges">
            <h2 id="challenges" className={styles.h2}>What makes marketing {industry.shortName} different?</h2>
            <ul className={styles.checkList}>
              {industry.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="plays">
            <h2 id="plays" className={styles.h2}>What works for {industry.shortName} in {site.address.locality}?</h2>
            <ol className={styles.steps}>
              {industry.plays.map((p) => (
                <li key={p.title}>
                  <h3 className={styles.h3}>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {industry.serviceAngles?.length > 0 && (
            <section className={styles.section} aria-labelledby="services-for">
              <h2 id="services-for" className={styles.h2}>Our services for {industry.shortName}</h2>
              <div className={styles.angles}>
                {industry.serviceAngles.map((a) => {
                  const svc = services.find((x) => x.slug === a.service);
                  return (
                    <div key={a.service} id={a.service} className={styles.angle}>
                      <h3 className={styles.h3}>{a.heading}</h3>
                      <p>{a.text}</p>
                      {svc && (
                        <Link href={`/services/${svc.slug}`} className={styles.inlineLink}>
                          {svc.name} services →
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Extra sections (app/lib/industriesMore.js): personal branding, what people search, seasonal plans... */}
          {(industry.sections || []).map((sec) => (
            <section key={sec.id} id={sec.id} className={styles.section} aria-labelledby={`${sec.id}-h`}>
              <h2 id={`${sec.id}-h`} className={styles.h2}>{sec.h2}</h2>
              {(sec.paras || []).map((t, i) => (
                <p key={i} className={styles.text}>{t}</p>
              ))}
              {sec.list && (
                <ul className={styles.checkList}>
                  {sec.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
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
          ))}

          {industry.work && (
            <section className={styles.section} aria-labelledby="work">
              <h2 id="work" className={styles.h2}>Work you can look at</h2>
              <p className={styles.text}>{industry.work.text}</p>
              <p className={styles.text} style={{ marginTop: 16 }}>
                {industry.work.cases.map(getCaseStudy).filter(Boolean).map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && " · "}
                    <Link href={`/works/${c.slug}`} className={styles.inlineLink}>
                      Read the {c.client} case study
                    </Link>
                  </span>
                ))}
              </p>
            </section>
          )}

          {caseStudy && (
            <section className={styles.section} aria-labelledby="proof">
              <h2 id="proof" className={styles.h2}>Results for {caseStudy.client}</h2>
              <ul className={styles.checkList}>
                {industry.proof.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className={styles.text} style={{ marginTop: 16 }}>
                <Link href={`/works/${caseStudy.slug}`} className={styles.inlineLink}>
                  Read the {caseStudy.client} case study
                </Link>
              </p>
              {industry.moreCaseStudies?.map((slug) => {
                const more = getCaseStudy(slug);
                return more ? (
                  <p key={slug} className={styles.text} style={{ marginTop: 8 }}>
                    Also see:{" "}
                    <Link href={`/works/${more.slug}`} className={styles.inlineLink}>
                      {more.client}: {more.cardTitle.charAt(0).toLowerCase() + more.cardTitle.slice(1)}
                    </Link>
                  </p>
                ) : null;
              })}
            </section>
          )}

          <section className={styles.section} aria-labelledby="essentials">
            <h2 id="essentials" className={styles.h2}>{industry.essentials.title}</h2>
            <ul className={styles.checkList}>
              {industry.essentials.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq" className={styles.h2}>Marketing for {industry.shortName}: frequently asked questions</h2>
            <FaqList faqs={industry.faqs} />
          </section>

          <section className={styles.section} aria-labelledby="services">
            <h2 id="services" className={styles.h2}>Services for {industry.shortName}</h2>
            <ul className={styles.pills}>
              {related.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/industries">All industries</Link>
              </li>
            </ul>
          </section>

          <ContactCta title={`Talk to us about marketing for ${industry.shortName}`} />
        </article>
      </main>
      <SectionFooter />
    </>
  );
}
