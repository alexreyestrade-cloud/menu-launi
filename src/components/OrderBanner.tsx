'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WA_NUMBER = '529616745242';
const WA_MSG = encodeURIComponent('¡Hola! 👋 Quisiera hacer un pedido a domicilio. ¿Me pueden ayudar?');
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

export default function OrderBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between gap-4 px-5 py-3"
          style={{
            background: 'linear-gradient(90deg, #0A0806 0%, #131009 50%, #0A0806 100%)',
            borderTop: '1px solid rgba(232,160,32,0.2)',
            boxShadow: '0 -4px 30px rgba(0,0,0,0.6)',
          }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        >
          {/* Texto izquierda */}
          <div className="flex flex-col leading-tight min-w-0">
            <span
              className="text-amber-400 font-black truncate"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.1rem', letterSpacing: '0.08em' }}
            >
              ¿Listo para ordenar?
            </span>
            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
              Envíos a domicilio · 961-674-52-42
            </span>
          </div>

          {/* Botón WhatsApp */}
          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm flex-shrink-0 text-white"
            style={{
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              boxShadow: '0 0 20px rgba(34,197,94,0.4)',
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: '0.07em',
              fontSize: '1rem',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34,197,94,0.6)' }}
            whileTap={{ scale: 0.96 }}
          >
            <svg viewBox="0 0 32 32" className="w-4 h-4 fill-white flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.73.69 5.3 2 7.58L.5 31.5l8.18-2.04A15.44 15.44 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.14a13.6 13.6 0 0 1-6.93-1.89l-.5-.3-5.15 1.29 1.33-4.97-.33-.52A13.64 13.64 0 1 1 16 28.64zm7.48-10.2c-.41-.2-2.42-1.19-2.79-1.33-.38-.13-.65-.2-.93.2s-1.06 1.33-1.3 1.61c-.24.27-.48.3-.89.1a11.12 11.12 0 0 1-3.27-2.02 12.28 12.28 0 0 1-2.26-2.81c-.24-.41 0-.63.18-.84.17-.18.41-.48.61-.72.2-.24.27-.41.41-.69.13-.27.07-.51-.03-.72-.1-.2-.93-2.24-1.27-3.07-.34-.8-.68-.69-.93-.7h-.79c-.27 0-.72.1-1.1.51-.38.41-1.44 1.41-1.44 3.43s1.47 3.98 1.68 4.25c.2.27 2.9 4.43 7.03 6.21.98.42 1.75.68 2.35.87.99.31 1.89.27 2.6.17.79-.12 2.42-.99 2.76-1.94.34-.96.34-1.78.24-1.95-.1-.18-.38-.27-.79-.48z" />
            </svg>
            Pedir por WhatsApp
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
