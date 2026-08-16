"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";

/**
 * The nav is the page's sky, so it follows the day continuously: its field
 * is a MotionValue color ramp driven by the same scroll the TurnBands
 * follow (gauntlet R4-01 — a step function sampling a ramp put a Δ≈180
 * snap in the one element on screen 100% of the time; now the header
 * darkens with the page under it). Text flips discretely at 65% through
 * each turn, where both fields already give it ≥3:1 against the ramp.
 * No-JS: a static dawn field (SSR default) keeps the header legible
 * everywhere; scripting hides it and the ramp takes over.
 * In-page nav is present at every width; below `sm` the wordmark hands
 * over to the tide mark so the line never wraps.
 */
export function Nav() {
  const { scrollY } = useScroll();
  const [mounted, setMounted] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const textFlip = useRef<number>(Number.MAX_SAFE_INTEGER);
  const [stops, setStops] = useState<[number, number, number, number, number, number]>([
    80, 160, 9e8, 9e8 + 1, 9e8 + 2, 9e8 + 3,
  ]);

  useEffect(() => {
    setMounted(true);
    const band = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: r.top + window.scrollY, h: r.height };
    };
    const measure = () => {
      const dusk = band("t-dusk");
      const night = band("t-night");
      if (!dusk || !night) return;
      // Under-nav color ramps roughly while the band's child slides past
      // the header strip: [band top − nav height, band top + 0.9·band height].
      const d1 = dusk.top - 64;
      const d2 = dusk.top + dusk.h * 0.9;
      const n1 = night.top - 64;
      const n2 = night.top + night.h * 0.9;
      setStops([80, 160, d1, d2, n1, n2]);
      textFlip.current = d1 + (d2 - d1) * 0.65;
      setOnDark(window.scrollY > textFlip.current);
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const t = window.setTimeout(measure, 600);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      window.clearTimeout(t);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > textFlip.current;
    setOnDark((prev) => (prev === next ? prev : next));
  });

  const fieldColor = useTransform(scrollY, stops, [
    "rgba(233, 228, 218, 0)", // transparent over the hero
    "rgba(233, 228, 218, 1)", // dawn
    "rgba(233, 228, 218, 1)",
    "rgba(46, 68, 56, 1)", // dusk, ramped with the turn
    "rgba(46, 68, 56, 1)",
    "rgba(24, 43, 35, 1)", // night, ramped with the turn
  ]);
  const borderColor = useTransform(
    scrollY,
    [stops[2], stops[3]],
    ["rgba(32, 36, 31, 0.08)", "rgba(237, 233, 221, 0.1)"]
  );

  const linkColor = onDark ? "text-bone/85" : "text-ink/80";
  const linkClass = `link-tide text-[0.75rem] sm:text-[0.8125rem] uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-[color] duration-[250ms] ${linkColor}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${onDark ? "on-dark" : ""}`}>
      {/* No-JS fallback field: solid dawn until scripting takes over. */}
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-ink/8 bg-dawn ${mounted ? "opacity-0" : "opacity-100"}`}
      />
      <motion.div
        aria-hidden
        className="absolute inset-0 border-b"
        style={{ backgroundColor: fieldColor, borderColor }}
      />
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-6 md:px-12"
      >
        <a
          href="#idea"
          className="sr-only z-50 rounded-full bg-kokum px-4 py-2 text-[0.8125rem] uppercase tracking-[0.14em] text-bone focus:not-sr-only focus:absolute focus:top-3 focus:left-4"
        >
          Skip to content
        </a>
        <a
          href="#top"
          aria-label="Slow Waves, back to the top"
          className={`transition-[color] duration-[250ms] ${onDark ? "text-bone" : "text-ink"}`}
        >
          <span className="hidden font-display text-xl tracking-[0.02em] sm:inline">
            Slow Waves
          </span>
          {/* The tide mark carries the identity where the wordmark won't fit. */}
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="h-7 w-7 sm:hidden"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M4 13c4 0 4-3 8-3s4 3 8 3 4-3 8-3" />
            <path d="M4 21c4 0 4-3 8-3s4 3 8 3 4-3 8-3" className="stroke-kokum" />
          </svg>
        </a>
        <div className="flex items-center gap-4 sm:gap-7 md:gap-10">
          <a href="#villas" className={linkClass}>
            Villas
          </a>
          <a href="#table" className={linkClass}>
            Table
          </a>
          <a href="#days" className={linkClass}>
            Days
          </a>
          <a
            href="#enquire"
            className="flex min-h-11 items-center rounded-full bg-kokum px-4 text-[0.75rem] uppercase tracking-[0.12em] text-bone transition-[background-color] duration-[250ms] hover:bg-kokum-deep active:scale-[0.99] sm:px-5 sm:text-[0.8125rem] sm:tracking-[0.14em]"
          >
            Enquire
          </a>
        </div>
      </nav>
    </header>
  );
}
