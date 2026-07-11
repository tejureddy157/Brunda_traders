import { useState, useEffect } from 'react';
import { ShoppingCart, MapPin, Clock, TrendingUp } from 'lucide-react';
import { ScrollReveal } from '../lib/animations';

const recentOrders = [
  { id: 1, product: 'Bullet Brand Kolam', qty: '25 kg', location: 'Ballari', time: '2 min ago' },
  { id: 2, product: 'Brunda Gold Sona Masoori', qty: '10 kg', location: 'Hospet', time: '5 min ago' },
  { id: 3, product: 'Life Line Sona Masoori', qty: '50 kg', location: 'Koppal', time: '12 min ago' },
  { id: 4, product: 'Basmati Premium', qty: '5 kg', location: 'Bellary City', time: '18 min ago' },
  { id: 5, product: 'Bullet Brand Kolam', qty: '100 kg', location: 'Sandur', time: '25 min ago' },
  { id: 6, product: 'Brunda Gold', qty: '50 kg', location: 'Hagaribommanahalli', time: '32 min ago' },
];

const stats = [
  { label: 'Orders Today', value: 47, change: '+12%' },
  { label: 'This Week', value: 312, change: '+8%' },
  { label: 'Kg Shipped Today', value: 1240, change: '+15%' },
];

export default function LiveOrderCounter() {
  const [displayOrders, setDisplayOrders] = useState<typeof recentOrders>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Simulate live order updates
  useEffect(() => {
    // Initial load
    setDisplayOrders(recentOrders.slice(0, 4));
    setTotalCount(47);
  }, []);

  // Cycle through orders
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setDisplayOrders(prev => {
        const currentIds = prev.map(o => o.id);
        const available = recentOrders.filter(o => !currentIds.includes(o.id));
        if (available.length > 0) {
          const randomOrder = available[Math.floor(Math.random() * available.length)];
          const newOrders = [randomOrder, ...prev.slice(0, 3)];
          return newOrders;
        }
        return prev;
      });

      // Increment total occasionally
      if (Math.random() > 0.7) {
        setTotalCount(prev => prev + 1);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section
      className="py-16 bg-white relative overflow-hidden"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-brand-600 font-semibold text-sm tracking-widest uppercase mb-3 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-200">
            <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
            Live Activity
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-serif">
            Orders Coming in <span className="text-gold-600">Real-Time</span>
          </h2>
        </div>
        </ScrollReveal>

        {/* Stats strip */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div className="grid grid-cols-3 gap-4 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-stone-50 rounded-xl border border-stone-100">
              <p className="text-2xl md:text-3xl font-bold text-brand-800 mb-1 font-serif">
                {stat.value.toLocaleString()}
              </p>
              <p className="text-stone-500 text-xs md:text-sm">{stat.label}</p>
              <span className="inline-flex items-center gap-1 text-brand-500 text-xs font-semibold mt-1">
                <TrendingUp size={12} />
                {stat.change}
              </span>
            </div>
          ))}
        </div>
        </ScrollReveal>

        {/* Live orders feed */}
        <ScrollReveal animation="fade-in" delay={200}>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="overflow-hidden py-2">
            <div className="flex gap-4 animate-marquee">
              {[...displayOrders, ...displayOrders].map((order, i) => (
                <div
                  key={`${order.id}-${i}`}
                  className="flex-shrink-0 w-72 bg-stone-50 rounded-xl border border-stone-100 p-4 hover:border-gold-400/30 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
                      <ShoppingCart size={18} className="text-brand-600" />
                    </div>
                    <span className="text-brand-500 text-xs font-semibold flex items-center gap-1">
                      <Clock size={10} />
                      {order.time}
                    </span>
                  </div>
                  <h4 className="font-bold text-brand-800 text-sm mb-1">{order.product}</h4>
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={10} />
                      {order.location}
                    </span>
                    <span className="bg-gold-500/20 text-gold-600 px-2 py-0.5 rounded-full font-medium">{order.qty}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Total orders counter */}
        <ScrollReveal animation="scale" delay={300}>
        <div className="flex justify-center mt-8">
          <div className="inline-flex items-center gap-3 bg-brand-800 text-white px-6 py-3 rounded-full ring-1 ring-gold-500/30">
            <ShoppingCart size={16} className="text-gold-400" />
            <span className="text-sm font-medium">
              <span className="text-gold-400 font-bold">{totalCount}</span> orders processed today
            </span>
          </div>
        </div>
        </ScrollReveal>

        {/* Trust note */}
        <p className="text-center text-stone-400 text-xs mt-4">
          Join thousands of families and businesses who trust Brunda Traders for premium rice.
        </p>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
