'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import {
  Plus, Pencil, Trash2, LogOut, RefreshCw,
  ChevronDown, ChevronUp, Search, FolderPlus,
} from 'lucide-react';
import { Product, Category } from '@/types';
import ProductForm from '@/components/admin/ProductForm';
import Logo from '@/components/Logo';

export default function DashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null | undefined>(undefined); // undefined = closed
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [sortField, setSortField] = useState<'name' | 'price' | 'category'>('category');
  const [sortAsc, setSortAsc] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('🍽️');
  const [showNewCat, setShowNewCat] = useState(false);
  const [tickerText, setTickerText] = useState('');
  const [tickerSaving, setTickerSaving] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem('admin_token');
    if (!t) { router.replace('/admin'); return; }
    setToken(t);
  }, [router]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [prRes, catRes, tickerRes] = await Promise.all([
        fetch('/api/products', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/categories'),
        fetch('/api/ticker'),
      ]);
      if (prRes.status === 401) { router.replace('/admin'); return; }
      const [prData, catData, tickerData] = await Promise.all([prRes.json(), catRes.json(), tickerRes.json()]);
      setProducts(Array.isArray(prData) ? prData : []);
      setCategories(Array.isArray(catData) ? catData : []);
      if (tickerData.text) setTickerText(tickerData.text);
    } finally {
      setLoading(false);
    }
  }, [token, router]);

  useEffect(() => { load(); }, [load]);

  async function deleteProduct(id: string) {
    if (!confirm('¿Eliminar este producto?')) return;
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      toast.success('Producto eliminado');
      load();
    } else {
      toast.error('Error al eliminar');
    }
  }

  async function seedDB() {
    if (!confirm('¿Sembrar la base de datos con el menú completo? (Esto borrará los datos actuales)')) return;
    setSeeding(true);
    const res = await fetch('/api/seed', { method: 'POST' });
    const data = await res.json();
    if (res.ok) { toast.success(data.message); load(); }
    else toast.error(data.error);
    setSeeding(false);
  }

  async function addCategory() {
    if (!newCatName.trim()) return;
    const id = newCatName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        id,
        name: newCatName.trim(),
        icon: newCatIcon,
        color: '#E8A020',
        order: categories.length + 1,
      }),
    });
    if (res.ok) {
      toast.success('Categoría creada');
      setNewCatName('');
      setNewCatIcon('🍽️');
      setShowNewCat(false);
      load();
    } else toast.error('Error al crear categoría');
  }

  async function saveTicker() {
    if (!tickerText.trim()) return;
    setTickerSaving(true);
    const res = await fetch('/api/ticker', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ text: tickerText.trim() }),
    });
    if (res.ok) toast.success('Barra actualizada');
    else toast.error('Error al guardar');
    setTickerSaving(false);
  }

  function logout() {
    fetch('/api/auth', { method: 'DELETE' });
    localStorage.removeItem('admin_token');
    router.replace('/admin');
  }

  const sortedProducts = [...products]
    .filter((p) => {
      const matchCat = filterCat === 'all' || p.category === filterCat;
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      let av: string | number = '', bv: string | number = '';
      if (sortField === 'name') { av = a.name; bv = b.name; }
      else if (sortField === 'price') { av = a.price ?? 0; bv = b.price ?? 0; }
      else { av = a.category; bv = b.category; }
      return sortAsc
        ? av < bv ? -1 : av > bv ? 1 : 0
        : av > bv ? -1 : av < bv ? 1 : 0;
    });

  function SortBtn({ field, label }: { field: typeof sortField; label: string }) {
    const active = sortField === field;
    return (
      <button
        onClick={() => { if (active) setSortAsc(!sortAsc); else { setSortField(field); setSortAsc(true); } }}
        className={`flex items-center gap-1 text-xs font-semibold tracking-wide ${
          active ? 'text-amber-400' : 'text-white/40 hover:text-white/70'
        }`}
      >
        {label}
        {active ? (sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : null}
      </button>
    );
  }

  if (!token || loading) {
    return (
      <div className="min-h-screen bg-[#0D0B08] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
        >
          <Logo size={56} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0B08]">
      <Toaster position="top-right" />

      {/* Top bar */}
      <header className="sticky top-0 z-20 bg-[#1A1612]/90 backdrop-blur-md border-b border-white/8 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <div>
              <h1
                className="text-xl font-black text-amber-400"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}
              >
                Panel Admin
              </h1>
              <p className="text-white/30 text-xs">La UNI Restobar</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              onClick={seedDB}
              disabled={seeding}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-white/50 text-sm hover:border-amber-400/40 hover:text-amber-400 transition-colors disabled:opacity-40"
              whileTap={{ scale: 0.95 }}
              title="Sembrar base de datos con el menú del PDF"
            >
              <RefreshCw size={14} className={seeding ? 'animate-spin' : ''} />
              Sembrar BD
            </motion.button>
            <a
              href="/"
              className="px-4 py-2 rounded-xl border border-white/10 text-white/40 text-sm hover:text-white hover:border-white/30 transition-colors"
            >
              Ver menú
            </a>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/15 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/25 transition-colors"
            >
              <LogOut size={14} />
              Salir
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Productos', value: products.length, color: '#E8A020' },
            { label: 'Disponibles', value: products.filter((p) => p.available).length, color: '#10B981' },
            { label: 'Populares', value: products.filter((p) => p.featured).length, color: '#F97316' },
            { label: 'Categorías', value: categories.length, color: '#8B5CF6' },
          ].map((s) => (
            <div key={s.label} className="bg-[#1A1612] border border-white/8 rounded-2xl p-4">
              <p className="text-white/40 text-xs uppercase tracking-wide">{s.label}</p>
              <p
                className="text-4xl font-black mt-1"
                style={{ color: s.color, fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Ticker editor */}
        <div className="bg-[#1A1612] border border-amber-400/15 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Barra animada</span>
            <span className="text-white/25 text-xs">— texto que aparece en la pantalla principal</span>
          </div>
          <div className="flex gap-3 flex-wrap items-center">
            <input
              className="flex-1 min-w-64 bg-[#231E19] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/90 placeholder:text-white/25 outline-none focus:border-amber-400/40 transition-all"
              placeholder="Ej: SABOR AUTÉNTICO ✦ TRADICIÓN FAMILIAR ✦ LA UNI RESTOBAR ✦"
              value={tickerText}
              onChange={(e) => setTickerText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveTicker()}
            />
            <motion.button
              onClick={saveTicker}
              disabled={tickerSaving || !tickerText.trim()}
              className="px-5 py-2.5 rounded-xl bg-amber-400 text-[#0D0B08] font-bold text-sm hover:bg-amber-300 transition-colors disabled:opacity-40"
              whileTap={{ scale: 0.97 }}
            >
              {tickerSaving ? 'Guardando…' : 'Guardar'}
            </motion.button>
          </div>
          {/* Preview */}
          <div
            className="mt-3 overflow-hidden rounded-lg py-1.5"
            style={{ borderTop: '1px solid rgba(224,120,32,0.2)', borderBottom: '1px solid rgba(224,120,32,0.2)', background: 'rgba(224,120,32,0.04)' }}
          >
            <div className="ticker-track">
              {[0, 1].map((c) => (
                <span
                  key={c}
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '0.78rem', letterSpacing: '0.3em', color: '#E07820', paddingLeft: '3rem', paddingRight: '3rem', whiteSpace: 'nowrap' }}
                >
                  {tickerText || 'SABOR AUTÉNTICO ✦ TRADICIÓN FAMILIAR ✦ LA UNI RESTOBAR ✦'}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex items-center flex-1 min-w-48">
            <Search size={14} className="absolute left-3 text-white/30" />
            <input
              className="w-full bg-[#1A1612] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/90 placeholder:text-white/25 outline-none focus:border-amber-400/40 transition-all"
              placeholder="Buscar producto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category filter */}
          <select
            className="bg-[#1A1612] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/70 outline-none focus:border-amber-400/40 transition-all"
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
          >
            <option value="all">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </select>

          {/* Add category */}
          <button
            onClick={() => setShowNewCat(!showNewCat)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-white/50 text-sm hover:border-amber-400/30 hover:text-amber-400 transition-colors"
          >
            <FolderPlus size={14} />
            Nueva cat.
          </button>

          {/* Add product */}
          <motion.button
            onClick={() => setEditing(null)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-[#0D0B08] font-bold text-sm hover:bg-amber-300 transition-colors"
            whileTap={{ scale: 0.97 }}
          >
            <Plus size={16} />
            Nuevo producto
          </motion.button>
        </div>

        {/* New category form */}
        <AnimatePresence>
          {showNewCat && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#1A1612] border border-amber-400/20 rounded-2xl p-5 flex flex-wrap gap-3 items-end overflow-hidden"
            >
              <div className="space-y-1.5">
                <label className="text-white/40 text-xs uppercase tracking-wide">Icono</label>
                <input
                  className="w-16 text-center bg-[#231E19] border border-white/10 rounded-xl py-2 text-xl outline-none focus:border-amber-400/40"
                  value={newCatIcon}
                  onChange={(e) => setNewCatIcon(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 flex-1 min-w-36">
                <label className="text-white/40 text-xs uppercase tracking-wide">Nombre</label>
                <input
                  className="w-full bg-[#231E19] border border-white/10 rounded-xl px-4 py-2 text-sm text-white/90 outline-none focus:border-amber-400/40"
                  placeholder="Ej: Sopas"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCategory()}
                />
              </div>
              <button
                onClick={addCategory}
                className="px-5 py-2 rounded-xl bg-amber-400 text-[#0D0B08] font-bold text-sm hover:bg-amber-300 transition-colors"
              >
                Crear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        <div className="bg-[#1A1612] border border-white/8 rounded-2xl overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 border-b border-white/8 text-xs">
            <SortBtn field="name" label="Producto" />
            <SortBtn field="category" label="Categoría" />
            <SortBtn field="price" label="Precio" />
            <span className="text-white/40 text-xs">Estado</span>
            <span className="text-white/40 text-xs">Acciones</span>
          </div>

          {sortedProducts.length === 0 ? (
            <div className="py-20 text-center text-white/30 text-sm">
              No hay productos. &nbsp;
              <button onClick={() => setEditing(null)} className="text-amber-400 hover:underline">
                Crear uno
              </button>
              {' '}o{' '}
              <button onClick={seedDB} className="text-amber-400 hover:underline">
                sembrar la BD
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {sortedProducts.map((p) => {
                const cat = categories.find((c) => c.id === p.category);
                return (
                  <motion.div
                    key={p._id as string}
                    layout
                    className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-3.5 hover:bg-white/3 transition-colors"
                  >
                    {/* Name */}
                    <div className="min-w-0">
                      <p className="text-[#FFF8EE] text-sm font-medium truncate">{p.name}</p>
                      {p.description && (
                        <p className="text-white/30 text-xs truncate mt-0.5">{p.description}</p>
                      )}
                    </div>

                    {/* Category */}
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap"
                      style={{
                        backgroundColor: `${cat?.color ?? '#E8A020'}22`,
                        color: cat?.color ?? '#E8A020',
                      }}
                    >
                      {cat?.icon} {cat?.name ?? p.category}
                    </span>

                    {/* Price */}
                    <span
                      className="text-amber-400 font-black text-lg whitespace-nowrap"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {p.price !== null ? `$${p.price}` : p.priceLabel || '—'}
                    </span>

                    {/* Status */}
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.available
                          ? 'bg-green-500/15 text-green-400'
                          : 'bg-red-500/15 text-red-400'
                      }`}
                    >
                      {p.available ? 'Activo' : 'Oculto'}
                    </span>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditing(p)}
                        className="p-2 rounded-lg text-white/30 hover:text-amber-400 hover:bg-amber-400/10 transition-colors"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => deleteProduct(p._id as string)}
                        className="p-2 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        <p className="text-white/20 text-xs text-center">
          {sortedProducts.length} de {products.length} productos
        </p>
      </div>

      {/* Product form modal */}
      <AnimatePresence>
        {editing !== undefined && (
          <ProductForm
            product={editing}
            categories={categories}
            token={token}
            onSave={() => {
              toast.success(editing ? 'Producto actualizado ✓' : 'Producto creado ✓');
              setEditing(undefined);
              load();
            }}
            onClose={() => setEditing(undefined)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
