import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, SendHorizonal, CheckCircle2, Package, User, Building } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const contactInfo = [
  {
    icon: Phone,
    label: 'Customer Care',
    value: '+91 81232 73979',
    sub: 'WhatsApp available',
    href: 'tel:+918123273979',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'tejaswinireddy157@gmail.com',
    sub: 'Quick response guaranteed',
    href: 'mailto:tejaswinireddy157@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Marketed By',
    value: 'M/s. Brunda Traders',
    sub: 'Reddy Street, B.D. Halli - 583 117, Ballari (Tq.) & (Dist)',
    href: '#',
  },
  {
    icon: Building,
    label: 'Processed By',
    value: 'Padmavathi Rice Industries',
    sub: 'Kunchan Road, Ballari - 583 102',
    href: '#',
  },
];

const riceVarieties = [
  'Bullet Brand - Jeera Rice 26kg',
  'Brunda Bullet - Jeera Rice 25kg',
  'Life Line - Sona Masoori 26kg',
  'Brunda Gold - Sona Masoori 26kg',
  'Mixed / Multiple Varieties',
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    product: '',
    quantity: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-200">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 font-serif">
              Request a Quote or Enquiry
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              Whether you need a single bag or a truckload — we're here to help. Fill out the form and
              our team will respond within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <ScrollReveal animation="slide-right" className="lg:col-span-2 space-y-4">
            <div className="bg-gradient-to-br from-brand-800 to-brand-950 rounded-2xl p-7 text-white">
              <h3
                className="text-xl font-bold mb-6 text-gold-400 font-serif"
              >
                Contact Information
              </h3>
              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex gap-3 group hover:bg-white/10 rounded-xl p-2 -m-2 transition-colors"
                  >
                    <div className="w-10 h-10 bg-gold-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-gold-500/40 transition-colors">
                      <item.icon size={18} className="text-gold-400" />
                    </div>
                    <div>
                      <div className="text-xs text-gold-400 font-medium">{item.label}</div>
                      <div className="text-sm font-semibold text-white mt-0.5">{item.value}</div>
                      <div className="text-xs text-brand-200 mt-0.5 leading-relaxed">{item.sub}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs text-brand-200 leading-relaxed">
                  <span className="text-gold-400 font-medium">FSSAI Lic. No.</span> 11220305000031
                  <br />
                  <span className="text-gold-400 font-medium">Jai Jawan Jai Kissan</span> — We support Indian farmers.
                </p>
              </div>
            </div>

            {/* Brands logos strip */}
            <div className="bg-stone-50 rounded-2xl p-5 border border-stone-100">
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">Our Brands</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'Bullet Brand', color: 'bg-brand-950 text-gold-400' },
                  { name: 'Brunda Bullet', color: 'bg-brand-800 text-gold-300' },
                  { name: 'Life Line', color: 'bg-brand-600 text-white' },
                  { name: 'Brunda Gold', color: 'bg-gold-500 text-brand-900' },
                ].map((brand) => (
                  <div
                    key={brand.name}
                    className={`${brand.color} text-center text-xs font-bold py-2.5 px-2 rounded-xl`}
                  >
                    {brand.name}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Enquiry form */}
          <ScrollReveal animation="slide-left" className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-16 bg-brand-50 rounded-2xl border border-brand-200 px-8">
                <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-brand-600" />
                </div>
                <h3
                  className="text-2xl font-bold text-brand-800 font-serif"
                >
                  Enquiry Received!
                </h3>
                <p className="text-stone-500 max-w-md">
                  Thank you for reaching out to Brunda Traders. Our team will contact you at{' '}
                  <strong className="text-brand-600">{form.phone || form.email}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', product: '', quantity: '', message: '' }); }}
                  className="bg-brand-600 hover:bg-brand-700 text-white mt-2 text-sm px-6 py-2.5 rounded-xl font-semibold transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-stone-50 rounded-2xl p-7 border border-stone-100 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        name="phone"
                        required
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-brand-800 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Product */}
                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Product <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Package size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                      <select
                        name="product"
                        required
                        value={form.product}
                        onChange={handleChange}
                        className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all appearance-none"
                      >
                        <option value="">Select product</option>
                        {riceVarieties.map((v) => (
                          <option key={v} value={v}>{v}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Quantity (bags) <span className="text-red-400">*</span>
                    </label>
                    <input
                      name="quantity"
                      required
                      type="number"
                      min="1"
                      value={form.quantity}
                      onChange={handleChange}
                      placeholder="e.g. 10"
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-brand-800 mb-1.5">
                    Additional Message
                  </label>
                  <div className="relative">
                    <MessageSquare size={16} className="absolute left-3 top-3.5 text-stone-400" />
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Delivery location, preferred packaging, any special requirements..."
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    <>
                      <SendHorizonal size={16} />
                      Send Enquiry
                    </>
                  )}
                </button>

                <p className="text-xs text-stone-400 text-center">
                  By submitting, you agree to be contacted by M/s. Brunda Traders representatives.
                </p>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
