import { Menu, Bell, Sun, Moon, Search, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminHeaderProps {
  onMenuToggle: () => void;
  unreadCount?: number;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  adminName?: string;
  onLogout: () => void;
}

export default function AdminHeader({
  onMenuToggle,
  unreadCount = 0,
  darkMode,
  onDarkModeToggle,
  adminName = 'Admin',
  onLogout,
}: AdminHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-stone-100 flex items-center gap-4 px-4 sticky top-0 z-20 shadow-sm">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      {/* Menu toggle */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 text-stone-500 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 flex-1 max-w-sm focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500/20 transition-all">
        <Search size={15} className="text-stone-400" />
        <input
          type="text"
          placeholder="Search orders, products, customers..."
          className="bg-transparent text-sm text-stone-600 placeholder-stone-400 outline-none flex-1"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Dark mode toggle */}
        <button
          onClick={onDarkModeToggle}
          className="p-2 text-stone-500 hover:text-gold-500 hover:bg-gold-500/10 rounded-xl transition-colors"
          title="Toggle dark mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <Link
          to="/admin/notifications"
          className="relative p-2 text-stone-500 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-gold-500 text-brand-900 text-[10px] rounded-full flex items-center justify-center font-bold">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Link>

        {/* Divider */}
        <div className="w-px h-8 bg-stone-200 mx-1" />

        {/* Admin avatar */}
        <div className="flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-xl px-3 py-1.5">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-600 to-brand-800 rounded-full flex items-center justify-center shadow-md ring-1 ring-gold-500/30">
            <span className="text-gold-400 text-xs font-bold">
              {adminName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-brand-800 leading-none">{adminName}</div>
            <div className="text-xs text-stone-500">Administrator</div>
          </div>
        </div>

        {/* Logout button */}
        <button
          onClick={onLogout}
          className="p-2 text-stone-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          title="Sign out"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
