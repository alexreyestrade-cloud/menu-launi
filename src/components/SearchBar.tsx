'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  return (
    <motion.div
      className={`relative flex items-center gap-3 mx-auto max-w-lg rounded-2xl border px-5 py-3 transition-colors ${
        focused
          ? 'border-amber-400/60 bg-[#1A1612] shadow-[0_0_30px_rgba(232,160,32,0.15)]'
          : 'border-white/10 bg-[#1A1612]/70'
      }`}
      animate={{ scale: focused ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <Search size={18} className={focused ? 'text-amber-400' : 'text-white/30'} />
      <input
        ref={ref}
        type="text"
        placeholder="Buscar platillo o bebida…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent text-white/90 placeholder:text-white/30 text-sm outline-none"
      />
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => onChange('')}
            className="text-white/40 hover:text-white/80 transition-colors"
          >
            <X size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
