"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// "Where ___ Meets ___", always on three lines: "Where Trust" / "Meets" / "Honest Pricing".
// "Where" and "Meets" stay put while the pairs rotate.
// Each pair speaks to what SO Digital does or why clients trust it.
// The first pair is server-rendered, so crawlers and no-JS visitors see one clean headline.
// Every slot reserves the width of its longest word (invisible ::before sizers, which add no text to the page),
// so rotating words never move the rest of the headline or push the page down (no layout shift).
export const HERO_PAIRS = [
  ["Strategy", "Stunning Design"],
  ["Innovation", "Creativity"],
  ["Vision", "Results"],
  ["Creativity", "Conversions"],
  ["Design", "Performance"],
  ["Ideas", "Real Growth"],
  ["Passion", "Precision"],
  ["Trust", "Honest Pricing"],
];

const HOLD_MS = 2800;
const OUT_MS = 550;

function Slot({ words, index, prev, delay = 0, className }) {
  return (
    <span className={`so-rot ${className}`} style={{ "--rot-delay": `${delay}ms` }}>
      {words.map((w) => (
        <span key={`s-${w}`} className="so-rot-sizer" data-w={w} aria-hidden="true" />
      ))}
      {prev !== null && prev !== index && (
        <span key={`out-${prev}`} className="so-rot-word so-rot-out" aria-hidden="true">
          {words[prev]}
        </span>
      )}
      <span key={`in-${index}`} className={`so-rot-word${prev !== null ? " so-rot-in" : ""}`}>
        {words[index]}
      </span>
    </span>
  );
}

export function HeroRotator({ start = true }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const current = useRef(0);
  const line1 = useRef(null);

  // On phones the headline is centred. Line 1 keeps the width of its longest word (so nothing shifts), which would
  // leave short words like "Trust" off-centre, so line 1 slides sideways (a transform, not a layout change) to sit
  // in the middle. Stored in em so it stays right when the screen is resized.
  useLayoutEffect(() => {
    const el = line1.current;
    const slot = el?.querySelector(".so-rot");
    const word = slot?.querySelector(".so-rot-word:not(.so-rot-out)");
    if (!slot || !word) return;
    const fontSize = parseFloat(getComputedStyle(el).fontSize) || 1;
    el.style.setProperty("--l1-shift", `${((slot.offsetWidth - word.offsetWidth) / 2 / fontSize).toFixed(4)}em`);
  }, [index]);

  useEffect(() => {
    if (!start) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let clear;
    const tick = () => {
      if (document.hidden) return;
      const was = current.current;
      current.current = (was + 1) % HERO_PAIRS.length;
      setPrev(was);
      setIndex(current.current);
      clearTimeout(clear);
      clear = setTimeout(() => setPrev(null), OUT_MS + 150);
    };
    const id = setInterval(tick, HOLD_MS);
    return () => {
      clearInterval(id);
      clearTimeout(clear);
    };
  }, [start]);

  const xs = HERO_PAIRS.map((p) => p[0]);
  const ys = HERO_PAIRS.map((p) => p[1]);
  return (
    <>
      <span className="so-l1" ref={line1}>
        Where <Slot className="so-rot-x" words={xs} index={index} prev={prev} />
      </span>{" "}
      <br />
      Meets <Slot className="so-rot-y" words={ys} index={index} prev={prev} delay={90} />
    </>
  );
}
