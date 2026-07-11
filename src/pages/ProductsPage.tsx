import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, CheckCircle2, Package, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';

const varieties = [
  { id: 'all', label: 'All Products' },
  { id: 'sona', label: 'Sona Masoori' },
  { id: 'jeera', label: 'Jeera Kolam' },
];

export default function ProductsPage() {
  const { addToCart, items: cartItems } = useCart();
  const [added, setAdded] = useState<number | null>(null);
  const [selectedVariety, setSelectedVariety] = useState('all');

  const filteredProducts = selectedVariety === 'all'
    ? products
    : products.filter((p) => {
        if (selectedVariety === 'sona') return p.name.toLowerCase().includes('sona') || p.name.includes('Life') || p.name.includes('Gold');
        if (selectedVariety === 'jeera') return p.name.toLowerCase().includes('bullet') || p.name.toLowerCase().includes('kolam');
        return true;
      });

  const handleAdd = (product: typeof products[0]) => {
    addToCart(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  const getQty = (id: number) => cartItems.find((i) => i.id === id)?.quantity ?? 0;
  const pct = (orig: number, price: number) => Math.round(((orig - price) / orig) * 100);

  return (
    <div className="bg-[#F5F5EE] min-h-screen">
      {/* Page header banner */}
      <div className="bg-[#1A4731] py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-[#A8D5B5] mb-3">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-medium">Products</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            Premium Rice Collection
          </h1>
          <p className="text-[#A8D5B5] text-sm">{filteredProducts.length} products available</p>
        </div>
      </div>

      {/* Gold accent strip */}
      <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#F0CF6D] to-[#D4AF37]" />

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex items-center gap-2 text-sm text-stone-500 font-medium">
            <SlidersHorizontal size={16} className="text-[#2D6A4F]" />
            Filter by:
          </div>
          <div className="flex flex-wrap gap-2">
            {varieties.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariety(v.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                  selectedVariety === v.id
                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F] shadow-md'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const qty = getQty(product.id);
            const isAdded = added === product.id;

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 group flex flex-col hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-stone-100 h-68 aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badge */}
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-[#D4AF37] text-[#1A4731] text-xs font-bold px-3 py-1 rounded-full shadow">
                      {product.badge}
                    </span>
                  )}

                  {/* Discount */}
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                    -{pct(product.originalPrice, product.price)}%
                  </span>

                  {/* Cart quantity bubble */}
                  {qty > 0 && (
                    <div className="absolute bottom-3 right-3 bg-[#2D6A4F] text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                      {qty}
                    </div>
                  )}
                </div>

                {/* Card content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-3">
                    <h3 className="font-bold text-lg text-[#1A4731] leading-tight mb-0.5" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {product.name}
                    </h3>
                    <p className="text-xs text-stone-500">{product.variety}</p>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12}
                        className={i < 5 ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-stone-300 fill-stone-300'}
                      />
                    ))}
                    <span className="text-xs text-stone-400 ml-1">(4.8)</span>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-1 mb-4">
                    {product.features.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-center gap-1 text-xs text-stone-500">
                        <CheckCircle2 size={10} className="text-[#2D6A4F] flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>

                  {/* Weight */}
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-4 bg-[#F5F5EE] rounded-lg px-3 py-2 border border-stone-100">
                    <Package size={12} className="text-[#2D6A4F]" />
                    <span>Net Weight:</span>
                    <span className="font-semibold text-[#1A4731]">{product.weight}</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4 mt-auto">
                    <span className="text-2xl font-bold text-[#1A4731]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Add to cart */}
                  <button
                    onClick={() => handleAdd(product)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      isAdded
                        ? 'bg-green-600 text-white scale-95'
                        : 'bg-[#2D6A4F] hover:bg-[#1A4731] text-white shadow-sm hover:shadow-md active:scale-95'
                    }`}
                  >
                    {isAdded ? (
                      <><CheckCircle2 size={16} /> Added to Cart!</>
                    ) : (
                      <><ShoppingCart size={16} /> Add to Cart</>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              to="/checkout"
              className="inline-flex items-center gap-3 bg-[#D4AF37] hover:bg-[#B8941A] text-[#1A4731] font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all text-base"
            >
              Proceed to Checkout ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
              <ArrowRight size={20} />
            </Link>
          </div>
        )}

        <p className="text-center text-stone-400 text-xs mt-10">
          Processed &amp; Packed by <span className="text-[#2D6A4F] font-medium">Padmavathi Rice Industries, Ballari</span>
          {' '}· Marketed by <span className="text-[#2D6A4F] font-medium">M/s. Brunda Traders, YPR &amp; Sons</span>
        </p>
      </div>
    </div>
  );
}
