import { Star, Quote } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';
import { GradientOrbs } from './Decorations';

const testimonials = [
  {
    name: 'Rajeshwari D.',
    role: 'Home Maker, Ballari',
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    rating: 5,
    text: 'Life Line Sona Masoori is a staple in our home. The aroma while cooking is amazing and the grains cook perfectly — not too soft, not too hard. Have been buying for 3 years!',
    product: 'Life Line Sona Masoori',
  },
  {
    name: 'Venkatesh Reddy',
    role: 'Restaurant Owner, Hospet',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    rating: 5,
    text: 'We use Brunda Gold for our restaurant and customers love it. The consistency in quality is remarkable. Brunda Traders has never let us down — prompt delivery every single time.',
    product: 'Brunda Gold Sona Masoori',
  },
  {
    name: 'Anitha M.',
    role: 'Kirana Store, Hagaribommanahalli',
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    rating: 5,
    text: 'Bullet Brand sells the fastest in my store. The 4D silver pack catches everyone\'s eye and customers love the quality. Great margins and excellent support from the team.',
    product: 'Bullet Brand Jeera Rice',
  },
  {
    name: 'Krishnamurthy S.',
    role: 'Wholesale Dealer, Bellary Dist.',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    rating: 5,
    text: 'I\'ve been a dealer for Brunda Traders for 10+ years. Their pricing is competitive, quality is consistent, and Mr. YPR always responds quickly. Highly recommended for bulk orders.',
    product: 'Multiple Brands',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <GradientOrbs />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-200">
              Customer Reviews
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 font-serif">
              What Our Customers Say
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              Trusted by thousands of families, retailers, and food businesses across Karnataka.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, index) => (
            <ScrollReveal key={t.name} animation="fade-up" delay={index * 100}>
              <div
                className="bg-stone-50 rounded-2xl p-6 border border-stone-100 hover:shadow-lg hover:border-gold-400/30 transition-all duration-300 flex flex-col"
              >
                <Quote size={28} className="text-gold-500/40 mb-3" />

                <p className="text-stone-600 text-sm leading-relaxed flex-1">{t.text}</p>

                <div className="mt-4 pt-4 border-t border-stone-200">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={13} className="text-gold-500 fill-gold-500" />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div>
                      <div className="font-semibold text-brand-800 text-sm">{t.name}</div>
                      <div className="text-xs text-stone-400">{t.role}</div>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-brand-600 font-medium bg-brand-50 inline-block px-2 py-0.5 rounded-full">
                    {t.product}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Stats banner */}
        <ScrollReveal animation="scale">
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '50,000+', label: 'Happy Families' },
              { value: '500+', label: 'Retail Partners' },
              { value: '4.8/5', label: 'Average Rating' },
              { value: '20+', label: 'Years of Trust' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-brand-50 rounded-2xl py-6 px-4 border border-brand-200"
              >
                <div
                  className="text-3xl font-bold text-gold-600 mb-1 font-serif"
                >
                  {stat.value}
                </div>
                <div className="text-sm text-stone-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
