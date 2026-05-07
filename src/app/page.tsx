'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import CategoryNav from '@/components/CategoryNav';
import MenuSection from '@/components/MenuSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import { Product, Category } from '@/types';
import { ShieldCheck } from 'lucide-react';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [tickerText, setTickerText] = useState('SABOR AUTÉNTICO ✦ TRADICIÓN FAMILIAR ✦ LA UNI RESTOBAR ✦');

  useEffect(() => {
    async function load() {
      try {
        const [prRes, catRes, tickerRes] = await Promise.all([
          fetch('/api/products?available=true'),
          fetch('/api/categories'),
          fetch('/api/ticker'),
        ]);
        const [prData, catData, tickerData] = await Promise.all([prRes.json(), catRes.json(), tickerRes.json()]);
        setProducts(Array.isArray(prData) ? prData : []);
        setCategories(Array.isArray(catData) ? catData : []);
        if (tickerData.text) setTickerText(tickerData.text);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const grouped = useMemo(() => {
    const map: Record<string, Product[]> = {};
    products.forEach((p) => {
      if (!map[p.category]) map[p.category] = [];
      map[p.category].push(p);
    });
    return map;
  }, [products]);

  const sortedCats = useMemo(
    () => [...categories].sort((a, b) => a.order - b.order),
    [categories]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ backgroundColor: 'var(--bg)' }}>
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
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <Hero tickerText={tickerText} />

      <CategoryNav
        categories={sortedCats}
        active={activeCategory}
        onSelect={(id) => {
          setActiveCategory(id);
          if (id !== 'all') {
            setTimeout(() => {
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
          }
        }}
      />

      <main id="menu" className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Vista categoría individual */}
        {activeCategory !== 'all' && (() => {
          const cat = sortedCats.find((c) => c.id === activeCategory);
          if (!cat) return null;
          return <MenuSection key={cat.id} category={cat} products={filtered} />;
        })()}

        {/* Vista todas las categorías */}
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
          className="inline-flex items-center gap-2 text-xs transition-colors hover:text-amber-400"
          style={{ color: 'var(--muted)', opacity: 0.4 }}
        >
          <ShieldCheck size={12} />
          Panel Administrativo
        </a>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
