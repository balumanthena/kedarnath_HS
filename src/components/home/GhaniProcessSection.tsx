import Image from "next/image";
import Link from "next/link";
import { ScrollSunflower } from "./ScrollSunflower";

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Ingredient Selection",
    description:
      "Mature oilseeds and kernels—including groundnut, sesame, sunflower, and coconut—are cleaned and sorted before pressing.",
  },
  {
    step: "02",
    title: "Cold-Press Extraction",
    description:
      "Pressed slowly in a rotary cold-press fitted with a wooden pestle, avoiding harsh high-temperature refining.",
  },
  {
    step: "03",
    title: "Filtration & Preparation",
    description:
      "Freshly pressed oil is allowed to settle naturally and filtered cleanly to preserve its golden clarity and natural aroma.",
  },
  {
    step: "04",
    title: "Bottling & Packaging",
    description:
      "Packed in glass bottles for oils and airtight jars or resealable pouches for dry fruits and pantry staples.",
  },
] as const;

const SOURCING_NOTES = [
  {
    title: "Clean Oilseeds",
    description:
      "Groundnuts, white and black sesame seeds, sunflower seeds, mustard, and flaxseeds are inspected for maturity and cleanliness before pressing.",
    image: "/images/Rustic Seed Bowl Still Life.png",
    alt: "Assorted oilseeds including sunflower seeds, sesame, mustard, and groundnuts in wooden bowls",
  },
  {
    title: "Handpicked Dry Fruits",
    description:
      "Whole almonds, cashews, walnuts, and pistachios are selected for size, natural crunch, and clean appearance before sealing in glass jars.",
    image: "/images/Rustic Nut Quartet on Deep Green.png",
    alt: "Whole almonds, cashews, walnuts, and pistachios in wooden bowls",
  },
] as const;

export function GhaniProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-t border-forest/10 bg-white text-forest py-9 sm:py-12 lg:py-14 px-5 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial 16:9 Wooden Lakdi Ghani Campaign Photograph */}
        <div className="mb-6 sm:mb-8 relative w-full aspect-[16/9] overflow-hidden border border-forest/15 bg-forest-deep">
          <Image
            src="/images/kedarnath-ghani-campaign.webp"
            alt="Traditional wooden Lakdi Ghani cold-press machine extracting golden groundnut oil into a glass bowl beside wooden bowls of groundnuts and sesame seeds"
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, (max-width: 1536px) 1280px, 1440px"
            className="object-cover object-center"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Intro + Large Sunflower Botanical Composition */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-muted">
              From Seed to Bottle
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-forest"
            >
              Unhurried Cold-Press Craft
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-forest/75">
              Every batch follows a disciplined four-stage preparation—from
              clean seed sorting and rotary wooden-pestle pressing to natural
              settling and glass bottling.
            </p>

            <div className="mt-6">
              <Link
                href="#products"
                className="inline-flex items-center justify-center gap-2 border border-forest/30 px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-forest hover:bg-forest hover:text-ivory transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                Explore Collection
              </Link>
            </div>

            {/* Large Sunflower & Framing Botanical Branches */}
            <div className="relative mt-8 lg:mt-10 flex items-center justify-center py-4 sm:py-6">
              {/* Upper-left subtle framing branch */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none hidden sm:block absolute -top-2 left-4 lg:-left-2 w-32 lg:w-44 opacity-80 -rotate-12 z-0"
              >
                <Image
                  src="/images/Glossy Green Floral Corner Branch.png"
                  alt=""
                  width={1200}
                  height={900}
                  sizes="(max-width: 1024px) 128px, 176px"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Lower-right subtle framing branch */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none hidden sm:block absolute -bottom-2 right-4 lg:-right-2 w-28 lg:w-40 opacity-75 rotate-[165deg] z-0"
              >
                <Image
                  src="/images/Glossy Green Floral Corner Branch.png"
                  alt=""
                  width={1200}
                  height={900}
                  sizes="(max-width: 1024px) 112px, 160px"
                  className="w-full h-auto object-contain"
                />
              </div>

              <ScrollSunflower
                sectionId="process"
                className="relative z-10 w-44 sm:w-56 lg:w-[340px] xl:w-[390px]"
              />
            </div>
          </div>

          {/* Right Column: 4 Process Stages + Compact Ingredient Sourcing Mini-Grid */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-forest/15 border-y border-forest/15">
              {PROCESS_STAGES.map((item) => (
                <div
                  key={item.step}
                  className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                >
                  <span className="sm:col-span-2 font-serif text-2xl text-gold-muted">
                    {item.step}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Ingredient Sourcing Mini-Grid Immediately Below Stage 04 */}
            <div
              id="sourcing"
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6"
            >
              {SOURCING_NOTES.map((item) => (
                <div key={item.title} className="flex flex-col gap-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-forest/15 bg-forest-deep">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-gold-muted">
                      Ingredient Sourcing
                    </p>
                    <h3 className="mt-1 font-serif text-lg sm:text-xl font-medium text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-forest/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
