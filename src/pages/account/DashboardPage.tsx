import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  User, Package, Heart, MapPin, Bell, Settings, LogOut, ChevronRight,
  ShoppingBag, Truck, Wallet, Menu, X
} from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface OrderSummary {
  total: number;
  pending: number;
  delivered: number;
  totalSpent: number;
}

const navItems = [
  { path: '/account/dashboard', label: 'Dashboard', icon: User },
  { path: '/account/orders', label: 'My Orders', icon: Package },
  { path: '/account/addresses', label: 'Addresses', icon: MapPin },
  { path: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { path: '/account/profile', label: 'Profile Settings', icon: Settings },
];

export default function AccountLayout() {
  const { user, profile, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState<OrderSummary>({ total: 0, pending: 0, delivered: 0, totalSpent: 0 });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('orders')
        .select('status, total_amount')
        .eq('user_id', user.id);

      if (error) throw error;

      const summary = {
        total: data?.length || 0,
        pending: data?.filter(o => ['pending', 'confirmed', 'processing'].includes(o.status)).length || 0,
        delivered: data?.filter(o => o.status === 'delivered').length || 0,
        totalSpent: data?.reduce((sum, o) => sum + (o.total_amount || 0), 0) || 0,
      };

      setStats(summary);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-stone-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-stone-100"
          >
            <Menu size={20} className="text-stone-600" />
          </button>
          <h1 className="font-semibold text-brand-800">My Account</h1>
          <div className="w-8" />
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-50 lg:z-auto
          w-72 bg-white shadow-sm lg:shadow-none border-r border-stone-100
          transform transition-transform duration-300 lg:transform-none
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          {/* Close button for mobile */}
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-stone-100">
            <span className="font-semibold text-brand-800">Account Menu</span>
            <button onClick={() => setSidebarOpen(false)}>
              <X size={20} className="text-stone-500" />
            </button>
          </div>

          {/* Profile Section */}
          <div className="p-6 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-gold-500/30">
                {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-semibold text-brand-800">{profile?.full_name || 'Customer'}</p>
                <p className="text-xs text-stone-500">{profile?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-stone-600 hover:bg-stone-50 hover:text-stone-800'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                  {isActive && <ChevronRight size={16} className="ml-auto" />}
                </Link>
              );
            })}

            <div className="border-t border-stone-100 my-2" />

            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          {location.pathname === '/account/dashboard' ? (
            <DashboardContent profile={profile} stats={stats} refreshStats={fetchStats} />
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}

function DashboardContent({ profile, stats, refreshStats }: { profile: any; stats: OrderSummary; refreshStats: () => void }) {
  const statsCards = [
    { label: 'Total Orders', value: stats.total, icon: ShoppingBag, color: 'bg-blue-50 text-blue-600' },
    { label: 'Pending', value: stats.pending, icon: Truck, color: 'bg-gold-100 text-gold-600' },
    { label: 'Delivered', value: stats.delivered, icon: Package, color: 'bg-brand-100 text-brand-600' },
    { label: 'Total Spent', value: `₹${stats.totalSpent.toLocaleString()}`, icon: Wallet, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="h-0.5 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 mb-4 -mx-6 -mt-6 rounded-t-2xl" />
        <h1 className="text-xl font-bold mb-1 font-serif">
          Welcome back, {profile?.full_name?.split(' ')[0] || 'Customer'}!
        </h1>
        <p className="text-brand-200 text-sm">
          Manage your orders, addresses, and account settings from here.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-stone-100">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon size={20} />
            </div>
            <p className="text-2xl font-bold text-brand-800">{stat.value}</p>
            <p className="text-xs text-stone-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-stone-100 overflow-hidden">
        <div className="p-4 border-b border-stone-100">
          <h2 className="font-semibold text-brand-800">Quick Actions</h2>
        </div>
        <div className="divide-y divide-stone-100">
          <Link to="/products" className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors">
            <div className="flex items-center gap-3">
              <ShoppingBag size={18} className="text-brand-600" />
              <span className="text-sm text-stone-700">Browse Products</span>
            </div>
            <ChevronRight size={16} className="text-stone-400" />
          </Link>
          <Link to="/track-order" className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors">
            <div className="flex items-center gap-3">
              <Truck size={18} className="text-brand-600" />
              <span className="text-sm text-stone-700">Track Order</span>
            </div>
            <ChevronRight size={16} className="text-stone-400" />
          </Link>
          <Link to="/account/addresses" className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-brand-600" />
              <span className="text-sm text-stone-700">Manage Addresses</span>
            </div>
            <ChevronRight size={16} className="text-stone-400" />
          </Link>
        </div>
      </div>

      {/* Account Info */}
      <div className="bg-white rounded-xl border border-stone-100 p-6">
        <h2 className="font-semibold text-brand-800 mb-4">Account Information</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Full Name</p>
            <p className="text-stone-700">{profile?.full_name}</p>
          </div>
          <div>
            <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Email</p>
            <p className="text-stone-700">{profile?.email}</p>
          </div>
          <div>
            <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Phone</p>
            <p className="text-stone-700">{profile?.phone}</p>
          </div>
          <div>
            <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Customer Since</p>
            <p className="text-stone-700">{new Date(profile?.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
