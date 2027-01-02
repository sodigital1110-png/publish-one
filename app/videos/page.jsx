import Link from "next/link";
import styles from "../components/content.module.css";
import { SectionFooter } from "../Main/SectionFooter";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ContactCta } from "../components/ContactCta";
import { VideoGrid } from "../components/VideoGrid";
import { publicVideos } from "../lib/videos";
import { absoluteUrl } from "../lib/site";
import { pageMetadata, JsonLd, graph, breadcrumbSchema, ORG_ID } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Video Portfolio: Reels, Ads and Films",
  description:
    "Reels, video ads, brand films, event films and wedding films made by SO Digital in Kolkata. Watch each video and see who we made it for.",
  path: "/videos",
});

// The video library: every video not marked `videoPagesOnly`, each linking to its own watch page.
export default function VideosPage() {
  const tall = publicVideos.filter((v) => v.height >= v.width);
  const wide = publicVideos.filter((v) => v.width > v.height);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Videos", path: "/videos" },
  ];
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl("/videos")}#collection`,
            url: absoluteUrl("/videos"),
            name: "SO Digital video portfolio",
            about: { "@id": ORG_ID },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: publicVideos.map((v, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: v.seoTitle,
                url: absoluteUrl(v.watchPath),
              })),
            },
          },
          breadcrumbSchema(crumbs)
        )}
      />
      <main id="main-content" className={styles.page}>
        <div className={styles.container}>
          <Breadcrumbs items={crumbs} />
          <p className={styles.eyebrow}>Video portfolio</p>
          <h1 className={styles.title}>Reels, Video Ads and Films by SO Digital</h1>
          <p className={styles.lead}>
            Every video here was shot, edited or both by SO Digital for a real client: Instagram Reels, short video ads,
            brand and factory films, event films and wedding films. Open any video to watch it and see the work behind it.
          </p>

          <section className={styles.section} aria-labelledby="reels">
            <h2 id="reels" className={styles.h2}>Reels and video ads</h2>
            <VideoGrid videos={tall} />
          </section>

          {wide.length > 0 && (
            <section className={styles.section} aria-labelledby="films">
              <h2 id="films" className={styles.h2}>Wedding and pre-wedding films</h2>
              <VideoGrid videos={wide} wide />
            </section>
          )}

          <section className={styles.section} aria-labelledby="services">
            <h2 id="services" className={styles.h2}>Video services</h2>
            <ul className={styles.pills}>
              <li><Link href="/services/video-editing">Video editing</Link></li>
              <li><Link href="/services/videography-reels-shoots">Video and Reels shoots</Link></li>
              <li><Link href="/services/wedding-videography">Wedding and pre-wedding films</Link></li>
              <li><Link href="/services/drone-shoots">Drone shoots</Link></li>
            </ul>
          </section>

          <ContactCta title="Want videos like these?" />
        </div>
      </main>
      <SectionFooter />
    </>
  );
}
