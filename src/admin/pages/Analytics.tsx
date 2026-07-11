import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area,
} from 'recharts';
import { supabase } from '../../lib/supabase';

const COLORS = ['#d97706', '#0891b2', '#16a34a', '#dc2626', '#7c3aed'];

const monthlyData = [
  { month: 'Jan', revenue: 285000, orders: 18, customers: 14 },
  { month: 'Feb', revenue: 342000, orders: 22, customers: 19 },
  { month: 'Mar', revenue: 421000, orders: 28, customers: 24 },
  { month: 'Apr', revenue: 389000, orders: 25, customers: 20 },
  { month: 'May', revenue: 516000, orders: 34, customers: 28 },
  { month: 'Jun', revenue: 478000, orders: 30, customers: 22 },
];

const sourceData = [
  { name: 'Website', value: 45 },
  { name: 'WhatsApp', value: 32 },
  { name: 'Phone', value: 15 },
  { name: 'Retail', value: 8 },
];

const productPerformance = [
  { name: 'Bullet Brand', revenue: 465000, orders: 35, stock: 150 },
  { name: 'Brunda Bullet', revenue: 392000, orders: 28, stock: 200 },
  { name: 'Life Line', revenue: 318000, orders: 24, stock: 8 },
  { name: 'Brunda Gold', revenue: 285000, orders: 21, stock: 0 },
];

export default function Analytics() {
  const [avgOrderValue, setAvgOrderValue] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);

  useEffect(() => {
    supabase
      .from('orders')
      .select('total_amount, status')
      .neq('status', 'cancelled')
      .then(({ data }) => {
        if (data) {
          const revenue = data.reduce((s, o) => s + (o.total_amount ?? 0), 0);
          setTotalRevenue(revenue);
          setTotalOrders(data.length);
          setAvgOrderValue(data.length ? Math.round(revenue / data.length) : 0);
        }
      });
  }, []);

  const Card = ({ title, value, sub }: { title: string; value: string; sub: string }) => (
    <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm">
      <p className="text-stone-400 text-xs font-medium uppercase tracking-wider mb-2">{title}</p>
      <p className="text-3xl font-bold text-stone-800">{value}</p>
      <p className="text-xs text-stone-400 mt-1">{sub}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Analytics</h1>
        <p className="text-stone-500 text-sm">Sales insights and performance metrics</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Total Revenue" value={`₹${(totalRevenue / 100000).toFixed(1)}L`} sub="All time" />
        <Card title="Total Orders" value={String(totalOrders)} sub="All time" />
        <Card title="Avg Order Value" value={`₹${avgOrderValue.toLocaleString('en-IN')}`} sub="Per order" />
        <Card title="Monthly Revenue" value="₹4.78L" sub="This month" />
      </div>

      {/* Monthly trend */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
        <h2 className="font-bold text-stone-800 mb-1">Monthly Revenue Trend</h2>
        <p className="text-xs text-stone-400 mb-5">6-month overview</p>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d97706" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#78716c' }} />
            <YAxis tick={{ fontSize: 11, fill: '#78716c' }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
            <Area type="monotone" dataKey="revenue" stroke="#d97706" strokeWidth={2.5} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Orders vs Customers */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-bold text-stone-800 mb-1">Orders & New Customers</h2>
          <p className="text-xs text-stone-400 mb-5">Month-over-month</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#78716c' }} />
              <YAxis tick={{ fontSize: 11, fill: '#78716c' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="orders" stroke="#d97706" strokeWidth={2} dot={{ r: 4 }} name="Orders" />
              <Line type="monotone" dataKey="customers" stroke="#0891b2" strokeWidth={2} dot={{ r: 4 }} name="New Customers" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Order source pie */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-bold text-stone-800 mb-1">Orders by Source</h2>
          <p className="text-xs text-stone-400 mb-5">Distribution of order channels</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={sourceData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {sourceData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, 'Share']} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Product performance */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
        <h2 className="font-bold text-stone-800 mb-1">Product Performance</h2>
        <p className="text-xs text-stone-400 mb-5">Revenue by product</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={productPerformance} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#78716c' }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#78716c' }} width={100} />
            <Tooltip formatter={(v: number) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
            <Bar dataKey="revenue" fill="#d97706" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Product table */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-stone-100">
          <h2 className="font-bold text-stone-800">Product Performance Details</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50">
                {['Product', 'Revenue', 'Orders', 'Stock', 'Status'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-stone-500 font-semibold text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {productPerformance.map((p, i) => (
                <tr key={p.name} className="border-b border-stone-50 hover:bg-stone-50">
                  <td className="px-4 py-3 font-medium text-stone-800">{p.name}</td>
                  <td className="px-4 py-3 font-bold text-stone-800">₹{p.revenue.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-stone-600">{p.orders}</td>
                  <td className="px-4 py-3 font-semibold" style={{ color: p.stock === 0 ? '#ef4444' : p.stock <= 20 ? '#d97706' : '#16a34a' }}>{p.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-stone-100 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-amber-500"
                          style={{ width: `${(p.revenue / productPerformance[0].revenue) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-stone-400">{Math.round((p.revenue / productPerformance[0].revenue) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
