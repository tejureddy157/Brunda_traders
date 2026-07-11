import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Search, MessageSquare, Mail, ShieldX, ShieldCheck, Eye, Users, TrendingUp } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  customer_type: string;
  total_orders: number;
  lifetime_spending: number;
  last_purchase_at: string;
  status: string;
  notes: string;
  created_at: string;
}

export default function Customers() {
  const { toast } = useOutletContext<any>();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selected, setSelected] = useState<Customer | null>(null);

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    let q = supabase.from('customers').select('*').order('created_at', { ascending: false });
    if (typeFilter !== 'all') q = q.eq('customer_type', typeFilter);
    const { data, error } = await q;
    if (error) toast.error('Failed to load customers');
    else setCustomers(data ?? []);
    setLoading(false);
  }, [typeFilter, toast]);

  useEffect(() => { fetchCustomers(); }, [fetchCustomers]);

  const toggleBlock = async (customer: Customer) => {
    const newStatus = customer.status === 'active' ? 'blocked' : 'active';
    await supabase.from('customers').update({ status: newStatus }).eq('id', customer.id);
    toast.success(`Customer ${newStatus}`);
    fetchCustomers();
    if (selected?.id === customer.id) setSelected({ ...selected, status: newStatus });
  };

  const openWhatsApp = (phone: string) => {
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}`, '_blank');
  };

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: customers.length,
    retail: customers.filter((c) => c.customer_type === 'retail').length,
    wholesale: customers.filter((c) => c.customer_type === 'wholesale').length,
    blocked: customers.filter((c) => c.status === 'blocked').length,
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Customers</h1>
          <p className="text-stone-500 text-sm">{customers.length} registered customers</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', val: stats.total, color: 'bg-blue-50 text-blue-700', icon: Users },
          { label: 'Retail', val: stats.retail, color: 'bg-green-50 text-green-700', icon: Users },
          { label: 'Wholesale', val: stats.wholesale, color: 'bg-amber-50 text-amber-700', icon: TrendingUp },
          { label: 'Blocked', val: stats.blocked, color: 'bg-red-50 text-red-700', icon: ShieldX },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-2xl p-4 flex items-center gap-3`}>
            <s.icon size={20} />
            <div>
              <p className="text-2xl font-bold">{s.val}</p>
              <p className="text-xs font-medium opacity-80">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-stone-100 p-4 shadow-sm flex flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 flex-1 min-w-[200px]">
          <Search size={15} className="text-stone-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, email..." className="bg-transparent text-sm outline-none flex-1" />
        </div>
        <div className="flex gap-1.5">
          {['all', 'retail', 'wholesale'].map((t) => (
            <button key={t} onClick={() => setTypeFilter(t)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize ${typeFilter === t ? 'bg-amber-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50">
                {['Customer', 'Phone', 'Email', 'Type', 'Orders', 'Spending', 'Last Purchase', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-stone-500 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? [...Array(5)].map((_, i) => (
                    <tr key={i}><td colSpan={9} className="px-4 py-3"><div className="h-8 bg-stone-100 rounded animate-pulse" /></td></tr>
                  ))
                : filtered.map((c) => (
                    <tr key={c.id} className={`border-b border-stone-50 hover:bg-stone-50 transition-colors ${c.status === 'blocked' ? 'opacity-60' : ''}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">{c.name.charAt(0)}</span>
                          </div>
                          <span className="font-medium text-stone-800 whitespace-nowrap">{c.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-stone-600 whitespace-nowrap">{c.phone}</td>
                      <td className="px-4 py-3 text-stone-500 text-xs">{c.email || '-'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${c.customer_type === 'wholesale' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{c.customer_type}</span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-stone-700">{c.total_orders}</td>
                      <td className="px-4 py-3 font-bold text-stone-800">₹{c.lifetime_spending.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-stone-400 text-xs whitespace-nowrap">
                        {c.last_purchase_at ? new Date(c.last_purchase_at).toLocaleDateString('en-IN') : '-'}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${c.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>{c.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button onClick={() => setSelected(c)} className="p-1.5 hover:bg-blue-50 text-blue-500 rounded-lg" title="View profile"><Eye size={14} /></button>
                          <button onClick={() => openWhatsApp(c.phone)} className="p-1.5 hover:bg-green-50 text-green-600 rounded-lg" title="WhatsApp"><MessageSquare size={14} /></button>
                          {c.email && (
                            <a href={`mailto:${c.email}`} className="p-1.5 hover:bg-blue-50 text-blue-400 rounded-lg" title="Email"><Mail size={14} /></a>
                          )}
                          <button onClick={() => toggleBlock(c)} className={`p-1.5 rounded-lg ${c.status === 'active' ? 'hover:bg-red-50 text-red-400' : 'hover:bg-green-50 text-green-500'}`} title={c.status === 'active' ? 'Block' : 'Unblock'}>
                            {c.status === 'active' ? <ShieldX size={14} /> : <ShieldCheck size={14} />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
          {!loading && filtered.length === 0 && (
            <div className="text-center py-12 text-stone-400"><Users size={36} className="mx-auto mb-3 opacity-30" /><p>No customers found</p></div>
          )}
        </div>
      </div>

      {/* Customer detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-stone-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">{selected.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-bold text-stone-800">{selected.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${selected.customer_type === 'wholesale' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{selected.customer_type}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-stone-100 rounded-xl text-stone-400">✕</button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-stone-400 text-xs">Phone</p><p className="font-semibold">{selected.phone}</p></div>
                <div><p className="text-stone-400 text-xs">Email</p><p className="font-semibold">{selected.email || '-'}</p></div>
                <div><p className="text-stone-400 text-xs">Total Orders</p><p className="font-bold text-xl text-amber-600">{selected.total_orders}</p></div>
                <div><p className="text-stone-400 text-xs">Lifetime Spending</p><p className="font-bold text-xl text-green-600">₹{selected.lifetime_spending.toLocaleString('en-IN')}</p></div>
              </div>
              {selected.address && <div className="text-sm"><p className="text-stone-400 text-xs mb-1">Address</p><p className="text-stone-700">{selected.address}</p></div>}
              {selected.notes && <div className="bg-stone-50 rounded-xl p-3 text-sm text-stone-600">{selected.notes}</div>}
              <div className="flex gap-2 pt-2">
                <button onClick={() => openWhatsApp(selected.phone)} className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl text-sm font-semibold">
                  <MessageSquare size={15} />WhatsApp
                </button>
                <button onClick={() => toggleBlock(selected)} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold ${selected.status === 'active' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                  {selected.status === 'active' ? <><ShieldX size={15} />Block</> : <><ShieldCheck size={15} />Unblock</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
