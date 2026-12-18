"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, MessageCircle } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: readonly NavItem[];
  activeHref: string;
  onSelect: (href: string) => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  navItems,
  activeHref,
  onSelect,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-forest-deep border-l border-gold/20 px-6 py-5 flex flex-col justify-between shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-ivory/10">
            <Link
              href="#home"
              onClick={() => {
                onSelect("#home");
                onClose();
              }}
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne rounded-sm"
            >
              <div className="relative h-11 w-11 rounded-full overflow-hidden ring-1 ring-gold/40 bg-ivory">
                <Image
                  src="/images/kedarnath-logo.png"
                  alt="Kedarnath HS — Organic Oils & Dry Fruits"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-lg tracking-wide text-ivory">
                Kedarnath HS
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center text-ivory/85 hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="mt-6 flex flex-col">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    onSelect(item.href);
                    onClose();
                  }}
                  className={`py-3.5 text-sm tracking-[0.14em] uppercase border-b border-ivory/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne ${
                    isActive
                      ? "text-gold-champagne font-medium"
                      : "text-ivory/85 hover:text-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-ivory/10">
          <Link
            href="#contact"
            onClick={() => {
              onSelect("#contact");
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2.5 bg-gold-champagne text-forest px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase hover:bg-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Enquire Now</span>
          </Link>
          <p className="mt-4 text-center text-[11px] tracking-[0.15em] uppercase text-ivory/55">
            Karimnagar, Telangana
          </p>
        </div>
      </div>
    </div>
  );
}
