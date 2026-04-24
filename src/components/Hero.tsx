'use client';

import { motion } from 'framer-motion';
import Logo from './Logo';
import { Phone, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Layered warm background */}
      <div className="absolute inset-0 bg-[#0D0B08]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(232,160,32,0.22),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(196,80,34,0.15),transparent)]" />

      {/* Animated grain */}
      <div className="absolute inset-0 opacity-[0.035] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')] bg-repeat" />

      {/* Decorative line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 py-20">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-amber-400/20 blur-xl scale-150" />
            <Logo size={96} />
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          className="font-mono text-amber-400/80 tracking-[0.4em] text-xs uppercase mb-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Restaurant Familiar
        </motion.p>

        {/* Main title */}
        <motion.h1
          className="text-7xl sm:text-8xl md:text-[9rem] font-black leading-none tracking-tight mb-2"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <span className="text-[#FFF8EE]">LA </span>
          <span className="text-amber-400">UNI</span>
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl text-amber-400/70 font-light tracking-widest uppercase mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Restobar
        </motion.p>

        {/* Divider ornament */}
        <motion.div
          className="flex items-center gap-3 mb-10 w-64"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-400/60" />
          <span className="text-amber-400 text-lg">🍺</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-400/60" />
        </motion.div>

        {/* Info pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <a
            href="tel:9616745242"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-sm hover:bg-amber-400/20 transition-colors"
          >
            <Phone size={14} />
            961-674-52-42
          </a>
          <span className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-300 text-sm">
            <MapPin size={14} />
            Envíos a Domicilio
          </span>
          <a
            href="https://instagram.com/launirestobar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-sm hover:bg-pink-500/20 transition-colors"
          >
            <span className="text-sm">📸</span>
            @La UNI restobar
          </a>
        </motion.div>

        {/* CTA */}
        <motion.a
          href="#menu"
          className="group relative px-10 py-4 rounded-full bg-amber-400 text-[#0D0B08] font-bold text-lg tracking-wide overflow-hidden shadow-[0_0_40px_rgba(232,160,32,0.4)]"
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(232,160,32,0.6)' }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10">Ver el Menú</span>
          <motion.div
            className="absolute inset-0 bg-orange-400"
            initial={{ x: '-100%' }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0D0B08] to-transparent" />
    </section>
  );
}
