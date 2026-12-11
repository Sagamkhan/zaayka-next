'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Plus,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import FoodImage from '@/components/FoodImage';
import { useLanguage } from '@/context/LanguageContext';

export interface HeroDish {
  id: string;
  category: string;
  categoryHi: string;
  title: string;
  titleHi: string;
  price: number;
  prepTime: string;
  prepTimeHi: string;
  spice: 'Mild' | 'Medium' | 'Spicy';
  spiceHi: string;
  description: string;
  descriptionHi: string;
  image: string;
}

const SIGNATURE_DISHES: HeroDish[] = [
  {
    id: 'shahi-hyderabadi-biryani',
    category: 'Royal Dum Specialty',
    categoryHi: 'शाही दम विशेष',
    title: 'Shahi Hyderabadi Biryani',
    titleHi: 'शाही हैदराबादी बिरयानी',
    price: 349,
    prepTime: '25 mins',
    prepTimeHi: '25 मिनट',
    spice: 'Medium',
    spiceHi: 'मध्यम',
    description:
      'Aromatic basmati rice slow-cooked with saffron and tender spices.',
    descriptionHi:
      'केसर और सुगंधित खड़े मसालों के साथ धीमी आंच पर पकी खुशबूदार बासमती बिरयानी।',
    image: '/images/hero/shahi-hyderabadi-biryani.webp',
  },
  {
    id: 'old-delhi-butter-chicken',
    category: 'Old Delhi Heritage',
    categoryHi: 'पुरानी दिल्ली विरासत',
    title: 'Old Delhi Butter Chicken',
    titleHi: 'पुरानी दिल्ली बटर चिकन',
    price: 399,
    prepTime: '20 mins',
    prepTimeHi: '20 मिनट',
    spice: 'Mild',
    spiceHi: 'हल्का',
    description:
      'Rich, velvety tomato-butter gravy with smoky tandoori chicken tikka.',
    descriptionHi:
      'स्मोक किए तंदूरी चिकन टिक्का के साथ मखमली टमाटर-मक्खन की शाही ग्रेवी।',
    image: '/images/hero/old-delhi-butter-chicken.webp',
  },
  {
    id: 'paneer-tikka-masala',
    category: 'Tandoor Classic',
    categoryHi: 'तंदूर क्लासिक',
    title: 'Paneer Tikka Masala',
    titleHi: 'पनीर टिक्का मसाला',
    price: 319,
    prepTime: '18 mins',
    prepTimeHi: '18 मिनट',
    spice: 'Medium',
    spiceHi: 'मध्यम',
    description:
      'Char-grilled cottage cheese cubes simmered in a spiced onion-tomato masala.',
    descriptionHi:
      'कोयले पर सिके पनीर के टुकड़े मसालेदार प्याज़-टमाटर ग्रेवी में पके हुए।',
    image: '/images/hero/paneer-tikka-masala.webp',
  },
  {
    id: 'dal-makhani-special',
    category: 'Chef’s Slow-Simmer',
    categoryHi: 'शेफ़ की धीमी आंच विशेष',
    title: 'Dal Makhani Zaayka Special',
    titleHi: 'दाल मखनी ज़ायका स्पेशल',
    price: 279,
    prepTime: '30 mins',
    prepTimeHi: '30 मिनट',
    spice: 'Mild',
    spiceHi: 'हल्का',
    description:
      'Black lentils slow-cooked overnight with white butter and fresh cream.',
    descriptionHi:
      'रात भर धीमी आंच पर सफ़ेद मक्खन और ताज़ी क्रीम के साथ पकी साबुत काली दाल।',
    image: '/images/hero/dal-makhani-special.webp',
  },
  {
    id: 'naan-kebab-platter',
    category: 'Charcoal Grill & Bread',
    categoryHi: 'तंदूरी कबाब और नान',
    title: 'Garlic Butter Naan & Kebab Platter',
    titleHi: 'गार्लिक बटर नान व कबाब प्लेटर',
    price: 299,
    prepTime: '15 mins',
    prepTimeHi: '15 मिनट',
    spice: 'Spicy',
    spiceHi: 'तीखा',
    description:
      'Assorted seekh kebabs served with crispy layered garlic naan and mint chutney.',
    descriptionHi:
      'कुरकुरी लच्छेदार गार्लिक बटर नान और पुदीना चटनी के साथ सीक कबाब प्लेटर।',
    image: '/images/hero/naan-kebab-platter.webp',
  },
];

const STEP_ANGLE = 360 / SIGNATURE_DISHES.length; // 72 deg per dish
const PLATTER_RADIUS_PERCENT = 33.5;

const SPICE_STYLES: Record<HeroDish['spice'], string> = {
  Mild: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-800 border-amber-200',
  Spicy: 'bg-rose-50 text-rose-800 border-rose-200',
};

export default function HeroSection() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [thaliItems, setThaliItems] = useState<string[]>([]);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeDish = SIGNATURE_DISHES[activeIndex];
  const count = SIGNATURE_DISHES.length;

  const rotateBySteps = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + count) % count);
    setRotationAngle((prev) => prev - delta * STEP_ANGLE);
  };

  const selectDishIndex = (targetIdx: number) => {
    if (targetIdx === activeIndex) return;
    let diff = targetIdx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setActiveIndex(targetIdx);
    setRotationAngle((prev) => prev - diff * STEP_ANGLE);
  };

  const handleAddToThali = (dishId: string) => {
    setThaliItems((prev) => (prev.includes(dishId) ? prev : [...prev, dishId]));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('zaayka:add-to-thali', { detail: { heroDishId: dishId } })
      );
    }
    setJustAddedId(dishId);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === dishId ? null : curr));
    }, 1600);
  };

  const isAddedFeedback = justAddedId === activeDish.id;
  const inThali = thaliItems.includes(activeDish.id);

  return (
    <section
      id="hero"
      aria-label="Zaayka Signature Dishes Showcase"
      className="relative flex min-h-[90vh] w-full items-center overflow-hidden bg-cream py-8 sm:py-12 lg:py-14"
    >
      {/* Subtle Decorative Radial Saffron & Maroon Glow behind the Platter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-55 blur-3xl lg:right-8 lg:h-[600px] lg:w-[600px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217,119,6,0.22) 0%, rgba(122,28,28,0.08) 48%, rgba(253,251,247,0) 74%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[45%_55%] lg:gap-8 lg:px-8">
        {/* ================================================================
            LEFT SIDE (45% Desktop, Stacked Below on Mobile): Dish Details
            ================================================================ */}
        <div className="order-2 flex flex-col justify-center space-y-6 lg:order-1">
          {/* Animated Dish Info Region (Fixed min-height prevents CLS) */}
          <div className="min-h-[250px] sm:min-h-[270px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="space-y-4"
              >
                {/* Category Tag */}
                <div className="inline-flex items-center gap-2 rounded-full border border-saffron/30 bg-saffron-soft/75 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-maroon">
                  <Sparkles className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                  <span>{isHi ? activeDish.categoryHi : activeDish.category}</span>
                </div>

                {/* Dish Title */}
                <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
                  {isHi ? activeDish.titleHi : activeDish.title}
                </h1>

                {/* Price + Prep Time + Spice Badges */}
                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <span className="inline-flex items-center rounded-full bg-maroon px-3.5 py-1 text-base font-extrabold text-cream shadow-sm">
                    ₹{activeDish.price}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-white px-3 py-1 text-xs font-semibold text-charcoal shadow-sm">
                    <Clock className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                    <span>
                      {isHi ? `तैयारी: ${activeDish.prepTimeHi}` : `Prep: ${activeDish.prepTime}`}
                    </span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${SPICE_STYLES[activeDish.spice]}`}
                  >
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isHi ? `तीखापन: ${activeDish.spiceHi}` : `Spice: ${activeDish.spice}`}
                    </span>
                  </span>
                </div>

                {/* Dish Description */}
                <p className="max-w-lg text-sm leading-relaxed text-charcoal/80 sm:text-base">
                  {isHi ? activeDish.descriptionHi : activeDish.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleAddToThali(activeDish.id)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-bold text-cream shadow-md transition-colors hover:bg-maroon-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron cursor-pointer"
            >
              {isAddedFeedback || inThali ? (
                <>
                  <Check className="h-4 w-4 text-saffron-soft" aria-hidden="true" />
                  <span>
                    {isAddedFeedback
                      ? isHi
                        ? 'थाली में जोड़ा गया!'
                        : 'Added to Your Thali!'
                      : isHi
                      ? `थाली में (${thaliItems.length})`
                      : `In Thali (${thaliItems.length})`}
                  </span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 text-saffron-soft" aria-hidden="true" />
                  <span>{isHi ? 'थाली में जोड़ें' : 'Add to Thali'}</span>
                </>
              )}
            </motion.button>

            <motion.a
              href="#recipes"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-saffron bg-transparent px-6 py-3 text-sm font-bold text-saffron transition-colors hover:bg-saffron hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? 'रेसिपी देखें' : 'View Recipe'}</span>
            </motion.a>
          </div>

          {/* Navigation Controls: Prev/Next Arrows + Clickable Dish Thumbnail Dots */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => rotateBySteps(-1)}
                aria-label="Previous dish"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-maroon/20 bg-white text-maroon shadow-sm transition-colors hover:border-maroon hover:bg-maroon hover:text-cream cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => rotateBySteps(1)}
                aria-label="Next dish"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-maroon/20 bg-white text-maroon shadow-sm transition-colors hover:border-maroon hover:bg-maroon hover:text-cream cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Dish Thumbnail Dots */}
            <div
              role="tablist"
              aria-label="Select signature dish"
              className="flex items-center gap-2.5"
            >
              {SIGNATURE_DISHES.map((dish, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={dish.title}
                    title={dish.title}
                    onClick={() => selectDishIndex(idx)}
                    className={`relative h-11 w-11 overflow-hidden rounded-full border-2 transition-transform duration-200 cursor-pointer ${
                      isSelected
                        ? 'scale-[1.12] border-maroon ring-2 ring-saffron/60 shadow-md'
                        : 'border-white/90 opacity-75 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    <FoodImage
                      src={dish.image}
                      alt={dish.title}
                      width={44}
                      height={44}
                      priority={false}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================
            RIGHT SIDE (55% Desktop, Stacked Top on Mobile): Rotating Royal Platter
            ================================================================ */}
        <div className="order-1 relative flex items-center justify-center py-4 lg:order-2 lg:py-0">
          {/* Floating Spice & Coriander Leaf Accents around Platter (GPU only) */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            animate={{ y: [0, -8, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-2 left-4 z-20 h-10 w-10 text-emerald-700/75 sm:left-12 sm:h-12 sm:w-12"
            fill="currentColor"
          >
            <path d="M52 10C34 10 18 22 14 42c-1 4-2 8-4 12 4-2 8-3 12-4 20-4 32-20 30-40Zm-10 12c-8 7-15 15-21 24 4-9 11-18 21-24Z" />
          </motion.svg>

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            animate={{ y: [0, 7, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="pointer-events-none absolute bottom-2 right-4 z-20 h-9 w-9 text-saffron/80 sm:right-10 sm:h-11 sm:w-11"
            fill="currentColor"
          >
            <path d="M32 6c3 9 11 15 20 14-5 7-5 17 0 24-9-1-17 5-20 14-3-9-11-15-20-14 5-7 5-17 0-24 9 1 17-5 20-14Z" />
          </motion.svg>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            className="pointer-events-none absolute left-2 bottom-10 z-20 hidden h-4 w-4 rounded-full bg-maroon/65 shadow-sm sm:block"
          />

          {/* Platter Container (420px-520px Desktop, Responsive Square on Mobile) */}
          <div className="relative aspect-square w-[310px] sm:w-[400px] lg:w-[460px] xl:w-[515px] select-none">
            {/* Static Spotlight Indicator Accent on Front-Left Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 z-0 h-28 w-28 -translate-x-4 -translate-y-1/2 rounded-full bg-saffron/20 blur-xl"
            />

            {/* Rotating Royal Wooden & Brass-Rimmed Thali Base */}
            <motion.div
              animate={{ rotate: rotationAngle }}
              transition={{ type: 'spring', stiffness: 80, damping: 18 }}
              className="relative h-full w-full rounded-full shadow-[0_28px_65px_-16px_rgba(122,28,28,0.34),0_12px_24px_-8px_rgba(0,0,0,0.2)]"
              style={{
                background:
                  'radial-gradient(circle at 38% 34%, #8C4A27 0%, #5B2B14 58%, #3B180A 100%)',
              }}
            >
              {/* Outer Brass Rim Ring */}
              <div className="absolute inset-2 rounded-full border-[5px] border-[#D97706]/85 shadow-inner pointer-events-none" />
              {/* Inner Fine Brass Engraving Ring */}
              <div className="absolute inset-6 rounded-full border border-amber-200/35 pointer-events-none" />

              {/* Center Royal Emblem Plate */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 flex h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-saffron/60 shadow-inner"
                style={{
                  background:
                    'radial-gradient(circle, #FFF8EB 0%, #FDE6B8 65%, #D97706 140%)',
                }}
              >
                <motion.div
                  animate={{ rotate: -rotationAngle }}
                  transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                  className="flex flex-col items-center text-center"
                >
                  <UtensilsCrossed className="h-5 w-5 text-maroon sm:h-6 sm:w-6" />
                  <span className="mt-1 text-[10px] font-extrabold tracking-[0.2em] text-maroon sm:text-xs">
                    ZAAYKA
                  </span>
                </motion.div>
              </div>

              {/* 5 Interactive Dish Bowls Arranged Around Perimeter */}
              {SIGNATURE_DISHES.map((dish, idx) => {
                // Index 0 sits at 180° (left focal spotlight facing text panel)
                const baseAngleDeg = idx * STEP_ANGLE + 180;
                const rad = (baseAngleDeg * Math.PI) / 180;
                const leftPct = 50 + PLATTER_RADIUS_PERCENT * Math.cos(rad);
                const topPct = 50 + PLATTER_RADIUS_PERCENT * Math.sin(rad);
                const isSelected = idx === activeIndex;

                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => selectDishIndex(idx)}
                    aria-label={`Select ${dish.title}`}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none cursor-pointer"
                  >
                    {/* Counter-rotate + spring scale so food photo stays upright */}
                    <motion.div
                      animate={{
                        rotate: -rotationAngle,
                        scale: isSelected ? 1.15 : 0.86,
                      }}
                      whileHover={{ scale: isSelected ? 1.18 : 0.96 }}
                      transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                      className={`relative h-[84px] w-[84px] sm:h-[112px] sm:w-[112px] lg:h-[128px] lg:w-[128px] rounded-full p-1 transition-shadow duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-br from-saffron via-amber-300 to-maroon shadow-[0_14px_30px_rgba(217,119,6,0.45)] ring-4 ring-cream'
                          : 'bg-gradient-to-br from-amber-200/80 to-amber-700/70 shadow-lg ring-2 ring-cream/70 opacity-90 hover:opacity-100'
                      }`}
                    >
                      <FoodImage
                        src={dish.image}
                        alt={dish.title}
                        width={240}
                        height={240}
                        priority={isSelected}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
