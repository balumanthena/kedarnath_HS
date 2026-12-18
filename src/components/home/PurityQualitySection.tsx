import Image from "next/image";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";

const QUALITY_PRACTICES = [
  {
    number: "01",
    title: "Clean Raw Sorting",
    description:
      "Broken kernels, husks, and impurities are separated before batching so only sound seeds and whole nuts enter preparation.",
  },
  {
    number: "02",
    title: "Small-Batch Freshness",
    description:
      "Oils and dry fruits are prepared in manageable batches rather than stored in bulk for extended periods.",
  },
  {
    number: "03",
    title: "Protective Glass & Pouches",
    description:
      "Oils are bottled in glass, while dry fruits, ghee, honey, and powders are sealed in airtight jars or resealable pouches.",
  },
  {
    number: "04",
    title: "Transparent Product Guidance",
    description:
      "We share straightforward product details and handle every household or bulk enquiry directly without exaggerated claims.",
  },
] as const;

export function PurityQualitySection() {
  return (
    <section
      id="purity"
      aria-labelledby="purity-heading"
      className="border-t border-gold/15 bg-forest text-ivory py-9 sm:py-12 lg:py-14 px-5 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-champagne">
            Purity &amp; Quality
          </p>
          <MaskedTextReveal
            as="h2"
            id="purity-heading"
            lines={["Guided by Verifiable Care"]}
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-ivory"
          />
          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-ivory/80">
            Every batch is shaped by practical, consistent standards—clean raw
            ingredients, gentle extraction, and protective packaging.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {QUALITY_PRACTICES.map((item) => (
              <div
                key={item.number}
                className="border-t border-gold/25 pt-4"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] text-gold-champagne">
                  {item.number}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden border border-gold/25 bg-forest-deep">
            <Image
              src="/images/Golden Oil Pour with Peanuts and Sunflower.png"
              alt="Golden cold-pressed oil pouring beside fresh peanuts and sunflower"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
