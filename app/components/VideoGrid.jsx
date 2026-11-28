import Link from "next/link";
import styles from "./content.module.css";
import { durationLabel } from "../lib/videos";

// Thumbnails that link to each video's watch page (/videos/<slug>). Server-rendered: no JavaScript.
export function VideoGrid({ videos, wide = false, headingLevel = "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className={`${styles.videoGrid}${wide ? ` ${styles.wideGrid}` : ""}`}>
      {videos.map((v) => (
        <li key={v.slug}>
          <Link href={v.watchPath} className={styles.videoCard}>
            <span className={styles.videoThumb}>
              <img src={v.thumb} alt={`${v.client}: ${v.title} (video thumbnail)`} width={v.width} height={v.height} loading="lazy" decoding="async" />
            </span>
            <span className={styles.videoMeta}>
              {v.type} · {durationLabel(v.duration)}
            </span>
            <Heading className={styles.videoName}>{v.seoTitle}</Heading>
          </Link>
        </li>
      ))}
    </ul>
  );
}
