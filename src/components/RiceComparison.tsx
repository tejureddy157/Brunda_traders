import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const riceTypes = [
  {
    name: 'Sona Masoori',
    brand: 'Life Line / Brunda Gold',
    color: 'bg-gold-500',
    light: 'bg-brand-50 border-brand-200',
    image: '/images/products/ChatGPT_Image_Jul_12,_2026,_12_53_11_PM.png',
  },
  {
    name: 'Lachkari Kolam (Jeera)',
    brand: 'Bullet Brand / Brunda Bullet',
    color: 'bg-brand-600',
    light: 'bg-brand-50 border-brand-200',
    image: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_01_14_PM.png',
  },
  {
    name: 'Basmati',
    brand: 'Premium Grade',
    color: 'bg-brand-800',
    light: 'bg-stone-50 border-stone-200',
    image: null,
  },
];

const features = [
  {
    category: 'Grain Profile',
    rows: [
      { label: 'Grain Length', values: ['Medium-Short', 'Extra-Long', 'Very Long'] },
      { label: 'Aroma', stars: [3, 4, 5] },
      { label: 'Softness after cooking', stars: [4, 5, 4] },
      { label: 'Stickiness', values: ['Slightly Sticky', 'Non-Sticky', 'Non-Sticky'] },
    ],
  },
  {
    category: 'Best Uses',
    rows: [
      { label: 'Daily Meals', check: [true, true, false] },
      { label: 'Biryani', check: [false, true, true] },
      { label: 'Idli / Dosa', check: [true, false, false] },
      { label: 'Pongal / Khichdi', check: [true, false, false] },
      { label: 'Pulao / Fried Rice', check: [false, true, true] },
      { label: 'Hotel / Restaurant', check: [true, true, true] },
    ],
  },
  {
    category: 'Nutrition (per 100g cooked)',
    rows: [
      { label: 'Calories', values: ['130 kcal', '133 kcal', '130 kcal'] },
      { label: 'Protein', values: ['2.7g', '2.9g', '2.7g'] },
      { label: 'Carbohydrates', values: ['28g', '29g', '28g'] },
    ],
  },
  {
    category: 'Practical',
    rows: [
      { label: 'Cooking Time', values: ['20 min', '25 min', '20 min'] },
      { label: 'Water Ratio', values: ['1:2', '1:1.8', '1:2'] },
      { label: 'Value for Money', stars: [5, 4, 3] },
    ],
  },
];

function Stars({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-0.5 justify-center">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={`text-sm ${i < count ? 'text-gold-500' : 'text-stone-200'}`}>★</span>
      ))}
    </div>
  );
}

export default function RiceComparison() {
  const [selected, setSelected] = useState<number[]>([0, 1]);

  const toggle = (i: number) => {
    setSelected((prev) =>
      prev.includes(i)
        ? prev.length > 1 ? prev.filter((x) => x !== i) : prev
        : [...prev, i].slice(-3)
    );
  };

  return (
    <section className="py-20 bg-brand-950 relative overflow-hidden">
      {/* Realistic rice field background */}
      <img
        src="https://images.pexels.com/photos/13888402/pexels-photo-13888402.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-950/95 to-brand-950" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C9A227 0px, #C9A227 1px, transparent 1px, transparent 40px)' }} />

      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-12">
            <span className="inline-block text-gold-400 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-gold-500/10 rounded-full border border-gold-500/20">
              Rice Comparison
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-serif">
              Which Rice is Right for You?
            </h2>
            <p className="text-brand-200 max-w-xl mx-auto leading-relaxed">
              Compare varieties side by side — aroma, texture, best dishes, and nutritional value.
            </p>
          </div>
        </ScrollReveal>

        {/* Rice selector */}
        <ScrollReveal animation="fade-up" delay={100}>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {riceTypes.map((rice, i) => (
              <button
                key={rice.name}
                onClick={() => toggle(i)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-2 font-semibold text-sm transition-all duration-200 ${
                  selected.includes(i)
                    ? 'bg-white/10 border-gold-500 text-white shadow-lg'
                    : 'border-brand-700/50 text-brand-300 hover:border-brand-600'
                }`}
              >
                {rice.image && (
                  <img src={rice.image} alt={rice.name} className="w-8 h-8 object-cover rounded-lg" />
                )}
                <div className="text-left">
                  <div>{rice.name}</div>
                  <div className="text-xs opacity-60 font-normal">{rice.brand}</div>
                </div>
                {selected.includes(i) && <Check size={14} className="text-gold-400 ml-1" />}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Comparison table */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-brand-700/30 overflow-hidden">
            {/* Column headers */}
            <div
              className="grid border-b border-white/10"
              style={{ gridTemplateColumns: `200px repeat(${selected.length}, 1fr)` }}
            >
              <div className="p-4" />
              {selected.map((i) => (
                <div key={i} className="p-4 text-center border-l border-white/10">
                  <div className={`w-10 h-10 rounded-full ${riceTypes[i].color} mx-auto mb-2 flex items-center justify-center`}>
                    {riceTypes[i].image
                      ? <img src={riceTypes[i].image!} alt="" className="w-full h-full object-cover rounded-full" />
                      : <span className="text-white font-bold text-sm">R</span>
                    }
                  </div>
                  <div className="text-white font-bold text-sm">{riceTypes[i].name}</div>
                  <div className="text-brand-200 text-xs">{riceTypes[i].brand}</div>
                </div>
              ))}
            </div>

            {/* Feature rows */}
            {features.map((group) => (
              <div key={group.category}>
                <div className="px-4 py-2.5 bg-white/5 border-y border-white/10">
                  <p className="text-gold-500 font-semibold text-xs uppercase tracking-wider">{group.category}</p>
                </div>
                {group.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid border-b border-white/5 hover:bg-white/5 transition-colors"
                    style={{ gridTemplateColumns: `200px repeat(${selected.length}, 1fr)` }}
                  >
                    <div className="px-4 py-3 text-brand-200 text-sm font-medium">{row.label}</div>
                    {selected.map((i) => (
                      <div key={i} className="px-4 py-3 text-center border-l border-white/5">
                        {'stars' in row ? (
                          <Stars count={row.stars![i]} />
                        ) : 'check' in row ? (
                          row.check![i] ? (
                            <Check size={18} className="text-brand-400 mx-auto" />
                          ) : (
                            <X size={18} className="text-red-500/60 mx-auto" />
                          )
                        ) : (
                          <span className="text-white text-sm font-medium">{(row as any).values[i]}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Bottom tip */}
        <p className="text-center text-brand-300/60 text-sm mt-6">
          Tip: Select up to 3 varieties to compare side by side.
        </p>
      </div>
    </section>
  );
}
