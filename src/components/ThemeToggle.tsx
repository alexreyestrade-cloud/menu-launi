'use client';

import { motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isLight = theme === 'light';

  return (
    <motion.button
      onClick={toggle}
      aria-label="Cambiar tema"
      title={isLight ? 'Modo oscuro' : 'Modo claro'}
      className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center shadow-lg border"
      style={{
        backgroundColor: isLight ? '#FFF0DB' : '#231E19',
        borderColor: isLight ? 'rgba(28,20,8,0.12)' : 'rgba(255,255,255,0.12)',
        color: isLight ? '#1C1408' : '#FFF8EE',
      }}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.1 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -40, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="text-lg leading-none"
      >
        {isLight ? '🌙' : '☀️'}
      </motion.span>
    </motion.button>
  );
}
