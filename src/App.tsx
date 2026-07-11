import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider, useCart } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import WhatsAppAssistant from './components/WhatsAppAssistant';
import AdminApp from './admin/AdminApp';

// Customer Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderTrackingPage from './pages/OrderTrackingPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// Account Pages
import AccountLayout from './pages/account/DashboardPage';
import OrdersPage from './pages/account/OrdersPage';
import AddressesPage from './pages/account/AddressesPage';

function CustomerLayout({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const { items, updateQty, removeItem } = useCart();

  return (
    <div className="min-h-screen bg-stone-50">
      <Header onCartOpen={() => setCartOpen(true)} />
      {children}
      <Footer />
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
        onUpdateQty={updateQty}
        onRemove={removeItem}
      />
      <WhatsAppAssistant />
    </div>
  );
}

// Auth Layout (no header/footer)
function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

// Placeholder for pages not yet implemented
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-xl border border-stone-100 p-12 text-center">
      <h2 className="text-xl font-bold text-brand-800 mb-2">{title}</h2>
      <p className="text-stone-500">This page is coming soon.</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AdminAuthProvider>
        <CartProvider>
          <Routes>
            {/* Admin Routes (completely separate) */}
            <Route path="/admin/*" element={<AdminApp />} />

            {/* Auth Routes (no header/footer) */}
            <Route path="/login" element={<AuthLayout><LoginPage /></AuthLayout>} />
            <Route path="/register" element={<AuthLayout><RegisterPage /></AuthLayout>} />
            <Route path="/forgot-password" element={<AuthLayout><ForgotPasswordPage /></AuthLayout>} />

            {/* Account Routes (protected, with sidebar layout) */}
            <Route element={<AccountLayout />}>
              <Route path="/account/dashboard" element={null} />
              <Route path="/account/orders" element={<OrdersPage />} />
              <Route path="/account/orders/:id" element={<ComingSoon title="Order Details" />} />
              <Route path="/account/addresses" element={<AddressesPage />} />
              <Route path="/account/wishlist" element={<ComingSoon title="Wishlist" />} />
              <Route path="/account/profile" element={<ComingSoon title="Profile Settings" />} />
            </Route>
            <Route path="/account" element={<Navigate to="/account/dashboard" replace />} />

            {/* Customer Routes (with header/footer) */}
            <Route path="/" element={<CustomerLayout><HomePage /></CustomerLayout>} />
            <Route path="/products" element={<CustomerLayout><ProductsPage /></CustomerLayout>} />
            <Route path="/checkout" element={<CustomerLayout><CheckoutPage /></CustomerLayout>} />
            <Route path="/track-order" element={<CustomerLayout><OrderTrackingPage /></CustomerLayout>} />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CartProvider>
      </AdminAuthProvider>
    </AuthProvider>
  );
}

export default App;
