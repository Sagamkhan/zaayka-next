'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface MenuBookItem {
  id: string;
  name: string;
  description: string;
  price: number;
  dietary: 'veg' | 'non-veg';
}

export interface MenuBookPage {
  pageNumber: number; // 1 to 8
  type: 'cover' | 'menu' | 'back';
  title: string;
  subtitle?: string;
  items?: MenuBookItem[];
}

const BOOK_PAGES: MenuBookPage[] = [
  {
    pageNumber: 1,
    type: 'cover',
    title: 'ZAAYKA',
    subtitle: 'THE ROYAL INDIAN KITCHEN',
  },
  {
    pageNumber: 2,
    type: 'menu',
    title: 'Starters & Tandoor',
    subtitle: 'Charcoal-Kissed Kebabs & Appetizers',
    items: [
      {
        id: 'mb-paneer-tikka',
        name: 'Paneer Tikka',
        description: 'Char-grilled cottage cheese cubes marinated in hung curd and ajwain.',
        price: 269,
        dietary: 'veg',
      },
      {
        id: 'mb-murgh-malai-tikka',
        name: 'Murgh Malai Tikka',
        description: 'Melt-in-mouth chicken morsels in creamy cashew, cardamom, and cheese.',
        price: 329,
        dietary: 'non-veg',
      },
      {
        id: 'mb-hara-bhara-kebab',
        name: 'Hara Bhara Kebab',
        description: 'Crisp spinach, green pea, and roasted chana medallions with mint chutney.',
        price: 229,
        dietary: 'veg',
      },
      {
        id: 'mb-tandoori-mushroom',
        name: 'Tandoori Mushroom',
        description: 'Stuffed button mushrooms roasted over glowing coal with spices.',
        price: 249,
        dietary: 'veg',
      },
    ],
  },
  {
    pageNumber: 3,
    type: 'menu',
    title: 'Royal Vegetarian Mains',
    subtitle: 'Slow-Simmered Heritage Curries',
    items: [
      {
        id: 'mb-shahi-paneer',
        name: 'Shahi Paneer',
        description: 'Velvety saffron and cashew gravy simmering soft paneer triangles.',
        price: 319,
        dietary: 'veg',
      },
      {
        id: 'mb-dal-makhani',
        name: 'Dal Makhani',
        description: 'Overnight slow-simmered black urad lentils finished with white butter.',
        price: 279,
        dietary: 'veg',
      },
      {
        id: 'mb-kadhai-paneer',
        name: 'Kadhai Paneer',
        description: 'Crisp bell peppers and paneer tossed in freshly pounded coriander masala.',
        price: 299,
        dietary: 'veg',
      },
      {
        id: 'mb-malai-kofta',
        name: 'Malai Kofta',
        description: 'Golden khoya-paneer dumplings in a mildly sweet royal tomato-cashew sauce.',
        price: 309,
        dietary: 'veg',
      },
    ],
  },
  {
    pageNumber: 4,
    type: 'menu',
    title: 'Signature Non-Veg Mains',
    subtitle: 'Old Delhi & Mughlai Classics',
    items: [
      {
        id: 'mb-butter-chicken',
        name: 'Old Delhi Butter Chicken',
        description: 'Smoky tandoori tikka folded into silky fenugreek-scented makhani gravy.',
        price: 399,
        dietary: 'non-veg',
      },
      {
        id: 'mb-mutton-rogan-josh',
        name: 'Mutton Rogan Josh',
        description: 'Tender Kashmiri goat braised with caramelized shallots, fennel, and saffron.',
        price: 449,
        dietary: 'non-veg',
      },
      {
        id: 'mb-chicken-tikka-masala',
        name: 'Chicken Tikka Masala',
        description: 'Flame-charred chicken simmered in spiced onion-tomato bhuna gravy.',
        price: 369,
        dietary: 'non-veg',
      },
      {
        id: 'mb-kadhai-chicken',
        name: 'Kadhai Chicken',
        description: 'Rustic wok-seared chicken with roasted whole red chillies and ginger juliennes.',
        price: 359,
        dietary: 'non-veg',
      },
    ],
  },
  {
    pageNumber: 5,
    type: 'menu',
    title: 'Biryani & Rice',
    subtitle: 'Aged Basmati Sealed on Dum',
    items: [
      {
        id: 'mb-shahi-hyderabadi-biryani',
        name: 'Shahi Hyderabadi Biryani',
        description: 'Kacchi-style saffron basmati rice layered with marinated chicken & birista.',
        price: 349,
        dietary: 'non-veg',
      },
      {
        id: 'mb-subz-dum-biryani',
        name: 'Subz Dum Biryani',
        description: 'Garden vegetables, paneer, mint, and rose water sealed in earthen dum.',
        price: 289,
        dietary: 'veg',
      },
      {
        id: 'mb-jeera-rice',
        name: 'Jeera Rice',
        description: 'Fluffy long-grain basmati tempered with crackling cumin seeds in desi ghee.',
        price: 149,
        dietary: 'veg',
      },
      {
        id: 'mb-kashmiri-pulao',
        name: 'Kashmiri Pulao',
        description: 'Fragrant saffron rice adorned with toasted almonds, cashews, and raisins.',
        price: 199,
        dietary: 'veg',
      },
    ],
  },
  {
    pageNumber: 6,
    type: 'menu',
    title: 'Artisanal Breads',
    subtitle: 'Fresh from the Clay Tandoor',
    items: [
      {
        id: 'mb-garlic-butter-naan',
        name: 'Garlic Butter Naan',
        description: 'Pillow-soft leavened flatbread topped with roasted garlic and melted butter.',
        price: 59,
        dietary: 'veg',
      },
      {
        id: 'mb-tandoori-roti',
        name: 'Tandoori Roti',
        description: 'Crisp whole-wheat flatbread baked crisp on the blazing clay tandoor wall.',
        price: 35,
        dietary: 'veg',
      },
      {
        id: 'mb-laccha-paratha',
        name: 'Laccha Paratha',
        description: 'Multi-layered flaky whole-wheat paratha brushed with cultured desi ghee.',
        price: 65,
        dietary: 'veg',
      },
      {
        id: 'mb-cheese-chilli-naan',
        name: 'Cheese Chilli Naan',
        description: 'Gooey cheddar-stuffed naan kicked up with fresh green chillies and coriander.',
        price: 89,
        dietary: 'veg',
      },
    ],
  },
  {
    pageNumber: 7,
    type: 'menu',
    title: 'Desserts & Refreshments',
    subtitle: 'Sweet Finales & Traditional Coolers',
    items: [
      {
        id: 'mb-gulab-jamun',
        name: 'Hot Gulab Jamun',
        description: 'Golden khoya dumplings steeped in warm cardamom and rose syrup.',
        price: 119,
        dietary: 'veg',
      },
      {
        id: 'mb-rasmalai',
        name: 'Rasmalai',
        description: 'Spongy chhena patties chilled in saffron-pistachio thickened rabri milk.',
        price: 139,
        dietary: 'veg',
      },
      {
        id: 'mb-mango-lassi',
        name: 'Mango Lassi',
        description: 'Silky Alphonso mango pulp churned with fresh thick dahi and nutmeg.',
        price: 99,
        dietary: 'veg',
      },
      {
        id: 'mb-masala-chaas',
        name: 'Masala Chaas',
        description: 'Cooling whipped buttermilk spiced with roasted jeera, mint, and black salt.',
        price: 69,
        dietary: 'veg',
      },
    ],
  },
  {
    pageNumber: 8,
    type: 'back',
    title: 'ZAAYKA',
    subtitle: 'Thank You for Dining With Us',
  },
];

// Desktop open spreads: 0=Cover, 1=(P2|P3), 2=(P4|P5), 3=(P6|P7), 4=Back Cover
const DESKTOP_SPREADS: Array<[number] | [number, number]> = [
  [0],
  [1, 2],
  [3, 4],
  [5, 6],
  [7],
];

const QUICK_JUMP_PILLS = [
  { label: 'Cover', labelHi: 'मुख्य पृष्ठ', mobileIdx: 0, desktopSpread: 0 },
  { label: 'Starters & Kebabs', labelHi: 'स्टार्टर्स व कबाब', mobileIdx: 1, desktopSpread: 1 },
  { label: 'Royal Mains', labelHi: 'शाही मुख्य व्यंजन', mobileIdx: 2, desktopSpread: 1 },
  { label: 'Biryani & Breads', labelHi: 'बिरयानी व रोटियाँ', mobileIdx: 4, desktopSpread: 2 },
  { label: 'Desserts & Drinks', labelHi: 'मिठाइयाँ व पेय', mobileIdx: 6, desktopSpread: 3 },
];

export default function MenuBook() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [isMobile, setIsMobile] = useState(false);
  const [mobilePageIdx, setMobilePageIdx] = useState(0); // 0..7
  const [desktopSpreadIdx, setDesktopSpreadIdx] = useState(0); // 0..4
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const handleQuickAdd = (item: MenuBookItem) => {
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('zaayka:add-to-thali', { detail: { itemId: item.id } })
      );
    }
    const msg = isHi
      ? `${item.name} (₹${item.price}) आपकी थाली सूची में जोड़ा गया!`
      : `${item.name} (₹${item.price}) noted for your table!`;
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const goToMobilePage = (target: number) => {
    const clamped = Math.max(0, Math.min(BOOK_PAGES.length - 1, target));
    if (clamped === mobilePageIdx) return;
    setFlipDirection(clamped > mobilePageIdx ? 1 : -1);
    setMobilePageIdx(clamped);
  };

  const goToDesktopSpread = (target: number) => {
    const clamped = Math.max(0, Math.min(DESKTOP_SPREADS.length - 1, target));
    if (clamped === desktopSpreadIdx) return;
    setFlipDirection(clamped > desktopSpreadIdx ? 1 : -1);
    setDesktopSpreadIdx(clamped);
  };

  const handlePrev = () => {
    if (isMobile) goToMobilePage(mobilePageIdx - 1);
    else goToDesktopSpread(desktopSpreadIdx - 1);
  };

  const handleNext = () => {
    if (isMobile) goToMobilePage(mobilePageIdx + 1);
    else goToDesktopSpread(desktopSpreadIdx + 1);
  };

  const handleJump = (pill: (typeof QUICK_JUMP_PILLS)[number]) => {
    if (isMobile) goToMobilePage(pill.mobileIdx);
    else goToDesktopSpread(pill.desktopSpread);
  };

  const canPrev = isMobile ? mobilePageIdx > 0 : desktopSpreadIdx > 0;
  const canNext = isMobile
    ? mobilePageIdx < BOOK_PAGES.length - 1
    : desktopSpreadIdx < DESKTOP_SPREADS.length - 1;

  const activePageDisplay = isMobile
    ? `Page ${mobilePageIdx + 1} of ${BOOK_PAGES.length}`
    : (() => {
        const spread = DESKTOP_SPREADS[desktopSpreadIdx];
        if (spread.length === 1) {
          return `Page ${spread[0] + 1} of ${BOOK_PAGES.length}`;
        }
        return `Page ${spread[0] + 1}–${spread[1] + 1} of ${BOOK_PAGES.length}`;
      })();

  const renderSinglePageContent = (
    page: MenuBookPage,
    side: 'single' | 'left' | 'right' = 'single'
  ) => {
    if (page.type === 'cover') {
      return (
        <button
          type="button"
          onClick={handleNext}
          className="group relative flex h-full min-h-[500px] sm:min-h-[540px] w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-maroon p-8 text-center shadow-2xl cursor-pointer focus:outline-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 20%, rgba(217,119,6,0.22), transparent 55%), repeating-linear-gradient(45deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 2px, transparent 2px, transparent 8px)',
          }}
        >
          {/* Ornamental Gold Outer & Inner Borders */}
          <div className="pointer-events-none absolute inset-4 rounded-xl border-2 border-saffron/80" />
          <div className="pointer-events-none absolute inset-6 rounded-lg border border-saffron/40" />

          <div className="relative z-10 mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-saffron-light">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isHi ? 'शाही विरासत • ज़ायका' : 'Est. Royal Heritage'}</span>
            <Sparkles className="h-3.5 w-3.5" />
          </div>

          <div className="relative z-10 space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-saffron/70 bg-saffron/15 text-saffron-light shadow-inner">
              <UtensilsCrossed className="h-8 w-8" />
            </div>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-[0.22em] text-saffron-light">
              {page.title}
            </h3>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-cream/90">
              {isHi ? 'द रॉयल इंडियन किचन' : page.subtitle}
            </p>
          </div>

          <div className="relative z-10 mb-4 inline-flex items-center gap-2 rounded-full border border-saffron/50 bg-black/20 px-4 py-2 text-xs font-semibold text-saffron-soft transition-transform duration-200 group-hover:scale-105">
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              {isHi ? 'खोलने के लिए क्लिक या स्वाइप करें →' : 'Click or Drag Corner to Open →'}
            </span>
          </div>

          {/* Curled Corner Hint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 bg-gradient-to-tl from-saffron/50 via-saffron/20 to-transparent transition-all duration-300 group-hover:h-14 group-hover:w-14"
            style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
          />
        </button>
      );
    }

    if (page.type === 'back') {
      return (
        <div
          className="relative flex h-full min-h-[500px] sm:min-h-[540px] w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-maroon p-8 text-center text-cream shadow-2xl"
          style={{
            backgroundImage:
              'radial-gradient(circle at 70% 80%, rgba(217,119,6,0.22), transparent 55%)',
          }}
        >
          <div className="pointer-events-none absolute inset-4 rounded-xl border-2 border-saffron/75" />
          <div className="pointer-events-none absolute inset-6 rounded-lg border border-saffron/35" />

          <div className="relative z-10 mt-6 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-saffron-light">
              {isHi ? 'ज़ायका आतिथ्य' : 'Zaayka Hospitality'}
            </span>
            <h3 className="text-3xl font-extrabold tracking-widest text-saffron-light">
              {page.title}
            </h3>
            <p className="text-xs text-cream/80">
              {isHi ? 'हमारे साथ भोजन करने के लिए धन्यवाद' : page.subtitle}
            </p>
          </div>

          <div className="relative z-10 max-w-xs space-y-5">
            <p className="text-xs sm:text-sm leading-relaxed text-cream/90">
              {isHi
                ? 'हर मसाला रसोई में धीमी आंच पर भुना जाता है और हर दम हांडी ताज़ा तैयार होती है।'
                : 'Every spice is slow-roasted in-house, every dum pot sealed fresh to preserve timeless North Indian & Hyderabadi flavors.'}
            </p>

            <div className="rounded-2xl border border-saffron/35 bg-black/20 p-4 text-xs space-y-1.5">
              <div className="flex items-center justify-center gap-1.5 font-bold text-saffron-light">
                <Clock className="h-3.5 w-3.5" />
                <span>{isHi ? 'खुलने का समय' : 'Dining Hours'}</span>
              </div>
              <p className="text-cream/90">Mon – Sun • 12:00 PM – 11:30 PM</p>
              <p className="text-cream/70">zaayka.in • Private Family Tables</p>
            </div>
          </div>

          <a
            href="#book-a-table"
            className="relative z-10 mb-4 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-saffron px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-saffron-light"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>{isHi ? 'टेबल बुक करें' : 'Book a Table'}</span>
          </a>
        </div>
      );
    }

    // Inner Ivory Menu Page (#FFFDF9) with Spine Shadow
    const spineShadowClass =
      side === 'left'
        ? 'lg:rounded-l-2xl lg:rounded-r-none lg:shadow-[inset_-18px_0_24px_-16px_rgba(122,28,28,0.16)]'
        : side === 'right'
        ? 'lg:rounded-r-2xl lg:rounded-l-none lg:shadow-[inset_18px_0_24px_-16px_rgba(122,28,28,0.16)]'
        : 'rounded-2xl shadow-xl';

    return (
      <div
        className={`relative flex h-full min-h-[500px] sm:min-h-[540px] w-full flex-col justify-between border border-maroon/15 bg-[#FFFDF9] p-6 sm:p-8 ${spineShadowClass}`}
      >
        <div>
          {/* Page Header */}
          <div className="flex items-start justify-between gap-2 border-b-2 border-saffron/40 pb-3.5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-saffron">
                Course {page.pageNumber - 1}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-maroon">
                {page.title}
              </h3>
              {page.subtitle && (
                <p className="text-xs text-charcoal/65">{page.subtitle}</p>
              )}
            </div>
            <span className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-maroon/75 border border-maroon/15">
              p. {page.pageNumber}
            </span>
          </div>

          {/* Menu Items */}
          <ul className="mt-5 space-y-4">
            {(page.items || []).map((item) => {
              const isVeg = item.dietary === 'veg';
              const isAdded = Boolean(addedItemIds[item.id]);

              return (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 border-b border-dashed border-maroon/15 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                        className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border ${
                          isVeg ? 'border-emerald-600' : 'border-rose-700'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isVeg ? 'bg-emerald-600' : 'bg-rose-700'
                          }`}
                        />
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-charcoal">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-xs leading-relaxed text-charcoal/70">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 pt-0.5">
                    <span className="text-sm sm:text-base font-extrabold text-maroon tabular-nums">
                      ₹{item.price}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(item)}
                      aria-label={`Quick add ${item.name}`}
                      title={`Add ${item.name}`}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all cursor-pointer active:scale-90 ${
                        isAdded
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-maroon/25 bg-cream text-maroon hover:border-maroon hover:bg-maroon hover:text-cream'
                      }`}
                    >
                      {isAdded ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Page Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-maroon/10 pt-3 text-[11px] font-medium text-charcoal/55">
          <span>ZAAYKA • Taste of Tradition</span>
          <span>Page {page.pageNumber} of {BOOK_PAGES.length}</span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="menu-book"
      aria-label="Explore Our Royal Menu Book"
      className="relative w-full bg-cream py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-2.5 mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-saffron-soft/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-maroon">
            <BookOpen className="h-3.5 w-3.5 text-saffron" />
            <span>{isHi ? 'इंटरएक्टिव मेनू बुक' : 'Interactive Menu Book'}</span>
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-maroon sm:text-4xl">
            {isHi ? 'हमारी शाही मेनू बुक देखें' : 'Explore Our Royal Menu Book'}
          </h2>
          <p className="text-sm text-charcoal/80 sm:text-base">
            {isHi
              ? 'पन्ने पलटें या सीधे अपने पसंदीदा कोर्स पर जाएँ'
              : 'Flip the pages or jump directly to your favorite course'}
          </p>
        </div>

        {/* Quick-Jump Category Pills */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {QUICK_JUMP_PILLS.map((pill) => {
            const isActive = isMobile
              ? mobilePageIdx === pill.mobileIdx
              : desktopSpreadIdx === pill.desktopSpread &&
                (pill.desktopSpread !== 1 ||
                  pill.label === 'Starters & Kebabs' ||
                  pill.label === 'Royal Mains');

            return (
              <button
                key={pill.label}
                type="button"
                onClick={() => handleJump(pill)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'border-maroon bg-maroon text-cream shadow-sm'
                    : 'border-maroon/20 bg-white text-charcoal hover:border-saffron hover:text-maroon'
                }`}
              >
                {isHi ? pill.labelHi : pill.label}
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Book Viewport */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mx-auto flex justify-center"
          style={{ perspective: '1800px' }}
        >
          {isMobile ? (
            /* Mobile Single-Page Portrait Book (Tap or Swipe) */
            <div className="w-full max-w-[440px]">
              <AnimatePresence mode="wait" custom={flipDirection}>
                <motion.div
                  key={`mobile-page-${mobilePageIdx}`}
                  custom={flipDirection}
                  initial={{
                    opacity: 0,
                    rotateY: flipDirection > 0 ? 36 : -36,
                    scale: 0.97,
                  }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    rotateY: flipDirection > 0 ? -36 : 36,
                    scale: 0.97,
                  }}
                  transition={{ duration: 0.34, ease: 'easeOut' }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -45 && canNext) handleNext();
                    else if (info.offset.x > 45 && canPrev) handlePrev();
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {renderSinglePageContent(BOOK_PAGES[mobilePageIdx], 'single')}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            /* Desktop 2-Page Spread (width ~450px per page = 900px open spread) */
            <div className="flex w-full justify-center">
              <AnimatePresence mode="wait" custom={flipDirection}>
                {(() => {
                  const spread = DESKTOP_SPREADS[desktopSpreadIdx];
                  if (spread.length === 1) {
                    return (
                      <motion.div
                        key={`desktop-cover-${desktopSpreadIdx}`}
                        initial={{
                          opacity: 0,
                          rotateY: flipDirection > 0 ? 28 : -28,
                          scale: 0.97,
                        }}
                        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                        exit={{
                          opacity: 0,
                          rotateY: flipDirection > 0 ? -28 : 28,
                          scale: 0.97,
                        }}
                        transition={{ duration: 0.36, ease: 'easeOut' }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="w-full max-w-[450px]"
                      >
                        {renderSinglePageContent(BOOK_PAGES[spread[0]], 'single')}
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={`desktop-spread-${desktopSpreadIdx}`}
                      initial={{
                        opacity: 0,
                        rotateY: flipDirection > 0 ? 18 : -18,
                      }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{
                        opacity: 0,
                        rotateY: flipDirection > 0 ? -18 : 18,
                      }}
                      transition={{ duration: 0.36, ease: 'easeOut' }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative grid w-full max-w-[900px] grid-cols-2 rounded-2xl shadow-2xl"
                    >
                      {/* Center Spine Highlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-3 -translate-x-1/2 bg-gradient-to-r from-maroon/15 via-charcoal/20 to-maroon/15"
                      />
                      <div>
                        {renderSinglePageContent(BOOK_PAGES[spread[0]], 'left')}
                      </div>
                      <div className="relative">
                        {renderSinglePageContent(BOOK_PAGES[spread[1]], 'right')}
                        {/* Subtle Next-Page Clickable Corner Curl */}
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Flip to next spread"
                          title="Click corner to turn page"
                          className="absolute bottom-0 right-0 z-20 h-9 w-9 bg-gradient-to-tl from-saffron/45 via-amber-100 to-transparent transition-all duration-200 hover:h-12 hover:w-12 cursor-pointer"
                          style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
                        />
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Bottom Controls: Previous Page / Page Counter / Next Page */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canPrev}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-maroon/25 bg-white px-5 py-2 text-xs sm:text-sm font-bold text-maroon shadow-sm transition-colors hover:bg-maroon hover:text-cream disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{isHi ? 'पिछला पृष्ठ' : 'Previous Page'}</span>
          </button>

          <span className="rounded-full border border-saffron/30 bg-white px-4 py-2 text-xs sm:text-sm font-extrabold text-charcoal tabular-nums shadow-sm">
            {activePageDisplay}
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canNext}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-maroon/25 bg-maroon px-5 py-2 text-xs sm:text-sm font-bold text-cream shadow-sm transition-colors hover:bg-maroon-dark disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{isHi ? 'अगला पृष्ठ' : 'Next Page'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Quick-Add Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full border border-saffron/40 bg-charcoal px-4 py-2.5 text-xs font-semibold text-cream shadow-xl"
          >
            <Check className="h-4 w-4 text-saffron-light" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
