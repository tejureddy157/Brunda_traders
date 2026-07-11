import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Download, FileText, BarChart3, Users, Package, TrendingUp } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const reportTypes = [
  { id: 'daily_sales', label: 'Daily Sales Report', icon: BarChart3, color: 'bg-blue-50 text-blue-700 border-blue-100', desc: 'All orders and revenue for a specific day' },
  { id: 'weekly_sales', label: 'Weekly Sales Report', icon: TrendingUp, color: 'bg-green-50 text-green-700 border-green-100', desc: 'Week-over-week revenue and order analysis' },
  { id: 'monthly_sales', label: 'Monthly Sales Report', icon: BarChart3, color: 'bg-amber-50 text-amber-700 border-amber-100', desc: 'Complete monthly revenue breakdown' },
  { id: 'inventory', label: 'Inventory Report', icon: Package, color: 'bg-orange-50 text-orange-700 border-orange-100', desc: 'Current stock levels and stock movement' },
  { id: 'customer', label: 'Customer Report', icon: Users, color: 'bg-purple-50 text-purple-700 border-purple-100', desc: 'Customer list with order history and spending' },
  { id: 'wholesale', label: 'Wholesale Report', icon: TrendingUp, color: 'bg-red-50 text-red-700 border-red-100', desc: 'Wholesale orders, customers, and revenue' },
];

export default function Reports() {
  const { toast } = useOutletContext<any>();
  const [generating, setGenerating] = useState<string | null>(null);
  const [dateFrom, setDateFrom] = useState(new Date(Date.now() - 30 * 24 * 3600000).toISOString().split('T')[0]);
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);

  const generateCSV = async (type: string) => {
    setGenerating(type);
    try {
      let rows: any[] = [];
      let headers: string[] = [];
      let filename = type;

      if (type === 'daily_sales' || type === 'weekly_sales' || type === 'monthly_sales') {
        const { data } = await supabase
          .from('orders')
          .select('order_number, customer_name, customer_phone, total_amount, status, payment_status, source, created_at')
          .gte('created_at', dateFrom)
          .lte('created_at', dateTo + 'T23:59:59')
          .order('created_at', { ascending: false });
        rows = data ?? [];
        headers = ['Order Number', 'Customer', 'Phone', 'Amount', 'Status', 'Payment', 'Source', 'Date'];
        rows = rows.map((o) => [o.order_number, o.customer_name, o.customer_phone, `₹${o.total_amount}`, o.status, o.payment_status, o.source, new Date(o.created_at).toLocaleDateString('en-IN')]);
        filename = `sales_${dateFrom}_to_${dateTo}`;
      } else if (type === 'inventory') {
        const { data } = await supabase.from('products').select('name, brand, sku, stock_quantity, reserved_stock, min_stock_level, status, weight').order('name');
        rows = data ?? [];
        headers = ['Product', 'Brand', 'SKU', 'Stock', 'Reserved', 'Min Level', 'Status', 'Weight'];
        rows = rows.map((p) => [p.name, p.brand, p.sku, p.stock_quantity, p.reserved_stock ?? 0, p.min_stock_level, p.status, p.weight]);
        filename = `inventory_${new Date().toISOString().split('T')[0]}`;
      } else if (type === 'customer') {
        const { data } = await supabase.from('customers').select('name, phone, email, customer_type, total_orders, lifetime_spending, status, created_at').order('created_at', { ascending: false });
        rows = data ?? [];
        headers = ['Name', 'Phone', 'Email', 'Type', 'Orders', 'Spending', 'Status', 'Joined'];
        rows = rows.map((c) => [c.name, c.phone, c.email ?? '', c.customer_type, c.total_orders, `₹${c.lifetime_spending}`, c.status, new Date(c.created_at).toLocaleDateString('en-IN')]);
        filename = `customers_${new Date().toISOString().split('T')[0]}`;
      } else if (type === 'wholesale') {
        const { data } = await supabase.from('orders').select('order_number, customer_name, customer_phone, total_amount, status, created_at').in('source', ['whatsapp', 'phone']).order('created_at', { ascending: false });
        rows = data ?? [];
        headers = ['Order #', 'Customer', 'Phone', 'Amount', 'Status', 'Date'];
        rows = rows.map((o) => [o.order_number, o.customer_name, o.customer_phone, `₹${o.total_amount}`, o.status, new Date(o.created_at).toLocaleDateString('en-IN')]);
        filename = `wholesale_${new Date().toISOString().split('T')[0]}`;
      }

      // Build CSV
      const csv = [
        headers.join(','),
        ...rows.map((row: any[]) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')),
      ].join('\n');

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${filename}.csv`;
      a.click();
      URL.revokeObjectURL(url);

      toast.success('Report downloaded', `${filename}.csv`);
    } catch (err) {
      toast.error('Failed to generate report');
    }
    setGenerating(null);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Reports</h1>
        <p className="text-stone-500 text-sm">Generate and download business reports</p>
      </div>

      {/* Date range */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
        <h2 className="font-semibold text-stone-700 mb-4">Date Range for Sales Reports</h2>
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">From</label>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">To</label>
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
          </div>
          <div className="flex gap-2">
            {[
              { label: 'Today', days: 0 },
              { label: 'Last 7 Days', days: 7 },
              { label: 'Last 30 Days', days: 30 },
            ].map((preset) => (
              <button key={preset.label} onClick={() => {
                const to = new Date();
                const from = new Date(to.getTime() - preset.days * 24 * 3600000);
                setDateFrom(from.toISOString().split('T')[0]);
                setDateTo(to.toISOString().split('T')[0]);
              }} className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-semibold transition-colors">
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportTypes.map((report) => (
          <div key={report.id} className={`bg-white rounded-2xl border ${report.color.split(' ').find(c => c.startsWith('border-'))} shadow-sm p-5 hover:shadow-md transition-shadow`}>
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${report.color.split(' ').slice(0, 2).join(' ')}`}>
              <report.icon size={20} />
            </div>
            <h3 className="font-bold text-stone-800 mb-1">{report.label}</h3>
            <p className="text-stone-400 text-xs leading-relaxed mb-4">{report.desc}</p>
            <button
              onClick={() => generateCSV(report.id)}
              disabled={generating === report.id}
              className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              {generating === report.id ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Generating...
                </span>
              ) : (
                <>
                  <Download size={15} />
                  Download CSV
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
