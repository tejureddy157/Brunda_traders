import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Bell, Check, Trash2, AlertTriangle, ShoppingBag, Users, Package, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

const typeIcons: Record<string, { icon: any; color: string }> = {
  new_order: { icon: ShoppingBag, color: 'text-blue-500 bg-blue-50' },
  low_stock: { icon: AlertTriangle, color: 'text-amber-500 bg-amber-50' },
  out_of_stock: { icon: Package, color: 'text-red-500 bg-red-50' },
  new_customer: { icon: Users, color: 'text-green-500 bg-green-50' },
  system: { icon: Bell, color: 'text-stone-500 bg-stone-100' },
  message: { icon: Bell, color: 'text-purple-500 bg-purple-50' },
  failed_order: { icon: ShoppingBag, color: 'text-red-500 bg-red-50' },
};

export default function Notifications() {
  const { toast } = useOutletContext<any>();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const fetch = useCallback(async () => {
    setLoading(true);
    let q = supabase.from('notifications').select('*').order('created_at', { ascending: false });
    if (filter === 'unread') q = q.eq('read', false);
    const { data } = await q;
    setNotifications(data ?? []);
    setLoading(false);
  }, [filter]);

  useEffect(() => { fetch(); }, [fetch]);

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('notifications-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, (payload) => {
        setNotifications((prev) => [payload.new as Notification, ...prev]);
        toast.info((payload.new as Notification).title, (payload.new as Notification).message);
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [toast]);

  const markRead = async (id: string) => {
    await supabase.from('notifications').update({ read: true }).eq('id', id);
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = async () => {
    await supabase.from('notifications').update({ read: true }).eq('read', false);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const deleteNotification = async (id: string) => {
    await supabase.from('notifications').delete().eq('id', id);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = async () => {
    if (!confirm('Delete all notifications?')) return;
    await supabase.from('notifications').delete().neq('id', 'impossible');
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Notifications</h1>
          <p className="text-stone-500 text-sm">{unreadCount} unread</p>
        </div>
        <div className="flex gap-2">
          <button onClick={fetch} className="flex items-center gap-2 bg-white border border-stone-200 text-stone-600 px-3 py-2 rounded-xl text-sm hover:bg-stone-50">
            <RefreshCw size={14} />Refresh
          </button>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="flex items-center gap-2 bg-white border border-stone-200 text-green-600 px-3 py-2 rounded-xl text-sm hover:bg-green-50">
              <Check size={14} />Mark All Read
            </button>
          )}
          {notifications.length > 0 && (
            <button onClick={clearAll} className="flex items-center gap-2 bg-white border border-red-200 text-red-500 px-3 py-2 rounded-xl text-sm hover:bg-red-50">
              <Trash2 size={14} />Clear All
            </button>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {(['all', 'unread'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${filter === f ? 'bg-amber-600 text-white shadow-sm' : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'}`}>
            {f === 'all' ? `All (${notifications.length})` : `Unread (${unreadCount})`}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div className="space-y-2">
        {loading
          ? [...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-stone-100 p-4 animate-pulse">
                <div className="h-4 bg-stone-200 rounded w-2/3 mb-2" />
                <div className="h-3 bg-stone-100 rounded w-full" />
              </div>
            ))
          : notifications.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-100 p-12 text-center text-stone-400">
              <Bell size={48} className="mx-auto mb-3 opacity-30" />
              <p>No notifications</p>
            </div>
          ) : (
            notifications.map((n) => {
              const { icon: Icon, color } = typeIcons[n.type] ?? typeIcons.system;
              return (
                <div
                  key={n.id}
                  className={`bg-white rounded-2xl border shadow-sm p-4 flex items-start gap-4 transition-all ${n.read ? 'border-stone-100 opacity-75' : 'border-amber-200 bg-amber-50/30'}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-stone-800 text-sm">{n.title}</p>
                      {!n.read && <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />}
                    </div>
                    <p className="text-stone-500 text-xs mt-0.5 leading-relaxed">{n.message}</p>
                    <p className="text-stone-300 text-xs mt-1">{new Date(n.created_at).toLocaleString('en-IN')}</p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    {!n.read && (
                      <button onClick={() => markRead(n.id)} className="p-1.5 hover:bg-green-50 text-green-500 rounded-lg transition-colors" title="Mark read">
                        <Check size={14} />
                      </button>
                    )}
                    <button onClick={() => deleteNotification(n.id)} className="p-1.5 hover:bg-red-50 text-red-400 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
      </div>
    </div>
  );
}
