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
    <nav className="sticky top-0 z-30 bg-[#0D0B08]/95 backdrop-blur-md border-b border-white/5 py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {cats.map((cat, i) => {
            const isActive = active === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => onSelect(cat.id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                  isActive
                    ? 'text-[#0D0B08]'
                    : 'text-white/60 hover:text-white/90 hover:bg-white/8'
                }`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: cat.color }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 text-base">{cat.icon}</span>
                <span className="relative z-10">{cat.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
