import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: number, qty: number) => void;
  onRemove: (id: number) => void;
}

export default function Cart({ isOpen, onClose, items, onUpdateQty, onRemove }: CartProps) {
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const savings  = items.reduce((s, i) => s + (i.originalPrice - i.price) * i.quantity, 0);
  const totalWeight = items.reduce((s, i) => s + parseFloat(i.weight.replace(/[^0-9.]/g, '')) * i.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-brand-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gold-500/20 rounded-full flex items-center justify-center">
              <ShoppingCart size={17} className="text-gold-400" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base font-serif">
                Your Cart
              </h2>
              <p className="text-brand-300 text-xs">{items.length} item{items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Gold accent line */}
        <div className="h-0.5 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-stone-400 gap-4 py-20">
              <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center">
                <ShoppingCart size={32} className="text-brand-600/40" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-stone-500 mb-1">Your cart is empty</p>
                <p className="text-sm text-stone-400">Add some premium rice to get started!</p>
              </div>
              <button
                onClick={onClose}
                className="bg-brand-600 hover:bg-brand-800 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors mt-2"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-white rounded-xl p-3 border border-stone-100 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-brand-800 text-sm leading-tight">{item.name}</h4>
                  <p className="text-xs text-stone-400 mt-0.5 truncate">{item.variety}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-stone-500">
                    <Package size={10} className="text-brand-600" />
                    {item.weight}
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    {/* Qty controls */}
                    <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-brand-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-brand-800 text-sm">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </div>
                      <div className="text-xs text-stone-400 line-through">
                        ₹{(item.originalPrice * item.quantity).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onRemove(item.id)}
                  className="self-start p-1.5 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer summary */}
        {items.length > 0 && (
          <div className="border-t border-stone-200 p-5 bg-white space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-brand-600 font-medium">
                  <span>You Save</span>
                  <span>-₹{savings.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-400 text-xs">
                <span>Total Weight</span>
                <span>{totalWeight.toFixed(0)} kg</span>
              </div>
              <div className="flex justify-between text-stone-400 text-xs">
                <span>Delivery</span>
                <span className={subtotal >= 2000 ? 'text-brand-600 font-semibold' : ''}>
                  {subtotal >= 2000 ? 'FREE' : 'Calculated at checkout'}
                </span>
              </div>
              <div className="flex justify-between font-bold text-brand-800 text-base pt-2 border-t border-stone-200">
                <span>Total</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white py-3.5 rounded-xl font-bold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </Link>
            <p className="text-center text-xs text-stone-400">
              You'll confirm the order via WhatsApp — fast &amp; secure
            </p>
          </div>
        )}
      </div>
    </>
  );
}
