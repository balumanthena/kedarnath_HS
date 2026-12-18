"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_MEDIA } from "@/config/media";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreference = () => {
      setUseStaticFallback(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (useStaticFallback) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setUseStaticFallback(true);
      });
    }
  }, [useStaticFallback]);

  const mediaClasses = `absolute inset-0 h-full w-full object-cover ${HERO_MEDIA.objectPositionClass}`;

  if (useStaticFallback) {
    return (
      <Image
        src={HERO_MEDIA.posterSrc}
        alt={HERO_MEDIA.posterAlt}
        fill
        priority
        sizes="100vw"
        className={mediaClasses}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={HERO_MEDIA.posterSrc}
      aria-hidden="true"
      className={mediaClasses}
    >
      <source src={HERO_MEDIA.videoSrc} type="video/mp4" />
    </video>
  );
}
