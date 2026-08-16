"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

/**
 * Signature moment: the day begins here. The sea breathes a slow scale as
 * you scroll away from it, and a first warmth rises into the pale light.
 * Compositor-only (transform + opacity), scroll-linked via motion values.
 */
/* basePath is not applied to raw <img>/<video> URLs by Next, so prefix
   them explicitly for subpath hosting (GitHub Pages). */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [seaMoving, setSeaMoving] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const warmth = useTransform(scrollYProgress, [0, 1], [0, 0.35]);
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -50]); // sun rising, ≤8% depth
  const drift = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={ref}
      aria-label="Arrival"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      {/* <picture> for true art direction (§12): the portrait dawn frame,
          horizon low with a distant canoe, replaces the wide sea on phones
          where the landscape crop landed in featureless sky. On desktop,
          an ambient 10s sea loop (seeded from this exact frame) breathes
          behind the still; reduced-motion and mobile keep the photograph. */}
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { scale }}
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={`${BASE}/images/hero-sea-portrait.jpg`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/images/hero-sea.jpg`}
            alt="The Arabian Sea at first light, pale and calm, seen from the resort's shore."
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        {/* Palindrome loop (forward, then reversed): the sea breathes out
            and back with no cut, so the restart is invisible. The video
            fades in over 2s only once it is actually playing, so the
            handover from the identical still frame is imperceptible. */}
        {!reduce && (
          <video
            aria-hidden
            className={`absolute inset-0 hidden h-full w-full object-cover transition-opacity duration-[2000ms] ease-[var(--ease-tide)] md:block ${
              seaMoving ? "opacity-100" : "opacity-0"
            }`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={`${BASE}/images/hero-sea.jpg`}
            onPlaying={() => setSeaMoving(true)}
          >
            <source src={`${BASE}/images/hero-sea-loop.mp4`} type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* First warmth of the day, rising as you begin to scroll */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_100%,rgba(216,169,106,0.5),transparent_65%)]"
        style={reduce ? { opacity: 0.15 } : { opacity: warmth, y: glowY }}
      />
      {/* Legibility scrim, bottom third only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,rgba(233,228,218,0.92),rgba(233,228,218,0)_70%)]"
      />

      {/* Text is visible at first paint: it is the LCP element and must not
          wait for hydration. The only motion here is scroll-linked drift,
          which starts at identity. */}
      <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-24 pb-20 md:px-12 md:pb-28 [@media(max-height:560px)]:pt-20 [@media(max-height:560px)]:pb-8">
        <motion.div
          className="max-w-3xl"
          style={reduce ? undefined : { y: drift }}
        >
          <h1 className="font-display text-[clamp(3.25rem,8vw,7rem)] leading-[1.05] tracking-[-0.01em] text-ink pb-1 [@media(max-height:560px)]:text-5xl">
            The sea is not
            <br />
            in a <em className="italic">hurry.</em>
          </h1>
          <p className="mt-6 max-w-[26rem] text-[1.0625rem] font-light leading-[1.8] text-ink/80">
            Nine villas under old palms on Goa&rsquo;s quiet southern coast,
            for days that ask nothing of you.
          </p>
          <a
            href="#enquire"
            className="mt-10 inline-block rounded-full bg-kokum px-8 py-4 text-[0.8125rem] font-normal uppercase tracking-[0.14em] text-bone transition-[background-color] duration-700 ease-[var(--ease-tide)] hover:bg-kokum-deep active:scale-[0.99] [@media(max-height:560px)]:mt-5"
          >
            Enquire for dates
          </a>
        </motion.div>
      </div>
    </section>
  );
}
