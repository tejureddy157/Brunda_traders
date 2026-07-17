import { useRef, useState } from 'react';
import { Camera, Maximize2, X } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

interface GalleryItem {
  src: string;
  title: string;
  caption: string;
  span?: boolean;
}

const galleryItems: GalleryItem[] = [
  {
    src: '/images/gallery/Rice.jpg',
    title: 'Golden Harvest',
    caption: 'Sun-kissed rice grains ready for milling',
    span: true,
  },
  {
    src: '/images/gallery/Rice_stock_photo__Image_of_crop,_indian,_market,_calories_-_3877854.jpg',
    title: 'Paddy Fields',
    caption: 'Lush green fields of Karnataka',
  },
  {
    src: '/images/gallery/download_(2).jpg',
    title: 'Traditional Processing',
    caption: 'Age-old wisdom meets modern quality',
  },
  {
    src: '/images/gallery/download_(3).jpg',
    title: 'Quality Grains',
    caption: 'Every grain inspected with care',
  },
  {
    src: '/images/gallery/download_(7).jpg',
    title: 'From the Source',
    caption: 'Direct from farmers to your family',
    span: true,
  },
];

function TiltCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`
    );
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowPos({ x: 50, y: 50 });
  };

  return (
    <div
      ref={ref}
      className={`group relative cursor-pointer ${item.span ? 'md:col-span-2 md:row-span-2' : ''}`}
      style={{
        transform,
        transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onOpen}
    >
      {/* Card */}
      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/20"
        style={{ transform: 'translateZ(40px)' }}
      >
        <img
          src={item.src}
          alt={item.title}
          className={`w-full ${item.span ? 'h-64 md:h-full md:min-h-[400px]' : 'h-64'} object-cover transition-transform duration-700 group-hover:scale-110`}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Glow follow effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(212,175,55,0.25) 0%, transparent 50%)`,
          }}
        />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5" style={{ transform: 'translateZ(60px)' }}>
          <h3 className="text-white text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            {item.title}
          </h3>
          <p className="text-white/70 text-sm mt-1">{item.caption}</p>
        </div>

        {/* Expand icon */}
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ transform: 'translateZ(80px)' }}>
          <Maximize2 size={16} className="text-white" />
        </div>

        {/* Gold corner accent */}
        <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 transition-all duration-500 rounded-tl-2xl" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 transition-all duration-500 rounded-br-2xl" />
      </div>
    </div>
  );
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-24 bg-gradient-to-b from-[#FAF7F2] to-[#F0EBE0] overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#2D6A4F]/8 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-[#D4AF37]/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#2D6A4F]/10 text-[#2D6A4F] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Camera size={15} />
              Our Gallery
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#031B12]" style={{ fontFamily: 'Playfair Display, serif' }}>
              The Journey of Every <span className="text-[#D4AF37]">Golden Grain</span>
            </h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              From verdant paddy fields to your dining table — witness the passion and precision behind every harvest.
            </p>
          </div>
        </ScrollReveal>

        {/* 3D Tilt Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[256px]">
          {galleryItems.map((item, i) => (
            <ScrollReveal key={i} animation="scale" delay={i * 100} className={item.span ? 'md:col-span-2 md:row-span-2' : ''}>
              <TiltCard item={item} onOpen={() => setLightbox(i)} />
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
            onClick={() => setLightbox(null)}
          >
            <X size={24} className="text-white" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryItems[lightbox].src}
              alt={galleryItems[lightbox].title}
              className="w-full rounded-2xl shadow-2xl border-2 border-[#D4AF37]/30"
            />
            <div className="text-center mt-6">
              <h3 className="text-white text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                {galleryItems[lightbox].title}
              </h3>
              <p className="text-white/60 text-lg mt-2">{galleryItems[lightbox].caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
