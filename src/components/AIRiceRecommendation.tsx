import { useState } from 'react';
import { Sparkles, ChefHat, ArrowRight, RotateCcw } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';
import { GradientOrbs } from './Decorations';

const cookingOptions = [
  { id: 'daily', label: 'Daily Meals', icon: '🍚', desc: 'Everyday steamed rice' },
  { id: 'idli', label: 'Idli / Dosa', icon: '🥢', desc: 'Breakfast specialties' },
  { id: 'biryani', label: 'Biryani', icon: '🍛', desc: 'Aromatic one-pot dish' },
  { id: 'pongal', label: 'Pongal / Khichdi', icon: '🥣', desc: 'Comfort food' },
  { id: 'hotel', label: 'Hotel / Restaurant', icon: '🏨', desc: 'Commercial kitchen' },
  { id: 'pulao', label: 'Pulao / Fried Rice', icon: '🍳', desc: 'Flavorful rice dishes' },
];

const recommendations: Record<string, { rice: string; brand: string; reason: string; tips: string; features: string[] }> = {
  daily: {
    rice: 'Sona Masoori',
    brand: 'Life Line / Brunda Gold',
    reason: 'Perfect for everyday meals — soft texture, great value, and cooks quickly.',
    tips: 'Use 2 cups water per cup of rice. Rinse 2-3 times before cooking for fluffier results.',
    features: ['Quick 20-min cooking', 'Soft & non-sticky', 'Best value for money', 'Ideal for 2-4 people families'],
  },
  idli: {
    rice: 'Sona Masoori',
    brand: 'Life Line / Brunda Gold',
    reason: 'Short grains soak better for idli/dosa batter, giving soft idlis and crispy dosas.',
    tips: 'Soak rice and urad dal separately for 4-6 hours. Ferment overnight for best results.',
    features: ['Ideal grain size for grinding', 'Ferments well', 'Soft idlis guaranteed', 'Economical for daily batter'],
  },
  biryani: {
    rice: 'Basmati',
    brand: 'Premium Grade',
    reason: 'Long, aromatic grains that stay separate — essential for authentic biryani.',
    tips: 'Soak for 30 mins before cooking. Use 1.8 cups water per cup. Add whole spices for aroma.',
    features: ['Extra-long grains', 'Strong natural aroma', 'Non-sticky after cooking', 'Restaurant-quality results'],
  },
  pongal: {
    rice: 'Sona Masoori',
    brand: 'Life Line / Brunda Gold',
    reason: 'Short-grain rice gives pongal its signature creamy, comforting texture.',
    tips: 'Cook with moong dal and pepper. Add ghee generously for authentic taste.',
    features: ['Creamy when cooked', 'Absorbs flavors well', 'Traditional taste', 'Easy to digest'],
  },
  hotel: {
    rice: 'Lachkari Kolam (Jeera)',
    brand: 'Bullet Brand / Brunda Bullet',
    reason: 'Premium look and aroma that customers love. Great shelf-life after cooking.',
    tips: 'Batch cook and keep warm. Kolam rice stays fluffy for hours without drying out.',
    features: ['Premium presentation', 'Long shelf-life cooked', 'Aromatic appeal', 'Cost-effective bulk pricing'],
  },
  pulao: {
    rice: 'Basmati',
    brand: 'Premium Grade',
    reason: 'Each grain stays separate, absorbing flavors while maintaining structure.',
    tips: 'Fry rice in ghee before adding water. Use whole spices and fried onions for depth.',
    features: ['Grains stay separate', 'Absorbs flavors well', 'Beautiful presentation', 'Light and fluffy'],
  },
};

export default function AIRiceRecommendation() {
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => setShowResult(true), 500);
  };

  const reset = () => {
    setSelected(null);
    setShowResult(false);
  };

  const recommendation = selected ? recommendations[selected] : null;

  return (
    <section id="ai-recommendation" className="py-20 bg-gradient-to-b from-white to-brand-50/50 relative overflow-hidden">
      {/* Decorative */}
      <GradientOrbs />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-4 relative">
        {/* Header */}
        <ScrollReveal animation="fade-up">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-gold-100 rounded-full border border-gold-200">
            <Sparkles size={14} />
            AI Recommendation
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 font-serif">
            What Are You <span className="text-gold-600">Cooking Today?</span>
          </h2>
          <p className="text-stone-500 max-w-lg mx-auto">
            Tell us your dish and we'll recommend the perfect rice variety for the best results.
          </p>
        </div>
        </ScrollReveal>

        {/* Selection grid */}
        {!showResult && (
          <ScrollReveal animation="fade-up" delay={100}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {cookingOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                  selected === opt.id
                    ? 'bg-brand-50 border-brand-400 shadow-lg shadow-brand-100'
                    : 'bg-white border-stone-200 hover:border-brand-300 hover:shadow-md'
                }`}
              >
                <span className="text-3xl mb-3 block">{opt.icon}</span>
                <h3 className={`font-bold text-base mb-1 ${selected === opt.id ? 'text-brand-700' : 'text-brand-800'}`}>
                  {opt.label}
                </h3>
                <p className="text-stone-400 text-xs">{opt.desc}</p>
                {selected === opt.id && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-brand-500 rounded-full flex items-center justify-center">
                    <ChefHat size={12} className="text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
          </ScrollReveal>
        )}

        {/* Result card */}
        {showResult && recommendation && (
          <ScrollReveal animation="scale">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-xl p-8 animate-fadeIn">
            {/* Top section */}
            <div className="flex items-start gap-6 mb-6 pb-6 border-b border-stone-100">
              <div className="w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">🍚</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full">RECOMMENDED</span>
                  <span className="text-stone-400 text-xs">for {cookingOptions.find(o => o.id === selected)?.label}</span>
                </div>
                <h3 className="text-2xl font-bold text-brand-900 mb-1 font-serif">
                  {recommendation.rice}
                </h3>
                <p className="text-gold-600 font-semibold">{recommendation.brand}</p>
              </div>
            </div>

            {/* Reason */}
            <div className="mb-6">
              <p className="text-stone-600 leading-relaxed">{recommendation.reason}</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {recommendation.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-stone-600 text-sm">
                  <div className="w-5 h-5 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-brand-500 rounded-full" />
                  </div>
                  {feature}
                </div>
              ))}
            </div>

            {/* Tips */}
            <div className="bg-gold-50 border border-gold-100 rounded-xl p-4 mb-6">
              <p className="text-gold-800 text-sm">
                <strong>Pro Tip:</strong> {recommendation.tips}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-bold px-6 py-3 rounded-xl transition-colors"
              >
                Shop {recommendation.rice}
                <ArrowRight size={16} />
              </a>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 border border-stone-300 text-stone-600 font-medium px-6 py-3 rounded-xl hover:bg-stone-50 transition-colors"
              >
                <RotateCcw size={16} />
                Try Another
              </button>
            </div>
          </div>
          </ScrollReveal>
        )}

        {/* Hint */}
        {!selected && (
          <p className="text-center text-stone-400 text-sm">
            Select a dish type above to get your personalized recommendation
          </p>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </section>
  );
}
