import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { MessageSquare, Check, X, RefreshCw, Phone, Send } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  total_amount: number;
  status: string;
  source: string;
  notes: string;
  created_at: string;
}

export default function WhatsAppOrders() {
  const { toast } = useOutletContext<any>();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('orders')
      .select('*')
      .in('source', ['whatsapp', 'phone'])
      .order('created_at', { ascending: false });
    setOrders(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    toast.success(`Order ${status}`);
    fetch();
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const openWhatsApp = (phone: string, orderNum: string, msg?: string) => {
    const text = msg ?? `Hello! Regarding your order ${orderNum} at M/s. Brunda Traders — `;
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const sendConfirmation = (order: Order) => {
    const msg = `Hello ${order.customer_name}! Your order ${order.order_number} has been ACCEPTED by M/s. Brunda Traders. Total: ₹${order.total_amount}. We will arrange delivery soon. Thank you!`;
    openWhatsApp(order.customer_phone, order.order_number, msg);
  };

  const sendInvoice = (order: Order) => {
    const msg = `Invoice for Order ${order.order_number}\nCustomer: ${order.customer_name}\nTotal Amount: ₹${order.total_amount}\nDate: ${new Date(order.created_at).toLocaleDateString('en-IN')}\n\nThank you for choosing M/s. Brunda Traders!`;
    openWhatsApp(order.customer_phone, order.order_number, msg);
  };

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    accepted: 'bg-amber-100 text-amber-700',
    preparing: 'bg-orange-100 text-orange-700',
    packed: 'bg-purple-100 text-purple-700',
    dispatched: 'bg-indigo-100 text-indigo-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  const stats = {
    total: orders.length,
    new: orders.filter((o) => o.status === 'new').length,
    accepted: orders.filter((o) => o.status === 'accepted').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>WhatsApp & Phone Orders</h1>
          <p className="text-stone-500 text-sm">Manage orders from WhatsApp and phone calls</p>
        </div>
        <button onClick={fetch} className="flex items-center gap-2 bg-white border border-stone-200 text-stone-600 px-4 py-2 rounded-xl text-sm hover:bg-stone-50">
          <RefreshCw size={15} />Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', val: stats.total, color: 'bg-stone-100 text-stone-700' },
          { label: 'New', val: stats.new, color: 'bg-blue-100 text-blue-700' },
          { label: 'In Progress', val: stats.accepted, color: 'bg-amber-100 text-amber-700' },
          { label: 'Delivered', val: stats.delivered, color: 'bg-green-100 text-green-700' },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-2xl p-4`}>
            <p className="text-2xl font-bold">{s.val}</p>
            <p className="text-xs font-medium opacity-75 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Cards grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-2xl border border-stone-100 h-48 animate-pulse" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-100 p-12 text-center text-stone-400">
          <MessageSquare size={48} className="mx-auto mb-3 opacity-30" />
          <p>No WhatsApp / phone orders yet</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-mono text-xs font-bold text-stone-600">{order.order_number}</p>
                  <p className="font-bold text-stone-800 mt-0.5">{order.customer_name}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColors[order.status] ?? 'bg-stone-100'}`}>
                  {order.status}
                </span>
              </div>

              <div className="space-y-1.5 text-sm text-stone-500 mb-4">
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-green-500" />
                  {order.customer_phone}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-semibold px-1.5 py-0.5 bg-stone-100 rounded text-stone-500">{order.source}</span>
                  <span className="text-xs">{new Date(order.created_at).toLocaleDateString('en-IN')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 pt-3 border-t border-stone-100">
                <p className="text-xs text-stone-400">Total Amount</p>
                <p className="text-lg font-bold text-amber-600">₹{(order.total_amount ?? 0).toLocaleString('en-IN')}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {order.status === 'new' && (
                  <>
                    <button onClick={() => { updateStatus(order.id, 'accepted'); sendConfirmation(order); }}
                      className="flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl text-xs font-semibold transition-colors">
                      <Check size={13} />Accept
                    </button>
                    <button onClick={() => updateStatus(order.id, 'cancelled')}
                      className="flex items-center justify-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-500 py-2 rounded-xl text-xs font-semibold transition-colors">
                      <X size={13} />Reject
                    </button>
                  </>
                )}
                <button onClick={() => openWhatsApp(order.customer_phone, order.order_number)}
                  className="flex items-center justify-center gap-1.5 bg-green-50 hover:bg-green-100 text-green-600 py-2 rounded-xl text-xs font-semibold transition-colors">
                  <MessageSquare size={13} />Contact
                </button>
                <button onClick={() => sendInvoice(order)}
                  className="flex items-center justify-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 rounded-xl text-xs font-semibold transition-colors">
                  <Send size={13} />Invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
