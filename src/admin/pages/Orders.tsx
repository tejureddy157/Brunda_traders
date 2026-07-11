import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Search, Filter, Eye, Check, X, Printer, MessageSquare,
  ChevronDown, RefreshCw, Plus, Phone,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  total_amount: number;
  subtotal: number;
  delivery_charges: number;
  status: string;
  payment_status: string;
  source: string;
  notes: string;
  created_at: string;
}

const ORDER_STATUSES = ['new', 'accepted', 'preparing', 'packed', 'dispatched', 'delivered', 'cancelled'];

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700 border-blue-200',
  accepted: 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30',
  preparing: 'bg-orange-100 text-orange-700 border-orange-200',
  packed: 'bg-purple-100 text-purple-700 border-purple-200',
  dispatched: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  delivered: 'bg-[#E8F5EE] text-[#2D6A4F] border-[#A8D5B5]',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

const paymentColors: Record<string, string> = {
  pending: 'text-[#D4AF37]',
  paid: 'text-[#2D6A4F]',
  partial: 'text-orange-600',
  refunded: 'text-red-600',
};

export default function Orders() {
  const { toast } = useOutletContext<any>();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    let q = supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (statusFilter !== 'all') q = q.eq('status', statusFilter);
    const { data, error } = await q;
    if (error) toast.error('Failed to load orders');
    else setOrders(data ?? []);
    setLoading(false);
  }, [statusFilter, toast]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const updateStatus = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', orderId);
    if (error) {
      toast.error('Update failed', error.message);
    } else {
      toast.success('Order updated', `Status changed to ${newStatus}`);
      fetchOrders();
      if (selectedOrder?.id === orderId) setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
    setUpdatingId(null);
  };

  const updatePayment = async (orderId: string, paymentStatus: string) => {
    await supabase.from('orders').update({ payment_status: paymentStatus }).eq('id', orderId);
    toast.success('Payment status updated');
    fetchOrders();
  };

  const openWhatsApp = (phone: string, orderNum: string) => {
    const msg = encodeURIComponent(`Hello! Your order ${orderNum} has been confirmed by M/s. Brunda Traders. We will contact you shortly.`);
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${msg}`, '_blank');
  };

  const filtered = orders.filter(
    (o) =>
      o.order_number.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_phone.includes(search)
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0D2618]" style={{ fontFamily: 'Playfair Display, serif' }}>Order Management</h1>
          <p className="text-stone-500 text-sm">{orders.length} total orders</p>
        </div>
        <button onClick={fetchOrders} className="flex items-center gap-2 bg-white border border-stone-200 text-[#2D6A4F] px-4 py-2 rounded-xl text-sm hover:bg-[#E8F5EE] transition-colors">
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 flex-1 min-w-[200px]">
          <Search size={15} className="text-stone-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order #, customer, phone..."
            className="bg-transparent text-sm text-stone-700 outline-none flex-1"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['all', ...ORDER_STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                statusFilter === s
                  ? 'bg-[#2D6A4F] text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {s === 'all' ? 'All Orders' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50">
                {['Order #', 'Customer', 'Phone', 'Amount', 'Payment', 'Status', 'Source', 'Date', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-stone-500 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(6)].map((_, i) => (
                  <tr key={i}><td colSpan={9} className="px-4 py-3"><div className="h-8 bg-stone-100 rounded animate-pulse" /></td></tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-stone-400">No orders found</td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order.id} className="border-b border-stone-50 hover:bg-amber-50/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-stone-700">{order.order_number}</td>
                    <td className="px-4 py-3 font-medium text-stone-800 whitespace-nowrap">{order.customer_name}</td>
                    <td className="px-4 py-3 text-stone-500 whitespace-nowrap">{order.customer_phone}</td>
                    <td className="px-4 py-3 font-bold text-stone-800 whitespace-nowrap">₹{(order.total_amount ?? 0).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <select
                        value={order.payment_status}
                        onChange={(e) => updatePayment(order.id, e.target.value)}
                        className={`text-xs font-semibold bg-transparent outline-none cursor-pointer ${paymentColors[order.payment_status]}`}
                      >
                        {['pending', 'paid', 'partial', 'refunded'].map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className={`px-2 py-1 rounded-full text-xs font-semibold border cursor-pointer ${statusColors[order.status] ?? ''} outline-none`}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-white text-stone-800">{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-stone-100 text-stone-600 rounded-full text-xs capitalize">{order.source}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-400 text-xs whitespace-nowrap">
                      {new Date(order.created_at).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 hover:bg-blue-50 text-blue-500 rounded-lg transition-colors"
                          title="View order"
                        >
                          <Eye size={14} />
                        </button>
                        {['new', 'accepted'].includes(order.status) && (
                          <button
                            onClick={() => updateStatus(order.id, order.status === 'new' ? 'accepted' : 'preparing')}
                            className="p-1.5 hover:bg-green-50 text-green-500 rounded-lg transition-colors"
                            title="Accept / Progress"
                          >
                            <Check size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => openWhatsApp(order.customer_phone, order.order_number)}
                          className="p-1.5 hover:bg-green-50 text-green-600 rounded-lg transition-colors"
                          title="Contact on WhatsApp"
                        >
                          <MessageSquare size={14} />
                        </button>
                        {order.status !== 'cancelled' && order.status !== 'delivered' && (
                          <button
                            onClick={() => updateStatus(order.id, 'cancelled')}
                            className="p-1.5 hover:bg-red-50 text-red-400 rounded-lg transition-colors"
                            title="Cancel order"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-stone-100">
              <div>
                <h3 className="font-bold text-stone-800 text-lg">{selectedOrder.order_number}</h3>
                <p className="text-xs text-stone-400">{new Date(selectedOrder.created_at).toLocaleString('en-IN')}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-stone-100 rounded-xl">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-stone-400 text-xs">Customer</p><p className="font-semibold text-stone-800">{selectedOrder.customer_name}</p></div>
                <div><p className="text-stone-400 text-xs">Phone</p><p className="font-semibold text-stone-800">{selectedOrder.customer_phone}</p></div>
                <div><p className="text-stone-400 text-xs">Source</p><p className="font-semibold capitalize">{selectedOrder.source}</p></div>
                <div><p className="text-stone-400 text-xs">Payment</p><p className={`font-semibold capitalize ${paymentColors[selectedOrder.payment_status]}`}>{selectedOrder.payment_status}</p></div>
                <div><p className="text-stone-400 text-xs">Subtotal</p><p className="font-semibold">₹{(selectedOrder.subtotal ?? 0).toLocaleString('en-IN')}</p></div>
                <div><p className="text-stone-400 text-xs">Delivery</p><p className="font-semibold">₹{(selectedOrder.delivery_charges ?? 0).toLocaleString('en-IN')}</p></div>
              </div>
              {selectedOrder.notes && (
                <div className="bg-stone-50 rounded-xl p-3 text-sm text-stone-600">
                  <p className="text-xs text-stone-400 mb-1">Notes</p>
                  {selectedOrder.notes}
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                <div>
                  <p className="text-xs text-stone-400">Total Amount</p>
                  <p className="text-2xl font-bold text-[#D4AF37]">₹{(selectedOrder.total_amount ?? 0).toLocaleString('en-IN')}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openWhatsApp(selectedOrder.customer_phone, selectedOrder.order_number)}
                    className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
                  >
                    <MessageSquare size={15} />
                    WhatsApp
                  </button>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
