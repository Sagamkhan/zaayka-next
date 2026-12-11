'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Clock,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import FoodImage from '@/components/FoodImage';
import { useLanguage } from '@/context/LanguageContext';

export interface SpotlightIngredient {
  item: string;
  qty: number;
  unit: string;
}

export interface SpotlightRecipe {
  id: string;
  title: string;
  prepTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium';
  tag: string;
  image: string;
  excerpt: string;
  ingredients: SpotlightIngredient[];
  steps: string[];
}

const FEATURED_RECIPES: SpotlightRecipe[] = [
  {
    id: 'shahi-paneer-home',
    title: 'Shahi Paneer: Restaurant-Style Gravy at Home',
    prepTime: '25m',
    servings: 4,
    difficulty: 'Easy',
    tag: 'Royal Vegetarian',
    image: '/images/hero/paneer-tikka-masala.webp',
    excerpt:
      'Silky cashew-tomato gravy gently infused with green cardamom, saffron milk, and melt-in-mouth malai paneer.',
    ingredients: [
      { item: 'Fresh Malai Paneer (cubed)', qty: 300, unit: 'g' },
      { item: 'Ripe Tomatoes (roughly chopped)', qty: 4, unit: 'pcs' },
      { item: 'Whole Cashews (soaked warm)', qty: 18, unit: 'pcs' },
      { item: 'Salted Butter + Desi Ghee', qty: 2, unit: 'tbsp' },
      { item: 'Fresh Cream', qty: 3, unit: 'tbsp' },
      { item: 'Kashmiri Red Chilli Powder', qty: 1, unit: 'tsp' },
      { item: 'Roasted Kasuri Methi', qty: 1, unit: 'tsp' },
    ],
    steps: [
      'Simmer chopped tomatoes, soaked cashews, ginger, and green cardamom in 1/2 cup water for 10 minutes until soft, then blend silky smooth and strain.',
      'Melt butter and ghee in a heavy pan over low flame; bloom Kashmiri red chilli powder for 15 seconds so the gravy develops a deep ruby glow.',
      'Pour in the strained puree and simmer 6–8 minutes on low heat while stirring so it thickens cleanly without splattering.',
      'Gently fold in fresh paneer cubes, cream, a pinch of sugar, and crushed roasted kasuri methi; simmer 2 minutes and serve hot with naan.',
    ],
  },
  {
    id: 'hyderabadi-dum-biryani-guide',
    title: 'Authentic Hyderabadi Dum Biryani Masala Guide',
    prepTime: '45m',
    servings: 6,
    difficulty: 'Medium',
    tag: 'Dum Heritage',
    image: '/images/hero/shahi-hyderabadi-biryani.webp',
    excerpt:
      'Learn kacchi-style marination ratios, crispy golden birista onions, 70% parboiled basmati, and sealed tawa dum.',
    ingredients: [
      { item: 'Aged Long-Grain Basmati Rice (soaked)', qty: 500, unit: 'g' },
      { item: 'Marinated Chicken or Mixed Vegetables', qty: 750, unit: 'g' },
      { item: 'Crisp Fried Onions (Birista)', qty: 1.5, unit: 'cups' },
      { item: 'Thick Hung Curd (Dahi)', qty: 1, unit: 'cup' },
      { item: 'Saffron Strands in Warm Milk', qty: 20, unit: 'strands' },
      { item: 'Desi Ghee', qty: 4, unit: 'tbsp' },
      { item: 'Fresh Mint & Coriander Leaves', qty: 1, unit: 'cup' },
    ],
    steps: [
      'Whisk curd with ginger-garlic paste, toasted biryani masala, shahi jeera, mint, and half the birista; coat the base layer evenly and rest 30 minutes.',
      'Boil generously salted water with bay leaf, cloves, and star anise; cook soaked basmati for exactly 6–7 minutes until grains are 70% done and drain immediately.',
      'Layer hot parboiled rice over the base in a heavy handi, then crown with saffron milk, remaining crispy birista, mint leaves, and melted desi ghee.',
      'Seal the rim tightly with foil or atta dough, set over a preheated cast-iron tawa on low heat for 22 minutes of dum, and rest 5 minutes before fluffing.',
    ],
  },
  {
    id: 'dhaba-garlic-naan-tawa',
    title: '5-Minute Dhaba Style Garlic Naan on Tawa',
    prepTime: '15m',
    servings: 3,
    difficulty: 'Easy',
    tag: 'Tandoor Without Oven',
    image: '/images/thali/garlic-naan.webp',
    excerpt:
      'Fluffy blistered naan brushed with roasted minced garlic, salted butter, and coriander straight from an iron skillet.',
    ingredients: [
      { item: 'Refined Flour or Whole-Wheat Blend', qty: 2, unit: 'cups' },
      { item: 'Fresh Yogurt (room temp)', qty: 0.25, unit: 'cup' },
      { item: 'Baking Powder', qty: 1, unit: 'tsp' },
      { item: 'Finely Minced Garlic', qty: 2, unit: 'tbsp' },
      { item: 'Melted Salted Butter', qty: 3, unit: 'tbsp' },
      { item: 'Chopped Fresh Coriander + Kalonji', qty: 2, unit: 'tbsp' },
    ],
    steps: [
      'Knead flour, yogurt, baking powder, pinch of salt, sugar, and warm water into a soft, supple dough; brush lightly with oil and rest 15 minutes.',
      'Roll into an oval teardrop, press minced garlic, kalonji, and coriander onto the top surface, and brush the plain underside evenly with water.',
      'Slap the wet side firmly onto a piping hot iron tawa (not non-stick) so it sticks cleanly and bubbles rise across the surface.',
      'Invert the tawa upside down 3 inches over an open flame, rotating evenly for crisp brown char blisters, then brush liberally with melted butter.',
    ],
  },
];

const MULTIPLIERS = [1, 2, 4] as const;

function formatScaledQuantity(baseQty: number, multiplier: number): string {
  const scaled = Math.round(baseQty * multiplier * 100) / 100;
  return Number.isInteger(scaled) ? String(scaled) : scaled.toFixed(2).replace(/\.?0+$/, '');
}

export default function RecipeSpotlight() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [selectedRecipe, setSelectedRecipe] = useState<SpotlightRecipe | null>(null);
  const [multiplier, setMultiplier] = useState<1 | 2 | 4>(1);

  useEffect(() => {
    if (!selectedRecipe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRecipe(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedRecipe]);

  const openRecipeModal = (recipe: SpotlightRecipe) => {
    setMultiplier(1);
    setSelectedRecipe(recipe);
  };

  return (
    <section
      id="recipes"
      aria-label="From the Zaayka Kitchen: Authentic Recipes"
      className="w-full border-t border-maroon/10 bg-[#F8F5EE] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="mb-10 flex flex-col gap-4 border-b border-maroon/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-saffron-soft/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-maroon">
              <ChefHat className="h-3.5 w-3.5 text-saffron" />
              <span>{isHi ? 'ज़ायका रसोई के राज़' : 'Zaayka Kitchen Secrets'}</span>
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-maroon sm:text-4xl">
              {isHi
                ? 'ज़ायका रसोई से: असली शाही रेसिपीज़'
                : 'From the Zaayka Kitchen: Authentic Recipes'}
            </h2>
          </div>

          <a
            href="https://www.zaayka.in/recipes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-maroon/25 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-maroon shadow-sm transition-colors hover:bg-maroon hover:text-cream sm:self-auto"
          >
            <span>{isHi ? 'सभी रेसिपी देखें' : 'View All Recipes'}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* 3 Featured Recipe Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8"
        >
          {FEATURED_RECIPES.map((recipe) => (
            <article
              key={recipe.id}
              onClick={() => openRecipeModal(recipe)}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-maroon/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-saffron-soft">
                  <FoodImage
                    src={recipe.image}
                    alt={recipe.title}
                    width={480}
                    height={300}
                    priority={false}
                    roundedClassName="rounded-none"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-maroon/90 px-3 py-1 text-[11px] font-bold text-cream shadow-sm">
                    {recipe.tag}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-2.5">
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug text-charcoal group-hover:text-maroon transition-colors">
                    {recipe.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-charcoal/75 line-clamp-2">
                    {recipe.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-maroon/10 pt-3.5 text-xs font-semibold text-charcoal/75">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-saffron" />
                    {isHi ? 'तैयारी' : 'Prep'}: {recipe.prepTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-maroon" />
                    {isHi ? 'सर्विंग्स' : 'Servings'}: {recipe.servings}
                  </span>
                  <span className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-bold text-maroon border border-maroon/15">
                    {recipe.difficulty}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openRecipeModal(recipe);
                  }}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full border border-saffron bg-cream px-4 py-2.5 text-xs font-bold text-maroon transition-colors group-hover:bg-maroon group-hover:border-maroon group-hover:text-cream cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>
                    {isHi ? 'पूरी रेसिपी व स्केलर खोलें' : 'Open Full Recipe & Scaler'}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Interactive Recipe Modal with Serving Multiplier (1x, 2x, 4x) */}
      <AnimatePresence>
        {selectedRecipe && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedRecipe.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-maroon/15 bg-cream shadow-2xl"
            >
              {/* Modal Top Hero Banner */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-maroon">
                <FoodImage
                  src={selectedRecipe.image}
                  alt={selectedRecipe.title}
                  width={680}
                  height={240}
                  priority={false}
                  roundedClassName="rounded-none"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedRecipe(null)}
                  aria-label="Close recipe modal"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-maroon transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" />
                    {selectedRecipe.tag}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-extrabold leading-snug">
                    {selectedRecipe.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-7 space-y-6">
                {/* Meta & Serving Multiplier Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-maroon/10 bg-white p-3.5 shadow-sm">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-charcoal">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4 text-saffron" />
                      {selectedRecipe.prepTime}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-bold text-maroon">
                      <Users className="h-4 w-4" />
                      {selectedRecipe.servings * multiplier} {isHi ? 'सर्विंग्स' : 'Servings'}
                    </span>
                    <span>•</span>
                    <span>{selectedRecipe.difficulty}</span>
                  </div>

                  {/* Serving Multiplier 1x / 2x / 4x */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal/65 mr-1">
                      {isHi ? 'मात्रा:' : 'Scale:'}
                    </span>
                    {MULTIPLIERS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMultiplier(m)}
                        className={`min-h-[44px] min-w-[44px] rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                          multiplier === m
                            ? 'bg-maroon text-cream shadow-sm'
                            : 'bg-cream text-charcoal border border-maroon/15 hover:border-saffron'
                        }`}
                      >
                        {m}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scaled Ingredients List */}
                <div className="space-y-3">
                  <h4 className="flex items-center gap-2 text-base font-extrabold text-maroon">
                    <UtensilsCrossed className="h-4 w-4 text-saffron" />
                    <span>
                      {isHi
                        ? `सामग्री (${selectedRecipe.servings * multiplier} सर्विंग्स)`
                        : `Ingredients (${selectedRecipe.servings * multiplier} Servings)`}
                    </span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedRecipe.ingredients.map((ing) => (
                      <li
                        key={ing.item}
                        className="flex items-center justify-between gap-2 rounded-xl border border-maroon/10 bg-white px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <span className="font-medium text-charcoal">{ing.item}</span>
                        <span className="shrink-0 font-extrabold text-maroon tabular-nums">
                          {formatScaledQuantity(ing.qty, multiplier)} {ing.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Step-by-Step Instructions */}
                <div className="space-y-3">
                  <h4 className="text-base font-extrabold text-maroon">
                    {isHi ? 'बनाने की विधि' : 'Step-by-Step Method'}
                  </h4>
                  <ol className="space-y-3">
                    {selectedRecipe.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 rounded-2xl border border-maroon/10 bg-white p-3.5 text-xs sm:text-sm leading-relaxed text-charcoal/85"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon text-xs font-extrabold text-cream">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
