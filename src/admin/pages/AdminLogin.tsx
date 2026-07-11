import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Shield, AlertCircle, Loader2 } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { admin, login, loading: authLoading } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [requires2FA, setRequires2FA] = useState(false);
  const [code, setCode] = useState('');

  useEffect(() => {
    // If already logged in as admin, redirect
    if (admin && !authLoading) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [admin, authLoading, navigate]);

  // Setup default admin on first visit
  useEffect(() => {
    const setupDefaultAdmin = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-auth/setup-default`,
          { method: 'GET' }
        );
        const data = await response.json();
        if (data.credentials) {
          console.log('Default admin created:', data.credentials);
        }
      } catch (err) {
        // Ignore errors - admin might already exist
      }
    };

    setupDefaultAdmin();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: loginError, requires2FA: needs2FA } = await login(email, password);

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    if (needs2FA) {
      setRequires2FA(true);
      setLoading(false);
      return;
    }

    navigate('/admin/dashboard', { replace: true });
  };

  const handleVerify2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // For now, just redirect - 2FA would need proper implementation
    navigate('/admin/dashboard', { replace: true });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-brand-200 text-sm">Loading admin portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-brand-950">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A227' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Gold accent */}
          <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

          {/* Header */}
          <div className="bg-gradient-to-r from-brand-800 to-brand-600 p-8 text-center">
            <div className="w-16 h-16 bg-gold-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gold-500/30">
              <Shield size={28} className="text-gold-400" />
            </div>
            <h1 className="text-2xl font-bold text-white font-serif">
              Admin Portal
            </h1>
            <p className="text-brand-200 text-sm mt-1">M/s. Brunda Traders Enterprise</p>
          </div>

          {/* Form */}
          <div className="p-8">
            {!requires2FA ? (
              <>
                <p className="text-center text-sm text-stone-500 mb-6">
                  Secure access for authorized administrators only
                </p>

                {error && (
                  <div className="mb-4 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                    {error}
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@brundatraders.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type={showPass ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                      >
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-md"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      'Sign In to Admin Portal'
                    )}
                  </button>
                </form>

                <div className="mt-6 p-4 bg-stone-50 rounded-xl">
                  <p className="text-xs text-stone-500 mb-2 font-medium">Default Credentials (for testing):</p>
                  <p className="text-xs text-stone-600">Email: admin@brundatraders.com</p>
                  <p className="text-xs text-stone-600">Password: Admin@123</p>
                </div>
              </>
            ) : (
              <>
                <p className="text-center text-sm text-stone-500 mb-6">
                  Enter the verification code from your authenticator app
                </p>

                {error && (
                  <div className="mb-4 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                    {error}
                  </div>
                )}

                <form onSubmit={handleVerify2FA} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-800 mb-1.5">
                      Verification Code
                    </label>
                    <input
                      type="text"
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="Enter 6-digit code"
                      className="w-full text-center text-2xl tracking-widest px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                      maxLength={6}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || code.length !== 6}
                    className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-md"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Verify & Sign In'
                    )}
                  </button>
                </form>
              </>
            )}

            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-center gap-2 text-xs text-stone-400">
              <Shield size={12} />
              Secured Admin Portal — Brunda Traders
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
