'use client';

import { motion } from 'framer-motion';
import { Product, Category } from '@/types';

interface Props {
  product: Product;
  category?: Category;
  index: number;
}

export default function ProductCard({ product, category, index }: Props) {
  const catColor = category?.color ?? '#E8A020';
  const hasHalf = product.halfPrice != null;
  const unavailable = !product.available;

  return (
    <motion.div
      className={`relative flex items-center justify-between gap-4 py-3.5 border-b last:border-0 group cursor-default ${unavailable ? 'opacity-40' : ''}`}
      style={{ borderColor: 'rgba(232,160,32,0.08)' }}
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: unavailable ? 0.4 : 1, x: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ delay: index * 0.03, duration: 0.35, ease: 'easeOut' }}
      whileHover={unavailable ? {} : { x: 3 }}
    >
      {/* Hover left accent */}
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-full"
        style={{ backgroundColor: catColor, height: '60%' }}
        initial={{ scaleY: 0, opacity: 0 }}
        whileHover={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.18 }}
      />

      {/* Left: dot + name + description */}
      <div className="flex items-start gap-3 min-w-0 pl-2">
        <span
          className="mt-[5px] w-[6px] h-[6px] rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"
          style={{ backgroundColor: catColor, boxShadow: `0 0 6px ${catColor}80` }}
        />
        <div className="min-w-0">
          <span className="font-medium text-sm leading-snug block" style={{ color: 'var(--text)' }}>
            {product.name}
            {product.featured && (
              <span
                className="ml-2 text-[9px] font-bold tracking-widest align-middle uppercase"
                style={{ color: '#F5B942', textShadow: '0 0 8px rgba(245,185,66,0.6)' }}
              >
                ★ Popular
              </span>
            )}
          </span>
          {product.description && (
            <span className="text-xs leading-relaxed block mt-0.5" style={{ color: 'var(--muted)' }}>
              {product.description}
            </span>
          )}
        </div>
      </div>

      {/* Right: price */}
      <div className="flex-shrink-0 text-right">
        {product.price !== null ? (
          <>
            <span
              className="font-black text-xl leading-none block transition-all group-hover:scale-105"
              style={{
                color: catColor,
                fontFamily: "'Bebas Neue', sans-serif",
                textShadow: `0 0 12px ${catColor}50`,
              }}
            >
              ${product.price}
            </span>
            {hasHalf && (
              <span className="text-[11px] block mt-0.5" style={{ color: 'var(--muted)' }}>
                ½ ${product.halfPrice}
              </span>
            )}
          </>
        ) : (
          <span className="text-xs italic" style={{ color: 'var(--muted)' }}>
            {product.priceLabel ?? 'Consultar'}
          </span>
        )}
      </div>
    </motion.div>
  );
}
