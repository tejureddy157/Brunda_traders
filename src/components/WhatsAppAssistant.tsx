import { useState } from 'react';
import { X, Send, ShoppingCart, Package, HelpCircle, MessageCircle } from 'lucide-react';

const quickActions = [
  {
    id: 'order',
    label: 'Place an Order',
    icon: ShoppingCart,
    message: 'Hi! I would like to place an order. Please share available varieties and prices.',
  },
  {
    id: 'bulk',
    label: 'Bulk / Wholesale',
    icon: Package,
    message: 'Hi! I need bulk rice for my business. Can you share wholesale pricing?',
  },
  {
    id: 'help',
    label: 'General Enquiry',
    icon: HelpCircle,
    message: 'Hi! I have a question about your products. Can you help me?',
  },
];

const WA_NUMBER = '918123273979';

export default function WhatsAppAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [msg, setMsg] = useState('');

  const openWA = (text: string) => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center ${
          isOpen
            ? 'bg-stone-700 rotate-90'
            : 'bg-[#25D366] hover:bg-[#20BA5A] hover:scale-110'
        }`}
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X size={22} className="text-white" />
        ) : (
          <>
            <MessageCircle size={24} className="text-white" />
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
          </>
        )}
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-stone-100 overflow-hidden animate-slideUp">
          {/* Header */}
          <div className="bg-[#1A4731] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center flex-shrink-0">
              <span className="text-[#D4AF37] font-bold text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>BT</span>
            </div>
            <div className="flex-1">
              <h4 className="text-white font-bold text-sm">Brunda Traders</h4>
              <p className="text-[#A8D5B5] text-xs flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full animate-pulse" />
                Typically replies within an hour
              </p>
            </div>
          </div>

          {/* Gold accent */}
          <div className="h-0.5 bg-gradient-to-r from-[#D4AF37] via-[#F0CF6D] to-[#D4AF37]" />

          {/* Content */}
          <div className="p-4">
            {/* Greeting */}
            <div className="bg-[#E8F5EE] rounded-xl rounded-tl-none p-3 mb-4">
              <p className="text-[#1A4731] text-sm leading-relaxed">
                Namaste! How can we help you today?
              </p>
            </div>

            {/* Quick actions */}
            <div className="space-y-2 mb-4">
              <p className="text-stone-400 text-xs font-semibold uppercase tracking-wider">Quick Actions</p>
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => openWA(action.message)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-stone-200 hover:border-[#2D6A4F] hover:bg-[#E8F5EE] transition-all text-left group"
                >
                  <div className="w-8 h-8 bg-[#E8F5EE] group-hover:bg-[#2D6A4F] rounded-lg flex items-center justify-center transition-colors">
                    <action.icon size={16} className="text-[#2D6A4F] group-hover:text-white" />
                  </div>
                  <span className="text-stone-700 text-sm font-medium group-hover:text-[#1A4731]">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Custom message */}
            <div className="mb-3">
              <p className="text-stone-400 text-xs font-semibold uppercase tracking-wider mb-2">Custom Message</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none text-sm"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && msg.trim()) {
                      openWA(msg);
                      setMsg('');
                    }
                  }}
                />
                <button
                  onClick={() => { if (msg.trim()) { openWA(msg); setMsg(''); } }}
                  className="w-9 h-9 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-xl flex items-center justify-center transition-colors"
                >
                  <Send size={15} />
                </button>
              </div>
            </div>

            {/* Contact info */}
            <p className="text-stone-400 text-xs text-center pt-3 border-t border-stone-100">
              +91 81232 73979 · Ballari, Karnataka
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp { animation: slideUp 0.25s ease-out; }
      `}</style>
    </>
  );
}
