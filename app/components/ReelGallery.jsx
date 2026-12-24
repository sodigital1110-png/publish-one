"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import styles from "./reels.module.css";
import { afterEngagement } from "../lib/afterEngagement";

// Vertical reels gallery. Each reel starts as its poster image; the <video> element is added only once the
// visitor has scrolled or tapped (app/lib/afterEngagement.js) and the reel is on screen. It then plays muted
// while visible and pauses when it leaves, like an Instagram grid. Visitors who prefer reduced motion or use
// Data Saver get the poster with a play button instead of autoplay.
// Why the element isn't in the page from the start: Google indexes each video on its own watch page
// (/videos/<slug>, linked from the caption). A gallery of videos on a service or case study page isn't a watch
// page, and Search Console listed every such page as "Video isn't on a watch page".
function Reel({ video }) {
  const frameRef = useRef(null);
  const ref = useRef(null);
  const visibleRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [manual, setManual] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
    if (reduce) {
      setManual(true);
      return;
    }
    let cancel = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        const el = ref.current;
        if (entry.isIntersecting) {
          if (el) el.play().then(() => setPlaying(true)).catch(() => setManual(true));
          else {
            cancel();
            cancel = afterEngagement(() => setMounted(true));
          }
        } else {
          cancel();
          if (el) {
            el.pause();
            setPlaying(false);
          }
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      cancel();
    };
  }, []);

  // Once the <video> is in the page: autoplay muted if the reel is still on screen, or play with sound
  // straight away if the visitor pressed the play button.
  useEffect(() => {
    const el = ref.current;
    if (!mounted || !el) return;
    if (!muted || visibleRef.current) el.play().then(() => setPlaying(true)).catch(() => setManual(true));
  }, [mounted]); // eslint-disable-line react-hooks/exhaustive-deps

  // Play with sound. If the <video> isn't in the page yet, add it synchronously so play() still runs inside
  // the tap: phones (Safari above all) only allow sound when playback starts from the visitor's own gesture.
  const start = () => {
    let el = ref.current;
    if (el) setMuted(false);
    else {
      flushSync(() => {
        setMuted(false);
        setMounted(true);
      });
      el = ref.current;
    }
    if (!el) return;
    el.muted = false;
    el.play().then(() => setPlaying(true)).catch(() => {});
  };

  const toggleSound = () => {
    const el = ref.current;
    if (!el) {
      start();
      return;
    }
    el.muted = !el.muted;
    setMuted(el.muted);
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {});
  };

  return (
    <figure className={styles.reel}>
      <div className={styles.frame} ref={frameRef}>
        {mounted && (
          <video
            ref={ref}
            className={styles.video}
            src={video.src}
            width={video.width}
            height={video.height}
            muted={muted}
            loop
            playsInline
            preload="auto"
            aria-label={`${video.client}: ${video.title}`}
          />
        )}
        {/* The poster is a lazy <img> rather than the video's poster attribute: it shows before the <video>
            exists, waits until the reel is near the screen, and its alt text is indexable. */}
        <img
          src={video.poster}
          alt={`${video.client}: ${video.title} (video thumbnail)`}
          width={video.width}
          height={video.height}
          loading="lazy"
          decoding="async"
          className={`${styles.poster}${playing ? ` ${styles.posterHidden}` : ""}`}
        />
        {manual && !playing ? (
          <button type="button" className={styles.play} onClick={start} aria-label={`Play ${video.title}`}>
            <span aria-hidden="true">▶</span>
          </button>
        ) : (
          <button
            type="button"
            className={styles.sound}
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? `Turn sound on for ${video.title}` : `Mute ${video.title}`}
          >
            <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
          </button>
        )}
        <span className={styles.badge}>{video.type}</span>
      </div>
      <figcaption className={styles.caption}>
        {video.caseStudy ? (
          <Link href={`/works/${video.caseStudy}`} className={styles.client}>{video.client}</Link>
        ) : (
          <span className={styles.client}>{video.client}</span>
        )}
        <Link href={video.watchPath} className={styles.title}>{video.title}</Link>
      </figcaption>
    </figure>
  );
}

function List({ videos, label, wide, spaced, columns }) {
  return (
    <div
      className={[styles.gallery, wide && styles.wide, spaced && styles.spaced, columns && styles.fixed].filter(Boolean).join(" ")}
      style={columns ? { "--reel-cols": columns, "--reel-cols-mid": Math.ceil(columns / 2) } : undefined}
      role="list"
      aria-label={label}
    >
      {videos.map((v) => (
        <div role="listitem" key={v.slug} className={styles.item}>
          <Reel video={v} />
        </div>
      ))}
    </div>
  );
}

// Vertical reels go in the reels grid; landscape films (wider than tall, like wedding films) get their own
// 16:9 grid underneath, so neither is cropped. `columns` fixes the vertical grid to that many per row on desktop
// (half as many on small laptops) so a short strip fills whole rows instead of leaving an empty slot.
export function ReelGallery({ videos, label = "Video work", columns }) {
  const tall = videos.filter((v) => !(v.width > v.height));
  const landscape = videos.filter((v) => v.width > v.height);
  return (
    <>
      {tall.length > 0 && <List videos={tall} label={label} columns={columns} />}
      {landscape.length > 0 && (
        <List videos={landscape} label={tall.length ? `${label}: landscape films` : label} wide spaced={tall.length > 0} />
      )}
    </>
  );
}
