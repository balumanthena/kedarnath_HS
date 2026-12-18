import { HeroContent } from "./HeroContent";
import { HeroVideo } from "./HeroVideo";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Kedarnath HS — Organic Oils and Dry Fruits"
      className="relative w-full min-h-[85svh] lg:min-h-[92svh] xl:min-h-[100svh] flex flex-col justify-end lg:flex-row lg:items-end overflow-hidden bg-forest-deep scroll-mt-20"
    >
      {/* Video layer:
          - Mobile & Tablet (<1024px): Full-bleed upper showcase (52svh) with seamless bottom fade so all bottles & jars are unobstructed above the text
          - Desktop (1024px+): Full-bleed 100% hero background */}
      <div className="relative w-full h-[50svh] sm:h-[54svh] lg:absolute lg:inset-0 lg:h-full">
        <HeroVideo />

        {/* Mobile/Tablet seamless bottom blend into #091710 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep via-forest-deep/65 to-transparent lg:hidden"
        />

        {/* Desktop directional vignette (maintains headline contrast & preserves right-side bottles) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block bg-gradient-to-r from-[#091710]/90 via-[#091710]/45 via-[40%] to-transparent"
        />

        {/* Subtle top navbar scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden lg:block h-24 bg-gradient-to-b from-[#091710]/45 to-transparent"
        />

        {/* Desktop subtle bottom edge blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden lg:block h-16 bg-gradient-to-t from-forest-deep/70 to-transparent"
        />
      </div>

      <HeroContent />
    </section>
  );
}
