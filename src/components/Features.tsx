import { Flame, Leaf, Shield, Truck, Clock, HeartHandshake, BadgeCheck, Sprout } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const features = [
  {
    icon: Sprout,
    title: 'Farm Fresh Grains',
    description:
      'Paddy sourced directly from Karnataka farmers, ensuring freshness and traceability from seed to sack.',
    iconBg: 'bg-brand-100',
    iconColor: 'text-brand-600',
  },
  {
    icon: Shield,
    title: 'FSSAI Certified',
    description:
      'Full compliance with Indian food safety standards. License No. 11220305000031 issued by FSSAI.',
    iconBg: 'bg-gold-100',
    iconColor: 'text-gold-600',
  },
  {
    icon: Flame,
    title: 'Perfect for Cooking',
    description:
      'Our rice varieties are selected for aroma, grain length, and cooking consistency — every meal, every time.',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Leaf,
    title: '100% Natural',
    description:
      'No artificial polishing agents, no chemical additives. Pure, natural rice the way nature intended it.',
    iconBg: 'bg-brand-100',
    iconColor: 'text-brand-600',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    description:
      'We ship across Karnataka and pan-India. Bulk orders welcome — call us for customized logistics.',
    iconBg: 'bg-gold-100',
    iconColor: 'text-gold-600',
  },
  {
    icon: BadgeCheck,
    title: 'Silver 4D Packaging',
    description:
      'Our flagship Bullet Brand uses New Silver Coated 4D packs to preserve freshness for longer shelf life.',
    iconBg: 'bg-stone-100',
    iconColor: 'text-stone-600',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted by 50,000+',
    description:
      'Over 50,000 happy families and hundreds of retailers across Karnataka trust our brands daily.',
    iconBg: 'bg-brand-100',
    iconColor: 'text-brand-600',
  },
  {
    icon: Clock,
    title: '24hr Customer Support',
    description:
      'Reach us anytime at +91 81232 73979. We respond within hours.',
    iconBg: 'bg-gold-100',
    iconColor: 'text-gold-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-200">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 font-serif">
              The Brunda Traders Advantage
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              We don't just sell rice — we deliver a promise of quality, health, and value with every bag.
            </p>
          </div>
        </ScrollReveal>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} animation="fade-up" delay={index * 80}>
              <div
                className="bg-white rounded-2xl p-6 border border-stone-100 hover:border-gold-400/30 hover:shadow-lg transition-all duration-300 group cursor-default hover-lift"
              >
                <div
                  className={`w-11 h-11 ${feature.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}
                >
                  <feature.icon size={22} className={feature.iconColor} />
                </div>
                <h3 className="font-bold text-brand-800 mb-2 text-base">{feature.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA banner with realistic rice field image */}
        <ScrollReveal animation="scale">
          <div className="mt-14 rounded-3xl overflow-hidden relative text-center py-16 px-4">
            <img
              src="https://images.pexels.com/photos/13888402/pexels-photo-13888402.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Rice paddy field in India"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(3,27,18,0.92) 0%, rgba(10,74,48,0.85) 50%, rgba(3,27,18,0.92) 100%)' }}
            />
            <div className="relative z-10">
              <h3
                className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif"
              >
                Ready to Order in Bulk?
              </h3>
              <p className="text-brand-200 mb-8 max-w-lg mx-auto">
                We supply to retailers, hotels, restaurants, and institutions. Get exclusive wholesale pricing
                tailored to your volume requirements.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#contact"
                  className="bg-gold-500 hover:bg-gold-400 text-brand-900 font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-lg"
                >
                  Get Bulk Quote
                </a>
                <a
                  href="tel:+918123273979"
                  className="border-2 border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-brand-900 font-semibold px-8 py-3.5 rounded-xl transition-all"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
