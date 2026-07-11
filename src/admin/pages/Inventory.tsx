import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Package, Plus, Minus, RefreshCw, History, AlertTriangle, Search } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Product {
  id: string;
  name: string;
  brand: string;
  sku: string;
  image_url: string;
  stock_quantity: number;
  reserved_stock: number;
  min_stock_level: number;
  status: string;
  weight: string;
}

interface HistoryEntry {
  id: string;
  product_name: string;
  change_type: string;
  quantity_before: number;
  quantity_change: number;
  quantity_after: number;
  reason: string;
  created_at: string;
}

const stockStatus = (q: number, min: number) => {
  if (q === 0) return { label: 'Out of Stock', bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' };
  if (q <= min) return { label: 'Low Stock', bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' };
  return { label: 'In Stock', bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' };
};

export default function Inventory() {
  const { toast, adminUser } = useOutletContext<any>();
  const [products, setProducts] = useState<Product[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [adjusting, setAdjusting] = useState<{ productId: string; type: 'add' | 'remove' | 'adjust' } | null>(null);
  const [qty, setQty] = useState('');
  const [reason, setReason] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [prodRes, histRes] = await Promise.all([
      supabase.from('products').select('id,name,brand,sku,image_url,stock_quantity,reserved_stock,min_stock_level,status,weight').order('name'),
      supabase.from('inventory_history').select('*').order('created_at', { ascending: false }).limit(50),
    ]);
    setProducts(prodRes.data ?? []);
    setHistory(histRes.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjusting) return;
    setSaving(true);
    const product = products.find((p) => p.id === adjusting.productId);
    if (!product) return;

    const change = parseInt(qty, 10);
    if (isNaN(change) || change === 0) { toast.error('Enter a valid quantity'); setSaving(false); return; }

    const newQty =
      adjusting.type === 'add'
        ? product.stock_quantity + change
        : adjusting.type === 'remove'
        ? Math.max(0, product.stock_quantity - change)
        : change;

    const { error: updateErr } = await supabase
      .from('products')
      .update({ stock_quantity: newQty, updated_at: new Date().toISOString() })
      .eq('id', product.id);

    if (updateErr) { toast.error('Update failed', updateErr.message); setSaving(false); return; }

    await supabase.from('inventory_history').insert({
      product_id: product.id,
      product_name: product.name,
      change_type: adjusting.type,
      quantity_before: product.stock_quantity,
      quantity_change: adjusting.type === 'remove' ? -change : adjusting.type === 'adjust' ? (change - product.stock_quantity) : change,
      quantity_after: newQty,
      reason: reason || `Manual ${adjusting.type} by admin`,
      actor_id: adminUser?.id,
    });

    // Alert if low/out of stock
    if (newQty === 0) {
      await supabase.from('notifications').insert({
        type: 'out_of_stock', title: 'Out of Stock',
        message: `${product.name} (${product.sku}) is now out of stock`,
        data: { product_id: product.id, sku: product.sku },
      });
    } else if (newQty <= product.min_stock_level) {
      await supabase.from('notifications').insert({
        type: 'low_stock', title: 'Low Stock Alert',
        message: `${product.name} (${product.sku}) has only ${newQty} bags remaining`,
        data: { product_id: product.id, sku: product.sku, stock: newQty },
      });
    }

    toast.success('Stock updated', `${product.name} → ${newQty} bags`);
    setAdjusting(null);
    setQty('');
    setReason('');
    fetchData();
    setSaving(false);
  };

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Inventory</h1>
          <p className="text-stone-500 text-sm">Manage stock levels in real time</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowHistory(!showHistory)} className="flex items-center gap-2 bg-white border border-stone-200 text-stone-600 px-4 py-2 rounded-xl text-sm hover:bg-stone-50">
            <History size={15} />
            {showHistory ? 'Hide' : 'View'} History
          </button>
          <button onClick={fetchData} className="flex items-center gap-2 bg-white border border-stone-200 text-stone-600 px-4 py-2 rounded-xl text-sm hover:bg-stone-50">
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>
      </div>

      {/* Summary chips */}
      <div className="flex flex-wrap gap-3">
        {[
          { label: 'Total Products', val: products.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'In Stock', val: products.filter((p) => p.stock_quantity > p.min_stock_level).length, color: 'bg-green-50 text-green-700' },
          { label: 'Low Stock', val: products.filter((p) => p.stock_quantity > 0 && p.stock_quantity <= p.min_stock_level).length, color: 'bg-amber-50 text-amber-700' },
          { label: 'Out of Stock', val: products.filter((p) => p.stock_quantity === 0).length, color: 'bg-red-50 text-red-700' },
        ].map((chip) => (
          <div key={chip.label} className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm ${chip.color}`}>
            {chip.label}: <span className="font-bold">{chip.val}</span>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-stone-100 p-4 shadow-sm">
        <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 max-w-sm">
          <Search size={15} className="text-stone-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="bg-transparent text-sm outline-none flex-1" />
        </div>
      </div>

      {/* Products inventory table */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50">
                {['Product', 'SKU', 'Weight', 'Current Stock', 'Reserved', 'Available', 'Min Level', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-stone-500 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? [...Array(4)].map((_, i) => (
                    <tr key={i}><td colSpan={9} className="px-4 py-3"><div className="h-8 bg-stone-100 rounded animate-pulse" /></td></tr>
                  ))
                : filtered.map((p) => {
                    const st = stockStatus(p.stock_quantity, p.min_stock_level);
                    const available = Math.max(0, p.stock_quantity - (p.reserved_stock ?? 0));
                    return (
                      <tr key={p.id} className="border-b border-stone-50 hover:bg-stone-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {p.image_url && <img src={p.image_url} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />}
                            <div>
                              <p className="font-semibold text-stone-800 text-sm">{p.name}</p>
                              <p className="text-xs text-stone-400">{p.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-stone-600">{p.sku}</td>
                        <td className="px-4 py-3 text-stone-600">{p.weight}</td>
                        <td className="px-4 py-3 font-bold text-stone-800">{p.stock_quantity}</td>
                        <td className="px-4 py-3 text-stone-500">{p.reserved_stock ?? 0}</td>
                        <td className="px-4 py-3 font-semibold text-stone-700">{available}</td>
                        <td className="px-4 py-3 text-stone-500">{p.min_stock_level}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <div className={`w-2 h-2 rounded-full ${st.dot}`} />
                            <span className={`text-xs font-semibold ${st.text}`}>{st.label}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button onClick={() => { setAdjusting({ productId: p.id, type: 'add' }); setQty(''); setReason(''); }}
                              className="flex items-center gap-1 px-2 py-1.5 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg text-xs font-semibold transition-colors">
                              <Plus size={12} />Add
                            </button>
                            <button onClick={() => { setAdjusting({ productId: p.id, type: 'remove' }); setQty(''); setReason(''); }}
                              className="flex items-center gap-1 px-2 py-1.5 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg text-xs font-semibold transition-colors">
                              <Minus size={12} />Remove
                            </button>
                            <button onClick={() => { setAdjusting({ productId: p.id, type: 'adjust' }); setQty(String(p.stock_quantity)); setReason(''); }}
                              className="px-2 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-lg text-xs font-semibold transition-colors">
                              Set
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock history */}
      {showHistory && (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-stone-100">
            <h2 className="font-bold text-stone-800">Stock History</h2>
            <p className="text-xs text-stone-400 mt-0.5">Last 50 changes</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50">
                  {['Product', 'Action', 'Before', 'Change', 'After', 'Reason', 'Date'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-stone-500 font-semibold text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} className="border-b border-stone-50 hover:bg-stone-50">
                    <td className="px-4 py-3 font-medium text-stone-800">{h.product_name}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        h.change_type === 'add' ? 'bg-green-100 text-green-700' :
                        h.change_type === 'remove' ? 'bg-red-100 text-red-700' :
                        'bg-stone-100 text-stone-600'
                      }`}>{h.change_type}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-500">{h.quantity_before}</td>
                    <td className={`px-4 py-3 font-bold ${h.quantity_change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {h.quantity_change >= 0 ? '+' : ''}{h.quantity_change}
                    </td>
                    <td className="px-4 py-3 font-semibold text-stone-800">{h.quantity_after}</td>
                    <td className="px-4 py-3 text-stone-500 text-xs">{h.reason}</td>
                    <td className="px-4 py-3 text-stone-400 text-xs">{new Date(h.created_at).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Adjust modal */}
      {adjusting && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setAdjusting(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-stone-100">
              <h3 className="font-bold text-stone-800 capitalize">
                {adjusting.type} Stock — {products.find((p) => p.id === adjusting.productId)?.name}
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Current: <strong>{products.find((p) => p.id === adjusting.productId)?.stock_quantity}</strong> bags
              </p>
            </div>
            <form onSubmit={handleAdjust} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  {adjusting.type === 'adjust' ? 'Set Stock To' : 'Quantity'}
                </label>
                <input
                  type="number" min="0" required
                  value={qty} onChange={(e) => setQty(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-center text-2xl font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Reason (optional)</label>
                <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. New delivery received" className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={saving} className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-colors ${
                  adjusting.type === 'add' ? 'bg-green-500 hover:bg-green-600 text-white' :
                  adjusting.type === 'remove' ? 'bg-red-500 hover:bg-red-600 text-white' :
                  'bg-amber-600 hover:bg-amber-700 text-white'
                }`}>
                  {saving ? 'Saving...' : `Confirm ${adjusting.type}`}
                </button>
                <button type="button" onClick={() => setAdjusting(null)} className="px-5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-semibold text-sm">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
