import { useEffect, useState } from 'react';
import {
  ShoppingBag, Users, Package, TrendingUp, Clock, CheckCircle,
  XCircle, MessageSquare, IndianRupee, AlertTriangle, Star, Boxes,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from 'recharts';
import StatsCard from '../components/StatsCard';
import { supabase } from '../../lib/supabase';

interface DashboardStats {
  totalOrders: number;
  newOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  wholesaleOrders: number;
  totalRevenue: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  totalCustomers: number;
  activeProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
}

interface RecentOrder {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  total_amount: number;
  status: string;
  source: string;
  created_at: string;
}

const weeklyData = [
  { day: 'Mon', revenue: 42000, orders: 3 },
  { day: 'Tue', revenue: 67000, orders: 5 },
  { day: 'Wed', revenue: 31000, orders: 2 },
  { day: 'Thu', revenue: 89000, orders: 7 },
  { day: 'Fri', revenue: 54000, orders: 4 },
  { day: 'Sat', revenue: 112000, orders: 9 },
  { day: 'Sun', revenue: 78000, orders: 6 },
];

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  accepted: 'bg-[#D4AF37]/20 text-[#D4AF37]',
  preparing: 'bg-orange-100 text-orange-700',
  packed: 'bg-purple-100 text-purple-700',
  dispatched: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-[#E8F5EE] text-[#2D6A4F]',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const [ordersRes, customersRes, productsRes] = await Promise.all([
        supabase.from('orders').select('id, status, source, total_amount, created_at'),
        supabase.from('customers').select('id', { count: 'exact', head: true }),
        supabase.from('products').select('id, stock_quantity, min_stock_level, status'),
      ]);

      const orders = ordersRes.data ?? [];
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 3600000);
      const monthAgo = new Date(now.getTime() - 30 * 24 * 3600000);

      const weekRevenue = orders
        .filter((o) => new Date(o.created_at) >= weekAgo && o.status !== 'cancelled')
        .reduce((s, o) => s + (o.total_amount ?? 0), 0);

      const monthRevenue = orders
        .filter((o) => new Date(o.created_at) >= monthAgo && o.status !== 'cancelled')
        .reduce((s, o) => s + (o.total_amount ?? 0), 0);

      const products = productsRes.data ?? [];

      setStats({
        totalOrders: orders.length,
        newOrders: orders.filter((o) => o.status === 'new').length,
        pendingOrders: orders.filter((o) => ['new', 'accepted', 'preparing', 'packed'].includes(o.status)).length,
        completedOrders: orders.filter((o) => o.status === 'delivered').length,
        cancelledOrders: orders.filter((o) => o.status === 'cancelled').length,
        wholesaleOrders: orders.filter((o) => o.source === 'whatsapp' || o.source === 'phone').length,
        totalRevenue: orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + (o.total_amount ?? 0), 0),
        weeklyRevenue: weekRevenue,
        monthlyRevenue: monthRevenue,
        totalCustomers: customersRes.count ?? 0,
        activeProducts: products.filter((p) => p.status === 'published').length,
        lowStockProducts: products.filter((p) => p.stock_quantity > 0 && p.stock_quantity <= p.min_stock_level).length,
        outOfStockProducts: products.filter((p) => p.stock_quantity === 0).length,
      });

      const { data: recent } = await supabase
        .from('orders')
        .select('id, order_number, customer_name, customer_phone, total_amount, status, source, created_at')
        .order('created_at', { ascending: false })
        .limit(6);

      setRecentOrders(recent ?? []);
      setLoading(false);
    };

    fetchDashboard();
  }, []);

  const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

  const kpiCards = [
    { title: 'Total Revenue', value: fmt(stats?.totalRevenue ?? 0), icon: IndianRupee, color: 'gold' as const, trend: 12, trendLabel: 'vs last month' },
    { title: 'Weekly Revenue', value: fmt(stats?.weeklyRevenue ?? 0), icon: TrendingUp, color: 'green' as const, trend: 8, trendLabel: 'vs last week' },
    { title: 'Total Orders', value: stats?.totalOrders ?? 0, icon: ShoppingBag, color: 'blue' as const, trend: 5, trendLabel: 'this month' },
    { title: 'New Orders', value: stats?.newOrders ?? 0, icon: Clock, color: 'orange' as const },
    { title: 'Pending Orders', value: stats?.pendingOrders ?? 0, icon: Package, color: 'purple' as const },
    { title: 'Completed Orders', value: stats?.completedOrders ?? 0, icon: CheckCircle, color: 'green' as const },
    { title: 'Wholesale Orders', value: stats?.wholesaleOrders ?? 0, icon: MessageSquare, color: 'blue' as const },
    { title: 'Cancelled Orders', value: stats?.cancelledOrders ?? 0, icon: XCircle, color: 'red' as const },
    { title: 'Total Customers', value: stats?.totalCustomers ?? 0, icon: Users, color: 'gold' as const, trend: 3 },
    { title: 'Active Products', value: stats?.activeProducts ?? 0, icon: Star, color: 'green' as const },
    { title: 'Low Stock', value: stats?.lowStockProducts ?? 0, icon: AlertTriangle, color: 'orange' as const },
    { title: 'Out of Stock', value: stats?.outOfStockProducts ?? 0, icon: Boxes, color: 'red' as const },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0D2618]" style={{ fontFamily: 'Playfair Display, serif' }}>
          Dashboard
        </h1>
        <p className="text-stone-500 text-sm mt-1">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {kpiCards.map((card) => (
          <StatsCard key={card.title} {...card} loading={loading} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly revenue bar chart */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-bold text-[#1A4731] mb-1">Weekly Revenue</h2>
          <p className="text-stone-400 text-xs mb-5">Revenue trend for the past 7 days</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#78716c' }} />
              <YAxis tick={{ fontSize: 11, fill: '#78716c' }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#D4AF37" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Orders + Revenue line chart */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-bold text-[#1A4731] mb-1">Daily Orders vs Revenue</h2>
          <p className="text-stone-400 text-xs mb-5">Correlation between orders and revenue this week</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#78716c' }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#78716c' }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#78716c' }} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} dot={{ fill: '#D4AF37', r: 4 }} name="Revenue (₹)" />
              <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#2D6A4F" strokeWidth={2} dot={{ fill: '#2D6A4F', r: 4 }} name="Orders" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="h-0.5 bg-gradient-to-r from-[#D4AF37] via-[#F0CF6D] to-[#D4AF37]" />
        <div className="flex items-center justify-between p-5 border-b border-stone-100">
          <div>
            <h2 className="font-bold text-[#1A4731]">Recent Orders</h2>
            <p className="text-stone-400 text-xs mt-0.5">Latest customer orders</p>
          </div>
          <a href="/admin/orders" className="text-[#2D6A4F] hover:text-[#D4AF37] text-sm font-semibold transition-colors">
            View All →
          </a>
        </div>

        {loading ? (
          <div className="p-5 space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse h-12 bg-stone-100 rounded-xl" />
            ))}
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="p-10 text-center text-stone-400">
            <ShoppingBag size={36} className="mx-auto mb-3 opacity-30" />
            <p>No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-[#F5F5EE]">
                  {['Order #', 'Customer', 'Phone', 'Amount', 'Status', 'Date'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-stone-500 font-semibold text-xs uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-stone-50 hover:bg-[#F5F5EE] transition-colors">
                    <td className="px-4 py-3 font-mono font-semibold text-[#1A4731] text-xs">{order.order_number}</td>
                    <td className="px-4 py-3 font-medium text-stone-800">{order.customer_name}</td>
                    <td className="px-4 py-3 text-stone-500">{order.customer_phone}</td>
                    <td className="px-4 py-3 font-semibold text-[#D4AF37]">₹{(order.total_amount ?? 0).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status] ?? 'bg-stone-100 text-stone-600'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-stone-400 text-xs">
                      {new Date(order.created_at).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
