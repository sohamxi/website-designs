"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/**
 * Round-6 signature (user-selected): the image becomes the next environment
 * (constitution §8). As the chapter approaches, its photograph rises at 62%
 * scale inside the chapter's field, grows with scroll, arrives full-bleed
 * exactly as it pins, holds for a beat, and releases into the chapter.
 * Transform-only (compositor); reduced motion gets the static full-bleed.
 */
export function ChapterImage({
  src,
  alt,
  priorityHint,
}: {
  src: string;
  alt: string;
  priorityHint?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.62, 1]);

  if (reduce) {
    return (
      <figure className="relative h-[60vh] w-full overflow-hidden md:h-[80vh]">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </figure>
    );
  }

  return (
    <div ref={ref} className="relative h-[150vh] md:h-[170vh]">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <motion.figure
          className="absolute inset-0 will-change-transform"
          style={{ scale }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            loading={priorityHint ? "eager" : undefined}
            className="object-cover"
          />
        </motion.figure>
      </div>
    </div>
  );
}
