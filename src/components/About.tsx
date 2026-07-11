import { Leaf, Award, Building2, Users } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image collage with realistic photos */}
          <ScrollReveal animation="slide-right">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden h-48 shadow-lg border-2 border-gold-400/20 group">
                    <img
                      src="https://images.pexels.com/photos/13888402/pexels-photo-13888402.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Lush green rice paddy field in India"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden h-36 shadow-lg border-2 border-gold-400/20 group">
                    <img
                      src="https://images.pexels.com/photos/29798198/pexels-photo-29798198.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Farmer harvesting rice in a lush field"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="rounded-2xl overflow-hidden h-36 shadow-lg border-2 border-gold-400/20 group">
                    <img
                      src="https://images.pexels.com/photos/36346840/pexels-photo-36346840.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Close-up of uncooked white rice grains"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden h-48 shadow-lg border-2 border-gold-400/20 group">
                    <img
                      src="https://images.pexels.com/photos/24032590/pexels-photo-24032590.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Person working in a rice field"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-brand-800 text-white rounded-2xl p-5 shadow-2xl w-64 text-center border border-gold-500/30">
                <div className="text-3xl font-bold text-gold-300 font-serif">20+</div>
                <div className="text-sm text-brand-200 mt-1">Years of Excellence in Rice Trading</div>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal animation="slide-left" delay={150}>
            <div className="space-y-6 mt-8 lg:mt-0">
              <div>
                <span className="inline-block text-gold-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-gold-50 rounded-full border border-gold-200">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 font-serif">
                  Trusted Since Generations — M/s. Brunda Traders
                </h2>
                <div className="space-y-4 text-stone-600 leading-relaxed">
                  <p>
                    Founded in Ballari, Karnataka, M/s. Brunda Traders (YPR &amp; Sons) has been synonymous with
                    premium quality rice for over two decades. We source the finest paddy from the fertile fields
                    of Karnataka and process it at our state-of-the-art Padmavathi Rice Industries facility.
                  </p>
                  <p>
                    Our range of brands — <strong className="text-brand-700">Bullet Brand</strong>, <strong className="text-brand-700">Brunda Bullet</strong>,{' '}
                    <strong className="text-brand-700">Life Line</strong>, and <strong className="text-brand-700">Brunda Gold</strong> — cater to every household's need
                    for quality, taste, and value. Every bag that leaves our facility carries our promise of
                    purity and freshness.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Leaf,
                    title: 'Natural &amp; Pure',
                    desc: 'Sourced directly from farms, processed without harmful additives.',
                  },
                  {
                    icon: Award,
                    title: 'FSSAI Certified',
                    desc: 'All products carry FSSAI license No. 11220305000031.',
                  },
                  {
                    icon: Building2,
                    title: 'Own Mill',
                    desc: 'Padmavathi Rice Industries, Kunchan Road, Ballari.',
                  },
                  {
                    icon: Users,
                    title: 'Bulk Supply',
                    desc: 'Supplying homes, retailers &amp; institutions across Karnataka.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-ivory-50 rounded-xl p-4 border border-ivory-100 hover:border-gold-400/30 hover:shadow-sm transition-all duration-200 group"
                  >
                    <div className="w-9 h-9 bg-brand-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gold-400/20 transition-colors">
                      <item.icon size={18} className="text-brand-600 group-hover:text-gold-600" />
                    </div>
                    <h4
                      className="font-semibold text-brand-800 text-sm mb-1"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />
                    <p className="text-stone-500 text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: item.desc }} />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
