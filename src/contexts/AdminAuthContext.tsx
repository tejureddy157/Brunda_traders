import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'admin' | 'manager' | 'staff';
  is_active: boolean;
  last_login_at: string | null;
  two_factor_enabled: boolean;
  created_at: string;
}

interface AdminAuthContextType {
  admin: AdminUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error: Error | null; requires2FA?: boolean }>;
  verify2FA: (code: string) => Promise<{ error: Error | null }>;
  logout: () => void;
  updateAdmin: (updates: Partial<AdminUser>) => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const ADMIN_TOKEN_KEY = 'admin_token';
const ADMIN_USER_KEY = 'admin_user';

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
    const storedAdmin = localStorage.getItem(ADMIN_USER_KEY);

    if (storedToken && storedAdmin) {
      try {
        const adminData = JSON.parse(storedAdmin);
        setToken(storedToken);
        setAdmin(adminData);

        // Validate token with server
        validateToken(storedToken, adminData.id);
      } catch {
        // Invalid data, clear storage
        localStorage.removeItem(ADMIN_TOKEN_KEY);
        localStorage.removeItem(ADMIN_USER_KEY);
      }
    }

    setLoading(false);
  }, []);

  const validateToken = async (tokenToValidate: string, adminId: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-auth/validate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokenToValidate}`,
          },
          body: JSON.stringify({ adminId }),
        }
      );

      if (!response.ok) {
        // Token invalid, logout
        logout();
      }
    } catch {
      // Network error, keep session for now
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      if (data.requires2FA) {
        return { error: null, requires2FA: true };
      }

      if (data.token && data.admin) {
        setToken(data.token);
        setAdmin(data.admin);
        localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      }

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const verify2FA = async (code: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-auth/verify-2fa`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ code }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Verification failed');
      }

      if (data.token && data.admin) {
        setToken(data.token);
        setAdmin(data.admin);
        localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      }

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const logout = () => {
    setAdmin(null);
    setToken(null);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
  };

  const updateAdmin = (updates: Partial<AdminUser>) => {
    setAdmin(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        token,
        loading,
        login,
        verify2FA,
        logout,
        updateAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}

// Check if admin has permission
export function hasPermission(admin: AdminUser | null, permission: string): boolean {
  if (!admin) return false;

  const rolePermissions: Record<string, string[]> = {
    super_admin: ['*'],
    admin: [
      'products.*', 'orders.*', 'customers.read', 'customers.update',
      'inventory.*', 'content.*', 'reports.*', 'settings.read',
    ],
    manager: [
      'products.read', 'products.update', 'orders.*', 'customers.read',
      'inventory.read', 'inventory.update', 'reports.read',
    ],
    staff: [
      'products.read', 'orders.read', 'orders.update', 'customers.read',
      'inventory.read',
    ],
  };

  const permissions = rolePermissions[admin.role] || [];

  if (permissions.includes('*')) return true;

  // Check for wildcard permission (e.g., 'products.*')
  const [resource] = permission.split('.');
  if (permissions.includes(`${resource}.*`)) return true;

  return permissions.includes(permission);
}
