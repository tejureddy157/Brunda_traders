import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingBag, Package, BarChart3, Users,
  Bell, FileText, Globe, Settings, MessageSquare, Layers,
  X, LogOut,
} from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
  unreadCount?: number;
}

const navGroups = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
      { label: 'Analytics', icon: BarChart3, path: '/admin/analytics' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Orders', icon: ShoppingBag, path: '/admin/orders' },
      { label: 'WhatsApp Orders', icon: MessageSquare, path: '/admin/whatsapp' },
      { label: 'Products', icon: Layers, path: '/admin/products' },
      { label: 'Inventory', icon: Package, path: '/admin/inventory' },
      { label: 'Customers', icon: Users, path: '/admin/customers' },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Notifications', icon: Bell, path: '/admin/notifications' },
      { label: 'Reports', icon: FileText, path: '/admin/reports' },
      { label: 'Website Content', icon: Globe, path: '/admin/content' },
      { label: 'Settings', icon: Settings, path: '/admin/settings' },
    ],
  },
];

export default function AdminSidebar({ open, onClose, unreadCount = 0 }: AdminSidebarProps) {
  const { logout } = useAdminAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-brand-950 z-40 flex flex-col transition-transform duration-300 lg:translate-x-0 border-r border-gold-500/10 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Gold accent line */}
        <div className="h-0.5 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gold-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center shadow-md ring-1 ring-gold-500/30">
              <span className="text-gold-400 font-bold text-sm font-serif">BT</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight font-serif">Admin Portal</div>
              <div className="text-gold-500 text-xs">Brunda Traders</div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-brand-200 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-brand-300/60 uppercase tracking-wider px-2 mb-2">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                        isActive
                          ? 'bg-brand-600 text-white shadow-md ring-1 ring-gold-500/20'
                          : 'text-brand-200 hover:text-white hover:bg-brand-800'
                      }`
                    }
                  >
                    <item.icon size={17} />
                    <span>{item.label}</span>
                    {item.label === 'Notifications' && unreadCount > 0 && (
                      <span className="ml-auto bg-gold-500 text-brand-900 text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gold-500/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-brand-200 hover:text-red-400 hover:bg-red-900/20 text-sm font-medium transition-all"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
