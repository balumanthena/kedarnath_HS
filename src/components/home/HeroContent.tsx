import { Button } from "@/components/ui/Button";

export function HeroContent() {
  return (
    <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pb-10 pt-4 sm:pb-12 lg:py-24">
      <div className="w-full max-w-xl lg:max-w-[43%]">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase text-gold-champagne">
          PURE · NATURAL · TRADITIONAL
        </p>

        <h1 className="mt-3 sm:mt-4 font-serif text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-medium tracking-[-0.01em] text-ivory">
          Rooted in Nature.
          <br />
          Crafted with Tradition.
        </h1>

        <p className="mt-3.5 sm:mt-5 max-w-md text-sm sm:text-base lg:text-[17px] leading-relaxed text-ivory/85">
          Discover the goodness of traditional wooden cold-pressed oils and
          handpicked dry fruits.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <Button href="#products" variant="primary" className="whitespace-nowrap">
            Explore Collection
          </Button>
          <Button href="#our-story" variant="secondary" className="whitespace-nowrap">
            Our Story
          </Button>
        </div>
      </div>
    </div>
  );
}
