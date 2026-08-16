"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/**
 * A chapter turn: the day's light changes inside this band as it crosses
 * the viewport. A 300%-tall gradient child translates with scroll
 * (compositor-only). Geometry (gauntlet R3-01): with band height ≥ 100vh
 * and solid thirds at each end of the child (stops 33.3%/66.7%), a visible
 * band edge always samples inside a solid third — the seam is structurally
 * impossible: top edge visible ⇒ p ≤ 0.5 ⇒ sample 66.7p ≤ 33.3% (solid
 * `from`); bottom edge visible ⇒ p ≥ 0.5 ⇒ sample ≥ 66.7% (solid `to`).
 *
 * The turn carries one held line of type over a hairline horizon, riding
 * the gradient's midpoint (03B §Scene choreography; gauntlet R3-12) — its
 * backdrop is always the mid-blend, so its contrast is constant.
 * Reduced motion: the same gradient and line, static.
 */
export function TurnBand({
  id,
  from,
  to,
  line,
  lineClass = "",
  className,
}: {
  id: string;
  from: string; // CSS color value (token var)
  to: string;
  line?: string;
  lineClass?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Child is 300% of band height; slide two band-heights across the pass.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6%"]);

  const gradient = `linear-gradient(to bottom, ${from} 0%, ${from} 33.3%, ${to} 66.7%, ${to} 100%)`;

  const held = line ? (
    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center">
      <div aria-hidden className="mx-auto mb-6 h-px w-16 bg-current opacity-40" />
      <p className={`font-display text-xl italic leading-[1.4] md:text-2xl ${lineClass}`}>
        {line}
      </p>
    </div>
  ) : null;

  return (
    <div
      id={id}
      ref={ref}
      aria-hidden={line ? undefined : true}
      className={`relative overflow-hidden ${className ?? ""}`}
    >
      {reduce ? (
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, ${from}, ${to})` }}
        >
          {held}
        </div>
      ) : (
        <motion.div
          className="absolute inset-x-0 top-0 h-[300%] will-change-transform"
          style={{ y, background: gradient }}
        >
          {/* Positioned at the child's midpoint: rides the turn itself. */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
            {held && (
              <div className="relative px-6 text-center">
                <div aria-hidden className="mx-auto mb-6 h-px w-16 bg-current opacity-40" />
                <p className={`font-display text-xl italic leading-[1.4] md:text-2xl ${lineClass}`}>
                  {line}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
