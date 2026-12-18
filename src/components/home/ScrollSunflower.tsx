"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface ScrollSunflowerProps {
  sectionId: string;
  className?: string;
}

export function ScrollSunflower({
  sectionId,
  className = "",
}: ScrollSunflowerProps) {
  const flowerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const flowerEl = flowerRef.current;
    const sectionEl = document.getElementById(sectionId);
    if (!flowerEl || !sectionEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let isNearViewport = false;

    const updateTransform = () => {
      rafId = 0;

      if (motionQuery.matches) {
        flowerEl.style.transform = "translate3d(0px, 0px, 0px) rotate(0deg)";
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const totalTravel = viewportHeight + rect.height;
      const rawProgress =
        totalTravel > 0 ? (viewportHeight - rect.top) / totalTravel : 0;
      const progress = Math.max(0, Math.min(1, rawProgress));

      const isMobile = window.innerWidth < 768;
      const maxDeg = isMobile ? 60 : 120;
      const rotateDeg = progress * maxDeg;
      const translateY = isMobile ? 0 : (progress - 0.5) * 16;

      flowerEl.style.transform = `translate3d(0px, ${translateY.toFixed(
        2
      )}px, 0px) rotate(${rotateDeg.toFixed(2)}deg)`;
    };

    const scheduleUpdate = () => {
      if (!isNearViewport && !motionQuery.matches) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransform);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = entries.some((entry) => entry.isIntersecting);
        if (isNearViewport) {
          scheduleUpdate();
        }
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(sectionEl);
    updateTransform();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionQuery.addEventListener("change", updateTransform);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionQuery.removeEventListener("change", updateTransform);
    };
  }, [sectionId]);

  return (
    <div
      ref={flowerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none will-change-transform drop-shadow-[0_14px_24px_rgba(9,23,16,0.18)] ${className}`}
      style={{
        transformOrigin: "50% 49.3%",
        transform: "translate3d(0px, 0px, 0px) rotate(0deg)",
      }}
    >
      <Image
        src="/images/Radiant Golden Sunflower Head.png"
        alt=""
        width={1536}
        height={1024}
        sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 390px"
        className="w-full h-auto object-contain"
      />
    </div>
  );
}
