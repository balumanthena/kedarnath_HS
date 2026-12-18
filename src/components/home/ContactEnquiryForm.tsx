"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { BUSINESS_CONTACT, getWhatsAppEnquiryUrl } from "@/config/contact";
import { PRODUCTS } from "@/config/catalog";

const PRODUCT_OPTIONS: readonly string[] = [
  ...PRODUCTS.map((p) => p.name),
  "Bulk / Gifting Enquiry",
];

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [product, setProduct] = useState<string>(PRODUCT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleSelectProduct = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setProduct(customEvent.detail);
      }
    };

    window.addEventListener("kedarnath:select-product", handleSelectProduct);
    return () =>
      window.removeEventListener(
        "kedarnath:select-product",
        handleSelectProduct
      );
  }, []);

  const whatsappUrl = getWhatsAppEnquiryUrl(product, name, message);

  const formattedMessage = [
    `Hello ${BUSINESS_CONTACT.brandName}, I would like to enquire about: ${product}.`,
    name.trim() ? `Name: ${name.trim()}` : "",
    message.trim() ? `Details: ${message.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-gold/20 bg-forest/60 p-4 sm:p-5 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[10px] font-medium tracking-[0.18em] uppercase text-ivory/80"
          >
            Your Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mt-1.5 w-full border border-ivory/20 bg-forest-deep/80 px-3 py-2 text-xs sm:text-sm text-ivory placeholder:text-ivory/40 focus:border-gold-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-product"
            className="block text-[10px] font-medium tracking-[0.18em] uppercase text-ivory/80"
          >
            Product Interest
          </label>
          <select
            id="enquiry-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="mt-1.5 w-full border border-ivory/20 bg-forest-deep/80 px-3 py-2 text-xs sm:text-sm text-ivory focus:border-gold-champagne focus:outline-none"
          >
            {PRODUCT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-[10px] font-medium tracking-[0.18em] uppercase text-ivory/80"
        >
          Notes or Pack Requirement
        </label>
        <textarea
          id="enquiry-message"
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share preferred quantities or questions"
          className="mt-1.5 w-full border border-ivory/20 bg-forest-deep/80 px-3 py-2 text-xs sm:text-sm text-ivory placeholder:text-ivory/40 focus:border-gold-champagne focus:outline-none"
        />
      </div>

      {whatsappUrl ? (
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-gold-champagne text-forest px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase hover:bg-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire via WhatsApp</span>
        </button>
      ) : (
        <div className="space-y-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 border border-gold-champagne/60 bg-forest-deep/70 text-gold-champagne px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase hover:bg-gold-champagne hover:text-forest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Enquiry Message Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Enquiry Message</span>
              </>
            )}
          </button>
          <p className="text-xs leading-relaxed text-ivory/65">
            Direct WhatsApp submission activates automatically once the verified
            business WhatsApp number is configured in{" "}
            <code className="text-gold-champagne/90">src/config/contact.ts</code>.
          </p>
        </div>
      )}
    </form>
  );
}
