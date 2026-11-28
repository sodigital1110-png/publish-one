import Link from "next/link";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import styles from "../../components/content.module.css";
import { SectionFooter } from "../../Main/SectionFooter";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { ContactCta } from "../../components/ContactCta";
import { VideoGrid } from "../../components/VideoGrid";
import { videos, getVideo, durationLabel, videoMetaDescription, relatedVideos } from "../../lib/videos";
import { services } from "../../lib/services";
import { getCaseStudy } from "../../lib/caseStudies";
import { absoluteUrl } from "../../lib/site";
import { pageMetadata, JsonLd, graph, breadcrumbSchema, videoSchema, ORG_ID } from "../../lib/seo";
import { longDate } from "../../lib/updated";

// One watch page per video: the player is the page's main content, which is what Google needs before it will
// index a video ("Video isn't on a watch page" in Search Console). Galleries elsewhere link here.
export const dynamicParams = false;

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) return {};
  const meta = pageMetadata({ title: v.seoTitle, description: videoMetaDescription(v), path: v.watchPath, type: "video.other" });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [{ url: v.poster, width: v.width, height: v.height, alt: `${v.client}: ${v.title}` }],
      videos: [{ url: absoluteUrl(v.src), secureUrl: absoluteUrl(v.src), type: "video/mp4", width: v.width, height: v.height }],
    },
    twitter: { ...meta.twitter, images: [v.poster] },
  };
}

export default async function VideoPage({ params }) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) notFound();

  // The poster is the first thing painted on the page: fetch it early.
  preload(v.poster, { as: "image", fetchPriority: "high" });

  const wide = v.width > v.height;
  const cs = v.caseStudy ? getCaseStudy(v.caseStudy) : null;
  const usedServices = services.filter((s) => (v.services || []).includes(s.slug));
  const more = relatedVideos(v, 6);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Videos", path: "/videos" },
    { name: v.seoTitle, path: v.watchPath },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "WebPage",
            "@id": `${absoluteUrl(v.watchPath)}#webpage`,
            url: absoluteUrl(v.watchPath),
            name: v.seoTitle,
            description: videoMetaDescription(v),
            primaryImageOfPage: absoluteUrl(v.poster),
            mainEntity: { "@id": `${absoluteUrl(v.watchPath)}#video` },
            isPartOf: { "@id": `${absoluteUrl("/videos")}#collection` },
            publisher: { "@id": ORG_ID },
          },
          videoSchema(v),
          breadcrumbSchema(crumbs)
        )}
      />
      <main id="main-content" className={styles.page}>
        <article className={styles.container}>
          <Breadcrumbs items={crumbs} />
          <p className={styles.eyebrow}>
            {v.type} · {v.client}
          </p>
          <h1 className={styles.title}>{v.seoTitle}</h1>

          <div className={`${styles.watch} ${wide ? styles.watchWide : styles.watchTall}`}>
            <img src={v.poster} alt={`${v.client}: ${v.title} (video poster)`} aria-hidden="true" width={v.width} height={v.height} fetchPriority="high" decoding="async" />
            <video
              src={v.src}
              poster={v.poster}
              width={v.width}
              height={v.height}
              controls
              playsInline
              preload="none"
              aria-label={`${v.client}: ${v.title}`}
            />
          </div>

          <p className={styles.lead}>{v.description}</p>

          <dl className={styles.facts}>
            <div>
              <dt>Client</dt>
              <dd>{cs ? <Link href={`/works/${cs.slug}`}>{v.client}</Link> : v.client}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{v.type}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>{durationLabel(v.duration)}</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>
                <time dateTime={v.uploadDate}>{longDate(v.uploadDate)}</time>
              </dd>
            </div>
            {v.language === "bn" && (
              <div>
                <dt>Language</dt>
                <dd>Bengali</dd>
              </div>
            )}
          </dl>

          {(cs || usedServices.length > 0) && (
            <section className={styles.section} aria-labelledby="made-with">
              <h2 id="made-with" className={styles.h2}>
                How SO Digital made it
              </h2>
              {cs && (
                <p className={styles.text}>
                  This video is part of our work for {cs.client}.{" "}
                  <Link href={`/works/${cs.slug}`} className={styles.inlineLink}>
                    Read the {cs.client} case study
                  </Link>
                  .
                </p>
              )}
              {usedServices.length > 0 && (
                <ul className={styles.pills} style={{ marginTop: 16 }}>
                  {usedServices.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>{s.name}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          <section className={styles.section} aria-labelledby="more-videos">
            <h2 id="more-videos" className={styles.h2}>
              More videos by SO Digital
            </h2>
            <VideoGrid videos={more} />
            <p className={styles.text} style={{ marginTop: 20 }}>
              <Link href="/videos" className={styles.inlineLink}>
                See all our videos
              </Link>
            </p>
          </section>

          <ContactCta title="Want a video like this?" />
        </article>
      </main>
      <SectionFooter />
    </>
  );
}
