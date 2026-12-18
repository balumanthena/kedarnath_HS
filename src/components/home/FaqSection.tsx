"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollCornerBranch } from "./ScrollCornerBranch";

const FAQ_ITEMS = [
  {
    question: "How do I enquire about product availability and pack sizes?",
    answer:
      "Select 'Enquire About This Product' on any item in our catalogue or use the enquiry form below. Your chosen product is preselected automatically so you can share preferred quantities and receive direct assistance.",
  },
  {
    question: "What packaging formats are used across the Kedarnath HS range?",
    answer:
      "Cold-pressed oils are packed in glass bottles, dry fruits, ghee, honey, and select condiments in glass jars, and millets, flours, rice varieties, and spice powders in resealable pouches.",
  },
  {
    question: "Do you support festive gifting or bulk household orders?",
    answer:
      "Yes. You can select 'Bulk / Gifting Enquiry' in the enquiry form or from the Gifting & Bulk Orders section to coordinate dry-fruit assortments or bulk pantry quantities.",
  },
  {
    question: "Do the product photographs match the exact supplied packaging?",
    answer:
      "Product images on the website are for illustrative purposes only. Actual product packaging, appearance, and presentation may vary depending on batch and pack size.",
  },
  {
    question: "Where is Kedarnath HS located?",
    answer:
      "Kedarnath HS operates from Karimnagar, Telangana, India. Reach out via the enquiry section below for current local availability and store details.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden border-t border-forest/10 bg-ivory-warm text-forest py-9 sm:py-12 lg:py-14 px-5 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <ScrollCornerBranch
        sectionId="faq"
        position="top-right"
        className="hidden lg:block lg:w-64 xl:w-72 opacity-100"
      />
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-muted">
            Questions &amp; Guidance
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-forest"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-6 sm:mt-8 divide-y divide-forest/15 border-y border-forest/15">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-3.5 sm:py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-forest">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <p className="pb-4 pr-8 text-sm leading-relaxed text-forest/75">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
