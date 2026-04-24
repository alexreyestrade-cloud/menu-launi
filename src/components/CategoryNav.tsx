'use client';

import { motion } from 'framer-motion';
import { Category } from '@/types';

interface Props {
  categories: Category[];
  active: string;
  onSelect: (id: string) => void;
}

export default function CategoryNav({ categories, active, onSelect }: Props) {
  const all: Category = { id: 'all', name: 'Todo', icon: '🍽️', color: '#E8A020', order: 0 };
  const cats = [all, ...categories];

  return (
    <nav
      className="sticky top-0 z-30 backdrop-blur-xl border-b py-3"
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'rgba(232,160,32,0.15)',
        boxShadow: '0 1px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,160,32,0.05)',
      }}
    >
      {/* Gold top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(232,160,32,0.5) 30%, rgba(255,229,128,0.7) 50%, rgba(232,160,32,0.5) 70%, transparent)' }}
      />

      <div className="max-w-4xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {cats.map((cat, i) => {
            const isActive = active === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => onSelect(cat.id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                  isActive ? 'text-[#080604]' : 'nav-btn-inactive'
                }`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                whileTap={{ scale: 0.93 }}
                whileHover={isActive ? {} : { scale: 1.04 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: cat.color,
                      boxShadow: `0 0 16px ${cat.color}70`,
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative z-10 text-base leading-none">{cat.icon}</span>
                <span className="relative z-10">{cat.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
