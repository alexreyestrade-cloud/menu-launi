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
        className="flex items-center gap-4 mb-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div
          className="flex items-center justify-center w-12 h-12 rounded-2xl text-2xl flex-shrink-0 shadow-lg"
          style={{ backgroundColor: `${category.color}22`, border: `1px solid ${category.color}44` }}
        >
          {category.icon}
        </div>
        <div>
          <h2
            className="text-3xl font-black tracking-tight text-[#FFF8EE] leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif", color: category.color }}
          >
            {category.name}
          </h2>
          <p className="text-white/30 text-xs mt-0.5">{products.length} opciones</p>
        </div>
        <div className="flex-1 h-px ml-2" style={{ background: `linear-gradient(to right, ${category.color}40, transparent)` }} />
      </motion.div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product, i) => (
          <ProductCard
            key={product._id as string}
            product={product}
            category={category}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
