import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, User, Phone, Mail, MapPin, Building, MessageSquare,
  Package, Trash2, Plus, Minus, AlertCircle, Send, CheckCircle2,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CustomerForm {
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  deliveryAddress: string;
  city: string;
  state: string;
  pinCode: string;
  businessName: string;
  gstNumber: string;
  orderNotes: string;
}

const ADMIN_PHONE = '918123273979';

const inputBase =
  'w-full px-4 py-3 rounded-xl border bg-white text-stone-800 text-sm outline-none transition-all focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent';
const labelBase = 'block text-sm font-medium text-stone-700 mb-1.5';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, updateQty, removeItem, clearCart, subtotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [form, setForm] = useState<CustomerForm>({
    fullName: '', mobileNumber: '', emailAddress: '',
    deliveryAddress: '', city: '', state: 'Karnataka',
    pinCode: '', businessName: '', gstNumber: '', orderNotes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerForm, string>>>({});

  const validate = (): boolean => {
    const e: Partial<Record<keyof CustomerForm, string>> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.mobileNumber.trim()) e.mobileNumber = 'Mobile number is required';
    else if (!/^\d{10}$/.test(form.mobileNumber.replace(/\D/g, '')))
      e.mobileNumber = 'Enter a valid 10-digit mobile number';
    if (form.emailAddress && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailAddress))
      e.emailAddress = 'Enter a valid email address';
    if (!form.deliveryAddress.trim()) e.deliveryAddress = 'Delivery address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.pinCode.trim()) e.pinCode = 'PIN code is required';
    else if (!/^\d{6}$/.test(form.pinCode)) e.pinCode = 'Enter a valid 6-digit PIN code';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof CustomerForm])
      setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const estimatedDelivery = subtotal >= 2000 ? 0 : 100;
  const grandTotal = subtotal + estimatedDelivery;
  const totalWeight = items.reduce((s, i) => s + parseFloat(i.weight.replace(/[^0-9.]/g, '')) * i.quantity, 0);

  const generateMessage = () => {
    const lines = [
      'Hello M/s Brunda Traders,',
      '',
      'I would like to place the following order.',
      '',
      '─────────────────────',
      '*CUSTOMER DETAILS*',
      `Name: ${form.fullName}`,
      `Phone: +91 ${form.mobileNumber}`,
      form.emailAddress ? `Email: ${form.emailAddress}` : null,
      form.businessName ? `Business: ${form.businessName}` : null,
      form.gstNumber ? `GST: ${form.gstNumber}` : null,
      `Address: ${form.deliveryAddress}, ${form.city}, ${form.state} - ${form.pinCode}`,
      '',
      '─────────────────────',
      '*ORDER DETAILS*',
    ];

    items.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item.name}`);
      lines.push(`   Weight: ${item.weight}`);
      lines.push(`   Qty: ${item.quantity} × ₹${item.price.toLocaleString('en-IN')} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}`);
      lines.push('');
    });

    lines.push('─────────────────────');
    lines.push('*ORDER SUMMARY*');
    lines.push(`Subtotal: ₹${subtotal.toLocaleString('en-IN')}`);
    lines.push(`Delivery: ${estimatedDelivery === 0 ? 'FREE' : '₹' + estimatedDelivery}`);
    lines.push(`*Grand Total: ₹${grandTotal.toLocaleString('en-IN')}*`);

    if (form.orderNotes.trim()) {
      lines.push('');
      lines.push('─────────────────────');
      lines.push('*NOTES*');
      lines.push(form.orderNotes);
    }

    lines.push('');
    lines.push('Please confirm stock availability, delivery timeline & payment details.');
    lines.push('');
    lines.push('Thank you!');

    return lines.filter((l) => l !== null).join('\n');
  };

  const saveOrder = async () => {
    try {
      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/whatsapp_orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          customer_name: form.fullName,
          customer_phone: `+91${form.mobileNumber}`,
          customer_email: form.emailAddress || null,
          customer_address: form.deliveryAddress,
          customer_city: form.city,
          customer_state: form.state,
          customer_pincode: form.pinCode,
          business_name: form.businessName || null,
          gst_number: form.gstNumber || null,
          order_notes: form.orderNotes || null,
          subtotal_amount: subtotal,
          delivery_charges: estimatedDelivery,
          total_amount: grandTotal,
          order_status: 'waiting_whatsapp_confirmation',
          payment_status: 'pending',
          items: items.map((i) => ({
            product_id: i.id,
            product_name: i.name,
            product_variety: i.variety,
            product_weight: i.weight,
            unit_price: i.price,
            quantity: i.quantity,
            total_price: i.price * i.quantity,
          })),
        }),
      });
    } catch (err) {
      console.error('Error saving order:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;
    setLoading(true);
    await saveOrder();
    window.open(`https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(generateMessage())}`, '_blank');
    setLoading(false);
    setOrderDone(true);
    clearCart();
  };

  // Empty cart state
  if (items.length === 0 && !orderDone) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
        <div className="w-20 h-20 rounded-full bg-[#E8F5EE] flex items-center justify-center mx-auto mb-6">
          <Package size={36} className="text-[#2D6A4F]" />
        </div>
        <h1 className="text-2xl font-bold text-[#1A4731] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
          Your Cart is Empty
        </h1>
        <p className="text-stone-500 mb-8 max-w-sm">
          Add some premium rice products before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#1A4731] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <ArrowLeft size={18} />
          Shop Products
        </Link>
      </div>
    );
  }

  // Success state
  if (orderDone) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
        <div className="w-24 h-24 rounded-full bg-[#E8F5EE] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={44} className="text-[#2D6A4F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#1A4731] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
          Order Sent!
        </h1>
        <p className="text-stone-500 mb-2 max-w-sm">
          Your order has been sent to WhatsApp. Our team will confirm within a few hours.
        </p>
        <p className="text-sm text-[#2D6A4F] font-medium mb-8">
          +91 81232 73979
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            to="/track-order"
            className="inline-flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#1A4731] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Track My Order
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-stone-300 text-stone-600 font-medium px-6 py-3 rounded-xl hover:bg-stone-50 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5EE] min-h-screen">
      {/* Page header */}
      <div className="bg-[#1A4731] py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-[#A8D5B5] mb-3">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#D4AF37] transition-colors">Products</Link>
            <span>/</span>
            <span className="text-white font-medium">Checkout</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            Secure Checkout
          </h1>
          <p className="text-[#A8D5B5] text-sm">Complete your order details and confirm via WhatsApp.</p>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#F0CF6D] to-[#D4AF37]" />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* ── LEFT: Customer form ── */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Customer info card */}
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 md:p-8 mb-6">
                <h2 className="text-lg font-bold text-[#1A4731] mb-6 flex items-center gap-2">
                  <User size={20} className="text-[#D4AF37]" />
                  Customer Information
                </h2>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelBase}>Full Name <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input type="text" name="fullName" value={form.fullName} onChange={onChange}
                        placeholder="Your full name"
                        className={`${inputBase} pl-10 ${errors.fullName ? 'border-red-300' : 'border-stone-200'}`} />
                    </div>
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className={labelBase}>Mobile Number <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input type="tel" name="mobileNumber" value={form.mobileNumber} onChange={onChange}
                        placeholder="10-digit number" maxLength={10}
                        className={`${inputBase} pl-10 ${errors.mobileNumber ? 'border-red-300' : 'border-stone-200'}`} />
                    </div>
                    {errors.mobileNumber && <p className="text-red-500 text-xs mt-1">{errors.mobileNumber}</p>}
                  </div>

                  <div>
                    <label className={labelBase}>Email Address</label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input type="email" name="emailAddress" value={form.emailAddress} onChange={onChange}
                        placeholder="your@email.com"
                        className={`${inputBase} pl-10 ${errors.emailAddress ? 'border-red-300' : 'border-stone-200'}`} />
                    </div>
                    {errors.emailAddress && <p className="text-red-500 text-xs mt-1">{errors.emailAddress}</p>}
                  </div>

                  <div>
                    <label className={labelBase}>PIN Code <span className="text-red-500">*</span></label>
                    <input type="text" name="pinCode" value={form.pinCode} onChange={onChange}
                      placeholder="6-digit PIN" maxLength={6}
                      className={`${inputBase} ${errors.pinCode ? 'border-red-300' : 'border-stone-200'}`} />
                    {errors.pinCode && <p className="text-red-500 text-xs mt-1">{errors.pinCode}</p>}
                  </div>
                </div>

                <div className="mt-5">
                  <label className={labelBase}>Delivery Address <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3 top-3.5 text-stone-400" />
                    <textarea name="deliveryAddress" value={form.deliveryAddress} onChange={onChange}
                      placeholder="House/Flat No., Street, Locality, Landmark..." rows={3}
                      className={`${inputBase} pl-10 resize-none ${errors.deliveryAddress ? 'border-red-300' : 'border-stone-200'}`} />
                  </div>
                  {errors.deliveryAddress && <p className="text-red-500 text-xs mt-1">{errors.deliveryAddress}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-5 mt-5">
                  <div>
                    <label className={labelBase}>City <span className="text-red-500">*</span></label>
                    <input type="text" name="city" value={form.city} onChange={onChange}
                      placeholder="City name"
                      className={`${inputBase} ${errors.city ? 'border-red-300' : 'border-stone-200'}`} />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className={labelBase}>State</label>
                    <select name="state" value={form.state} onChange={onChange}
                      className={`${inputBase} border-stone-200`}>
                      {['Karnataka', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Tamil Nadu', 'Kerala', 'Goa'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Business details card */}
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 md:p-8 mb-6">
                <h2 className="text-sm font-bold text-stone-600 mb-5 flex items-center gap-2 uppercase tracking-wider">
                  <Building size={16} className="text-[#D4AF37]" />
                  Business Details
                  <span className="normal-case font-normal text-stone-400">(Optional)</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelBase}>Business Name</label>
                    <input type="text" name="businessName" value={form.businessName} onChange={onChange}
                      placeholder="For GST invoice"
                      className={`${inputBase} border-stone-200`} />
                  </div>
                  <div>
                    <label className={labelBase}>GST Number</label>
                    <input type="text" name="gstNumber" value={form.gstNumber} onChange={onChange}
                      placeholder="22AAAAA0000A1Z5"
                      className={`${inputBase} border-stone-200`} />
                  </div>
                </div>
              </div>

              {/* Notes card */}
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 md:p-8">
                <h2 className="text-sm font-bold text-stone-600 mb-4 flex items-center gap-2 uppercase tracking-wider">
                  <MessageSquare size={16} className="text-[#D4AF37]" />
                  Order Notes
                </h2>
                <textarea name="orderNotes" value={form.orderNotes} onChange={onChange}
                  placeholder="Preferred delivery time, special instructions, or any other details..."
                  rows={4}
                  className={`${inputBase} border-stone-200 resize-none`} />
              </div>
            </form>
          </div>

          {/* ── RIGHT: Order summary ── */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 sticky top-24">
              {/* Header */}
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-stone-100">
                <Package size={20} className="text-[#D4AF37]" />
                <h2 className="text-lg font-bold text-[#1A4731]">Order Summary</h2>
              </div>

              {/* Items list */}
              <div className="space-y-4 mb-5 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.image} alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg flex-shrink-0 border border-stone-100" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#1A4731] text-sm truncate">{item.name}</h4>
                      <p className="text-xs text-stone-400">{item.weight}</p>
                      <div className="flex items-center justify-between mt-1.5">
                        <div className="flex items-center gap-0.5 bg-[#F5F5EE] rounded-lg border border-stone-100">
                          <button type="button" onClick={() => updateQty(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-[#2D6A4F] rounded-l-lg transition-colors">
                            <Minus size={11} />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-[#1A4731]">{item.quantity}</span>
                          <button type="button" onClick={() => updateQty(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-[#2D6A4F] rounded-r-lg transition-colors">
                            <Plus size={11} />
                          </button>
                        </div>
                        <span className="font-bold text-[#1A4731] text-sm">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                    <button type="button" onClick={() => removeItem(item.id)}
                      className="self-start p-1 text-stone-300 hover:text-red-500 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-sm pt-4 border-t border-stone-100 mb-5">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Weight</span>
                  <span>{totalWeight.toFixed(0)} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Delivery</span>
                  {estimatedDelivery === 0 ? (
                    <span className="text-[#2D6A4F] font-semibold">FREE</span>
                  ) : (
                    <span className="text-stone-500">₹{estimatedDelivery}</span>
                  )}
                </div>
                {estimatedDelivery > 0 && (
                  <p className="text-xs text-[#2D6A4F] bg-[#E8F5EE] px-3 py-1.5 rounded-lg">
                    Free delivery on orders above ₹2,000
                  </p>
                )}
                <div className="flex justify-between font-bold text-[#1A4731] text-xl pt-3 border-t border-stone-200">
                  <span>Total</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Notice */}
              <div className="bg-[#FDF6DC] border border-[#D4AF37]/40 rounded-xl p-3 mb-5">
                <div className="flex items-start gap-2">
                  <AlertCircle size={16} className="text-[#B8841A] flex-shrink-0 mt-0.5" />
                  <p className="text-[#7A5A10] text-xs leading-relaxed">
                    Review your order carefully. Our team will confirm availability and exact delivery charges via WhatsApp.
                  </p>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleSubmit}
                  disabled={loading || items.length === 0}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] disabled:bg-green-300 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg text-sm"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Preparing...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send Order on WhatsApp
                    </>
                  )}
                </button>

                <Link
                  to="/products"
                  className="w-full flex items-center justify-center gap-2 border border-[#2D6A4F] text-[#2D6A4F] font-medium py-3 rounded-xl hover:bg-[#E8F5EE] transition-colors text-sm"
                >
                  <ArrowLeft size={15} />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
