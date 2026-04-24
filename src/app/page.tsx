'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Hero from '@/components/Hero';
import CategoryNav from '@/components/CategoryNav';
import SearchBar from '@/components/SearchBar';
import MenuSection from '@/components/MenuSection';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import { Product, Category } from '@/types';
import { ShieldCheck } from 'lucide-react';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [prRes, catRes] = await Promise.all([
          fetch('/api/products?available=true'),
          fetch('/api/categories'),
        ]);
        const [prData, catData] = await Promise.all([prRes.json(), catRes.json()]);
        setProducts(Array.isArray(prData) ? prData : []);
        setCategories(Array.isArray(catData) ? catData : []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = search === '' || p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, activeCategory, search]);

  const grouped = useMemo(() => {
    const map: Record<string, Product[]> = {};
    filtered.forEach((p) => {
      if (!map[p.category]) map[p.category] = [];
      map[p.category].push(p);
    });
    return map;
  }, [filtered]);

  const sortedCats = useMemo(
    () => [...categories].sort((a, b) => a.order - b.order),
    [categories]
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0B08] flex flex-col items-center justify-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
        >
          <Logo size={72} />
        </motion.div>
        <p
          className="text-amber-400/70 tracking-[0.3em] text-sm uppercase"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Cargando menú…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0B08] text-white">
      <Toaster position="top-center" />
      <Hero />

      <CategoryNav
        categories={sortedCats}
        active={activeCategory}
        onSelect={(id) => {
          setActiveCategory(id);
          setSearch('');
          if (id !== 'all') {
            setTimeout(() => {
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
          }
        }}
      />

      <main id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
        <div className="py-2">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <AnimatePresence>
          {search && (
            <motion.p
              className="text-white/40 text-sm text-center -mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filtered.length} resultado{filtered.length !== 1 ? 's' : ''} para &ldquo;{search}&rdquo;
            </motion.p>
          )}
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            className="flex flex-col items-center py-24 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-6xl mb-4">🔍</span>
            <p className="text-white/40">No encontramos productos</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all'); }}
              className="mt-4 text-amber-400 text-sm hover:underline"
            >
              Ver todo el menú
            </button>
          </motion.div>
        )}

        {activeCategory !== 'all' && filtered.length > 0 && (() => {
          const cat = sortedCats.find((c) => c.id === activeCategory);
          if (!cat) return null;
          return <MenuSection key={cat.id} category={cat} products={filtered} />;
        })()}

        {activeCategory === 'all' &&
          sortedCats
            .filter((cat) => grouped[cat.id]?.length)
            .map((cat) => (
              <MenuSection key={cat.id} category={cat} products={grouped[cat.id]} />
            ))}
      </main>

      <div className="text-center py-6">
        <a
          href="/admin"
          className="inline-flex items-center gap-2 text-white/15 hover:text-white/40 text-xs transition-colors"
        >
          <ShieldCheck size={12} />
          Panel Administrativo
        </a>
      </div>

      <Footer />
      <CartDrawer />
    </div>
  );
}
