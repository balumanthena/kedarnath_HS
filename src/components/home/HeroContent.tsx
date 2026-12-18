import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroContent() {
  return (
    <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pb-10 pt-4 sm:pb-12 lg:pb-16 lg:pt-28">
      <div className="w-full max-w-xl lg:max-w-[540px]">
        <h1 className="font-serif text-[2.25rem] leading-[1.06] sm:text-5xl lg:text-[3.5rem] xl:text-[3.9rem] font-normal tracking-[-0.015em] text-ivory">
          Rooted in Nature.
          <br />
          Crafted with Tradition.
        </h1>

        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-4 sm:gap-6 items-start">
          <p className="border-t border-gold-champagne/45 pt-2.5 text-[10px] font-medium tracking-[0.22em] uppercase text-gold-champagne leading-[1.7] flex gap-3 sm:block">
            <span>Pure</span>
            <span className="sm:hidden text-gold-champagne/50">·</span>
            <span className="sm:block">Natural</span>
            <span className="sm:hidden text-gold-champagne/50">·</span>
            <span className="sm:block">Traditional</span>
          </p>

          <div className="sm:border-l sm:border-gold-champagne/30 sm:pl-6">
            <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-ivory/82">
              Discover the goodness of traditional wooden cold-pressed oils and
              handpicked dry fruits.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              <Link
                href="#products"
                className="inline-flex items-center gap-2.5 whitespace-nowrap border border-gold-champagne/55 px-6 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-ivory hover:bg-gold-champagne hover:text-forest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                href="#our-story"
                className="inline-flex items-center whitespace-nowrap border-b border-ivory/35 pb-1 text-[11px] font-medium tracking-[0.16em] uppercase text-ivory/85 hover:border-gold-champagne hover:text-gold-champagne transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
