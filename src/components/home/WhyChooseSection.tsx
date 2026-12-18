import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { ParallaxLeaf } from "./ParallaxLeaf";

const IVORY_FACTS = [
  { value: "Lakdi Ghani", label: "Wooden Press" },
  { value: "Glass", label: "Bottled Purity" },
  { value: "Karimnagar", label: "Telangana" },
] as const;

const COLLAGE_STRIPS = [
  {
    src: "/images/Rustic Seed Bowl Still Life.png",
    alt: "Whole oilseeds in wooden bowls",
    labelTop: "CAREFUL",
    labelBottom: "SOURCING",
    desktopHeightClass: "h-full",
  },
  {
    src: "/images/Golden Oil Pour with Peanuts.png",
    alt: "Golden cold-pressed oil pouring into a glass bowl",
    labelTop: "COLD-PRESSED",
    labelBottom: "GOLDEN OIL",
    desktopHeightClass: "h-full",
  },
  {
    src: "/images/Rustic Nut Quartet on Deep Green.png",
    alt: "Almonds, cashews, walnuts, and pistachios in wooden bowls",
    labelTop: "HANDPICKED",
    labelBottom: "DRY FRUITS",
    desktopHeightClass: "h-full",
  },
] as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-kedarnath"
      aria-labelledby="why-kedarnath-heading"
      className="relative w-full overflow-hidden bg-[#091710] text-ivory pt-8 sm:pt-12 scroll-mt-20 sm:scroll-mt-24"
    >
      {/* Inline SVG clipPaths for exact organic curved boundaries */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      >
        <defs>
          <clipPath
            id="kedarnath-ivory-panel-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0,0 L 0.94,0 C 0.87,0.16 0.84,0.32 0.95,0.47 C 1.03,0.58 0.98,0.74 0.84,0.84 C 0.66,0.96 0.32,0.99 0,1 Z" />
          </clipPath>
          <clipPath
            id="kedarnath-sunflower-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0,0.14 C 0.24,-0.02 0.56,-0.03 1,0.12 L 1,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* =========================================================
          DESKTOP COMPOSITION (lg+, 1024px–1440px+)
          Starts cleanly below the 80px fixed navbar via section pt-24
          ========================================================= */}
      <div className="relative hidden lg:block w-full h-[760px] xl:h-[820px] bg-[#091710]">
        {/* B. CENTRE MAIN PHOTOGRAPH (Rustic Ghani) — extends down to 66% so bottom collage overlaps seamlessly with zero gap */}
        <div className="absolute top-0 left-[24%] right-[30%] h-[66%] z-10 overflow-hidden bg-[#091710]">
          <Image
            src="/images/Industrial Oil Press with Fresh Ingredients.png"
            alt="Cold-press oil extraction machine with wooden pestle pressing golden oil alongside peanuts and sesame seeds"
            fill
            sizes="46vw"
            className="object-cover object-[56%_45%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091710]/35 via-transparent to-[#091710]/55"
          />
          <p className="absolute top-[14%] right-[8%] z-20 text-right font-serif italic text-ivory/95 text-base xl:text-lg leading-snug drop-shadow">
            Cold-Pressed
            <br />
            Pure Golden Oil
          </p>
        </div>

        {/* C. RIGHT DARK BOTANICAL PANEL */}
        <div className="absolute top-0 right-0 w-[33.5%] h-[64%] z-20 bg-[#0B1B12] overflow-visible">
          <ParallaxLeaf sectionId="why-kedarnath" />

          <div className="relative z-20 h-full flex flex-col justify-center pl-10 xl:pl-14 pr-36 xl:pr-44 pb-10">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-ivory leading-relaxed">
              WOODEN
              <br />
              COLD-PRESSED
              <br />
              HERITAGE
            </p>
            <div className="mt-4 h-px w-8 bg-ivory/35" aria-hidden="true" />
            <p className="mt-4 text-xs xl:text-[13px] leading-relaxed text-ivory/75 max-w-[195px]">
              Unhurried extraction that preserves the natural aroma, body, and
              golden warmth of every seed.
            </p>

            {/* Minimal circular botanical emblem */}
            <div className="mt-7 inline-flex h-16 w-16 items-center justify-center rounded-full border border-ivory/25 bg-[#091710]/50">
              <Sprout
                className="h-5 w-5 text-gold-champagne/90"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* D1. BOTTOM-LEFT DARK BOTANICAL QUOTE AREA */}
        <div className="absolute bottom-0 left-0 w-[35%] h-[39%] z-10 overflow-hidden bg-[#091710]">
          <Image
            src="/images/Rustic Nut Quartet on Deep Green.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="35vw"
            className="object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#091710]/90 via-[#091710]/65 to-[#091710]/40"
          />
          <div className="relative z-20 h-full flex flex-col justify-end pb-10 xl:pb-12 pl-12 xl:pl-16 pr-8">
            <p className="font-serif italic text-xl xl:text-2xl leading-snug text-ivory/90 max-w-[230px]">
              &ldquo;Pure Ingredients.
              <br />
              Honest
              <br />
              Tradition.&rdquo;
            </p>
            <div
              className="mt-4 h-px w-7 bg-gold-champagne/60"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* A. LEFT IVORY ORGANIC PANEL */}
        <div
          className="absolute top-0 left-0 w-[37%] h-[78%] z-30 bg-[#F4EFE6] text-forest"
          style={{ clipPath: "url(#kedarnath-ivory-panel-clip)" }}
        >
          <div className="h-full flex flex-col justify-between pt-12 xl:pt-14 pb-20 xl:pb-24 pl-12 xl:pl-16 pr-20 xl:pr-24">
            <div className="my-auto">
              <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-forest/65">
                Why Choose Kedarnath HS
              </p>

              <h2
                id="why-kedarnath-heading"
                className="mt-3.5 font-serif text-[3.1rem] xl:text-[3.65rem] font-medium leading-[0.95] tracking-[-0.02em] text-forest"
              >
                From
                <br />
                Seed
                <br />
                to Purity
              </h2>

              <p className="mt-4 max-w-[250px] text-xs xl:text-[13px] leading-relaxed text-forest/75">
                We press clean oilseeds and handpick whole dry fruits using
                traditional wooden methods in Karimnagar.
              </p>

              <Link
                href="#products"
                className="mt-6 inline-flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-300 group-hover:scale-105">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-forest">
                  Explore Collection
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-forest/10 max-w-[290px]">
              {IVORY_FACTS.map((fact) => (
                <div key={fact.label}>
                  <p className="font-serif text-base xl:text-lg font-medium text-forest leading-tight whitespace-nowrap">
                    {fact.value}
                  </p>
                  <p className="mt-0.5 text-[9px] tracking-[0.12em] uppercase text-forest/60">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* D2. BOTTOM COLLAGE: 3 NARROW UNEQUAL PHOTOGRAPHIC PANELS — flush bottom, staggered tops overlap Ghani cleanly */}
        <div className="absolute bottom-0 left-[31.5%] right-[30%] h-[39%] z-20 flex items-end gap-[3px]">
          {COLLAGE_STRIPS.map((strip) => (
            <div
              key={strip.labelBottom}
              className={`relative flex-1 ${strip.desktopHeightClass} overflow-hidden bg-[#091710] border-t border-ivory/15`}
            >
              <Image
                src={strip.src}
                alt={strip.alt}
                fill
                sizes="15vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091710]/80 via-transparent to-[#091710]/30"
              />
              <p className="relative z-10 p-3.5 text-[9px] font-medium tracking-[0.18em] uppercase text-ivory/90 leading-snug">
                {strip.labelTop}
                <br />
                {strip.labelBottom}
              </p>
            </div>
          ))}
        </div>

        {/* D3. BOTTOM-RIGHT LARGER LANDSCAPE IMAGE (Golden Sunflower Field) */}
        <div
          className="absolute bottom-0 right-0 w-[30.2%] h-[44%] z-20 overflow-hidden bg-[#091710]"
          style={{ clipPath: "url(#kedarnath-sunflower-clip)" }}
        >
          <Image
            src="/images/Golden Sunflower Field at Sunrise.png"
            alt="Golden sunflower field at sunrise"
            fill
            sizes="31vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091710]/85 via-[#091710]/30 to-transparent"
          />
          <div className="relative z-10 h-full flex flex-col justify-end p-7 xl:p-9">
            <p className="font-serif text-2xl xl:text-[1.75rem] font-medium leading-[1.08] text-ivory drop-shadow">
              Pure Harvest
              <br />
              Honest
              <br />
              Nourishment
            </p>
            <Link
              href="#our-story"
              className="mt-4 inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/60 text-ivory transition-colors group-hover:border-gold-champagne group-hover:text-gold-champagne">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-ivory">
                Our Story
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================
          TABLET COMPOSITION (768px–1023px) — Balanced 2-tier editorial grid
          ========================================================= */}
      <div className="hidden md:block lg:hidden bg-[#091710]">
        {/* Top Row: Ivory Organic Panel + Ghani Photo */}
        <div className="grid grid-cols-12 min-h-[460px]">
          <div className="col-span-6 bg-[#F4EFE6] text-forest px-8 py-10 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-forest/65">
                Why Choose Kedarnath HS
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[0.98] text-forest">
                From Seed
                <br />
                to Purity
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-forest/75 max-w-[260px]">
                We press clean oilseeds and handpick whole dry fruits using
                traditional wooden methods in Karimnagar.
              </p>
              <Link
                href="#products"
                className="mt-6 inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-forest">
                  Explore Collection
                </span>
              </Link>
            </div>

            <div className="mt-8 pt-4 border-t border-forest/15 grid grid-cols-3 gap-2">
              {IVORY_FACTS.map((fact) => (
                <div key={fact.label}>
                  <p className="font-serif text-sm font-medium text-forest">
                    {fact.value}
                  </p>
                  <p className="text-[8px] tracking-[0.12em] uppercase text-forest/60">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6 relative overflow-hidden">
            <Image
              src="/images/Industrial Oil Press with Fresh Ingredients.png"
              alt="Cold-press oil extraction machine with wooden pestle pressing golden oil"
              fill
              sizes="50vw"
              className="object-cover object-[56%_45%]"
            />
          </div>
        </div>

        {/* Bottom Row: Botanical Panel + 3 Collage Strips + Sunflower Landscape */}
        <div className="grid grid-cols-12 h-[300px]">
          <div className="col-span-4 relative bg-[#0B1B12] p-6 flex flex-col justify-center overflow-hidden">
            <ParallaxLeaf sectionId="why-kedarnath" />
            <div className="relative z-20 pr-10">
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-ivory leading-relaxed">
                WOODEN COLD-PRESSED HERITAGE
              </p>
              <div className="mt-3 h-px w-8 bg-ivory/35" aria-hidden="true" />
              <p className="mt-3 text-xs leading-relaxed text-ivory/75">
                Unhurried extraction preserving natural aroma and golden warmth.
              </p>
            </div>
          </div>

          <div className="col-span-4 grid grid-cols-3 gap-[2px] bg-[#091710]">
            {COLLAGE_STRIPS.map((strip) => (
              <div key={strip.labelBottom} className="relative overflow-hidden">
                <Image
                  src={strip.src}
                  alt={strip.alt}
                  fill
                  sizes="12vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091710]/75 via-transparent to-transparent"
                />
                <p className="relative z-10 p-2 text-[8px] font-medium tracking-[0.12em] uppercase text-ivory/90 leading-tight">
                  {strip.labelTop}
                  <br />
                  {strip.labelBottom}
                </p>
              </div>
            ))}
          </div>

          <div className="col-span-4 relative overflow-hidden">
            <Image
              src="/images/Golden Sunflower Field at Sunrise.png"
              alt="Golden sunflower field at sunrise"
              fill
              sizes="34vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091710]/85 via-[#091710]/30 to-transparent"
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-5">
              <p className="font-serif text-xl font-medium leading-tight text-ivory">
                Pure Harvest, Honest Nourishment
              </p>
              <Link
                href="#our-story"
                className="mt-2.5 inline-flex items-center gap-2 text-[9px] font-medium tracking-[0.18em] uppercase text-gold-champagne"
              >
                <span>Our Story</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE COMPOSITION (<768px) — Vertical editorial stack
          ========================================================= */}
      <div className="md:hidden bg-[#091710]">
        <div className="relative bg-[#F4EFE6] text-forest px-5 pt-7 pb-8 rounded-br-[2.75rem]">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-forest/65">
            Why Choose Kedarnath HS
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium leading-[0.98] text-forest">
            From Seed
            <br />
            to Purity
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-forest/75">
            We press clean oilseeds and handpick whole dry fruits using
            traditional wooden methods in Karimnagar.
          </p>

          <Link
            href="#products"
            className="mt-6 inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-forest">
              Explore Collection
            </span>
          </Link>

          <div className="mt-5 pt-4 border-t border-forest/15 grid grid-cols-3 gap-2">
            {IVORY_FACTS.map((fact) => (
              <div key={fact.label}>
                <p className="font-serif text-base font-medium text-forest">
                  {fact.value}
                </p>
                <p className="text-[9px] tracking-[0.12em] uppercase text-forest/60">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src="/images/Industrial Oil Press with Fresh Ingredients.png"
            alt="Cold-press oil extraction machine with wooden pestle pressing golden oil"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative bg-[#0B1B12] px-5 py-6 overflow-hidden">
          <ParallaxLeaf sectionId="why-kedarnath" />
          <div className="relative z-20 max-w-[220px]">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-ivory leading-relaxed">
              WOODEN
              <br />
              COLD-PRESSED
              <br />
              HERITAGE
            </p>
            <div className="mt-3 h-px w-8 bg-ivory/35" aria-hidden="true" />
            <p className="mt-3 text-xs leading-relaxed text-ivory/75">
              Unhurried extraction preserving the natural aroma and golden
              warmth of every seed.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1 bg-[#091710]">
          {COLLAGE_STRIPS.map((strip) => (
            <div
              key={strip.labelBottom}
              className="relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={strip.src}
                alt={strip.alt}
                fill
                sizes="33vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091710]/70 via-transparent to-transparent"
              />
              <p className="relative z-10 p-2 text-[8px] font-medium tracking-[0.14em] uppercase text-ivory/90 leading-tight">
                {strip.labelTop}
                <br />
                {strip.labelBottom}
              </p>
            </div>
          ))}
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src="/images/Golden Sunflower Field at Sunrise.png"
            alt="Golden sunflower field at sunrise"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091710]/85 via-[#091710]/30 to-transparent"
          />
          <div className="relative z-10 h-full flex flex-col justify-end p-6">
            <p className="font-serif text-2xl font-medium leading-tight text-ivory">
              Pure Harvest, Honest Nourishment
            </p>
            <Link
              href="#our-story"
              className="mt-3 inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase text-gold-champagne"
            >
              <span>Our Story</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
