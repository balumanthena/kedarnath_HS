"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface ParallaxLeafProps {
  sectionId: string;
}

export function ParallaxLeaf({ sectionId }: ParallaxLeafProps) {
  const leafRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const leafEl = leafRef.current;
    const sectionEl = document.getElementById(sectionId);
    if (!leafEl || !sectionEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateTransform = () => {
      rafId = 0;

      if (motionQuery.matches || window.innerWidth < 1024) {
        leafEl.style.transform = "translate3d(0px, 0px, 0px) rotate(-14deg)";
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const centerOffset =
        (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight;
      const clamped = Math.max(-1.2, Math.min(1.2, centerOffset));

      const translateY = clamped * 32;
      const rotateDeg = -14 + clamped * 4;

      leafEl.style.transform = `translate3d(0px, ${translateY.toFixed(
        2
      )}px, 0px) rotate(${rotateDeg.toFixed(2)}deg)`;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransform);
      }
    };

    updateTransform();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    motionQuery.addEventListener("change", updateTransform);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      motionQuery.removeEventListener("change", updateTransform);
    };
  }, [sectionId]);

  return (
    <div
      ref={leafRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-2 -right-4 md:-right-6 lg:right-2 xl:right-4 z-30 w-44 md:w-48 lg:w-64 xl:w-72 will-change-transform drop-shadow-[0_24px_34px_rgba(0,0,0,0.55)]"
      style={{ transform: "translate3d(0px, 0px, 0px) rotate(-14deg)" }}
    >
      <div className="animate-leaf-float will-change-transform">
        <Image
          src="/images/Glossy Dewy Green Leaf Cutout.png"
          alt=""
          width={1536}
          height={1024}
          sizes="(max-width: 768px) 176px, (max-width: 1024px) 192px, 288px"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}
