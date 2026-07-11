import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { ScrollReveal } from '../lib/animations';

export default function Products() {
  const [added, setAdded] = useState<number | null>(null);
  const { addToCart, items: cartItems } = useCart();

  const handleAdd = (product: typeof products[0]) => {
    addToCart(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  const getQty = (id: number) => cartItems.find((i) => i.id === id)?.quantity ?? 0;
  const pct = (orig: number, price: number) => Math.round(((orig - price) / orig) * 100);

  return (
    <section id="products" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-600 font-semibold text-xs tracking-widest uppercase mb-3 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-200">
              Our Collection
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-brand-900 mb-4 font-serif">
              Premium Rice <span className="text-brand-600">Brands</span>
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              Carefully sourced and processed by Padmavathi Rice Industries, Ballari. Each brand represents
              a commitment to purity, taste, and nutrition.
            </p>
          </div>
        </ScrollReveal>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => {
            const qty = getQty(product.id);
            const isAdded = added === product.id;

            return (
              <ScrollReveal key={product.id} animation="fade-up" delay={index * 100}>
                <div
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 group flex flex-col hover:shadow-xl hover:border-gold-400/30 transition-all duration-300"
                >
                {/* Image */}
                <div className="relative overflow-hidden bg-stone-100 aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-gold-500 text-brand-900 text-xs font-bold px-3 py-1 rounded-full shadow">
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-brand-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                    -{pct(product.originalPrice, product.price)}%
                  </span>
                  {qty > 0 && (
                    <div className="absolute bottom-3 right-3 bg-brand-600 text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                      {qty}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-2">
                    <h3 className="font-bold text-lg text-brand-800 leading-tight mb-0.5 font-serif">
                      {product.name}
                    </h3>
                    <p className="text-xs text-stone-500">{product.variety}</p>
                  </div>

                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="text-gold-500 fill-gold-500" />
                    ))}
                    <span className="text-xs text-stone-400 ml-1">(4.8)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1 mb-3">
                    {product.features.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-center gap-1 text-xs text-stone-500">
                        <CheckCircle2 size={10} className="text-brand-500 flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-3 bg-stone-50 rounded-lg px-3 py-2 border border-stone-100">
                    <Package size={11} className="text-brand-500" />
                    Net Weight: <span className="font-semibold text-brand-700">{product.weight}</span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-3 mt-auto">
                    <span className="text-2xl font-bold text-brand-800">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-medium text-brand-600 bg-brand-50 px-1.5 py-0.5 rounded">
                      Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      isAdded
                        ? 'bg-success-500 text-white scale-95'
                        : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm hover:shadow-md active:scale-95'
                    }`}
                  >
                    {isAdded ? (
                      <><CheckCircle2 size={15} /> Added!</>
                    ) : (
                      <><ShoppingCart size={15} /> Add to Cart</>
                    )}
                  </button>
                </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal animation="fade-up">
          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white font-semibold px-7 py-3 rounded-xl transition-all duration-200"
            >
              View Full Collection
              <ArrowRight size={16} />
            </Link>
          </div>
        </ScrollReveal>

        <p className="text-center text-stone-400 text-xs mt-8">
          Processed &amp; Packed by{' '}
          <span className="text-brand-600 font-medium">Padmavathi Rice Industries, Ballari</span>.
          Marketed by{' '}
          <span className="text-brand-600 font-medium">M/s. Brunda Traders, YPR &amp; Sons</span>.
        </p>
      </div>
    </section>
  );
}
