'use client';

import { motion } from 'framer-motion';
import { Product, Category } from '@/types';
import ProductCard from './ProductCard';

interface Props {
  category: Category;
  products: Product[];
}

export default function MenuSection({ category, products }: Props) {
  if (products.length === 0) return null;

  return (
    <section id={category.id} className="scroll-mt-20">
      {/* Section header */}
      <motion.div
        className="flex items-center gap-3 mb-5"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        {/* Icon badge */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
          style={{
            background: `${category.color}18`,
            border: `1px solid ${category.color}35`,
            boxShadow: `0 0 12px ${category.color}20`,
          }}
        >
          {category.icon}
        </div>

        <h2
          className="text-2xl font-black tracking-wide leading-none"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: category.color,
            textShadow: `0 0 20px ${category.color}40`,
          }}
        >
          {category.name}
        </h2>

        <div
          className="flex-1 h-px"
          style={{ background: `linear-gradient(to right, ${category.color}50, transparent)` }}
        />
      </motion.div>

      {/* Product grid */}
      <div
        className="rounded-2xl p-4"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.01) 100%)',
          border: '1px solid rgba(232,160,32,0.07)',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
          {products.map((product, i) => (
            <ProductCard
              key={product._id as string}
              product={product}
              category={category}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* Separador decorativo */}
      <motion.div
        className="flex items-center gap-3 mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${category.color}35)` }} />
        <span style={{ color: `${category.color}60`, fontSize: 11, letterSpacing: '0.3em' }}>✦</span>
        <span style={{ color: `${category.color}40`, fontSize: 9 }}>{category.icon}</span>
        <span style={{ color: `${category.color}60`, fontSize: 11, letterSpacing: '0.3em' }}>✦</span>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${category.color}35)` }} />
      </motion.div>
    </section>
  );
}
