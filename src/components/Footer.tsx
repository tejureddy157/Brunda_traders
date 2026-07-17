import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, ArrowUp } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About Us', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

const brands = [
  { name: 'Bullet Brand', variety: 'Jeera Kolam Rice', img: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_01_14_PM.png' },
  { name: 'Brunda Bullet', variety: 'Jeera Kolam Rice', img: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_41_04_PM.png' },
  { name: 'Life Line', variety: 'Sona Masoori', img: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_29_02_PM.png' },
  { name: 'Brunda Gold', variety: 'Sona Masoori', img: '/images/products/ChatGPT_Image_Jul_12,_2026,_01_21_53_PM.png' },
];

const socials = [
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-stone-400">
      {/* Gold top accent */}
      <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center shadow-lg ring-2 ring-gold-500/40">
              <span className="text-gold-400 font-bold text-base font-serif">YPR</span>
            </div>
            <div>
              <div className="font-bold text-white text-base font-serif">
                Brunda Traders
              </div>
              <div className="text-xs text-gold-500 font-semibold tracking-wider uppercase">Premium Rice Products</div>
            </div>
          </div>

          <p className="text-stone-500 text-sm leading-relaxed">
            M/s. Brunda Traders (YPR &amp; Sons) — supplying premium quality rice brands to households and
            businesses across Karnataka since 2000.
          </p>

          <div className="text-xs text-stone-600">
            <span className="text-gold-500 font-medium">FSSAI</span> Lic: 11220305000031
          </div>

          {/* Socials */}
          <div className="flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 bg-brand-800 hover:bg-gold-500 rounded-lg flex items-center justify-center text-stone-500 hover:text-brand-900 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-stone-500 hover:text-gold-400 text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-gold-500 rounded-full group-hover:w-2 transition-all" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our brands */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-widest">Our Brands</h4>
          <div className="space-y-3">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                to="/products"
                className="flex items-center gap-3 group hover:bg-brand-900 rounded-xl p-2 -m-2 transition-colors"
              >
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="w-10 h-10 object-cover rounded-lg flex-shrink-0 border border-brand-700"
                />
                <div>
                  <div className="text-sm font-medium text-stone-400 group-hover:text-gold-400 transition-colors">
                    {brand.name}
                  </div>
                  <div className="text-xs text-stone-600">{brand.variety}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-widest">Contact Us</h4>
          <div className="space-y-4">
            <div className="flex gap-3">
              <MapPin size={15} className="text-gold-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-stone-500 leading-relaxed">
                <div className="text-stone-300 font-medium">M/s. Brunda Traders</div>
                Reddy Street, B.D. Halli - 583 117,
                <br />Ballari (Tq.) &amp; (Dist), Karnataka
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin size={15} className="text-gold-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-stone-500 leading-relaxed">
                <div className="text-stone-300 font-medium">Padmavathi Rice Industries</div>
                Kunchan Road, Ballari - 583 102
              </div>
            </div>
            <a href="tel:+918123273979" className="flex gap-2 items-center text-sm text-stone-500 hover:text-gold-400 transition-colors group">
              <div className="w-7 h-7 bg-brand-800 rounded-lg flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                <Phone size={13} className="text-gold-500" />
              </div>
              +91 81232 73979
            </a>
            <a href="mailto:tejaswinireddy157@gmail.com" className="flex gap-2 items-center text-sm text-stone-500 hover:text-gold-400 transition-colors group">
              <div className="w-7 h-7 bg-brand-800 rounded-lg flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                <Mail size={13} className="text-gold-500" />
              </div>
              tejaswinireddy157@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-600 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} M/s. Brunda Traders, YPR &amp; Sons. All rights reserved.
            &nbsp;|&nbsp; <span className="text-gold-500">Jai Jawan Jai Kissan</span>
          </p>
          <div className="flex items-center gap-4">
            <span className="text-stone-700 text-xs">Processed at Padmavathi Rice Industries, Ballari</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-8 h-8 bg-brand-700 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors group"
              aria-label="Scroll to top"
            >
              <ArrowUp size={14} className="text-white group-hover:text-brand-900" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
