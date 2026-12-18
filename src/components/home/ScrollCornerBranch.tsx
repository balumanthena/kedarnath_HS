"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface ScrollCornerBranchProps {
  sectionId: string;
  position?: "top-right" | "bottom-left";
  className?: string;
  sizes?: string;
}

export function ScrollCornerBranch({
  sectionId,
  position = "top-right",
  className = "hidden md:block md:w-56 lg:w-72 xl:w-80 opacity-100",
  sizes = "(max-width: 1024px) 224px, 320px",
}: ScrollCornerBranchProps) {
  const branchRef = useRef<HTMLDivElement | null>(null);
  const isBottomLeft = position === "bottom-left";

  useEffect(() => {
    const branchEl = branchRef.current;
    const sectionEl = document.getElementById(sectionId);
    if (!branchEl || !sectionEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;

      if (motionQuery.matches || window.innerWidth < 768) {
        branchEl.style.transform = "translate3d(0px, 0px, 0px)";
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const centerOffset =
        (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight;
      const clamped = Math.max(-1, Math.min(1, centerOffset));

      // Restrained opposing vertical drift (-16px -> +16px)
      const translateY = clamped * (isBottomLeft ? -16 : 16);
      branchEl.style.transform = `translate3d(0px, ${translateY.toFixed(
        2
      )}px, 0px)`;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    motionQuery.addEventListener("change", updateParallax);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      motionQuery.removeEventListener("change", updateParallax);
    };
  }, [sectionId, isBottomLeft]);

  const cornerClasses = isBottomLeft ? "bottom-0 left-0" : "top-0 right-0";

  return (
    <div
      ref={branchRef}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${cornerClasses} z-0 aspect-[1536/1024] will-change-transform ${className}`}
      style={{ transform: "translate3d(0px, 0px, 0px)" }}
    >
      <div className={`relative h-full w-full ${isBottomLeft ? "-scale-100" : ""}`}>
        <Image
          src="/images/Glossy Green Floral Corner Branch.png"
          alt=""
          fill
          sizes={sizes}
          className="object-contain object-right-top"
        />
      </div>
    </div>
  );
}
