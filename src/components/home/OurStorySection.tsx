import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { ScrollCornerBranch } from "./ScrollCornerBranch";

export function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="relative overflow-hidden border-t border-forest/10 bg-ivory-warm text-forest py-9 sm:py-12 lg:py-14 px-5 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <ScrollCornerBranch
        sectionId="our-story"
        position="top-right"
        className="hidden md:block md:w-52 lg:w-72 xl:w-80 opacity-100"
      />
      <ScrollCornerBranch
        sectionId="our-story"
        position="bottom-left"
        className="hidden lg:block lg:w-56 xl:w-64 opacity-100"
      />
      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Genuine Editorial Production & Collection Photography */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden border border-forest/15 bg-forest-deep">
            <Image
              src="/images/Industrial Oil Press with Fresh Ingredients.png"
              alt="Kedarnath HS rotary cold-press extraction with fresh peanuts and sesame seeds"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center gap-4 pt-1">
            <div className="relative h-12 w-12 rounded-full overflow-hidden ring-1 ring-gold/45 bg-ivory shrink-0">
              <Image
                src="/images/kedarnath-logo.png"
                alt="Kedarnath HS emblem"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <p className="text-xs tracking-[0.16em] uppercase text-forest/65">
              Karimnagar, Telangana · Cold-Pressed Oils &amp; Dry Fruits
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-muted">
            Our Story
          </p>
          <MaskedTextReveal
            as="h2"
            id="our-story-heading"
            lines={["Honest Pantry Staples,", "Rooted in Karimnagar"]}
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-forest"
          />
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-forest/80">
            Kedarnath HS was built around a straightforward conviction: the
            cooking oils, dry fruits, and grains a household reaches for every
            day deserve care, patience, and transparent preparation.
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-forest/80">
            Operating from Karimnagar, Telangana, we focus on cold-pressed oils,
            handpicked dry fruits, millets, and traditional pantry essentials—
            bringing together time-honoured methods and clean, protective
            packaging.
          </p>

          <div className="mt-8 pt-6 border-t border-forest/15 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="font-serif text-xl font-medium text-forest">
                Pure · Natural · Traditional
              </p>
              <p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-forest/60">
                Karimnagar, Telangana
              </p>
            </div>

            <Link
              href="#products"
              className="inline-flex items-center gap-2.5 border border-forest/30 px-5 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-forest hover:bg-forest hover:text-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
