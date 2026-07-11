import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Phone, Mail } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface HeaderProps {
  onCartOpen: () => void;
}

const navLinks = [
  { label: 'Home', href: '/', hash: null },
  { label: 'Products', href: '/products', hash: null },
  { label: 'About Us', href: '/', hash: 'about' },
  { label: 'Bulk Calculator', href: '/', hash: 'bulk-calculator' },
  { label: 'AI Recommend', href: '/', hash: 'ai-recommendation' },
  { label: 'Contact', href: '/', hash: 'contact' },
];

export default function Header({ onCartOpen }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location]);

  const handleNavClick = useCallback((link: typeof navLinks[0]) => {
    setMobileOpen(false);

    if (link.hash) {
      if (location.pathname === '/') {
        const element = document.querySelector(`#${link.hash}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        navigate(`/#${link.hash}`);
      }
    }
  }, [location.pathname, navigate]);

  const isActive = (link: typeof navLinks[0]) => {
    if (link.href === '/' && !link.hash) return location.pathname === '/' && !location.hash;
    if (link.hash) return location.hash === `#${link.hash}`;
    return location.pathname.startsWith(link.href);
  };

  return (
    <>
      {/* Top bar - Deep forest green */}
      <div className="bg-brand-900 text-gold-400 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
          <span className="font-medium tracking-wide">
            M/s. Brunda Traders — A Quality Product from YPR Products
          </span>
          <div className="flex items-center gap-6">
            <a href="tel:+918123273979" className="flex items-center gap-1.5 hover:text-gold-200 transition-colors">
              <Phone size={13} />
              +91 81232 73979
            </a>
            <a href="mailto:tejaswinireddy157@gmail.com" className="flex items-center gap-1.5 hover:text-gold-200 transition-colors">
              <Mail size={13} />
              tejaswinireddy157@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 bg-white ${
          scrolled ? 'shadow-lg' : 'shadow-sm'
        } border-b border-stone-200`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-700 to-brand-900 flex items-center justify-center shadow-lg ring-2 ring-gold-500/30">
              <span className="text-gold-400 font-bold text-base leading-none font-serif">
                YPR
              </span>
            </div>
            <div>
              <div className="font-bold text-brand-800 text-base leading-tight font-serif">
                Brunda Traders
              </div>
              <div className="text-[11px] text-gold-600 font-semibold tracking-widest uppercase">
                Premium Rice Products
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              link.hash ? (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`text-sm font-medium transition-colors relative group ${
                    isActive(link) ? 'text-brand-600' : 'text-stone-600 hover:text-brand-600'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gold-500 transition-all duration-200 ${
                      isActive(link) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    isActive(link) ? 'text-brand-600' : 'text-stone-600 hover:text-brand-600'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gold-500 transition-all duration-200 ${
                      isActive(link) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            ))}
          </nav>

          {/* Cart button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onCartOpen}
              className="relative flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <ShoppingCart size={17} />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-gold-500 text-brand-900 text-xs rounded-full flex items-center justify-center font-bold shadow-md">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 text-stone-600 hover:text-brand-600 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-1 shadow-lg">
            <div className="flex items-center gap-3 py-3 border-b border-stone-100 mb-3 text-sm">
              <a href="tel:+918123273979" className="flex items-center gap-1.5 text-brand-600 font-medium">
                <Phone size={14} /> +91 81232 73979
              </a>
            </div>
            {navLinks.map((link) => (
              link.hash ? (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`w-full text-left flex items-center gap-2 text-stone-700 hover:text-brand-600 hover:bg-brand-50 font-medium py-2.5 px-3 rounded-xl transition-colors ${
                    isActive(link) ? 'bg-brand-50 text-brand-600' : ''
                  }`}
                >
                  {isActive(link) && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 text-stone-700 hover:text-brand-600 hover:bg-brand-50 font-medium py-2.5 px-3 rounded-xl transition-colors ${
                    isActive(link) ? 'bg-brand-50 text-brand-600' : ''
                  }`}
                >
                  {isActive(link) && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                  {link.label}
                </Link>
              )
            ))}
          </div>
        )}
      </header>
    </>
  );
}
