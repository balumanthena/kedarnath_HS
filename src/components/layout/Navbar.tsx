"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { MobileNavigation, type NavItem } from "./MobileNavigation";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#products" },
  { label: "Purity & Quality", href: "#purity" },
  { label: "Our Story", href: "#our-story" },
  { label: "Contact", href: "#contact" },
] as const;

const TRACKED_SECTION_IDS = [
  "home",
  "products",
  "purity",
  "our-story",
  "contact",
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = TRACKED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId: string | null = null;
        let bestRatio = 0;
        for (const id of TRACKED_SECTION_IDS) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveHref(`#${bestId}`);
        }
      },
      {
        rootMargin: "-80px 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 border-b transition-colors duration-300 motion-reduce:transition-none ${
          isScrolled
            ? "bg-forest-deep border-gold-champagne/15"
            : "bg-forest-deep/90 border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex lg:grid lg:grid-cols-[1fr_auto_1fr] h-16 sm:h-[72px] items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="#home"
              onClick={() => setActiveHref("#home")}
              className="flex items-center gap-3 shrink-0 justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep"
            >
              <div className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-full overflow-hidden ring-1 ring-gold-champagne/40 bg-ivory shrink-0">
                <Image
                  src="/images/kedarnath-logo.png"
                  alt="Kedarnath HS — Organic Oils & Dry Fruits"
                  fill
                  priority
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-base sm:text-lg tracking-[0.03em] text-ivory whitespace-nowrap">
                Kedarnath <span className="text-gold-champagne">HS</span>
              </span>
            </Link>

            {/* Centered Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center justify-center gap-6 xl:gap-8"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveHref(item.href)}
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive ? "true" : "false"}
                    className={`motion-nav-draw relative whitespace-nowrap py-1.5 text-[12.5px] tracking-[0.1em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep ${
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

            {/* Right Actions: Enquire CTA & Mobile Trigger */}
            <div className="flex items-center gap-3 shrink-0 justify-self-end">
              <Link
                href="#contact"
                onClick={() => setActiveHref("#contact")}
                className="motion-cta-slide hidden lg:inline-flex items-center justify-center whitespace-nowrap border border-gold-champagne/45 px-5 py-2 text-[11.5px] font-medium tracking-[0.12em] uppercase text-ivory hover:border-gold-champagne hover:bg-gold-champagne hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep"
              >
                Enquire
              </Link>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-ivory hover:text-gold-champagne transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={isMobileOpen}
        onClose={() => {
          setIsMobileOpen(false);
          requestAnimationFrame(() => menuButtonRef.current?.focus());
        }}
        navItems={NAV_ITEMS}
        activeHref={activeHref}
        onSelect={setActiveHref}
      />
    </>
  );
}
