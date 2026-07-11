import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Package, Clock, CheckCircle, Truck, XCircle, Phone, MapPin } from 'lucide-react';

const statusSteps = [
  { key: 'waiting_whatsapp_confirmation', label: 'Waiting Confirmation', icon: Clock },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'processing', label: 'Processing', icon: Package },
  { key: 'packed', label: 'Packed', icon: Package },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
];

const statusLabels: Record<string, { label: string; color: string; bg: string }> = {
  waiting_whatsapp_confirmation: { label: 'Pending Confirmation', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  confirmed: { label: 'Confirmed', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  processing: { label: 'Processing', color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
  packed: { label: 'Packed', color: 'text-indigo-700', bg: 'bg-indigo-50 border-indigo-200' },
  out_for_delivery: { label: 'Out for Delivery', color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200' },
  delivered: { label: 'Delivered', color: 'text-[#2D6A4F]', bg: 'bg-[#E8F5EE] border-[#A8D5B5]' },
  cancelled: { label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-50 border-red-200' },
};

export default function OrderTrackingPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<any | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const digits = query.replace(/\D/g, '');
      const isPhone = digits.length === 10;
      const param = isPhone
        ? `customer_phone=eq.+91${digits}`
        : `id=eq.${query.trim()}`;

      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/whatsapp_orders?${param}&order=created_at.desc&limit=1`,
        {
          headers: {
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY!,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
        }
      );
      const data = await res.json();
      if (!data.length) {
        setError('No orders found. Check your order ID or phone number and try again.');
      } else {
        setOrder(data[0]);
      }
    } catch {
      setError('Something went wrong. Please try again or contact support.');
    }

    setLoading(false);
  };

  const stepIndex = order ? Math.max(0, statusSteps.findIndex((s) => s.key === order.order_status)) : -1;
  const statusMeta = order ? (statusLabels[order.order_status] ?? { label: order.order_status, color: 'text-stone-600', bg: 'bg-stone-50 border-stone-200' }) : null;

  return (
    <div className="bg-[#F5F5EE] min-h-screen">
      {/* Page header */}
      <div className="bg-[#1A4731] py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-[#A8D5B5] mb-3">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-medium">Track Order</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            Track Your Order
          </h1>
          <p className="text-[#A8D5B5] text-sm">Enter your mobile number or order ID to check order status.</p>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#F0CF6D] to-[#D4AF37]" />

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Search form */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 md:p-8 mb-8">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Phone number (e.g. 9876543210) or Order ID"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="bg-[#2D6A4F] hover:bg-[#1A4731] disabled:bg-[#A8D5B5] text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              {loading ? 'Searching...' : 'Track'}
            </button>
          </form>
          <p className="text-xs text-stone-400 mt-3">
            Example: Enter your 10-digit mobile used at checkout, or the order ID from your confirmation.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <XCircle size={20} className="text-red-500 flex-shrink-0" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Order details */}
        {order && (
          <div className="space-y-5 animate-fadeIn">
            {/* Status card */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-[#1A4731] text-lg">Order Status</h2>
                {statusMeta && (
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusMeta.bg} ${statusMeta.color}`}>
                    {statusMeta.label}
                  </span>
                )}
              </div>

              {/* Progress steps */}
              <div className="relative">
                {/* Track line */}
                <div className="absolute top-5 left-5 right-5 h-0.5 bg-stone-200">
                  <div
                    className="h-full bg-gradient-to-r from-[#2D6A4F] to-[#D4AF37] transition-all"
                    style={{ width: stepIndex >= 0 ? `${(stepIndex / (statusSteps.length - 1)) * 100}%` : '0%' }}
                  />
                </div>
                <div className="flex justify-between relative z-10">
                  {statusSteps.map((step, idx) => {
                    const active = idx <= stepIndex;
                    const Icon = step.icon;
                    return (
                      <div key={step.key} className="flex flex-col items-center gap-2">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          active
                            ? 'bg-[#2D6A4F] text-white shadow-md'
                            : 'bg-stone-100 text-stone-400'
                        }`}>
                          <Icon size={17} />
                        </div>
                        <span className={`text-xs text-center hidden sm:block max-w-[60px] ${active ? 'text-[#1A4731] font-semibold' : 'text-stone-400'}`}>
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {order.order_status === 'waiting_whatsapp_confirmation' && (
                <div className="mt-6 bg-[#FDF6DC] border border-[#D4AF37]/40 rounded-xl p-4">
                  <p className="text-[#7A5A10] text-sm">
                    Your order is awaiting confirmation. Our team will contact you on WhatsApp within a few hours.
                  </p>
                </div>
              )}
            </div>

            {/* Order items */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
              <h2 className="font-bold text-[#1A4731] text-lg mb-5">Order Details</h2>

              <div className="grid sm:grid-cols-2 gap-4 text-sm mb-5">
                <div>
                  <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Order Date</p>
                  <p className="font-medium text-stone-800">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'long', year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Customer</p>
                  <p className="font-medium text-stone-800">{order.customer_name}</p>
                  <p className="text-stone-500 text-xs">{order.customer_phone}</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-stone-100">
                {order.items?.map((item: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between bg-[#F5F5EE] rounded-xl p-3">
                    <div>
                      <p className="font-semibold text-[#1A4731] text-sm">{item.product_name}</p>
                      <p className="text-xs text-stone-400">{item.product_weight} × {item.quantity}</p>
                    </div>
                    <p className="font-bold text-[#1A4731]">
                      ₹{item.total_price?.toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-stone-200 flex justify-between items-center">
                <span className="font-semibold text-stone-700">Grand Total</span>
                <span className="text-xl font-bold text-[#1A4731]">
                  ₹{order.total_amount?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Delivery address */}
            {order.customer_address && (
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
                <h2 className="font-bold text-[#1A4731] text-lg mb-3 flex items-center gap-2">
                  <MapPin size={18} className="text-[#D4AF37]" />
                  Delivery Address
                </h2>
                <p className="text-stone-600 text-sm">{order.customer_address}</p>
                <p className="text-stone-500 text-sm">{order.customer_city}, {order.customer_state} - {order.customer_pincode}</p>
              </div>
            )}

            {/* Help */}
            <div className="text-center py-4">
              <p className="text-stone-400 text-sm mb-3">Need help with your order?</p>
              <a
                href={`https://wa.me/918123273979?text=${encodeURIComponent(`Hi, I need help with my order. Customer: ${order.customer_name}, Phone: ${order.customer_phone}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <Phone size={16} />
                Contact on WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!order && !error && !loading && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-[#E8F5EE] flex items-center justify-center mx-auto mb-5">
              <Package size={36} className="text-[#2D6A4F]" />
            </div>
            <p className="text-stone-500">Enter your mobile number or order ID above to track your order.</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.35s ease-out; }
      `}</style>
    </div>
  );
}
