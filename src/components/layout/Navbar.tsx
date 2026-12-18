"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import { MobileNavigation, type NavItem } from "./MobileNavigation";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#products" },
  { label: "Our Story", href: "#our-story" },
  { label: "Purity & Quality", href: "#purity" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-forest-deep/95 backdrop-blur-md border-b border-gold/15 shadow-lg"
            : "bg-gradient-to-b from-forest-deep/75 via-forest-deep/30 to-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="#home"
              onClick={() => setActiveHref("#home")}
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne rounded-sm"
            >
              <div className="relative h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full overflow-hidden ring-1 ring-gold/45 bg-ivory transition-transform duration-300 group-hover:scale-[1.03]">
                <Image
                  src="/images/kedarnath-logo.png"
                  alt="Kedarnath HS — Organic Oils & Dry Fruits"
                  fill
                  priority
                  sizes="(max-width: 768px) 44px, 56px"
                  className="object-cover"
                />
              </div>
              <span className="hidden sm:inline-block font-serif text-lg lg:text-xl tracking-[0.04em] text-ivory">
                Kedarnath <span className="text-gold-champagne">HS</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-8 xl:gap-10"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveHref(item.href)}
                    className={`relative whitespace-nowrap py-2 text-[13px] tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne rounded-sm ${
                      isActive
                        ? "text-gold-champagne font-medium"
                        : "text-ivory/90 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] bg-gold-champagne transition-all duration-300 ${
                        isActive ? "w-5 opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Contact CTA + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="#contact"
                onClick={() => setActiveHref("#contact")}
                className="hidden lg:inline-flex items-center gap-2 whitespace-nowrap border border-gold/50 bg-forest-deep/40 px-4 py-2 text-[12px] tracking-[0.12em] uppercase text-ivory hover:border-gold-champagne hover:bg-gold-champagne hover:text-forest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enquire</span>
              </Link>

              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-ivory hover:text-gold-champagne transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        navItems={NAV_ITEMS}
        activeHref={activeHref}
        onSelect={setActiveHref}
      />
    </>
  );
}
