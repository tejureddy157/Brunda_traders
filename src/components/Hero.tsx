import { ArrowDown, Award, ShieldCheck, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0D2618 0%, #1A4731 30%, #2D6A4F 60%, #1A4731 100%)',
      }}
    >
      {/* Decorative overlay pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Bokeh glow effects */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#2D6A4F]/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-white space-y-6 fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F0CF6D] px-4 py-2 rounded-full text-sm font-medium">
              <Award size={15} />
              A Quality Product from YPR Products
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Premium Rice <br />
              <span className="text-gradient bg-gradient-to-r from-[#D4AF37] to-[#F0CF6D] bg-clip-text text-transparent">
                From Farm
              </span>
              <br /> to Your Table
            </h1>

            <p className="text-[#A8D5B5] text-lg leading-relaxed max-w-md">
              M/s. Brunda Traders brings you the finest quality rice — naturally grown, carefully processed, and packed
              fresh. Trusted by thousands of families across Karnataka.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10">
              {[
                { value: '20+', label: 'Years Experience' },
                { value: '50K+', label: 'Happy Families' },
                { value: '4', label: 'Premium Brands' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-[#D4AF37]">{stat.value}</div>
                  <div className="text-xs text-[#A8D5B5] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#products" className="bg-[#2D6A4F] hover:bg-[#D4AF37] hover:text-[#1A4731] text-white inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg">
                Shop Now
                <ArrowDown size={16} />
              </a>
              <a href="#contact" className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A4731] inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200">
                Get Quote
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2 text-[#A8D5B5] text-sm">
                <ShieldCheck size={16} className="text-[#D4AF37]" />
                FSSAI Certified
              </div>
              <div className="flex items-center gap-2 text-[#A8D5B5] text-sm">
                <Truck size={16} className="text-[#D4AF37]" />
                Pan-India Delivery
              </div>
            </div>
          </div>

          {/* Right — product images collage */}
          <div className="hidden md:block relative">
            <div className="grid grid-cols-2 gap-4">
              {[
                { src: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_01_14_PM.png', rotate: '-rotate-3', delay: '0ms' },
                { src: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_21_53_PM.png', rotate: 'rotate-2', delay: '100ms' },
                { src: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_29_02_PM.png', rotate: 'rotate-3', delay: '200ms' },
                { src: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_41_04_PM.png', rotate: '-rotate-2', delay: '300ms' },
              ].map((img, i) => (
                <div
                  key={i}
                  className={`${img.rotate} rounded-2xl overflow-hidden shadow-2xl hover:rotate-0 transition-all duration-500 cursor-pointer border-2 border-[#D4AF37]/30`}
                  style={{ animationDelay: img.delay }}
                >
                  <img
                    src={img.src}
                    alt="Premium Rice Product"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#1A4731] rounded-2xl px-5 py-3 shadow-xl">
              <div className="text-xs font-medium opacity-80">Net Weight</div>
              <div className="text-2xl font-bold">25-26 kg</div>
              <div className="text-xs opacity-80">Bulk Packs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#A8D5B5] animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
