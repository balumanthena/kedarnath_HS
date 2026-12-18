"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import {
  CATEGORY_ORDER,
  PRODUCTS,
  type Product,
  type ProductCategory,
  type ProductFilterId,
} from "@/config/catalog";
import { ProductEnquireButton } from "./ProductEnquireButton";

const IMAGE_DISCLAIMER =
  "Product images are for illustrative purposes only. Actual product packaging, appearance and presentation may vary.";

const CATEGORY_NOTES: Record<ProductFilterId, string> = {
  all: "Complete Kedarnath HS range of cold-pressed oils, dry fruits, millets, and pantry staples.",
  "Cold-Pressed Oils":
    "Small-batch extraction preserving natural aroma and golden body.",
  "Dry Fruits & Nuts":
    "Whole kernels selected for crunch and sealed in airtight glass jars.",
  "Traditional Foods":
    "Time-honoured pantry staples prepared with unrefined care.",
  "Millets & Health Foods":
    "Wholesome native millets, javas, and stone-milled flours.",
  "Rice & Grains":
    "Minimally milled heirloom rice, poha, and everyday pulses.",
  "Spices & Powders":
    "Single-origin spices and traditional podis milled cleanly.",
  "Snacks & Others":
    "Handcrafted millet laddus, biscuits, and wholesome family snacks.",
};

const SIGNATURE_IDS = new Set([
  "groundnut-oil",
  "coconut-oil",
  "sunflower-oil",
  "almonds",
  "cashews",
  "country-cow-ghee",
]);

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col justify-between">
      <div>
        <div className="relative aspect-square w-full overflow-hidden bg-forest-deep">
          {product.imageStatus === "available" && product.image ? (
            <Image
              src={product.image}
              alt={`${product.name} — Kedarnath HS`}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center p-4 sm:p-5 text-center bg-gradient-to-b from-forest to-forest-deep">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden ring-1 ring-gold/40 bg-ivory">
                <Image
                  src="/images/kedarnath-logo.png"
                  alt={`${product.name} — Kedarnath HS`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-[9px] sm:text-[10px] font-medium tracking-[0.2em] uppercase text-gold-champagne/90">
                {product.category}
              </p>
              <p className="mt-0.5 text-[10px] sm:text-[11px] text-ivory/60">
                Packshot Pending
              </p>
            </div>
          )}
        </div>

        <div className="pt-2.5 sm:pt-3">
          <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] font-medium tracking-[0.15em] uppercase text-gold-muted">
            <span className="truncate">{product.category}</span>
            <span className="flex items-center gap-1 shrink-0 text-forest/50">
              {product.packaging ? (
                <span className="hidden sm:inline">{product.packaging}</span>
              ) : null}
              <span className="group/info relative inline-flex items-center">
                <button
                  type="button"
                  aria-label={IMAGE_DISCLAIMER}
                  className="inline-flex items-center justify-center text-forest/40 hover:text-gold-muted focus-visible:text-gold-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-forest rounded-full transition-colors"
                >
                  <Info className="h-3 w-3" aria-hidden="true" />
                </button>
                <span
                  role="tooltip"
                  className="pointer-events-none invisible opacity-0 group-hover/info:visible group-hover/info:opacity-100 group-focus-within/info:visible group-focus-within/info:opacity-100 transition-opacity duration-200 absolute right-0 bottom-full mb-2 z-30 w-56 bg-forest-deep text-ivory/90 text-[11px] font-normal normal-case tracking-normal leading-relaxed p-3 shadow-lg border border-gold/25"
                >
                  {IMAGE_DISCLAIMER}
                </span>
              </span>
            </span>
          </div>

          <h3 className="mt-1 font-serif text-[15px] sm:text-lg lg:text-xl font-medium leading-snug text-forest">
            {product.name}
          </h3>

          <p className="mt-1 text-[11px] sm:text-[13px] leading-relaxed text-forest/70 line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>

      <div className="pt-2 sm:pt-3">
        <ProductEnquireButton productName={product.name} variant="editorial" />
      </div>
    </article>
  );
}

export function FeaturedProductsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductFilterId>("all");
  const filmstripRef = useRef<HTMLDivElement | null>(null);

  const signatureProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => SIGNATURE_IDS.has(p.id) && p.imageStatus === "available" && p.image
      ),
    []
  );

  const scrollFilmstrip = (direction: -1 | 1) => {
    const el = filmstripRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 260 });
  };

  const filterItems = useMemo(() => {
    const items: { id: ProductFilterId; label: string; count: number }[] = [
      { id: "all", label: "All Products", count: PRODUCTS.length },
      ...CATEGORY_ORDER.map((cat: ProductCategory) => ({
        id: cat,
        label: cat,
        count: PRODUCTS.filter((product) => product.category === cat).length,
      })),
    ];
    return items;
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  const activeLabel =
    selectedCategory === "all" ? "All Products" : selectedCategory;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-t border-forest/10 bg-ivory text-forest py-8 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Compact Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 lg:gap-10 pb-4 sm:pb-6 border-b border-forest/15">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-muted">
              The Kedarnath HS Collection
            </p>
            <MaskedTextReveal
              as="h2"
              id="products-heading"
              lines={["A Better Kind of Everyday."]}
              className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.08] tracking-[-0.01em] text-forest"
            />
          </div>
          <div className="max-w-lg">
            <p className="text-xs sm:text-sm leading-relaxed text-forest/75">
              Discover thoughtfully selected oils, dry fruits and traditional
              pantry essentials, rooted in natural ingredients and careful
              craftsmanship.
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-forest/55">
              <Info
                className="h-3.5 w-3.5 shrink-0 mt-0.5 text-forest/45"
                aria-hidden="true"
              />
              <span>{IMAGE_DISCLAIMER}</span>
            </p>
          </div>
        </div>

        {/* Sticky Mobile Horizontal Category Selector */}
        <div className="lg:hidden sticky top-16 sm:top-20 z-20 -mx-4 sm:-mx-8 px-4 sm:px-8 py-2.5 bg-ivory/95 backdrop-blur-sm border-b border-forest/15">
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex items-center gap-2 overflow-x-auto pb-0.5"
          >
            {filterItems.map((item) => {
              const active = selectedCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCategory(item.id)}
                  aria-pressed={active}
                  className={`shrink-0 border px-3 py-1.5 text-[10px] sm:text-[11px] tracking-[0.11em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    active
                      ? "border-forest bg-forest text-ivory font-medium"
                      : "border-forest/15 bg-ivory-warm text-forest/75 hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {item.label}
                  <span
                    className={`ml-1.5 text-[10px] ${
                      active ? "text-gold-champagne" : "opacity-65"
                    }`}
                  >
                    ({item.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Sidebar + Product Grid Layout */}
        <div className="mt-6 lg:mt-8 flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
          {/* Desktop Left Sticky Category Sidebar */}
          <aside
            aria-label="Product Categories"
            className="hidden lg:block w-[250px] shrink-0 sticky top-24 self-start border border-forest/15 bg-ivory-warm p-4"
          >
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-gold-muted pb-3 border-b border-forest/15">
              Product Categories
            </p>
            <nav aria-label="Filter products by category" className="mt-2">
              <ul className="space-y-1">
                {filterItems.map((item) => {
                  const active = selectedCategory === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(item.id)}
                        aria-pressed={active}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs tracking-[0.06em] transition-colors border-l-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                          active
                            ? "border-l-gold-champagne bg-forest text-ivory font-medium"
                            : "border-l-transparent text-forest/75 hover:bg-ivory hover:text-forest"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <span
                          className={`text-[11px] tabular-nums shrink-0 ${
                            active ? "text-gold-champagne" : "text-forest/50"
                          }`}
                        >
                          ({item.count})
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Right Content Area: Signature Filmstrip + Active Category Bar + Dynamic Product Grid */}
          <div className="flex-1 min-w-0 w-full">
            {selectedCategory === "all" && signatureProducts.length > 0 ? (
              <div className="mb-6 pb-5 border-b border-forest/15">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-gold-muted">
                      Signature Selections
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollFilmstrip(-1)}
                      aria-label="Scroll signature products left"
                      className="inline-flex h-8 w-8 items-center justify-center border border-forest/20 text-forest hover:bg-forest hover:text-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollFilmstrip(1)}
                      aria-label="Scroll signature products right"
                      className="inline-flex h-8 w-8 items-center justify-center border border-forest/20 text-forest hover:bg-forest hover:text-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div
                  ref={filmstripRef}
                  tabIndex={0}
                  aria-label="Signature products carousel"
                  className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto pb-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  {signatureProducts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        window.dispatchEvent(
                          new CustomEvent("kedarnath:select-product", {
                            detail: item.name,
                          })
                        );
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="group/film shrink-0 w-[200px] sm:w-[220px] snap-start text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-forest/15 bg-forest-deep">
                        <Image
                          src={item.image!}
                          alt={`${item.name} — Kedarnath HS`}
                          fill
                          sizes="220px"
                          className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover/film:scale-[1.03]"
                        />
                      </div>
                      <p className="mt-2 font-serif text-base font-medium leading-snug text-forest group-hover/film:text-gold-muted transition-colors">
                        {item.name}
                      </p>
                      {item.packaging ? (
                        <p className="text-[10px] tracking-[0.14em] uppercase text-forest/55">
                          {item.packaging}
                        </p>
                      ) : null}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 pb-3.5 mb-5 border-b border-forest/15">
              <div className="flex items-baseline gap-2.5">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-forest">
                  {activeLabel}
                </h3>
                <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-gold-muted">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "Item" : "Items"}
                </span>
              </div>
              <p className="text-xs text-forest/65 max-w-md">
                {CATEGORY_NOTES[selectedCategory]}
              </p>
            </div>

            <div
              key={selectedCategory}
              className="animate-collection-fade grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
