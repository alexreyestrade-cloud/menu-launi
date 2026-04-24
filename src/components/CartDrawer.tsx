'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Plus, Minus, Trash2, Phone } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, clearCart, total, count } =
    useCartStore();

  const orderTotal = total();
  const itemCount = count();

  const buildWhatsAppMsg = () => {
    const lines = items.map((i) => {
      const price = i.size === 'half' && i.halfPrice ? i.halfPrice : (i.price ?? 0);
      return `• ${i.name}${i.size === 'half' ? ' (½)' : ''} x${i.quantity} — $${price * i.quantity}`;
    });
    const msg = `🍽️ *Pedido La UNI Restobar*\n\n${lines.join('\n')}\n\n*Total: $${orderTotal}*\n\n¡Hola, me gustaría hacer este pedido!`;
    return `https://wa.me/529616745242?text=${encodeURIComponent(msg)}`;
  };

  return (
    <>
      {/* Floating cart button */}
      <motion.button
        onClick={toggleCart}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 rounded-full bg-amber-400 text-[#0D0B08] font-bold shadow-[0_8px_40px_rgba(232,160,32,0.5)] hover:bg-amber-300 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.6 }}
      >
        <ShoppingCart size={20} />
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', fontSize: '1.05rem' }}>
          Carrito
        </span>
        {itemCount > 0 && (
          <motion.span
            key={itemCount}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0D0B08] text-amber-400 text-xs font-black"
          >
            {itemCount}
          </motion.span>
        )}
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[#0D0B08] border-l border-white/8 flex flex-col shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/8">
              <div>
                <h2
                  className="text-2xl font-black text-amber-400"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}
                >
                  Tu Pedido
                </h2>
                <p className="text-white/40 text-xs">{itemCount} artículo{itemCount !== 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-white/30 hover:text-red-400 transition-colors p-2"
                    title="Vaciar carrito"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
                <button
                  onClick={toggleCart}
                  className="text-white/40 hover:text-white transition-colors p-2"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-48 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-5xl mb-4">🛒</span>
                    <p className="text-white/30 text-sm">Tu carrito está vacío</p>
                    <p className="text-white/20 text-xs mt-1">Agrega productos del menú</p>
                  </motion.div>
                ) : (
                  items.map((item) => {
                    const price =
                      item.size === 'half' && item.halfPrice
                        ? item.halfPrice
                        : (item.price ?? 0);
                    return (
                      <motion.div
                        key={`${item._id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#1A1612] border border-white/6"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-[#FFF8EE] text-sm font-semibold truncate">{item.name}</p>
                          <p className="text-white/40 text-xs">
                            {item.size === 'half' ? '½ Orden · ' : ''}${price} c/u
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item._id!, item.size, item.quantity - 1)}
                            className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-white font-bold w-5 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id!, item.size, item.quantity + 1)}
                            className="w-7 h-7 rounded-full border border-amber-400/40 flex items-center justify-center text-amber-400 hover:border-amber-400 transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <div className="text-right min-w-[48px]">
                          <p className="text-amber-400 font-black text-sm">
                            ${price * item.quantity}
                          </p>
                          <button
                            onClick={() => removeItem(item._id!, item.size)}
                            className="text-white/20 hover:text-red-400 transition-colors mt-0.5"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-white/8 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/60 text-sm">Total estimado</span>
                  <span
                    className="text-3xl font-black text-amber-400"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    ${orderTotal}
                  </span>
                </div>
                <a
                  href={buildWhatsAppMsg()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold transition-colors text-sm"
                >
                  <Phone size={16} />
                  Pedir por WhatsApp
                </a>
                <p className="text-center text-white/25 text-xs">📍 Envíos a domicilio · 961-674-52-42</p>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
