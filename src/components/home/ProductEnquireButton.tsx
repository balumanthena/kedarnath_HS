"use client";

import { ArrowRight } from "lucide-react";
import { getWhatsAppEnquiryUrl } from "@/config/contact";

interface ProductEnquireButtonProps {
  productName: string;
  variant?: "editorial" | "boxed";
}

export function ProductEnquireButton({
  productName,
  variant = "editorial",
}: ProductEnquireButtonProps) {
  const whatsappUrl = getWhatsAppEnquiryUrl(productName);

  const className =
    variant === "boxed"
      ? "inline-flex items-center justify-center gap-2.5 border border-forest/30 px-6 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-forest hover:bg-forest hover:text-ivory transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
      : "group/btn inline-flex items-center gap-2 border-b border-forest/25 pb-1 text-[11px] font-medium tracking-[0.16em] uppercase text-forest hover:border-gold-muted hover:text-gold-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest";

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <span className="sm:hidden">Enquire</span>
        <span className="hidden sm:inline">Enquire About This Product</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
          aria-hidden="true"
        />
      </a>
    );
  }

  const handleSelectProduct = () => {
    window.dispatchEvent(
      new CustomEvent("kedarnath:select-product", { detail: productName })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button type="button" onClick={handleSelectProduct} className={className}>
      <span className="sm:hidden">Enquire</span>
      <span className="hidden sm:inline">Enquire About This Product</span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
}
