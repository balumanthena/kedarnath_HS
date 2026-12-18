"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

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
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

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
        className="fixed inset-0 bg-black/65 transition-opacity motion-reduce:transition-none"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-forest-deep border-l border-gold-champagne/20 px-6 py-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-ivory/10">
            <Link
              href="#home"
              onClick={() => {
                onSelect("#home");
                onClose();
              }}
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
            >
              <div className="relative h-10 w-10 rounded-full overflow-hidden ring-1 ring-gold-champagne/40 bg-ivory shrink-0">
                <Image
                  src="/images/kedarnath-logo.png"
                  alt="Kedarnath HS — Organic Oils & Dry Fruits"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-lg tracking-[0.03em] text-ivory">
                Kedarnath <span className="text-gold-champagne">HS</span>
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center text-ivory/85 hover:text-ivory transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="mt-5 flex flex-col">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    onSelect(item.href);
                    onClose();
                  }}
                  className={`min-h-[44px] flex items-center py-3 text-[13px] tracking-[0.1em] uppercase border-b border-ivory/10 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne ${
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
            className="motion-cta-slide w-full min-h-[44px] inline-flex items-center justify-center border border-gold-champagne bg-gold-champagne text-forest px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
          >
            Enquire Now
          </Link>
          <p className="mt-4 text-center text-[11px] tracking-[0.12em] uppercase text-ivory/55">
            Karimnagar, Telangana
          </p>
        </div>
      </div>
    </div>
  );
}
