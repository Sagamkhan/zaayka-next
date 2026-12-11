'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calculator,
  Check,
  Copy,
  IndianRupee,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface CalcIngredient {
  nameEn: string;
  nameHi: string;
  baseQtyPer4: number;
  unit: 'g' | 'ml' | 'pcs' | 'tsp';
  costPerUnitInr: number; // cost in INR per 1 unit (e.g., per g, per ml, per pc, per tsp)
}

interface CalcDish {
  id: string;
  nameEn: string;
  nameHi: string;
  ingredients: CalcIngredient[];
}

const CALCULATOR_DISHES: CalcDish[] = [
  {
    id: 'calc-biryani',
    nameEn: 'Shahi Hyderabadi Biryani',
    nameHi: 'शाही हैदराबादी बिरयानी',
    ingredients: [
      { nameEn: 'Aged Basmati Rice', nameHi: 'बासमती चावल', baseQtyPer4: 400, unit: 'g', costPerUnitInr: 0.16 },
      { nameEn: 'Chicken / Marinated Paneer', nameHi: 'चिकन / मैरिनेटेड पनीर', baseQtyPer4: 650, unit: 'g', costPerUnitInr: 0.34 },
      { nameEn: 'Pure Desi Ghee', nameHi: 'शुद्ध देसी घी', baseQtyPer4: 60, unit: 'ml', costPerUnitInr: 0.65 },
      { nameEn: 'Thick Yogurt (Dahi)', nameHi: 'गाढ़ा दही', baseQtyPer4: 200, unit: 'g', costPerUnitInr: 0.1 },
      { nameEn: 'Onions (Birista)', nameHi: 'प्याज़ (बिरिस्ता)', baseQtyPer4: 250, unit: 'g', costPerUnitInr: 0.05 },
      { nameEn: 'Saffron, Mint & Whole Spices', nameHi: 'केसर, पुदीना व साबुत मसाले', baseQtyPer4: 4, unit: 'tsp', costPerUnitInr: 14 },
    ],
  },
  {
    id: 'calc-paneer-tikka',
    nameEn: 'Paneer Tikka Masala',
    nameHi: 'पनीर टिक्का मसाला',
    ingredients: [
      { nameEn: 'Fresh Malai Paneer', nameHi: 'ताज़ा मलाई पनीर', baseQtyPer4: 400, unit: 'g', costPerUnitInr: 0.45 },
      { nameEn: 'Ripe Tomatoes & Onions', nameHi: 'टमाटर और प्याज़', baseQtyPer4: 350, unit: 'g', costPerUnitInr: 0.06 },
      { nameEn: 'Whole Cashews', nameHi: 'साबुत काजू', baseQtyPer4: 40, unit: 'g', costPerUnitInr: 0.9 },
      { nameEn: 'Fresh Dairy Cream', nameHi: 'ताज़ी मलाई / क्रीम', baseQtyPer4: 80, unit: 'ml', costPerUnitInr: 0.25 },
      { nameEn: 'Salted Butter', nameHi: 'मक्खन', baseQtyPer4: 45, unit: 'g', costPerUnitInr: 0.55 },
      { nameEn: 'Tandoori Spices & Kasuri Methi', nameHi: 'तंदूरी मसाले व कसूरी मेथी', baseQtyPer4: 3, unit: 'tsp', costPerUnitInr: 6 },
    ],
  },
  {
    id: 'calc-dal-makhani',
    nameEn: 'Dal Makhani',
    nameHi: 'दाल मखनी',
    ingredients: [
      { nameEn: 'Whole Black Urad Dal', nameHi: 'साबुत काली उड़द दाल', baseQtyPer4: 250, unit: 'g', costPerUnitInr: 0.16 },
      { nameEn: 'Tomato Puree', nameHi: 'टमाटर प्यूरी', baseQtyPer4: 250, unit: 'ml', costPerUnitInr: 0.08 },
      { nameEn: 'White Butter', nameHi: 'सफ़ेद मक्खन', baseQtyPer4: 75, unit: 'g', costPerUnitInr: 0.58 },
      { nameEn: 'Fresh Cream', nameHi: 'ताज़ी क्रीम', baseQtyPer4: 100, unit: 'ml', costPerUnitInr: 0.25 },
      { nameEn: 'Ginger-Garlic & Spices', nameHi: 'अदरक-लहसुन व मसाले', baseQtyPer4: 4, unit: 'tsp', costPerUnitInr: 5 },
    ],
  },
  {
    id: 'calc-butter-chicken',
    nameEn: 'Butter Chicken',
    nameHi: 'बटर चिकन',
    ingredients: [
      { nameEn: 'Boneless Chicken Tikka', nameHi: 'बोनलेस चिकन टिक्का', baseQtyPer4: 600, unit: 'g', costPerUnitInr: 0.36 },
      { nameEn: 'Tomatoes', nameHi: 'पके टमाटर', baseQtyPer4: 450, unit: 'g', costPerUnitInr: 0.06 },
      { nameEn: 'Butter', nameHi: 'मक्खन', baseQtyPer4: 70, unit: 'g', costPerUnitInr: 0.55 },
      { nameEn: 'Fresh Cream', nameHi: 'ताज़ी क्रीम', baseQtyPer4: 90, unit: 'ml', costPerUnitInr: 0.25 },
      { nameEn: 'Cashews', nameHi: 'काजू', baseQtyPer4: 35, unit: 'g', costPerUnitInr: 0.9 },
      { nameEn: 'Kashmiri Chilli & Garam Masala', nameHi: 'कश्मीरी मिर्च व गरम मसाला', baseQtyPer4: 3, unit: 'tsp', costPerUnitInr: 6 },
    ],
  },
  {
    id: 'calc-gajar-halwa',
    nameEn: 'Gajar Ka Halwa',
    nameHi: 'गाजर का हलवा',
    ingredients: [
      { nameEn: 'Fresh Red Carrots (Grated)', nameHi: 'कद्दूकस लाल गाजर', baseQtyPer4: 600, unit: 'g', costPerUnitInr: 0.06 },
      { nameEn: 'Full-Cream Milk', nameHi: 'फुल क्रीम दूध', baseQtyPer4: 500, unit: 'ml', costPerUnitInr: 0.07 },
      { nameEn: 'Pure Desi Ghee', nameHi: 'शुद्ध देसी घी', baseQtyPer4: 60, unit: 'ml', costPerUnitInr: 0.65 },
      { nameEn: 'Khoya / Mawa', nameHi: 'खोया / मावा', baseQtyPer4: 120, unit: 'g', costPerUnitInr: 0.42 },
      { nameEn: 'Sugar', nameHi: 'चीनी', baseQtyPer4: 120, unit: 'g', costPerUnitInr: 0.05 },
      { nameEn: 'Almonds, Pistachios & Cardamom', nameHi: 'बादाम, पिस्ता व इलायची', baseQtyPer4: 35, unit: 'g', costPerUnitInr: 1.1 },
    ],
  },
];

function formatConvertedQuantity(
  rawValue: number,
  unit: CalcIngredient['unit']
): string {
  if (unit === 'g') {
    if (rawValue >= 1000) {
      const kg = rawValue / 1000;
      return `${kg.toFixed(2).replace(/\.?0+$/, '')} kg`;
    }
    return `${Math.round(rawValue)} g`;
  }
  if (unit === 'ml') {
    if (rawValue >= 1000) {
      const liters = rawValue / 1000;
      return `${liters.toFixed(2).replace(/\.?0+$/, '')} L`;
    }
    return `${Math.round(rawValue)} ml`;
  }
  const rounded = Math.round(rawValue * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)} ${unit}`;
}

export default function RecipeCalculator() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';

  const [selectedDishId, setSelectedDishId] = useState<string>(
    CALCULATOR_DISHES[0].id
  );
  const [servings, setServings] = useState<number>(4);
  const [copiedToast, setCopiedToast] = useState(false);

  const selectedDish = useMemo(
    () =>
      CALCULATOR_DISHES.find((d) => d.id === selectedDishId) ||
      CALCULATOR_DISHES[0],
    [selectedDishId]
  );

  const calculatedRows = useMemo(() => {
    const scale = servings / 4;
    return selectedDish.ingredients.map((ing) => {
      const exactQty = ing.baseQtyPer4 * scale;
      const estimatedCost = Math.max(1, Math.round(exactQty * ing.costPerUnitInr));
      return {
        ...ing,
        displayQty: formatConvertedQuantity(exactQty, ing.unit),
        estimatedCost,
      };
    });
  }, [selectedDish, servings]);

  const totalCost = useMemo(
    () => calculatedRows.reduce((sum, row) => sum + row.estimatedCost, 0),
    [calculatedRows]
  );

  const costPerPlate = useMemo(
    () => Math.round(totalCost / servings),
    [totalCost, servings]
  );

  const handleCopyList = async () => {
    const dishTitle = isHi ? selectedDish.nameHi : selectedDish.nameEn;
    const header = isHi
      ? `ज़ायका सामग्री सूची — ${dishTitle} (${servings} लोगों के लिए)`
      : `ZAAYKA Grocery List — ${dishTitle} (${servings} Servings)`;
    const lines = calculatedRows.map(
      (r) =>
        `• ${isHi ? r.nameHi : r.nameEn}: ${r.displayQty} (~₹${r.estimatedCost})`
    );
    const footer = isHi
      ? `कुल अनुमानित लागत: ₹${totalCost} (₹${costPerPlate}/प्लेट)`
      : `Total Estimated Cost: ₹${totalCost} (₹${costPerPlate}/plate)`;

    const fullText = [header, '', ...lines, '', footer].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = fullText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2400);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="calculator"
      aria-label="Indian Recipe Cost and Ingredient Calculator"
      className="w-full border-t border-maroon/10 bg-cream py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center space-y-2.5 mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-saffron-soft/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-maroon">
            <Calculator className="h-3.5 w-3.5 text-saffron" />
            <span>{isHi ? 'स्मार्ट रसोई कैलकुलेटर' : 'Smart Kitchen Utility'}</span>
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-maroon sm:text-4xl">
            {isHi
              ? 'भारतीय रेसिपी लागत और सामग्री कैलकुलेटर'
              : 'Indian Recipe Cost & Ingredient Calculator'}
          </h2>
          <p className="text-sm text-charcoal/80 sm:text-base">
            {isHi
              ? 'मेहमानों की संख्या चुनें और सटीक सामग्री मात्रा (g/kg, ml/L) व भारतीय बाज़ार लागत देखें।'
              : 'Select a dish and guest count (2–50) to scale exact quantities (auto g/kg & ml/L) and estimated Indian market cost.'}
          </p>
        </div>

        {/* Main Calculator Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="rounded-3xl border border-maroon/15 bg-white p-5 sm:p-8 shadow-md"
        >
          {/* Dish Selector Pills + Guest Slider Row */}
          <div className="flex flex-col gap-6 border-b border-maroon/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Dish Pills */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-charcoal/65">
                {isHi ? 'व्यंजन चुनें' : 'Choose Signature Dish'}
              </span>
              <div className="flex flex-wrap gap-2">
                {CALCULATOR_DISHES.map((dish) => {
                  const active = dish.id === selectedDish.id;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => setSelectedDishId(dish.id)}
                      className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'border-maroon bg-maroon text-cream shadow-sm'
                          : 'border-maroon/20 bg-cream/60 text-charcoal hover:border-saffron hover:text-maroon'
                      }`}
                    >
                      {isHi ? dish.nameHi : dish.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Slider + Stepper (2 to 50) */}
            <div className="w-full max-w-sm space-y-2 rounded-2xl border border-maroon/10 bg-cream/60 p-4">
              <div className="flex items-center justify-between text-xs font-bold text-charcoal">
                <span className="inline-flex items-center gap-1.5 text-maroon">
                  <Users className="h-4 w-4 text-saffron" />
                  <span>{isHi ? 'मेहमान / सर्विंग्स:' : 'Guests / Servings:'}</span>
                </span>
                <span className="rounded-full bg-maroon px-3 py-0.5 text-sm font-extrabold text-cream tabular-nums">
                  {servings}
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.max(2, s - 1))}
                  disabled={servings <= 2}
                  aria-label="Decrease servings"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-maroon/20 bg-white text-maroon hover:bg-maroon hover:text-cream disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <input
                  type="range"
                  min={2}
                  max={50}
                  value={servings}
                  aria-label="Number of servings from 2 to 50"
                  onChange={(e) => setServings(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-maroon"
                />

                <button
                  type="button"
                  onClick={() => setServings((s) => Math.min(50, s + 1))}
                  disabled={servings >= 50}
                  aria-label="Increase servings"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-maroon/20 bg-white text-maroon hover:bg-maroon hover:text-cream disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Table + Cost Summary */}
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Real-Time Ingredient Table */}
            <div className="lg:col-span-8 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-saffron/40 text-xs font-extrabold uppercase tracking-wider text-maroon">
                    <th className="py-3 pr-4">
                      {isHi ? 'सामग्री' : 'Ingredient'}
                    </th>
                    <th className="py-3 px-4">
                      {isHi ? 'आवश्यक मात्रा' : 'Scaled Quantity'}
                    </th>
                    <th className="py-3 pl-4 text-right">
                      {isHi ? 'अनुमानित मूल्य (₹)' : 'Est. Cost (₹)'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-maroon/10 text-xs sm:text-sm">
                  {calculatedRows.map((row) => (
                    <tr
                      key={row.nameEn}
                      className="hover:bg-cream/60 transition-colors"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-charcoal">
                        {isHi ? row.nameHi : row.nameEn}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-saffron tabular-nums">
                        {row.displayQty}
                      </td>
                      <td className="py-3.5 pl-4 text-right font-extrabold text-maroon tabular-nums">
                        ₹{row.estimatedCost}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right Summary Box */}
            <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-saffron/35 bg-cream p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-saffron">
                  <IndianRupee className="h-4 w-4" />
                  <span>{isHi ? 'लागत सारांश' : 'Estimated Cost Summary'}</span>
                </div>

                <div className="rounded-2xl border border-maroon/10 bg-white p-4 space-y-1">
                  <span className="block text-xs font-semibold text-charcoal/65">
                    {isHi ? 'कुल अनुमानित पकाने की लागत' : 'Total Estimated Cooking Cost'}
                  </span>
                  <span className="block text-3xl font-extrabold text-maroon tabular-nums">
                    ₹{totalCost}
                  </span>
                </div>

                <div className="rounded-2xl border border-maroon/10 bg-white p-4 space-y-1">
                  <span className="block text-xs font-semibold text-charcoal/65">
                    {isHi ? 'प्रति प्लेट / व्यक्ति लागत' : 'Cost Per Plate / Person'}
                  </span>
                  <span className="block text-2xl font-extrabold text-saffron tabular-nums">
                    ₹{costPerPlate}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyList}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-sm font-bold text-cream shadow-sm transition-colors hover:bg-maroon-dark cursor-pointer"
              >
                {copiedToast ? (
                  <>
                    <Check className="h-4 w-4 text-saffron-soft" />
                    <span>{isHi ? 'कॉपी हो गया!' : 'Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-saffron-soft" />
                    <span>
                      {isHi ? 'किराना सूची कॉपी करें' : 'Copy Grocery List'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Copied Toast */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-saffron/40 bg-charcoal px-4 py-2.5 text-xs font-semibold text-cream shadow-xl"
          >
            <Check className="h-4 w-4 text-saffron-light" />
            <span>
              {isHi
                ? 'सूची कॉपी हो गई! WhatsApp पर पेस्ट करें।'
                : 'Copied! Ready to paste into WhatsApp.'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
