'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Product, Category } from '@/types';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

interface Props {
  product: Product;
  category?: Category;
  index: number;
}

export default function ProductCard({ product, category, index }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleCart = useCartStore((s) => s.toggleCart);

  const handleAdd = (size: 'full' | 'half' = 'full') => {
    addItem(product, size);
    toast.success(`${product.name} agregado 🍽️`, {
      style: {
        background: '#1A1612',
        color: '#FFF8EE',
        border: '1px solid rgba(232,160,32,0.3)',
        borderRadius: '12px',
      },
      iconTheme: { primary: '#E8A020', secondary: '#0D0B08' },
    });
  };

  const catColor = category?.color ?? '#E8A020';
  const displayPrice = product.price !== null ? `$${product.price}` : product.priceLabel ?? 'Consultar';
  const hasHalf = product.halfPrice != null;

  return (
    <motion.div
      className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/8 bg-[#1A1612] hover:border-amber-400/30 transition-colors"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.04, duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      {/* Color accent top bar */}
      <div className="h-1 w-full" style={{ backgroundColor: catColor }} />

      {/* Image / placeholder */}
      <div className="relative h-40 overflow-hidden bg-[#231E19] flex items-center justify-center">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <span className="text-6xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500">
            {category?.icon ?? '🍽️'}
          </span>
        )}

        {/* Featured badge */}
        {product.featured && (
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full bg-amber-400/90 text-[#0D0B08] text-xs font-bold">
            <Star size={10} fill="currentColor" />
            Popular
          </div>
        )}

        {/* Unavailable overlay */}
        {!product.available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white/70 text-sm font-medium tracking-wide">No disponible</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex-1">
          <h3 className="font-bold text-[#FFF8EE] text-base leading-snug mb-1 line-clamp-2">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-white/40 text-xs leading-relaxed line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        {/* Pricing */}
        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col">
            <span
              className="text-2xl font-black leading-none"
              style={{ color: catColor, fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {displayPrice}
            </span>
            {hasHalf && (
              <span className="text-xs text-white/40 mt-0.5">
                ½ orden: <span className="text-white/60 font-semibold">${product.halfPrice}</span>
              </span>
            )}
          </div>

          {/* Add to cart */}
          {product.available && product.price !== null && (
            <div className="flex gap-1">
              {hasHalf && (
                <motion.button
                  onClick={() => handleAdd('half')}
                  className="px-2 py-2 rounded-xl border border-white/10 text-white/60 text-xs hover:border-amber-400/40 hover:text-amber-400 transition-colors"
                  whileTap={{ scale: 0.9 }}
                  title="½ Orden"
                >
                  ½
                </motion.button>
              )}
              <motion.button
                onClick={() => handleAdd('full')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#0D0B08] transition-all"
                style={{ backgroundColor: catColor }}
                whileTap={{ scale: 0.9 }}
                whileHover={{ filter: 'brightness(1.1)' }}
              >
                <ShoppingCart size={13} />
                Agregar
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
