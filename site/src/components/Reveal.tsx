"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Interaction grammar rule 2: things surface, they don't slide.
 * CSS-driven: the hidden state exists only under
 * `(prefers-reduced-motion: no-preference) and (scripting: enabled)`,
 * so content is always visible with JS disabled, in reduced motion,
 * and in browsers without `scripting` support. See globals.css.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Render element: use "li" inside lists so the list stays valid HTML. */
  as?: "div" | "li" | "figure" | "section";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${className ?? ""}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}
