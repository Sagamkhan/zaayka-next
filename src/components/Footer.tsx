'use client';

import Link from 'next/link';
import { Clock, Mail, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';

  return (
    <footer
      id="about-us"
      className="w-full border-t border-saffron/20 bg-[#1F1212] text-cream"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="#hero" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-saffron/40 bg-saffron/15 text-saffron-light">
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-widest text-white">
                  ZAAYKA
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-saffron-light">
                  {isHi ? 'परंपरा का स्वाद' : 'Taste of Tradition'}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-cream/75">
              {isHi
                ? 'ज़ायका शाही भारतीय रसोई की मेहमाननवाज़ी को धीमी आंच की करी, कस्टम शाही थाली और प्रामाणिक पारंपरिक व्यंजनों के साथ जोड़ता है।'
                : 'Zaayka brings royal Indian kitchen hospitality together with slow-simmered curries, customizable royal thalis, and heritage recipes crafted for both our dining tables and your home kitchen.'}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-saffron-light">
              {isHi ? 'त्वरित लिंक' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-cream/80">
              <li>
                <Link href="#hero" className="hover:text-saffron-light transition-colors">
                  {isHi ? 'होम' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href="#menu-book" className="hover:text-saffron-light transition-colors">
                  {isHi ? 'मेनू बुक' : 'Menu Book'}
                </Link>
              </li>
              <li>
                <Link href="#thali-builder" className="hover:text-saffron-light transition-colors">
                  {isHi ? 'थाली बनाएँ' : 'Build Thali'}
                </Link>
              </li>
              <li>
                <Link href="#recipes" className="hover:text-saffron-light transition-colors">
                  {isHi ? 'रेसिपीज़' : 'Recipes'}
                </Link>
              </li>
              <li>
                <Link href="#calculator" className="hover:text-saffron-light transition-colors">
                  {isHi ? 'लागत कैलकुलेटर' : 'Cost Calculator'}
                </Link>
              </li>
              <li>
                <a
                  href="https://www.zaayka.in/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-saffron-light transition-colors"
                >
                  {isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}
                </a>
              </li>
              <li>
                <Link href="#book-a-table" className="hover:text-saffron-light transition-colors">
                  {isHi ? 'संपर्क / बुकिंग' : 'Contact'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours & Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-saffron-light">
              {isHi ? 'खुलने का समय और संपर्क' : 'Opening Hours & Contact'}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" />
                <span>Mon – Sun: 12:00 PM – 11:30 PM</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" />
                <span>help@zaayka.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" />
                <span>Connaught Courtyard, New Delhi • zaayka.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-cream/10 pt-6 text-center text-xs text-cream/60 sm:flex-row">
          <p>© 2026 zaayka.in — All Rights Reserved</p>
          <p>{isHi ? 'केसर और परंपरा के साथ निर्मित' : 'Crafted with saffron & tradition'}</p>
        </div>
      </div>
    </footer>
  );
}
