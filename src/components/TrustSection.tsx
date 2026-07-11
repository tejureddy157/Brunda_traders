import { Shield, Award, Leaf, Clock, Users, TrendingUp } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const certifications = [
  { icon: '🏛️', name: 'FSSAI Licensed', desc: 'Food Safety & Standards Authority of India' },
  { icon: '✅', name: 'ISO 9001:2015', desc: 'Quality Management System Certified' },
  { icon: '🌿', name: 'Agni Mark', desc: 'AGMARK certified for quality' },
  { icon: '📋', name: 'GST Registered', desc: 'Valid business registration' },
];

const trustMetrics = [
  { value: '20+', label: 'Years of Trust', icon: Clock },
  { value: '50,000+', label: 'Happy Families', icon: Users },
  { value: '500+', label: 'Business Partners', icon: Award },
  { value: '5,000+', label: 'Tons Processed/Year', icon: TrendingUp },
];

const brands = [
  { name: 'Bullet Brand', tagline: 'Premium Kolam Rice' },
  { name: 'Brunda Bullet', tagline: 'Silver 4D Coating' },
  { name: 'Life Line', tagline: 'Everyday Value' },
  { name: 'Brunda Gold', tagline: 'Fine Sona Masoori' },
];

export default function TrustSection() {
  return (
    <section className="py-20 bg-stone-50 relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-30"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #d6d3d1 1px, transparent 0)', backgroundSize: '24px 24px' }} />

      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-200">
              <Shield size={14} className="text-gold-500" />
              Quality Assurance
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 font-serif">
              Trusted Across <span className="text-gold-600">Karnataka</span>
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto">
              For over two decades, Brunda Traders has been the trusted name for premium rice in Ballari and beyond.
            </p>
          </div>
        </ScrollReveal>

        {/* Certifications */}
        <ScrollReveal animation="fade-up" delay={100}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-white rounded-2xl border border-stone-100 p-5 text-center hover:shadow-lg hover:border-gold-400/30 transition-all group"
              >
                <span className="text-4xl mb-3 block">{cert.icon}</span>
                <h3 className="font-bold text-brand-800 text-sm mb-1">{cert.name}</h3>
                <p className="text-stone-400 text-xs leading-relaxed">{cert.desc}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Trust metrics */}
        <ScrollReveal animation="scale" delay={200}>
          <div className="bg-gradient-to-r from-brand-950 via-brand-800 to-brand-950 rounded-3xl p-8 md:p-10 mb-14 ring-1 ring-gold-500/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {trustMetrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <metric.icon className="text-gold-400 mx-auto mb-3" size={24} />
                  <p className="text-3xl md:text-4xl font-bold text-white mb-1 font-serif">
                    {metric.value}
                  </p>
                  <p className="text-brand-200 text-sm">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Brand showcase with image */}
        <ScrollReveal animation="fade-up" delay={100}>
          <div className="text-center">
            <h3 className="text-lg font-bold text-brand-800 mb-6">Our Premium Brands</h3>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {brands.map((brand) => (
                <div
                  key={brand.name}
                  className="group bg-white border border-stone-200 rounded-xl px-6 py-4 hover:border-gold-400/50 hover:shadow-md transition-all"
                >
                  <h4 className="font-bold text-brand-800 group-hover:text-gold-600 transition-colors">{brand.name}</h4>
                  <p className="text-stone-400 text-xs mt-0.5">{brand.tagline}</p>
                </div>
              ))}
            </div>

            {/* Realistic rice harvest image */}
            <div className="rounded-2xl overflow-hidden h-64 shadow-lg border-2 border-gold-400/20 group max-w-2xl mx-auto">
              <img
                src="https://images.pexels.com/photos/29798198/pexels-photo-29798198.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Farmer harvesting rice in a lush green field"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Business info */}
        <ScrollReveal animation="fade-up" delay={150}>
          <div className="mt-14 text-center">
            <div className="inline-block bg-brand-50 border border-brand-200 rounded-2xl p-6">
              <p className="text-stone-500 text-sm mb-1">Manufactured & Packaged at</p>
              <h4 className="font-bold text-brand-800 text-lg mb-2 font-serif">
                Padmavathi Rice Industries
              </h4>
              <p className="text-gold-600 text-sm font-medium">
                Kunchan Road, Bellary — Established 2000
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Trust badges row */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-6 text-stone-500 text-sm">
          <span className="flex items-center gap-2"><Leaf size={14} className="text-brand-500" /> Naturally Grown</span>
          <span className="flex items-center gap-2">💯 100% Quality Assured</span>
          <span className="flex items-center gap-2">🚚 Doorstep Delivery</span>
          <span className="flex items-center gap-2">📞 Customer Support</span>
        </div>
      </div>
    </section>
  );
}
