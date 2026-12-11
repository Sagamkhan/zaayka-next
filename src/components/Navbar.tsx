'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Globe, Menu, UtensilsCrossed, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface NavLinkItem {
  label: string;
  labelHi: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', labelHi: 'होम', href: '#hero' },
  { label: 'Menu Book', labelHi: 'मेनू बुक', href: '#menu-book' },
  { label: 'Build Your Thali', labelHi: 'थाली बनाएँ', href: '#thali-builder' },
  { label: 'Recipes', labelHi: 'रेसिपीज़', href: '#recipes' },
  { label: 'Cost Calculator', labelHi: 'लागत कैलकुलेटर', href: '#calculator' },
  { label: 'About Us', labelHi: 'हमारे बारे में', href: '#about-us' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setScrolled(window.scrollY > 12);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-md border-maroon/15 shadow-sm'
            : 'bg-cream/80 backdrop-blur-md border-maroon/10'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        >
          {/* Left: Brand Logo + Saffron Icon + Tagline */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron/15 border border-saffron/30 text-saffron transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <UtensilsCrossed className="h-5 w-5 stroke-[2.2]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-xl sm:text-2xl font-extrabold tracking-wider text-maroon">
                ZAAYKA
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-[0.18em] uppercase text-saffron">
                Taste of Tradition
              </span>
            </span>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative py-1.5 text-sm font-semibold text-charcoal/90 hover:text-maroon transition-colors"
                >
                  <span>{lang === 'hi' ? item.labelHi : item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-saffron transition-transform duration-200 group-hover:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Language Pill + Book a Table CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Language Toggle Pill ("EN | हिंदी") */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-pressed={lang === 'hi'}
              aria-label="Toggle language between English and Hindi"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-maroon/20 bg-white/80 px-3 py-1.5 text-xs font-semibold text-charcoal shadow-sm hover:border-saffron hover:text-maroon transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span className={lang === 'en' ? 'text-maroon font-bold' : 'text-charcoal/60'}>
                EN
              </span>
              <span className="text-charcoal/30">|</span>
              <span className={lang === 'hi' ? 'text-maroon font-bold' : 'text-charcoal/60'}>
                हिंदी
              </span>
            </button>

            {/* Primary CTA: Book a Table */}
            <motion.a
              href="#book-a-table"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs sm:text-sm font-semibold text-cream shadow-sm hover:bg-maroon-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-cream cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4 text-saffron-soft" aria-hidden="true" />
              <span>{lang === 'hi' ? 'टेबल बुक करें' : 'Book a Table'}</span>
            </motion.a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="zaayka-mobile-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-maroon/15 bg-white/85 text-maroon hover:bg-saffron/10 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Out Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="zaayka-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-charcoal/45 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed right-0 top-0 bottom-0 flex w-4/5 max-w-xs flex-col justify-between bg-cream p-6 shadow-2xl border-l border-maroon/10"
            >
              <div className="space-y-6">
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-maroon/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-saffron/15 text-saffron">
                      <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col leading-none">
                      <span className="text-lg font-extrabold tracking-wider text-maroon">
                        ZAAYKA
                      </span>
                      <span className="text-[9px] font-medium tracking-[0.16em] uppercase text-saffron">
                        Taste of Tradition
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/15 text-charcoal hover:bg-maroon/5 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <ul className="space-y-1.5">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-charcoal hover:bg-saffron/10 hover:text-maroon transition-colors"
                      >
                        <span>{lang === 'hi' ? item.labelHi : item.label}</span>
                        <span className="text-saffron text-xs" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Language Toggle Inside Drawer */}
                <div className="pt-2 border-t border-maroon/10">
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    aria-pressed={lang === 'hi'}
                    className="flex w-full min-h-[44px] items-center justify-between rounded-xl border border-maroon/15 bg-white px-4 py-2.5 text-xs font-semibold text-charcoal hover:border-saffron cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-saffron" aria-hidden="true" />
                      <span>Language</span>
                    </span>
                    <span>
                      <span className={lang === 'en' ? 'text-maroon font-bold' : 'text-charcoal/50'}>
                        EN
                      </span>
                      <span className="mx-1.5 text-charcoal/30">|</span>
                      <span className={lang === 'hi' ? 'text-maroon font-bold' : 'text-charcoal/50'}>
                        हिंदी
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="space-y-3 pt-4 border-t border-maroon/10">
                <motion.a
                  href="#book-a-table"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-cream shadow-md hover:bg-maroon-dark"
                >
                  <CalendarCheck className="h-4 w-4 text-saffron-soft" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'टेबल बुक करें' : 'Book a Table'}</span>
                </motion.a>
                <p className="text-center text-[11px] text-charcoal/60">
                  ZAAYKA • zaayka.in
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
