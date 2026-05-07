'use client';

import { Product, Category } from '@/types';

interface Props {
  product: Product;
  category?: Category;
  index: number;
}

const LOGO_ORANGE = '#E07820';

export default function ProductCard({ product, index: _index }: Props) {
  const unavailable = !product.available;

  return (
    <div
      className={`relative flex items-center justify-between gap-4 py-3.5 border-b last:border-0 group cursor-default ${unavailable ? 'opacity-40' : ''}`}
      style={{ borderColor: 'rgba(224,120,32,0.1)' }}
    >
      {/* Left accent on hover */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ backgroundColor: LOGO_ORANGE, height: '60%' }}
      />

      {/* Left: dot + name + description */}
      <div className="flex items-start gap-3 min-w-0 pl-2">
        <span
          className="mt-[5px] w-[6px] h-[6px] rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"
          style={{ backgroundColor: LOGO_ORANGE }}
        />
        <div className="min-w-0">
          <span className="font-medium text-sm leading-snug block" style={{ color: 'var(--text)' }}>
            {product.name}
            {product.featured && (
              <span
                className="ml-2 text-[9px] font-bold tracking-widest align-middle uppercase"
                style={{ color: LOGO_ORANGE }}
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
              className="font-black text-xl leading-none block"
              style={{
                color: LOGO_ORANGE,
                fontFamily: "'Bebas Neue', sans-serif",
              }}
            >
              ${product.price}
            </span>
            {product.halfPrice != null && (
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
    </div>
  );
}
