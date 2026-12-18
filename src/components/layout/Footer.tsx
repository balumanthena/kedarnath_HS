import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { BUSINESS_CONTACT } from "@/config/contact";
import { ContactEnquiryForm } from "@/components/home/ContactEnquiryForm";

const EXPLORE_LINKS = [
  { label: "Shop", href: "#products" },
  { label: "Our Story", href: "#our-story" },
  { label: "Purity & Quality", href: "#purity" },
  { label: "Contact", href: "#contact" },
] as const;

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-forest-deep text-ivory pt-6 sm:pt-10 pb-5 sm:pb-6 px-5 sm:px-8 lg:px-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 pb-6 sm:pb-8 border-b border-ivory/10">
          {/* Column 1: Brand */}
          <div className="md:col-span-5 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 rounded-full overflow-hidden ring-1 ring-gold/45 bg-ivory shrink-0">
                <Image
                  src="/images/kedarnath-logo.png"
                  alt="Kedarnath HS — Organic Oils & Dry Fruits"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-ivory leading-tight">
                  Kedarnath HS
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold-champagne">
                  Organic Oils &amp; Dry Fruits
                </p>
              </div>
            </div>

            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-ivory/75">
              Traditional cold-pressed oils and handpicked dry fruits from
              Karimnagar, Telangana. Crafted for everyday Indian kitchens.
            </p>

            <div className="flex items-center gap-2.5 text-xs text-ivory/80">
              <MapPin
                className="h-3.5 w-3.5 text-gold-champagne shrink-0"
                aria-hidden="true"
              />
              <span>{BUSINESS_CONTACT.location}</span>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-3 lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold-champagne mb-4">
              Explore
            </p>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-2.5">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-[0.14em] uppercase text-ivory/75 hover:text-gold-champagne transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Customer Support */}
          <div className="md:col-span-4 lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold-champagne mb-3">
              Customer Support · Enquiry
            </p>
            <ContactEnquiryForm />
          </div>
        </div>

        {/* Subtle Bottom Copyright Row */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/55">
          <p>
            &copy; {new Date().getFullYear()} Kedarnath HS. All rights reserved.
          </p>
          <p className="tracking-[0.16em] uppercase text-[11px]">
            Pure · Natural · Traditional
          </p>
        </div>
      </div>
    </footer>
  );
}
