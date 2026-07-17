import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Play, ChevronRight } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix, prefix = '', duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <div ref={ref}>{prefix}{count.toLocaleString('en-IN')}{suffix}</div>;
}

const stats = [
  { icon: '🌾', label: 'Years Experience', end: 20, suffix: '+' },
  { icon: '👨‍🌾', label: 'Trusted Farmers', end: 1000, suffix: '+' },
  { icon: '😊', label: 'Happy Customers', end: 50000, suffix: '+' },
  { icon: '🏭', label: 'Tons Processed/Year', end: 5000, suffix: '+' },
  { icon: '🚚', label: 'Districts Supplied', end: 12, suffix: '+' },
  { icon: '⭐', label: 'Quality Rating', end: 4, suffix: '.8★' },
];

export default function HeroCinematic() {
  const [scrollY, setScrollY] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  const bgImages = [
    '/images/gallery/Rice.jpg',
    '/images/gallery/Rice_stock_photo__Image_of_crop,_indian,_market,_calories_-_3877854.jpg',
    '/images/gallery/download_(2).jpg',
    '/images/gallery/download_(3).jpg',
    '/images/gallery/download_(7).jpg',
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* CINEMATIC HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Parallax background slideshow from gallery images */}
        <div className="absolute inset-0" style={{ transform: `translateY(${scrollY * 0.3}px) scale(1.1)` }}>
          {[
            '/images/gallery/Rice.jpg',
            '/images/gallery/Rice_stock_photo__Image_of_crop,_indian,_market,_calories_-_3877854.jpg',
            '/images/gallery/download_(2).jpg',
            '/images/gallery/download_(3).jpg',
            '/images/gallery/download_(7).jpg',
          ].map((src, i) => (
            <div
              key={src}
              className="absolute inset-0 transition-opacity duration-[2000ms]"
              style={{ opacity: bgIndex === i ? 1 : 0 }}
            >
              <img
                src={src}
                alt="Rice field and harvest"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* Gradient overlay for readability — deep emerald to dark */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(160deg, rgba(3,27,18,0.92) 0%, rgba(6,46,30,0.85) 40%, rgba(3,27,18,0.95) 100%)',
            }}
          />

          {/* Golden bokeh particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${Math.random() * 6 + 2}px`,
                  height: `${Math.random() * 6 + 2}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  background: `rgba(240,191,77,${Math.random() * 0.4 + 0.1})`,
                  animation: `floatUp ${Math.random() * 8 + 6}s ease-in-out ${Math.random() * 5}s infinite`,
                  filter: 'blur(1px)',
                }}
              />
            ))}
          </div>

          {/* Grain texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)"%3E%3C/svg%3E")',
              backgroundRepeat: 'repeat',
              backgroundSize: '128px 128px',
            }}
          />

          {/* Rice field silhouette */}
          <div
            className="absolute bottom-0 left-0 right-0 h-64 opacity-30"
            style={{
              background: 'linear-gradient(to top, #031B12 0%, transparent 100%)',
            }}
          />
          <svg
            className="absolute bottom-0 w-full opacity-20"
            viewBox="0 0 1440 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,120 C100,80 200,160 360,100 C520,40 640,140 800,90 C960,40 1080,120 1200,80 C1320,40 1400,100 1440,70 L1440,200 L0,200 Z"
              fill="#0E6644"
              opacity="0.4"
            />
            <path
              d="M0,150 C120,110 240,170 400,130 C560,90 680,160 840,120 C1000,80 1120,150 1280,110 C1380,85 1440,120 1440,120 L1440,200 L0,200 Z"
              fill="#031B12"
              opacity="0.6"
            />
          </svg>
        </div>

        {/* Hero content */}
        <div
          className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-center"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold-500/15 border border-gold-400/30 text-gold-300 px-5 py-2.5 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
            Established 2000 · Ballari, Karnataka
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6 font-serif"
          >
            From Our{' '}
            <span className="relative inline-block">
              <span
                className="relative z-10"
                style={{
                  background: 'linear-gradient(135deg, #F0BF4D 0%, #E0A028 50%, #C9810A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Farmers
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 8 Q75 2 150 8 Q225 14 298 6" stroke="#F0BF4D" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
              </svg>
            </span>
            <br />to Your Family
          </h1>

          <p className="text-stone-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Premium rice brands — naturally grown, stone-milled, and packed with care.
            Trusted by{' '}
            <span className="text-gold-300 font-semibold">50,000+ families</span> and
            <span className="text-gold-300 font-semibold"> 500+ businesses</span> across Karnataka.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200 shadow-lg shadow-gold-900/40 hover:shadow-gold-700/40 hover:scale-105"
            >
              Shop Premium Rice
              <ChevronRight size={18} />
            </a>
            <button
              onClick={() => setVideoPlaying(true)}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-8 py-4 rounded-2xl text-base transition-all duration-200 backdrop-blur-sm"
            >
              <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center">
                <Play size={14} className="text-white ml-0.5" />
              </div>
              Watch Our Story
            </button>
          </div>

          {/* Scroll hint */}
          <div className="flex flex-col items-center gap-2 text-stone-400 animate-bounce">
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
            <ArrowDown size={16} />
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory-50 to-transparent pointer-events-none" />
      </section>

      {/* ANIMATED COUNTER STRIP */}
      <section className="bg-brand-950 py-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #F0BF4D 0px, #F0BF4D 1px, transparent 1px, transparent 80px)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-gold-300 mb-1 font-serif">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                </div>
                <div className="text-stone-400 text-xs font-medium leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video modal */}
      {videoPlaying && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setVideoPlaying(false)}
        >
          <div className="relative w-full max-w-3xl aspect-video bg-brand-950 rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-4">
              <div className="w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center animate-pulse">
                <Play size={32} className="text-gold-300 ml-1" />
              </div>
              <p className="text-stone-400 text-sm">Our story video coming soon</p>
              <p className="text-stone-500 text-xs">Visit our mill at Kunchan Road, Ballari to see the process live</p>
            </div>
            <button onClick={() => setVideoPlaying(false)} className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30">✕</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes ambientShift {
          0% { opacity: 0.7; }
          50% { opacity: 0.9; }
          100% { opacity: 0.75; }
        }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
          50% { transform: translateY(-40px) scale(1.5); opacity: 0.6; }
        }
      `}</style>
    </>
  );
}
