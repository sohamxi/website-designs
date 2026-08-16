"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

type Bounds = {
  dayIn: [number, number];
};

const FALLBACK: Bounds = {
  dayIn: [400, 1400],
};

/**
 * The signature moment (03B): the page's light turns continuously with
 * scroll, dawn to night. A fixed stack of color layers crossfades on
 * opacity only (compositor-cheap), with windows measured from the real
 * document positions of the transition zones, so text always sits on a
 * settled field. Reduced motion: renders nothing; sections carry static
 * fields via `motion-reduce:` classes (Tier C, same art direction).
 */
export function DayField() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [b, setB] = useState<Bounds>(FALLBACK);

  useEffect(() => {
    const measure = () => {
      const top = (id: string) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      };
      const height = (id: string) =>
        document.getElementById(id)?.getBoundingClientRect().height ?? 0;
      const vh = window.innerHeight;
      const idea = top("idea");
      const ideaH = height("idea");
      if (!idea) return;
      setB({
        dayIn: [idea - vh * 0.5, idea + ideaH - vh * 0.6],
      });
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

  const dayOpacity = useTransform(scrollY, b.dayIn, [0, 1]);

  if (reduce) return null;

  /* The dawn→day breath behind the manifesto. The two later turns
     (day→dusk, dusk→night) are painted by their TurnBands, whose edges
     resolve exactly into the neighbouring sections (gauntlet R2-01). */
  return (
    <div aria-hidden className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-dawn" />
      <motion.div className="absolute inset-0 bg-day" style={{ opacity: dayOpacity }} />
    </div>
  );
}
