'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Image as ImageIcon } from 'lucide-react';
import { Product, Category } from '@/types';

interface Props {
  product?: Product | null;
  categories: Category[];
  token: string;
  onSave: () => void;
  onClose: () => void;
}

const EMPTY: Omit<Product, '_id'> = {
  name: '',
  category: '',
  price: null,
  halfPrice: null,
  priceLabel: '',
  description: '',
  image: '',
  available: true,
  featured: false,
};

export default function ProductForm({ product, categories, token, onSave, onClose }: Props) {
  const [form, setForm] = useState<Omit<Product, '_id'>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        category: product.category,
        price: product.price,
        halfPrice: product.halfPrice ?? null,
        priceLabel: product.priceLabel ?? '',
        description: product.description ?? '',
        image: product.image ?? '',
        available: product.available,
        featured: product.featured ?? false,
      });
    } else {
      setForm(EMPTY);
    }
  }, [product]);

  const set = (field: keyof typeof form, value: unknown) =>
    setForm((f) => ({ ...f, [field]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.category) { setError('Nombre y categoría son requeridos'); return; }
    setSaving(true);
    setError('');
    try {
      const url = product?._id ? `/api/products/${product._id}` : '/api/products';
      const method = product?._id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error || 'Error'); return; }
      onSave();
    } catch {
      setError('Error de conexión');
    } finally {
      setSaving(false);
    }
  }

  const Field = ({
    label, children,
  }: { label: string; children: React.ReactNode }) => (
    <div className="space-y-1.5">
      <label className="text-white/50 text-xs font-medium tracking-wide uppercase">{label}</label>
      {children}
    </div>
  );

  const inputClass =
    'w-full bg-[#231E19] border border-white/10 rounded-xl px-4 py-2.5 text-white/90 text-sm placeholder:text-white/20 outline-none focus:border-amber-400/50 transition-all';

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-lg bg-[#1A1612] border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <h2
            className="text-xl font-black text-amber-400"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}
          >
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          <button onClick={onClose} className="text-white/30 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <Field label="Nombre *">
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Ej: Asada"
              required
            />
          </Field>

          <Field label="Categoría *">
            <select
              className={inputClass}
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              required
            >
              <option value="">Seleccionar categoría</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Precio ($)">
              <input
                className={inputClass}
                type="number"
                value={form.price ?? ''}
                onChange={(e) => set('price', e.target.value ? Number(e.target.value) : null)}
                placeholder="130"
                min={0}
              />
            </Field>
            <Field label="½ Orden ($)">
              <input
                className={inputClass}
                type="number"
                value={form.halfPrice ?? ''}
                onChange={(e) => set('halfPrice', e.target.value ? Number(e.target.value) : null)}
                placeholder="75"
                min={0}
              />
            </Field>
          </div>

          <Field label="Etiqueta de precio (si no tiene precio fijo)">
            <input
              className={inputClass}
              value={form.priceLabel}
              onChange={(e) => set('priceLabel', e.target.value)}
              placeholder="Precio al pedir"
            />
          </Field>

          <Field label="Descripción">
            <textarea
              className={`${inputClass} resize-none h-20`}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Descripción breve del producto..."
            />
          </Field>

          <Field label="URL de imagen">
            <div className="flex gap-2">
              <input
                className={inputClass}
                value={form.image}
                onChange={(e) => set('image', e.target.value)}
                placeholder="https://..."
              />
              {form.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.image}
                  alt="preview"
                  className="w-10 h-10 rounded-lg object-cover border border-white/10 flex-shrink-0"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              )}
              {!form.image && (
                <div className="w-10 h-10 rounded-lg bg-[#231E19] border border-white/10 flex items-center justify-center flex-shrink-0">
                  <ImageIcon size={14} className="text-white/20" />
                </div>
              )}
            </div>
          </Field>

          {/* Toggles */}
          <div className="flex gap-4">
            {[
              { label: 'Disponible', field: 'available' as const },
              { label: 'Popular ⭐', field: 'featured' as const },
            ].map(({ label, field }) => (
              <label key={field} className="flex items-center gap-2 cursor-pointer">
                <div
                  className={`w-10 h-6 rounded-full transition-colors relative ${
                    form[field] ? 'bg-amber-400' : 'bg-white/15'
                  }`}
                  onClick={() => set(field, !form[field])}
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
                    animate={{ x: form[field] ? 16 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </div>
                <span className="text-white/60 text-sm">{label}</span>
              </label>
            ))}
          </div>

          {error && (
            <p className="text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-lg py-2 px-3">
              {error}
            </p>
          )}
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/8 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-white/15 text-white/60 text-sm hover:border-white/30 hover:text-white transition-colors"
          >
            Cancelar
          </button>
          <motion.button
            onClick={handleSubmit as unknown as React.MouseEventHandler}
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-400 text-[#0D0B08] font-bold text-sm disabled:opacity-60"
            whileTap={{ scale: 0.97 }}
          >
            {saving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                className="w-4 h-4 border-2 border-[#0D0B08]/30 border-t-[#0D0B08] rounded-full"
              />
            ) : (
              <>
                <Save size={15} />
                {product ? 'Guardar cambios' : 'Crear producto'}
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
