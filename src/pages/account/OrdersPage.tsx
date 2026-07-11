import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { Package, Eye, Truck, Clock, CheckCircle, XCircle, ChevronRight, Search } from 'lucide-react';

interface Order {
  id: string;
  order_number: string;
  status: string;
  total_amount: number;
  created_at: string;
  delivered_at: string | null;
  payment_status: string;
}

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  pending: { label: 'Pending', color: 'text-gold-700', bg: 'bg-gold-100', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'text-blue-700', bg: 'bg-blue-50', icon: CheckCircle },
  processing: { label: 'Processing', color: 'text-purple-700', bg: 'bg-purple-50', icon: Package },
  packed: { label: 'Packed', color: 'text-indigo-700', bg: 'bg-indigo-50', icon: Package },
  out_for_delivery: { label: 'Out for Delivery', color: 'text-teal-700', bg: 'bg-teal-50', icon: Truck },
  delivered: { label: 'Delivered', color: 'text-brand-600', bg: 'bg-brand-100', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-50', icon: XCircle },
  refunded: { label: 'Refunded', color: 'text-orange-700', bg: 'bg-orange-50', icon: XCircle },
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    if (!user) return;

    try {
      let query = supabase
        .from('orders')
        .select('id, order_number, status, total_amount, created_at, delivered_at, payment_status')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data, error } = await query;

      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const filteredOrders = orders.filter(
    o => o.order_number.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-brand-900 font-serif">
            My Orders
          </h1>
          <p className="text-stone-500 text-sm">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order number..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm bg-white"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="processing">Processing</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-100 p-12 text-center">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package size={28} className="text-brand-600" />
          </div>
          <p className="text-stone-500 mb-4">No orders found</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const status = statusConfig[order.status] || statusConfig.pending;
            const StatusIcon = status.icon;

            return (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-stone-100 overflow-hidden hover:border-gold-400/30 transition-colors"
              >
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${status.bg} flex items-center justify-center`}>
                      <StatusIcon size={18} className={status.color} />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-800">{order.order_number}</p>
                      <p className="text-xs text-stone-500">
                        {new Date(order.created_at).toLocaleDateString('en-IN', {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-brand-800">₹{order.total_amount.toLocaleString()}</p>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                </div>

                <div className="px-4 py-3 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-stone-500">
                    <span className={order.payment_status === 'paid' ? 'text-brand-600' : ''}>
                      {order.payment_status === 'paid' ? '✓ Paid' : 'Payment: ' + order.payment_status}
                    </span>
                    {order.delivered_at && (
                      <span>Delivered: {new Date(order.delivered_at).toLocaleDateString('en-IN')}</span>
                    )}
                  </div>
                  <Link
                    to={`/account/orders/${order.id}`}
                    className="flex items-center gap-1 text-brand-600 text-sm font-medium hover:underline"
                  >
                    View Details <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
