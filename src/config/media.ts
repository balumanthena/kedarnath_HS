export const HERO_MEDIA = {
  /**
   * Primary hero background video path.
   * Replace this path when swapping in the updated Lakdi Ghani hero video.
   */
  videoSrc: "/videos/kedarnath-hero-clean.mp4",
  /**
   * Static poster & prefers-reduced-motion fallback image.
   */
  posterSrc: "/images/kedarnath-hero-poster.jpg",
  posterAlt:
    "Kedarnath HS traditional organic oils and handpicked dry fruits collection",
  /**
   * Responsive object-position classes to keep the hero focal subject visible
   * across mobile, tablet, and desktop viewports.
   */
  objectPositionClass:
    "object-[70%_center] sm:object-[64%_center] lg:object-center",
} as const;
