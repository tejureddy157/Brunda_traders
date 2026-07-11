import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Eye, EyeOff, Star, Copy, Package } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  retail_price: number;
  wholesale_price: number;
  original_price: number;
  stock_quantity: number;
  min_stock_level: number;
  image_url: string;
  status: string;
  featured: boolean;
  weight: string;
  variety: string;
  badge: string;
  description: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  published: 'bg-green-100 text-green-700',
  draft: 'bg-stone-100 text-stone-600',
  archived: 'bg-orange-100 text-orange-700',
  hidden: 'bg-red-100 text-red-600',
};

const stockStatus = (q: number, min: number) => {
  if (q === 0) return { label: 'Out of Stock', color: 'text-red-600 bg-red-50' };
  if (q <= min) return { label: 'Low Stock', color: 'text-amber-600 bg-amber-50' };
  return { label: 'In Stock', color: 'text-green-600 bg-green-50' };
};

const emptyProduct = {
  name: '', brand: '', category: 'Jeera Rice', sku: '', retail_price: 0,
  wholesale_price: 0, original_price: 0, stock_quantity: 0, min_stock_level: 10,
  image_url: '', status: 'published', featured: false, weight: '', variety: '', badge: '', description: '',
};

export default function Products() {
  const { toast } = useOutletContext<any>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Partial<Product>>(emptyProduct);
  const [saving, setSaving] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) toast.error('Failed to load products');
    else setProducts(data ?? []);
    setLoading(false);
  }, [toast]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const openAdd = () => { setEditing(emptyProduct); setIsEdit(false); setShowModal(true); };
  const openEdit = (p: Product) => { setEditing(p); setIsEdit(true); setShowModal(true); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: editing.name, brand: editing.brand, category: editing.category,
      sku: editing.sku, retail_price: Number(editing.retail_price),
      wholesale_price: Number(editing.wholesale_price), original_price: Number(editing.original_price),
      stock_quantity: Number(editing.stock_quantity), min_stock_level: Number(editing.min_stock_level),
      image_url: editing.image_url, status: editing.status, featured: editing.featured,
      weight: editing.weight, variety: editing.variety, badge: editing.badge,
      description: editing.description, updated_at: new Date().toISOString(),
    };
    let error;
    if (isEdit && editing.id) {
      ({ error } = await supabase.from('products').update(payload).eq('id', editing.id));
    } else {
      ({ error } = await supabase.from('products').insert(payload));
    }
    setSaving(false);
    if (error) { toast.error('Save failed', error.message); return; }
    toast.success(isEdit ? 'Product updated' : 'Product added');
    setShowModal(false);
    fetchProducts();
  };

  const toggleStatus = async (p: Product) => {
    const newStatus = p.status === 'published' ? 'hidden' : 'published';
    await supabase.from('products').update({ status: newStatus }).eq('id', p.id);
    toast.success(`Product ${newStatus}`);
    fetchProducts();
  };

  const toggleFeatured = async (p: Product) => {
    await supabase.from('products').update({ featured: !p.featured }).eq('id', p.id);
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    await supabase.from('products').delete().eq('id', id);
    toast.success('Product deleted');
    fetchProducts();
  };

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Products</h1>
          <p className="text-stone-500 text-sm">{products.length} products in catalog</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm">
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-stone-100 p-4 shadow-sm">
        <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 max-w-sm">
          <Search size={15} className="text-stone-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or SKU..."
            className="bg-transparent text-sm outline-none flex-1"
          />
        </div>
      </div>

      {/* Products grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading
          ? [...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-stone-100 animate-pulse h-72" />
            ))
          : filtered.map((p) => {
              const stock = stockStatus(p.stock_quantity, p.min_stock_level);
              return (
                <div key={p.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                  {/* Image */}
                  <div className="relative h-44 bg-stone-100 overflow-hidden">
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="flex items-center justify-center h-full text-stone-300"><Package size={48} /></div>
                    )}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[p.status]}`}>{p.status}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${stock.color}`}>{stock.label}</span>
                    </div>
                    {p.featured && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center">
                        <Star size={12} className="text-white fill-white" />
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-stone-800 text-sm leading-tight">{p.name}</h3>
                    <p className="text-xs text-stone-400 mt-0.5">{p.sku} · {p.weight}</p>

                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <p className="text-xs text-stone-400">Retail / Wholesale</p>
                        <p className="text-sm font-bold text-stone-800">
                          ₹{p.retail_price.toLocaleString('en-IN')} / ₹{p.wholesale_price.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-stone-400">Stock</p>
                        <p className={`text-sm font-bold ${stock.color.split(' ')[0]}`}>{p.stock_quantity} bags</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-stone-100">
                      <button onClick={() => openEdit(p)} className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-700 py-2 rounded-lg transition-colors">
                        <Edit2 size={12} />
                        Edit
                      </button>
                      <button onClick={() => toggleStatus(p)} className={`p-2 rounded-lg transition-colors ${p.status === 'published' ? 'bg-stone-100 hover:bg-stone-200 text-stone-600' : 'bg-green-50 hover:bg-green-100 text-green-600'}`} title={p.status === 'published' ? 'Hide' : 'Publish'}>
                        {p.status === 'published' ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                      <button onClick={() => toggleFeatured(p)} className={`p-2 rounded-lg transition-colors ${p.featured ? 'bg-amber-100 text-amber-600' : 'bg-stone-100 text-stone-400 hover:bg-stone-200'}`} title="Toggle featured">
                        <Star size={13} />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white flex items-center justify-between p-5 border-b border-stone-100 z-10">
              <h3 className="font-bold text-stone-800 text-lg">{isEdit ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-stone-100 rounded-xl"><Plus size={18} className="rotate-45" /></button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Product Name *', key: 'name', type: 'text', required: true },
                  { label: 'Brand *', key: 'brand', type: 'text', required: true },
                  { label: 'SKU', key: 'sku', type: 'text', required: false },
                  { label: 'Weight', key: 'weight', type: 'text', required: false },
                  { label: 'Variety', key: 'variety', type: 'text', required: false },
                  { label: 'Badge Text', key: 'badge', type: 'text', required: false },
                  { label: 'Retail Price (₹) *', key: 'retail_price', type: 'number', required: true },
                  { label: 'Wholesale Price (₹) *', key: 'wholesale_price', type: 'number', required: true },
                  { label: 'Original/MRP (₹)', key: 'original_price', type: 'number', required: false },
                  { label: 'Stock Quantity *', key: 'stock_quantity', type: 'number', required: true },
                  { label: 'Min Stock Level', key: 'min_stock_level', type: 'number', required: false },
                  { label: 'Image URL', key: 'image_url', type: 'text', required: false },
                ].map(({ label, key, type, required }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-stone-600 mb-1">{label}</label>
                    <input
                      type={type}
                      required={required}
                      value={(editing as any)[key] ?? ''}
                      onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Category</label>
                  <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                    {['Jeera Rice', 'Sona Masoori', 'Basmati', 'Brown Rice', 'Other'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Status</label>
                  <select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                    {['published', 'draft', 'archived', 'hidden'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={editing.featured ?? false}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  className="w-4 h-4 accent-amber-600"
                />
                <label htmlFor="featured" className="text-sm text-stone-700 font-medium">Featured Product</label>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold transition-colors">
                  {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="px-6 bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-xl font-semibold transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
