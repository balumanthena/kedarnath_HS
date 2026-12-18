import Image from "next/image";
import Link from "next/link";
import { GhaniStageRail, type GhaniStageItem } from "./GhaniStageRail";
import { IngredientWipeImage } from "./IngredientWipeImage";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";

const PROCESS_STAGES: readonly GhaniStageItem[] = [
  {
    step: "01",
    roman: "I",
    title: "Ingredient Selection",
    description:
      "Mature oilseeds and kernels—including groundnut, sesame, sunflower, and coconut—are cleaned and sorted before pressing.",
    image: "/images/Rustic Seed Bowl Still Life.png",
    alt: "Sorted oilseeds including groundnuts, sesame, sunflower, and mustard in wooden bowls",
  },
  {
    step: "02",
    roman: "II",
    title: "Cold-Press Extraction",
    description:
      "Pressed slowly in a rotary cold-press fitted with a wooden pestle, avoiding harsh high-temperature refining.",
    image: "/images/kedarnath-ghani-campaign.webp",
    alt: "Traditional wooden Lakdi Ghani extracting golden oil into a glass bowl",
  },
  {
    step: "03",
    roman: "III",
    title: "Filtration & Preparation",
    description:
      "Freshly pressed oil is allowed to settle naturally and filtered cleanly to preserve its golden clarity and natural aroma.",
    image: "/images/Golden Oil Pour with Peanuts and Sunflower.png",
    alt: "Filtered golden cold-pressed oil pouring into a clear glass bowl",
  },
  {
    step: "04",
    roman: "IV",
    title: "Bottling & Packaging",
    description:
      "Packed in glass bottles for oils and airtight jars or resealable pouches for dry fruits and pantry staples.",
    image: "/images/kedarnath-hero-poster.jpg",
    alt: "Kedarnath HS glass oil bottles, dry-fruit jars, and sealed pouches",
  },
] as const;

const PRESSING_DETAILS = [
  { label: "Method", value: "Rotary wooden-pestle press" },
  { label: "Clarification", value: "Natural settling & clean filtration" },
  { label: "Origin", value: "Karimnagar, Telangana" },
] as const;

const SOURCING_NOTES = [
  {
    title: "Clean Oilseeds",
    description:
      "Groundnuts, white and black sesame seeds, sunflower seeds, mustard, and flaxseeds are inspected for maturity and cleanliness before pressing.",
    primarySrc: "/images/Rustic Seed Bowl Still Life.png",
    primaryAlt:
      "Assorted oilseeds including sunflower seeds, sesame, mustard, and groundnuts in wooden bowls",
    alternateSrc: "/images/Golden Oil Pour with Peanuts and Sunflower.png",
    alternateAlt:
      "Golden cold-pressed oil pouring into a clear glass bowl with raw peanuts",
  },
  {
    title: "Handpicked Dry Fruits",
    description:
      "Whole almonds, cashews, walnuts, and pistachios are selected for size, natural crunch, and clean appearance before sealing in glass jars.",
    primarySrc: "/images/Rustic Nut Quartet on Deep Green.png",
    primaryAlt: "Whole almonds, cashews, walnuts, and pistachios in wooden bowls",
    alternateSrc: "/images/Kedarnath HS Dry Fruit Collection copy.png",
    alternateAlt:
      "Kedarnath HS glass jars of almonds, cashews, walnuts, and pistachios",
  },
] as const;

export function GhaniProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-x-clip border-t border-forest/10 bg-ivory text-forest scroll-mt-20 sm:scroll-mt-24"
    >
      {/* Part 1: Corporate Editorial Opening */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Restrained Hierarchy + Compact Pressing-Method Strip */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <MaskedTextReveal
                as="h2"
                id="process-heading"
                lines={["Unhurried", "Cold-Press Craft"]}
                className="font-serif font-medium text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] tracking-[-0.015em] text-forest"
              />

              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-forest/75 max-w-[44ch]">
                Every batch follows a disciplined four-stage preparation—from
                clean seed sorting and rotary wooden-pestle pressing to natural
                settling and protective glass bottling.
              </p>

              <div className="mt-6">
                <Link
                  href="#products"
                  className="motion-cta-slide inline-flex items-center gap-2 border border-forest/30 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-forest hover:bg-forest hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
                >
                  Explore Collection
                </Link>
              </div>
            </div>

            {/* Compact Pressing-Method Information Strip */}
            <dl className="mt-8 pt-6 border-t border-forest/15 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-5">
              {PRESSING_DETAILS.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-medium tracking-[0.12em] uppercase text-forest/55">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-forest">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Dominant 16:10 Lakdi Ghani Campaign Photograph */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-forest-deep">
              <Image
                src="/images/kedarnath-ghani-campaign.webp"
                alt="Traditional wooden Lakdi Ghani cold-press machine extracting golden groundnut oil into a glass bowl beside wooden bowls of groundnuts and sesame seeds"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Full-Width Four-Stage Process with Bottom-to-Top Reveal */}
      <GhaniStageRail stages={PROCESS_STAGES} />

      {/* Part 3: Balanced Two-Column Ingredient Sourcing */}
      <div
        id="sourcing"
        className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 scroll-mt-20 sm:scroll-mt-24"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
          {SOURCING_NOTES.map((item) => (
            <div key={item.title} className="flex flex-col">
              <IngredientWipeImage
                primarySrc={item.primarySrc}
                primaryAlt={item.primaryAlt}
                alternateSrc={item.alternateSrc}
                alternateAlt={item.alternateAlt}
                sizes="(max-width: 768px) 100vw, 640px"
              />
              <div className="mt-5 pt-4 border-t border-forest/15">
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium leading-[1.15] text-forest">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-forest/75 max-w-[52ch]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
