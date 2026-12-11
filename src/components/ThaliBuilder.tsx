'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookmarkCheck,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  UtensilsCrossed,
} from 'lucide-react';
import FoodImage from '@/components/FoodImage';
import { useLanguage } from '@/context/LanguageContext';

export type ThaliCategory = 'All' | 'Mains' | 'Breads & Rice' | 'Sides & Desserts';

const CATEGORY_LABELS_HI: Record<ThaliCategory, string> = {
  All: 'सभी',
  Mains: 'मुख्य व्यंजन',
  'Breads & Rice': 'रोटी व चावल',
  'Sides & Desserts': 'रायता व मिठाई',
};

export interface ThaliDish {
  id: string;
  name: string;
  nameHi: string;
  price: number;
  category: Exclude<ThaliCategory, 'All'>;
  dietary: 'veg' | 'non-veg';
  portionInfo: string;
  image: string;
}

const THALI_MENU: ThaliDish[] = [
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    nameHi: 'बटर चिकन',
    price: 399,
    category: 'Mains',
    dietary: 'non-veg',
    portionInfo: '~480 kcal • 300g',
    image: '/images/thali/butter-chicken.webp',
  },
  {
    id: 'shahi-paneer',
    name: 'Shahi Paneer',
    nameHi: 'शाही पनीर',
    price: 319,
    category: 'Mains',
    dietary: 'veg',
    portionInfo: '~390 kcal • 280g',
    image: '/images/thali/shahi-paneer.webp',
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    nameHi: 'दाल मखनी',
    price: 279,
    category: 'Mains',
    dietary: 'veg',
    portionInfo: '~340 kcal • 280g',
    image: '/images/thali/dal-makhani.webp',
  },
  {
    id: 'hyderabadi-biryani',
    name: 'Hyderabadi Veg/Chicken Biryani',
    nameHi: 'हैदराबादी वेज/चिकन बिरयानी',
    price: 349,
    category: 'Breads & Rice',
    dietary: 'non-veg',
    portionInfo: '~560 kcal • 400g',
    image: '/images/thali/biryani.webp',
  },
  {
    id: 'garlic-butter-naan',
    name: 'Garlic Butter Naan - 2 pcs',
    nameHi: 'गार्लिक बटर नान - 2 पीस',
    price: 99,
    category: 'Breads & Rice',
    dietary: 'veg',
    portionInfo: '~290 kcal • 2 pcs',
    image: '/images/thali/garlic-naan.webp',
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti - 2 pcs',
    nameHi: 'तंदूरी रोटी - 2 पीस',
    price: 69,
    category: 'Breads & Rice',
    dietary: 'veg',
    portionInfo: '~210 kcal • 2 pcs',
    image: '/images/thali/tandoori-roti.webp',
  },
  {
    id: 'boondi-raita-chutney',
    name: 'Boondi Raita & Mint Chutney',
    nameHi: 'बूंदी रायता व पुदीना चटनी',
    price: 79,
    category: 'Sides & Desserts',
    dietary: 'veg',
    portionInfo: '~120 kcal • 150g',
    image: '/images/thali/raita-chutney.webp',
  },
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun - 2 pcs',
    nameHi: 'गुलाब जामुन - 2 पीस',
    price: 119,
    category: 'Sides & Desserts',
    dietary: 'veg',
    portionInfo: '~280 kcal • 2 pcs',
    image: '/images/thali/gulab-jamun.webp',
  },
];

const CATEGORIES: ThaliCategory[] = [
  'All',
  'Mains',
  'Breads & Rice',
  'Sides & Desserts',
];

const MAX_QTY = 5;

const HERO_OR_MENU_TO_THALI: Record<string, string> = {
  'shahi-hyderabadi-biryani': 'hyderabadi-biryani',
  'old-delhi-butter-chicken': 'butter-chicken',
  'paneer-tikka-masala': 'shahi-paneer',
  'dal-makhani-special': 'dal-makhani',
  'naan-kebab-platter': 'garlic-butter-naan',
  'mb-shahi-hyderabadi-biryani': 'hyderabadi-biryani',
  'mb-butter-chicken': 'butter-chicken',
  'mb-shahi-paneer': 'shahi-paneer',
  'mb-dal-makhani': 'dal-makhani',
  'mb-garlic-butter-naan': 'garlic-butter-naan',
  'mb-tandoori-roti': 'tandoori-roti',
  'mb-gulab-jamun': 'gulab-jamun',
};

export default function ThaliBuilder() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [activeCategory, setActiveCategory] = useState<ThaliCategory>('All');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const onExternalAdd = (event: Event) => {
      const detail = (event as CustomEvent<{ heroDishId?: string; itemId?: string }>).detail;
      const sourceId = detail?.heroDishId || detail?.itemId;
      if (!sourceId) return;
      const targetId = HERO_OR_MENU_TO_THALI[sourceId] || sourceId;
      const exists = THALI_MENU.some((d) => d.id === targetId);
      if (!exists) return;
      setQuantities((prev) => ({
        ...prev,
        [targetId]: Math.min(MAX_QTY, (prev[targetId] || 0) + 1),
      }));
    };

    window.addEventListener('zaayka:add-to-thali', onExternalAdd);
    return () => window.removeEventListener('zaayka:add-to-thali', onExternalAdd);
  }, []);

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'All') return THALI_MENU;
    return THALI_MENU.filter((dish) => dish.category === activeCategory);
  }, [activeCategory]);

  const selectedEntries = useMemo(() => {
    return THALI_MENU.filter((dish) => (quantities[dish.id] || 0) > 0).map(
      (dish) => ({
        dish,
        qty: quantities[dish.id],
        lineTotal: dish.price * quantities[dish.id],
      })
    );
  }, [quantities]);

  const { subtotal, gst, grandTotal, totalBowlCount } = useMemo(() => {
    const sub = selectedEntries.reduce((sum, item) => sum + item.lineTotal, 0);
    const tax = Math.round(sub * 0.05);
    const total = sub + tax;
    const bowls = selectedEntries.reduce((sum, item) => sum + item.qty, 0);
    return {
      subtotal: sub,
      gst: tax,
      grandTotal: total,
      totalBowlCount: bowls,
    };
  }, [selectedEntries]);

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(0, Math.min(MAX_QTY, current + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const clearThali = () => {
    setQuantities({});
  };

  const handleSaveCombo = () => {
    if (selectedEntries.length === 0) return;
    try {
      localStorage.setItem(
        'zaayka_saved_thali',
        JSON.stringify({
          savedAt: new Date().toISOString(),
          items: selectedEntries.map((e) => ({
            id: e.dish.id,
            name: e.dish.name,
            qty: e.qty,
            price: e.dish.price,
          })),
          grandTotal,
        })
      );
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const whatsappUrl = useMemo(() => {
    if (selectedEntries.length === 0) return '#thali-builder';
    const lines = [
      'Namaste ZAAYKA! I would like to order my custom Royal Thali:',
      '',
      ...selectedEntries.map(
        ({ dish, qty, lineTotal }) => `• ${dish.name} x ${qty} = ₹${lineTotal}`
      ),
      '',
      `Subtotal: ₹${subtotal}`,
      `GST (5%): ₹${gst}`,
      `Grand Total: ₹${grandTotal}`,
    ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [selectedEntries, subtotal, gst, grandTotal]);

  return (
    <section
      id="thali-builder"
      aria-label="Build Your Royal Thali"
      className="relative w-full border-y border-maroon/10 bg-[#F8F5EE] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-2.5 mb-10 sm:mb-12">
          <span className="inline-flex items-center rounded-full border border-saffron/30 bg-saffron-soft/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-maroon">
            {isHi ? 'इंटरैक्टिव थाली कस्टमाइज़र' : 'Interactive Thali Customizer'}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-maroon sm:text-4xl">
            {isHi ? 'अपनी शाही थाली सजाएँ' : 'Set Your Royal Table'}
          </h2>
          <p className="text-sm text-charcoal/80 sm:text-base">
            {isHi
              ? 'अपने पसंदीदा व्यंजन चुनें और अपनी कस्टम ज़ायका थाली लाइव तैयार होते देखें।'
              : 'Pick your favorite dishes and watch your custom Zaayka Thali come to life'}
          </p>
        </div>

        {/* 3-Column Interactive Workspace */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
        >
          {/* ==============================================================
              LEFT COLUMN (4 cols): Menu Selector List + Category Tabs
              ============================================================== */}
          <div className="lg:col-span-4 rounded-3xl border border-maroon/10 bg-white p-4 sm:p-5 shadow-sm">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Thali menu categories"
              className="mb-4 flex flex-wrap gap-1.5 border-b border-maroon/10 pb-3.5"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[44px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-maroon text-cream shadow-sm'
                        : 'bg-[#F8F5EE] text-charcoal/80 hover:bg-saffron-soft hover:text-maroon'
                    }`}
                  >
                    {isHi ? CATEGORY_LABELS_HI[cat] : cat}
                  </button>
                );
              })}
            </div>

            {/* Menu Item Rows */}
            <div className="space-y-3 max-h-[470px] overflow-y-auto pr-1">
              {filteredMenu.map((dish) => {
                const qty = quantities[dish.id] || 0;
                const isVeg = dish.dietary === 'veg';
                const displayName = isHi ? dish.nameHi : dish.name;

                return (
                  <div
                    key={dish.id}
                    className={`flex items-center justify-between gap-2.5 rounded-2xl border p-2.5 transition-colors ${
                      qty > 0
                        ? 'border-saffron/60 bg-saffron-soft/25'
                        : 'border-maroon/10 bg-cream/60 hover:border-maroon/25'
                    }`}
                  >
                    {/* Thumbnail + Details */}
                    <div className="flex min-w-0 items-center gap-3">
                      <FoodImage
                        src={dish.image}
                        alt={displayName}
                        width={64}
                        height={64}
                        priority={false}
                        roundedClassName="rounded-xl"
                        className="h-14 w-14 shrink-0 object-cover border border-maroon/10"
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-1.5">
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
                          <h3 className="truncate text-xs font-bold text-charcoal sm:text-sm">
                            {displayName}
                          </h3>
                        </div>

                        <p className="text-[11px] text-charcoal/65">
                          {dish.portionInfo}
                        </p>

                        <p className="text-xs font-extrabold text-maroon tabular-nums">
                          ₹{dish.price}
                        </p>
                      </div>
                    </div>

                    {/* - / Qty / + Stepper Controls (Max 5, >=44px touch targets) */}
                    <div className="flex shrink-0 items-center gap-1 rounded-full border border-maroon/15 bg-white p-1 shadow-sm">
                      <button
                        type="button"
                        onClick={() => updateQuantity(dish.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove ${displayName}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full text-maroon transition-colors hover:bg-maroon/10 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="w-5 text-center text-xs font-bold text-charcoal tabular-nums">
                        {qty}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(dish.id, 1)}
                        disabled={qty >= MAX_QTY}
                        aria-label={`Add ${displayName}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon text-cream transition-colors hover:bg-maroon-dark disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ==============================================================
              CENTER COLUMN (4 cols): Visual Interactive Brass/Steel Thali
              ============================================================== */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-5 py-2">
            {/* Circular Top-Down Brass-Rimmed Steel Plate */}
            <div
              className="relative aspect-square w-full max-w-[330px] sm:max-w-[370px] rounded-full p-3 shadow-[0_22px_50px_-12px_rgba(122,28,28,0.28),0_10px_24px_-10px_rgba(0,0,0,0.2)]"
              style={{
                background:
                  'linear-gradient(145deg, #E5B869 0%, #B46914 48%, #7C4408 100%)',
              }}
            >
              {/* Inner Brushed Steel Plate Surface */}
              <div
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-amber-100/70 shadow-inner"
                style={{
                  background:
                    'radial-gradient(circle at 42% 38%, #FFFFFF 0%, #F1EFEA 55%, #DFDDD6 100%)',
                }}
              >
                {/* Inner decorative plate ring */}
                <div className="pointer-events-none absolute inset-4 rounded-full border border-charcoal/10" />

                {selectedEntries.length === 0 ? (
                  <div className="px-8 text-center space-y-2">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-saffron-soft text-maroon">
                      <UtensilsCrossed className="h-6 w-6 text-saffron" />
                    </div>
                    <p className="text-xs font-semibold leading-relaxed text-charcoal/70 sm:text-sm">
                      {isHi ? (
                        <>
                          अपनी थाली भरने के लिए किसी भी व्यंजन पर{' '}
                          <span className="font-extrabold text-maroon">+</span> दबाएँ
                        </>
                      ) : (
                        <>
                          Tap <span className="font-extrabold text-maroon">+</span> on
                          any dish to start filling your thali
                        </>
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="relative h-full w-full">
                    {/* Center Brand Emblem when multiple bowls arranged around */}
                    {selectedEntries.length > 1 && (
                      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                        <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-maroon/40">
                          ZAAYKA
                        </span>
                        <span className="block text-[9px] font-semibold text-saffron/70">
                          {totalBowlCount}{' '}
                          {isHi ? 'व्यंजन' : totalBowlCount === 1 ? 'Item' : 'Items'}
                        </span>
                      </div>
                    )}

                    <AnimatePresence>
                      {selectedEntries.map(({ dish, qty }, idx) => {
                        const total = selectedEntries.length;
                        let leftPct = 50;
                        let topPct = 50;

                        if (total > 1) {
                          const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
                          const radius = total <= 3 ? 25 : 30.5;
                          leftPct = 50 + radius * Math.cos(angle);
                          topPct = 50 + radius * Math.sin(angle);
                        }

                        const bowlSize =
                          total === 1
                            ? 'h-32 w-32 sm:h-36 sm:w-36'
                            : total <= 4
                            ? 'h-24 w-24 sm:h-28 sm:w-28'
                            : 'h-20 w-20 sm:h-24 sm:w-24';

                        const displayName = isHi ? dish.nameHi : dish.name;

                        return (
                          <motion.div
                            key={dish.id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 260,
                              damping: 20,
                            }}
                            style={{
                              left: `${leftPct}%`,
                              top: `${topPct}%`,
                            }}
                            className="absolute -translate-x-1/2 -translate-y-1/2"
                          >
                            {/* Steel & Brass Katori Bowl */}
                            <div
                              title={`${displayName} x${qty}`}
                              className={`relative ${bowlSize} rounded-full bg-gradient-to-br from-amber-200 via-neutral-200 to-neutral-400 p-1 shadow-lg ring-2 ring-white`}
                            >
                              <FoodImage
                                src={dish.image}
                                alt={displayName}
                                width={120}
                                height={120}
                                priority={false}
                                className="h-full w-full object-cover"
                              />

                              {/* Quantity Badge (> 1) */}
                              {qty > 1 && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="absolute -right-1 -top-1 flex h-6 min-w-[24px] items-center justify-center rounded-full border-2 border-white bg-maroon px-1 text-[10px] font-extrabold text-cream shadow-md"
                                >
                                  x{qty}
                                </motion.span>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>

            {/* Reset Thali Button */}
            <button
              type="button"
              onClick={clearThali}
              disabled={selectedEntries.length === 0}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-maroon/20 bg-white px-5 py-2.5 text-xs font-bold text-maroon shadow-sm transition-colors hover:bg-maroon hover:text-cream disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'थाली खाली करें' : 'Clear Thali'}</span>
            </button>
          </div>

          {/* ==============================================================
              RIGHT COLUMN (4 cols): Live Order Summary / Receipt Card
              ============================================================== */}
          <div className="lg:col-span-4 rounded-3xl border border-maroon/15 bg-white p-5 sm:p-6 shadow-sm">
            {/* Bill Header */}
            <div className="flex items-center justify-between border-b border-dashed border-maroon/20 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-charcoal">
                  {isHi ? 'आपकी टेबल का बिल' : 'Your Table Bill'}
                </h3>
                <p className="text-xs text-charcoal/60">
                  {isHi
                    ? 'ज़ायका शाही रसोई • ताज़ा तैयार'
                    : 'ZAAYKA Royal Kitchen • Freshly Prepared'}
                </p>
              </div>
              <span className="rounded-full bg-saffron-soft px-2.5 py-1 text-xs font-bold text-maroon tabular-nums">
                {totalBowlCount}{' '}
                {isHi
                  ? 'व्यंजन'
                  : totalBowlCount === 1
                  ? 'dish'
                  : 'dishes'}
              </span>
            </div>

            {/* Itemized Breakdown */}
            <div className="py-4 space-y-2.5 min-h-[140px]">
              {selectedEntries.length === 0 ? (
                <p className="py-8 text-center text-xs font-medium text-charcoal/55">
                  {isHi
                    ? 'अभी कोई व्यंजन नहीं जोड़ा गया है। बिल देखने के लिए बाईं ओर से व्यंजन चुनें।'
                    : 'No dishes added yet. Build your thali on the left to see an itemized bill.'}
                </p>
              ) : (
                selectedEntries.map(({ dish, qty, lineTotal }) => (
                  <div
                    key={dish.id}
                    className="flex items-start justify-between gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-charcoal">
                      {isHi ? dish.nameHi : dish.name}{' '}
                      <span className="font-bold text-saffron">x {qty}</span>
                    </span>
                    <span className="shrink-0 font-bold text-charcoal tabular-nums">
                      ₹{lineTotal}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Totals Calculation */}
            <div className="space-y-2 border-t border-dashed border-maroon/20 pt-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-charcoal/75">
                <span>{isHi ? 'उप-योग' : 'Subtotal'}</span>
                <span className="font-semibold tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-charcoal/75">
                <span>{isHi ? 'जीएसटी (5%)' : 'GST (5%)'}</span>
                <span className="font-semibold tabular-nums">₹{gst}</span>
              </div>
              <div className="flex items-center justify-between border-t border-maroon/10 pt-2.5 text-base sm:text-lg font-extrabold text-maroon">
                <span>{isHi ? 'कुल राशि' : 'Grand Total'}</span>
                <span className="tabular-nums">₹{grandTotal}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2.5">
              <a
                href={whatsappUrl}
                target={selectedEntries.length > 0 ? '_blank' : undefined}
                rel={selectedEntries.length > 0 ? 'noopener noreferrer' : undefined}
                aria-disabled={selectedEntries.length === 0}
                onClick={(e) => {
                  if (selectedEntries.length === 0) e.preventDefault();
                }}
                className={`flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors ${
                  selectedEntries.length > 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 cursor-pointer'
                    : 'bg-emerald-600/45 cursor-not-allowed'
                }`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? 'व्हाट्सएप से ऑर्डर करें' : 'Order via WhatsApp'}</span>
              </a>

              <button
                type="button"
                disabled={selectedEntries.length === 0}
                onClick={handleSaveCombo}
                className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-saffron bg-transparent px-5 py-2.5 text-sm font-bold text-saffron transition-colors hover:bg-saffron hover:text-white disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
              >
                <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? 'कॉम्बो सेव करें' : 'Save Combo'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sleek Toast Notification */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-saffron/40 bg-charcoal px-4 py-3 text-xs sm:text-sm font-semibold text-cream shadow-xl"
          >
            <CheckCircle2 className="h-5 w-5 text-saffron-light shrink-0" />
            <span>
              {isHi ? 'आपकी कस्टम थाली सेव हो गई है!' : 'Your Custom Thali has been saved!'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
