import { useState } from 'react';
import { Building2, ArrowRight, Check, Phone } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const benefits = [
  {
    icon: '💰',
    title: 'Wholesale Pricing',
    desc: 'Up to 20% off on bulk orders. The more you buy, the more you save.',
  },
  {
    icon: '🚚',
    title: 'Free Delivery',
    desc: 'Free delivery across 12+ districts in Karnataka for orders above 500kg.',
  },
  {
    icon: '📋',
    title: 'Credit Facility',
    desc: 'Monthly billing for regular customers. 30-day credit terms available.',
  },
  {
    icon: '📦',
    title: 'Custom Packaging',
    desc: 'Private label options with your brand. Bulk packs from 25kg to 50kg.',
  },
  {
    icon: '🔒',
    title: 'Consistent Supply',
    desc: 'Priority allocation during peak seasons. Never run out of stock.',
  },
  {
    icon: '📊',
    title: 'Volume Tracking',
    desc: 'Track your purchases, view invoices, and manage orders online.',
  },
];

const customerTypes = [
  { id: 'hotel', label: 'Hotel / Restaurant', icon: '🏨' },
  { id: 'catering', label: 'Catering Service', icon: '🥘' },
  { id: 'wholesale', label: 'Wholesale Distributor', icon: '🏪' },
  { id: 'retail', label: 'Retail Store', icon: '🛒' },
  { id: 'institution', label: 'Institution / Hostel', icon: '🏫' },
  { id: 'other', label: 'Other Business', icon: '🏢' },
];

export default function WholesalePortal() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    businessType: '',
    city: '',
    monthlyVolume: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-brand-50 to-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent" />
      <div className="absolute top-20 left-0 w-64 h-64 bg-gold-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-gold-100/30 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-gold-100 rounded-full border border-gold-200">
            <Building2 size={14} />
            Wholesale Partner Program
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-brand-900 mb-4 font-serif">
            Business? <span className="text-gold-600">We Deliver.</span>
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
            Join 500+ hotels, restaurants, and distributors who trust Brunda Traders for consistent quality and wholesale rates.
          </p>
        </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Benefits */}
          <ScrollReveal animation="slide-right">
          <div>
            <h3 className="text-xl font-bold text-brand-800 mb-6">Why Partner With Us?</h3>
            <div className="grid gap-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-stone-100 hover:shadow-md transition-shadow"
                >
                  <span className="text-2xl flex-shrink-0">{benefit.icon}</span>
                  <div>
                    <h4 className="font-bold text-brand-800 text-sm mb-1">{benefit.title}</h4>
                    <p className="text-stone-500 text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-brand-950 rounded-xl">
                <p className="text-2xl font-bold text-gold-400 mb-1 font-serif">500+</p>
                <p className="text-stone-400 text-xs">Business Partners</p>
              </div>
              <div className="text-center p-4 bg-brand-950 rounded-xl">
                <p className="text-2xl font-bold text-gold-400 mb-1 font-serif">12+</p>
                <p className="text-stone-400 text-xs">Districts Covered</p>
              </div>
              <div className="text-center p-4 bg-brand-950 rounded-xl">
                <p className="text-2xl font-bold text-gold-400 mb-1 font-serif">5000+</p>
                <p className="text-stone-400 text-xs">Tons/Year</p>
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Right - Registration form */}
          <ScrollReveal animation="slide-left" delay={150}>
          <div className="bg-white rounded-2xl border border-stone-200 shadow-xl p-6 md:p-8">
            {!submitted ? (
              <>
                <h3 className="text-xl font-bold text-brand-800 mb-2">Become a Wholesale Partner</h3>
                <p className="text-stone-500 text-sm mb-6">Fill out this form and our sales team will contact you within 24 hours.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-brand-700 text-sm font-medium mb-1">Contact Person Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-brand-700 text-sm font-medium mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                        placeholder="+91..."
                      />
                    </div>
                    <div>
                      <label className="block text-brand-700 text-sm font-medium mb-1">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                        placeholder="business@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-brand-700 text-sm font-medium mb-2">Business Type *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {customerTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, businessType: type.id })}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all ${
                            formData.businessType === type.id
                              ? 'bg-gold-100 border-2 border-gold-400 text-gold-700'
                              : 'bg-stone-50 border border-stone-200 text-stone-600 hover:border-gold-300'
                          }`}
                        >
                          <span>{type.icon}</span>
                          <span className="font-medium text-xs">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-brand-700 text-sm font-medium mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                        placeholder="e.g. Ballari"
                      />
                    </div>
                    <div>
                      <label className="block text-brand-700 text-sm font-medium mb-1">Monthly Volume</label>
                      <select
                        value={formData.monthlyVolume}
                        onChange={(e) => setFormData({ ...formData, monthlyVolume: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-stone-600"
                      >
                        <option value="">Select volume</option>
                        <option value="100-200">100-200 kg</option>
                        <option value="200-500">200-500 kg</option>
                        <option value="500-1000">500-1000 kg</option>
                        <option value="1000+">1000+ kg</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold-500 hover:bg-gold-600 text-brand-900 font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    Apply for Wholesale Account
                    <ArrowRight size={18} />
                  </button>
                </form>

                <p className="text-stone-400 text-xs text-center mt-4">
                  By submitting, you agree to be contacted by our sales team.
                </p>
              </>
            ) : (
              <div className="text-center py-8 animate-fadeIn">
                <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={32} className="text-brand-600" />
                </div>
                <h4 className="text-xl font-bold text-brand-800 mb-2">Application Received!</h4>
                <p className="text-stone-500 mb-6">
                  Thank you for your interest. Our sales team will contact you within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="tel:+918123273979"
                    className="inline-flex items-center justify-center gap-2 bg-brand-800 text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-900 transition-colors"
                  >
                    <Phone size={16} />
                    Call Us Now
                  </a>
                  <a
                    href="#products"
                    className="inline-flex items-center justify-center gap-2 border border-gold-500 text-gold-600 px-6 py-3 rounded-xl font-medium hover:bg-gold-50 transition-colors"
                  >
                    View Products
                  </a>
                </div>
              </div>
            )}
          </div>
          </ScrollReveal>
        </div>

        {/* Bottom trust bar */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div className="mt-16 flex flex-wrap justify-center gap-4 md:gap-8 text-stone-500 text-sm">
          <span className="flex items-center gap-2"><Check size={14} className="text-brand-600" /> FSSAI Certified</span>
          <span className="flex items-center gap-2"><Check size={14} className="text-brand-600" /> GST Invoice Provided</span>
          <span className="flex items-center gap-2"><Check size={14} className="text-brand-600" /> 20+ Years Experience</span>
          <span className="flex items-center gap-2"><Check size={14} className="text-brand-600" /> 500+ Happy Businesses</span>
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}
