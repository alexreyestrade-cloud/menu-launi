'use client';

import { motion } from 'framer-motion';
import Logo from './Logo';
import { Phone, MapPin, ChevronDown } from 'lucide-react';

const EMBERS = [
  { x: '15%',  size: 3, dur: '3.8s', delay: '0s'   },
  { x: '28%',  size: 2, dur: '4.5s', delay: '0.7s' },
  { x: '42%',  size: 4, dur: '3.2s', delay: '1.4s' },
  { x: '56%',  size: 2, dur: '5.0s', delay: '0.3s' },
  { x: '68%',  size: 3, dur: '3.6s', delay: '1.8s' },
  { x: '80%',  size: 2, dur: '4.1s', delay: '0.9s' },
  { x: '90%',  size: 3, dur: '3.9s', delay: '2.2s' },
  { x: '8%',   size: 2, dur: '4.7s', delay: '1.1s' },
  { x: '35%',  size: 2, dur: '3.3s', delay: '2.5s' },
  { x: '74%',  size: 3, dur: '4.3s', delay: '0.5s' },
];

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden">

      {/* Background layers */}
      <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg)' }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-5%,rgba(232,160,32,0.18),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_90%,rgba(196,79,34,0.18),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_5%_60%,rgba(196,79,34,0.10),transparent)]" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.04] bg-repeat"
        style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')" }}
      />

      {/* Floating embers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="ember absolute bottom-[10%] rounded-full"
            style={{
              left: e.x,
              width: e.size,
              height: e.size,
              '--dur': e.dur,
              '--delay': e.delay,
              background: `radial-gradient(circle, #FFD060, #E8A020)`,
              boxShadow: `0 0 ${e.size * 3}px rgba(232,160,32,0.8)`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Top gold bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: 'linear-gradient(90deg, transparent, #E8A020 30%, #FFE580 50%, #E8A020 70%, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-16 w-full max-w-lg mx-auto">

        {/* Logo with glow ring */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-full blur-3xl scale-110" style={{ background: 'radial-gradient(circle, rgba(232,160,32,0.25) 0%, transparent 70%)' }} />
            <div className="absolute inset-0 rounded-full blur-xl scale-90 glow-pulse" style={{ background: 'radial-gradient(circle, rgba(232,160,32,0.15) 0%, transparent 60%)' }} />
            <Logo size={210} />
          </div>
        </motion.div>

        {/* Ornament + tagline */}
        <motion.div
          className="w-full mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <div className="ornament-line mb-3">
            <span className="text-amber-400/50 text-xs tracking-[0.4em] uppercase font-semibold whitespace-nowrap">
              ✦ Restaurant Familiar ✦
            </span>
          </div>
          <p className="text-amber-400/60 text-xs tracking-[0.25em] uppercase">
            Sabor · Tradición · Ambiente
          </p>
        </motion.div>

        {/* Pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <a
            href="tel:9616745242"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105"
            style={{
              border: '1px solid rgba(232,160,32,0.35)',
              background: 'rgba(232,160,32,0.08)',
              color: '#F5B942',
              boxShadow: '0 0 12px rgba(232,160,32,0.1)',
            }}
          >
            <Phone size={13} />
            961-674-52-42
          </a>
          <span
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
            style={{
              border: '1px solid rgba(196,79,34,0.35)',
              background: 'rgba(196,79,34,0.08)',
              color: '#F07040',
            }}
          >
            <MapPin size={13} />
            Envíos a Domicilio
          </span>
        </motion.div>

        {/* CTA */}
        <motion.a
          href="#menu"
          className="group relative px-12 py-4 rounded-full font-black text-lg overflow-hidden"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: '0.14em',
            background: 'linear-gradient(135deg, #E8A020 0%, #F5B942 50%, #C44F22 100%)',
            color: '#080604',
            boxShadow: '0 0 35px rgba(232,160,32,0.45), inset 0 1px 0 rgba(255,255,255,0.2)',
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.06, boxShadow: '0 0 60px rgba(232,160,32,0.65), inset 0 1px 0 rgba(255,255,255,0.2)' }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10">Ver el Menú</span>
          <motion.div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #F5B942 0%, #FFE580 50%, #E8A020 100%)' }}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          />
        </motion.a>

        {/* Scroll hint */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} style={{ color: 'rgba(232,160,32,0.4)' }} />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }} />
    </section>
  );
}
