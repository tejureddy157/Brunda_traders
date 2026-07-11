import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    icon: '👨‍🌾',
    title: 'Farmer Selection',
    subtitle: 'Trusted Partnerships',
    desc: 'We partner with 1,000+ verified paddy farmers across Karnataka — ensuring fair prices and premium paddy varieties.',
    color: 'from-brand-600 to-brand-800',
    stat: '1,000+ Farmers',
    image: 'https://images.pexels.com/photos/13061059/pexels-photo-13061059.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '🌾',
    title: 'Paddy Procurement',
    subtitle: 'Direct from Fields',
    desc: 'Fresh-harvested paddy is procured directly from farms, cutting out middlemen to ensure quality and cost efficiency.',
    color: 'from-brand-600 to-brand-800',
    stat: '5,000+ Tons/Year',
    image: 'https://images.pexels.com/photos/13888402/pexels-photo-13888402.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '🧹',
    title: 'Cleaning & Sorting',
    subtitle: 'Zero Impurities',
    desc: 'Multi-stage cleaning removes dust, stones, and foreign particles using advanced vibratory separators and destoners.',
    color: 'from-gold-500 to-gold-600',
    stat: '99.9% Pure',
    image: 'https://images.pexels.com/photos/17502263/pexels-photo-17502263.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '☀️',
    title: 'Drying',
    subtitle: 'Perfect Moisture',
    desc: 'Paddy is carefully sun-dried and mechanically dried to achieve optimal 12–14% moisture content for milling.',
    color: 'from-gold-500 to-gold-600',
    stat: '12-14% Moisture',
    image: 'https://images.pexels.com/photos/6086556/pexels-photo-6086556.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '⚙️',
    title: 'Rice Milling',
    subtitle: 'Modern Mill',
    desc: 'Our Padmavathi Rice Industries mill uses modern hullers and whiteners to produce perfectly milled rice grains.',
    color: 'from-brand-600 to-brand-800',
    stat: 'Modern 2-Stage Mill',
    image: 'https://images.pexels.com/photos/5262433/pexels-photo-5262433.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '✨',
    title: 'Polishing',
    subtitle: 'Premium Shine',
    desc: 'Rice is polished to remove bran layers, giving it that clean white look. Our Bullet Brand uses silver 4D coating.',
    color: 'from-gold-500 to-gold-600',
    stat: 'Silver 4D Coating',
    image: 'https://images.pexels.com/photos/36346840/pexels-photo-36346840.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '🔬',
    title: 'Quality Testing',
    subtitle: 'FSSAI Certified',
    desc: 'Every batch undergoes rigorous quality testing for moisture, aroma, grain length, and purity before packaging.',
    color: 'from-brand-600 to-brand-800',
    stat: 'FSSAI Certified',
    image: 'https://images.pexels.com/photos/17502263/pexels-photo-17502263.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '📦',
    title: 'Premium Packaging',
    subtitle: 'Fresh-Locked',
    desc: 'Packed in tamper-proof, moisture-resistant bags ranging from 1kg to 50kg. Bulk 4D silver packs for premium brands.',
    color: 'from-gold-500 to-gold-600',
    stat: '1 kg – 50 kg Packs',
    image: 'https://images.pexels.com/photos/5262430/pexels-photo-5262430.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    icon: '🚚',
    title: 'Delivered to You',
    subtitle: 'Across Karnataka',
    desc: 'From Ballari to your doorstep — we supply retail stores, wholesalers, hotels, and families across 12+ districts.',
    color: 'from-brand-600 to-brand-800',
    stat: '12+ Districts',
    image: 'https://images.pexels.com/photos/24032590/pexels-photo-24032590.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

function StepCard({ step, index, visible }: { step: typeof steps[0]; index: number; visible: boolean }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`relative flex items-center gap-6 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Content card with image */}
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
        <div className={`bg-white rounded-2xl overflow-hidden border border-ivory-100 shadow-md hover:shadow-xl hover:border-gold-400/30 transition-all duration-300 group ${isEven ? 'md:ml-auto' : ''} max-w-sm`}>
          {/* Realistic image */}
          <div className="h-32 overflow-hidden bg-ivory-100 relative">
            <img
              src={step.image}
              alt={step.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 to-transparent" />
            <span className="absolute top-2 right-2 text-2xl">{step.icon}</span>
          </div>
          <div className="p-5">
            <div className={`flex items-start gap-3 mb-3 ${isEven ? 'md:flex-row-reverse' : ''}`}>
              <div>
                <h3 className="font-bold text-brand-800 text-base font-serif">{step.title}</h3>
                <span className="text-xs text-gold-600 font-semibold">{step.subtitle}</span>
              </div>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
            <div className="mt-3 pt-3 border-t border-ivory-100">
              <span className="inline-block bg-brand-50 text-brand-600 text-xs font-bold px-3 py-1 rounded-full">{step.stat}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Center dot + connector */}
      <div className="relative flex flex-col items-center flex-shrink-0 w-12">
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-sm shadow-lg z-10 relative ring-2 ring-gold-400/30`}>
          {index + 1}
        </div>
      </div>

      {/* Empty space for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export default function ProcessTimeline() {
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleSteps((prev) => new Set([...prev, i]));
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-ivory-50 to-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold-500/40 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-gold-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-gold-50 rounded-full border border-gold-200">
            Our Process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-brand-900 mb-4 font-serif">
            Farm to Table — <span className="text-gradient">Step by Step</span>
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
            Every grain of Brunda rice goes through 9 meticulous steps before it reaches your kitchen.
            This is our promise of quality.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6">
          {steps.map((step, i) => (
            <div key={step.title} ref={(el) => { refs.current[i] = el; }}>
              <StepCard step={step} index={i} visible={visibleSteps.has(i)} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <div className="inline-flex items-center gap-3 bg-brand-800 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg ring-1 ring-gold-500/30">
            <span className="text-2xl">🏭</span>
            Processed at Padmavathi Rice Industries, Kunchan Road, Ballari
          </div>
        </div>
      </div>
    </section>
  );
}
