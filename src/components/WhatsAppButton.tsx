'use client';

import { motion } from 'framer-motion';

const WA_NUMBER = '529616745242';
const WA_MSG = encodeURIComponent(
  '¡Hola! 👋 Quisiera hacer un pedido a domicilio. ¿Me pueden ayudar?'
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

export default function WhatsAppButton() {
  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full bg-green-500 text-white font-bold shadow-[0_8px_40px_rgba(34,197,94,0.45)] hover:bg-green-400 transition-colors"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.2 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* WhatsApp SVG icon */}
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 fill-white flex-shrink-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.73.69 5.3 2 7.58L.5 31.5l8.18-2.04A15.44 15.44 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.14a13.6 13.6 0 0 1-6.93-1.89l-.5-.3-5.15 1.29 1.33-4.97-.33-.52A13.64 13.64 0 1 1 16 28.64zm7.48-10.2c-.41-.2-2.42-1.19-2.79-1.33-.38-.13-.65-.2-.93.2s-1.06 1.33-1.3 1.61c-.24.27-.48.3-.89.1a11.12 11.12 0 0 1-3.27-2.02 12.28 12.28 0 0 1-2.26-2.81c-.24-.41 0-.63.18-.84.17-.18.41-.48.61-.72.2-.24.27-.41.41-.69.13-.27.07-.51-.03-.72-.1-.2-.93-2.24-1.27-3.07-.34-.8-.68-.69-.93-.7h-.79c-.27 0-.72.1-1.1.51-.38.41-1.44 1.41-1.44 3.43s1.47 3.98 1.68 4.25c.2.27 2.9 4.43 7.03 6.21.98.42 1.75.68 2.35.87.99.31 1.89.27 2.6.17.79-.12 2.42-.99 2.76-1.94.34-.96.34-1.78.24-1.95-.1-.18-.38-.27-.79-.48z" />
      </svg>
      <span style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.06em', fontSize: '1.05rem' }}>
        Pedir a Domicilio
      </span>
    </motion.a>
  );
}
