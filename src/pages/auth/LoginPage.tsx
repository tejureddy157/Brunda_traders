import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, Phone } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
  });

  const message = location.state?.message;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.emailOrPhone || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

    const { error: signInError } = await signIn(formData.emailOrPhone, formData.password);

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    navigate('/account/dashboard');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center shadow-lg ring-2 ring-gold-500/30">
              <span className="text-gold-400 font-bold font-serif">BT</span>
            </div>
            <div className="text-left">
              <span className="text-xl font-bold text-brand-800 font-serif">Brunda Traders</span>
              <p className="text-xs text-stone-500">Premium Rice Products</p>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-brand-900 mb-2 font-serif">
            Welcome Back
          </h1>
          <p className="text-stone-500 text-sm">
            Sign in to your account to continue
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Success Message */}
            {message && (
              <div className="bg-brand-50 border border-brand-200 text-brand-700 text-sm px-4 py-3 rounded-xl">
                {message}
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {/* Login Method Toggle */}
            <div className="flex bg-stone-50 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setLoginMethod('email')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                  loginMethod === 'email'
                    ? 'bg-white text-brand-800 shadow-sm'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                <Mail size={14} /> Email
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                  loginMethod === 'phone'
                    ? 'bg-white text-brand-800 shadow-sm'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                <Phone size={14} /> Phone
              </button>
            </div>

            {/* Email or Phone */}
            <div>
              <label className="block text-sm font-medium text-brand-800 mb-1.5">
                {loginMethod === 'email' ? 'Email Address' : 'Mobile Number'}
              </label>
              <div className="relative">
                {loginMethod === 'email' ? (
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                ) : (
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                )}
                <input
                  type={loginMethod === 'email' ? 'email' : 'tel'}
                  name="emailOrPhone"
                  value={formData.emailOrPhone}
                  onChange={handleChange}
                  required
                  placeholder={loginMethod === 'email' ? 'you@example.com' : '10-digit mobile number'}
                  maxLength={loginMethod === 'phone' ? 10 : undefined}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-brand-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-stone-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-stone-500">
                <input type="checkbox" className="rounded border-stone-300 text-brand-600 focus:ring-brand-500" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-brand-600 font-medium hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 text-white py-3 rounded-xl font-semibold text-sm transition-all duration-200"
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Signing In...</>
              ) : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </button>
          </form>
        </div>

        {/* Register Link */}
        <p className="text-center text-sm text-stone-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-600 font-semibold hover:underline">
            Create Account
          </Link>
        </p>

        {/* Admin Link */}
        <p className="text-center text-xs text-stone-400 mt-4">
          Admin?{' '}
          <Link to="/admin/login" className="hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
