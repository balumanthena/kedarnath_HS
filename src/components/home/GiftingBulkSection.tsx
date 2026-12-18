import Image from "next/image";
import { ProductEnquireButton } from "./ProductEnquireButton";

export function GiftingBulkSection() {
  return (
    <section
      id="gifting"
      aria-labelledby="gifting-heading"
      className="border-t border-gold/15 bg-forest-deep text-ivory py-9 sm:py-12 lg:py-14 px-5 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-gold/25 bg-forest">
            <Image
              src="/images/Kedarnath HS Dry Fruit Collection copy.png"
              alt="Kedarnath HS dry fruits collection in wooden-lid glass jars for gifting and bulk orders"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-champagne">
            Gifting &amp; Bulk Orders
          </p>
          <h2
            id="gifting-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-ivory"
          >
            Festive Hampers &amp; Household Bulk Enquiries
          </h2>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-ivory/80">
            Whether preparing seasonal dry-fruit gift jars for family
            occasions, corporate gifting, or monthly household oil and grain
            requirements in Karimnagar, we handle custom assortments directly.
          </p>

          <ul className="mt-4 sm:mt-6 space-y-2 text-xs sm:text-sm text-ivory/75 border-t border-gold/15 pt-4 sm:pt-6">
            <li>· Curated dry-fruit jar assortments for festive &amp; family gifting</li>
            <li>· Cold-pressed oil, millet, and pantry bulk enquiries</li>
            <li>· Direct coordination on available pack sizes and quantities</li>
          </ul>

          <div className="mt-5 sm:mt-8 inline-block bg-ivory px-0.5 py-0.5">
            <div className="bg-ivory">
              <ProductEnquireButton
                productName="Bulk / Gifting Enquiry"
                variant="boxed"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
