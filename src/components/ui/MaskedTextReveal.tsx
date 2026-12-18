"use client";

import { useEffect, useRef, useState } from "react";

interface MaskedTextRevealProps {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  intro?: boolean;
  staggerMs?: number;
}

export function MaskedTextReveal({
  lines,
  as = "h2",
  id,
  className = "",
  intro = false,
  staggerMs = 90,
}: MaskedTextRevealProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [revealed, setRevealed] = useState(intro);

  useEffect(() => {
    if (intro) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [intro]);

  const Tag = as;

  return (
    <Tag
      ref={ref}
      id={id}
      data-text-revealed={revealed ? "true" : "false"}
      className={className}
    >
      {lines.map((line, idx) => (
        <span key={line} className="motion-line-mask">
          <span
            className={intro ? "motion-line-intro" : "motion-line-inner"}
            style={{
              [intro ? "animationDelay" : "transitionDelay"]: `${idx * staggerMs}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
