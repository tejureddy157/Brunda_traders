import { useState, useEffect, ReactNode, createContext, useContext } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { supabase } from '../../lib/supabase';
import { Loader2 } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ToastContext {
  toasts: Toast[];
  add: (message: string, type?: 'success' | 'error' | 'info') => void;
  remove: (id: string) => void;
}

const ToastContext = createContext<ToastContext | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
}

function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const add = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => remove(id), 5000);
  };

  const remove = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toasts, add, remove }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={remove} />
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-slideIn ${
            toast.type === 'success'
              ? 'bg-brand-600 text-white'
              : toast.type === 'error'
              ? 'bg-red-600 text-white'
              : 'bg-brand-800 text-white'
          }`}
          onClick={() => onRemove(toast.id)}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export default function AdminLayout() {
  const { admin, token, loading: authLoading, logout } = useAdminAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread notifications count
  useEffect(() => {
    if (!admin) return;

    const fetchUnread = async () => {
      const { count } = await supabase
        .from('notifications')
        .select('id', { count: 'exact', head: true })
        .eq('read', false);
      setUnreadCount(count ?? 0);
    };

    fetchUnread();

    const channel = supabase
      .channel('notifications-count')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, fetchUnread)
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [admin]);

  // Loading state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={40} className="text-brand-600 animate-spin" />
          <p className="text-brand-800 text-sm font-medium">Loading admin portal...</p>
        </div>
      </div>
    );
  }

  // Not authenticated - redirect to login
  if (!admin || !token) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return (
    <ToastProvider>
      <div className={`min-h-screen flex ${darkMode ? 'dark bg-stone-900' : 'bg-stone-50'}`}>
        <AdminSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          unreadCount={unreadCount}
        />

        {/* Main content */}
        <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
          <AdminHeader
            onMenuToggle={() => setSidebarOpen(true)}
            unreadCount={unreadCount}
            darkMode={darkMode}
            onDarkModeToggle={() => setDarkMode(!darkMode)}
            adminName={admin.full_name}
            onLogout={logout}
          />
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            <Outlet context={{ admin }} />
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
