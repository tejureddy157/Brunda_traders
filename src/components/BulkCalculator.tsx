import { useState } from 'react';
import { Calculator, Users, Calendar, IndianRupee, TrendingUp, Package, Send } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const restaurantSizes = [
  { id: 'small', label: 'Small Eatery', icon: '🍽️', meals: 50, desc: 'Up to 50 meals/day' },
  { id: 'medium', label: 'Restaurant', icon: '🍴', meals: 150, desc: '100-150 meals/day' },
  { id: 'large', label: 'Banquet Hall', icon: '🏨', meals: 400, desc: '300-500 meals/day' },
  { id: 'catering', label: 'Catering', icon: '🥘', meals: 100, desc: 'Variable volume' },
];

const consumptionPerMeal = 0.15; // kg per person
const workDaysPerMonth = 26;

export default function BulkCalculator() {
  const [step, setStep] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [mealsPerDay, setMealsPerDay] = useState<number>(100);
  const [showQuote, setShowQuote] = useState(false);

  // Calculations
  const dailyKg = mealsPerDay * consumptionPerMeal;
  const monthlyKg = dailyKg * workDaysPerMonth;
  const avgPricePerKg = 55; // Average price across brands
  const monthlyCost = monthlyKg * avgPricePerKg;
  const bulkDiscount = monthlyKg >= 500 ? 12 : monthlyKg >= 200 ? 8 : 5;
  const finalPrice = monthlyCost * (1 - bulkDiscount / 100);

  const handleSizeSelect = (id: string) => {
    setSelectedSize(id);
    const size = restaurantSizes.find(s => s.id === id);
    if (size) setMealsPerDay(size.meals);
    setStep(2);
  };

  const reset = () => {
    setStep(1);
    setSelectedSize(null);
    setMealsPerDay(100);
    setShowQuote(false);
  };

  return (
    <section id="bulk-calculator" className="py-20 bg-brand-950 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A227 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="max-w-5xl mx-auto px-4 relative">
        {/* Header */}
        <ScrollReveal animation="fade-up">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-gold-400 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-gold-500/10 rounded-full border border-gold-500/20">
            <Calculator size={14} />
            Bulk Order Calculator
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
            Wholesale <span className="text-gold-400">Made Simple</span>
          </h2>
          <p className="text-stone-400 max-w-lg mx-auto">
            Calculate your monthly rice requirements and get instant bulk pricing for your business.
          </p>
        </div>
        </ScrollReveal>

        {/* Calculator card */}
        <ScrollReveal animation="scale" delay={100}>
        <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-brand-700/30 p-8 md:p-10">
          {/* Step 1: Restaurant size */}
          {step === 1 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <Users size={20} className="text-gold-400" />
                What type of establishment?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {restaurantSizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => handleSizeSelect(size.id)}
                    className={`group p-5 rounded-2xl border-2 transition-all duration-300 text-left ${
                      selectedSize === size.id
                        ? 'bg-gold-500/20 border-gold-400 shadow-lg'
                        : 'bg-white/5 border-brand-700/50 hover:border-gold-500/50'
                    }`}
                  >
                    <span className="text-3xl mb-3 block">{size.icon}</span>
                    <h4 className="text-white font-bold text-sm mb-1">{size.label}</h4>
                    <p className="text-stone-400 text-xs">{size.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Meals per day */}
          {step === 2 && !showQuote && (
            <div className="animate-fadeIn">
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <Calendar size={20} className="text-gold-400" />
                How many meals per day?
              </h3>

              <div className="bg-white/5 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-stone-300 text-sm">Meals per day</span>
                  <span className="text-gold-400 font-bold text-2xl">{mealsPerDay}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="1000"
                  step="10"
                  value={mealsPerDay}
                  onChange={(e) => setMealsPerDay(parseInt(e.target.value))}
                  className="w-full h-2 bg-brand-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
                />
                <div className="flex justify-between text-stone-500 text-xs mt-2">
                  <span>20</span>
                  <span>500</span>
                  <span>1000</span>
                </div>
              </div>

              {/* Preview calculation */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gold-500/10 border border-gold-500/20 rounded-xl p-4 text-center">
                  <Package className="text-gold-400 mx-auto mb-2" size={20} />
                  <p className="text-2xl font-bold text-white">{dailyKg.toFixed(1)} kg</p>
                  <p className="text-stone-400 text-xs">Daily requirement</p>
                </div>
                <div className="bg-gold-500/10 border border-gold-500/20 rounded-xl p-4 text-center">
                  <TrendingUp className="text-gold-400 mx-auto mb-2" size={20} />
                  <p className="text-2xl font-bold text-white">{monthlyKg.toFixed(0)} kg</p>
                  <p className="text-stone-400 text-xs">Monthly (26 days)</p>
                </div>
                <div className="bg-brand-500/10 border border-brand-500/20 rounded-xl p-4 text-center">
                  <span className="text-brand-400 text-2xl block mb-1">−{bulkDiscount}%</span>
                  <p className="text-stone-400 text-xs">Bulk discount</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setShowQuote(true)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-brand-900 font-bold px-8 py-3 rounded-xl transition-colors"
                >
                  <IndianRupee size={16} />
                  Get Instant Quote
                </button>
                <button
                  onClick={reset}
                  className="border border-brand-600 text-stone-300 font-medium px-6 py-3 rounded-xl hover:bg-white/5 transition-colors"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}

          {/* Quote result */}
          {showQuote && (
            <div className="animate-fadeIn">
              {/* Summary header */}
              <div className="bg-gradient-to-r from-gold-500/20 to-brand-600/20 rounded-2xl p-6 mb-6 border border-gold-500/30">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-stone-400 text-sm mb-1">Your estimated monthly cost</p>
                    <p className="text-4xl md:text-5xl font-bold text-white font-serif">
                      <IndianRupee size={28} className="inline" />
                      {finalPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-brand-400 font-semibold text-sm mb-1">
                      You save <IndianRupee size={12} className="inline" />
                      {(monthlyCost - finalPrice).toLocaleString('en-IN')}/month
                    </p>
                    <p className="text-stone-500 text-xs">
                      {monthlyKg.toFixed(0)} kg @ <IndianRupee size={10} className="inline" />
                      {(avgPricePerKg * (1 - bulkDiscount / 100)).toFixed(0)}/kg
                    </p>
                  </div>
                </div>
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-stone-400 text-xs mb-1">Meals/Day</p>
                  <p className="text-white font-bold text-lg">{mealsPerDay}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-stone-400 text-xs mb-1">Daily Rice</p>
                  <p className="text-white font-bold text-lg">{dailyKg.toFixed(1)} kg</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-stone-400 text-xs mb-1">Monthly Rice</p>
                  <p className="text-white font-bold text-lg">{monthlyKg.toFixed(0)} kg</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-stone-400 text-xs mb-1">Bulk Savings</p>
                  <p className="text-brand-400 font-bold text-lg">{bulkDiscount}% off</p>
                </div>
              </div>

              {/* Recommended products */}
              <div className="mb-8">
                <h4 className="text-white font-semibold text-sm mb-3">Recommended for your volume:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                    <span className="text-2xl">🍚</span>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-sm">Bullet Brand Kolam</p>
                      <p className="text-stone-400 text-xs">Best for restaurants — premium look, great shelf-life</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                    <span className="text-2xl">🌾</span>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-sm">Brunda Gold Sona Masoori</p>
                      <p className="text-stone-400 text-xs">Best value — economical for bulk meals</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/918123273979?text=Hi%2C%20I%20need%20bulk%20rice%20for%20my%20restaurant.%20Estimated%20monthly%3A%20${monthlyKg.toFixed(0)}%20kg`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  <Send size={16} />
                  Request Quote on WhatsApp
                </a>
                <a
                  href="#products"
                  className="border border-gold-500/50 text-gold-400 font-medium px-6 py-3 rounded-xl hover:bg-gold-500/10 transition-colors text-center"
                >
                  View All Products
                </a>
                <button
                  onClick={reset}
                  className="border border-brand-600 text-stone-300 font-medium px-6 py-3 rounded-xl hover:bg-white/5 transition-colors"
                >
                  Recalculate
                </button>
              </div>
            </div>
          )}
        </div>
        </ScrollReveal>

        {/* Trust signals */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-stone-400 text-sm">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-brand-500 rounded-full" />
            500+ businesses served
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-gold-500 rounded-full" />
            Free delivery across Karnataka
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-brand-400 rounded-full" />
            Credit available for regular customers
          </span>
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}
