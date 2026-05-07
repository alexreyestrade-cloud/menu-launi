'use client';

import { motion } from 'framer-motion';
import Logo from './Logo';
import { ChevronDown } from 'lucide-react';

const BUBBLES = [
  { x: '8%',   size: 18, dur: '4.2s', delay: '0s'   },
  { x: '16%',  size: 10, dur: '5.1s', delay: '0.8s' },
  { x: '24%',  size: 28, dur: '3.8s', delay: '1.5s' },
  { x: '33%',  size: 14, dur: '4.8s', delay: '0.3s' },
  { x: '41%',  size: 22, dur: '3.5s', delay: '2.0s' },
  { x: '50%',  size: 12, dur: '5.3s', delay: '0.6s' },
  { x: '58%',  size: 30, dur: '4.0s', delay: '1.2s' },
  { x: '66%',  size: 16, dur: '4.6s', delay: '2.4s' },
  { x: '75%',  size: 24, dur: '3.9s', delay: '0.4s' },
  { x: '83%',  size: 11, dur: '5.0s', delay: '1.7s' },
  { x: '90%',  size: 20, dur: '4.3s', delay: '0.9s' },
  { x: '96%',  size: 14, dur: '3.6s', delay: '2.8s' },
  { x: '4%',   size: 26, dur: '4.7s', delay: '1.0s' },
  { x: '46%',  size: 8,  dur: '5.5s', delay: '3.1s' },
  { x: '72%',  size: 18, dur: '4.1s', delay: '1.9s' },
];

interface Props {
  tickerText?: string;
}

export default function Hero({ tickerText = 'SABOR AUTÉNTICO ✦ TRADICIÓN FAMILIAR ✦ LA UNI RESTOBAR ✦' }: Props) {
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

      {/* Beer bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="ember absolute bottom-[5%] rounded-full"
            style={{
              left: b.x,
              width: b.size,
              height: b.size,
              '--dur': b.dur,
              '--delay': b.delay,
              background: `radial-gradient(circle at 35% 35%, rgba(255,230,120,0.55), rgba(232,160,32,0.12) 60%, transparent)`,
              border: `1px solid rgba(255,200,60,0.35)`,
              boxShadow: `inset 0 0 ${b.size * 0.4}px rgba(255,220,80,0.2), 0 0 ${b.size * 0.6}px rgba(232,160,32,0.15)`,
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
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-16 w-full max-w-xl mx-auto">

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 }}
          className="mb-5"
        >
          {/* float continuo */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.8 }}
          >
            <div className="relative inline-flex items-center justify-center">
              {/* glow pulsante */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  inset: '-18px',
                  background: 'radial-gradient(circle, rgba(224,120,32,0.25) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.1, 0.95] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              />
<Logo size={270} />
            </div>
          </motion.div>
        </motion.div>

        {/* Nombre grande con shimmer + rebote por letra */}
        <div className="w-full mb-3 overflow-hidden">
          <h1
            className="font-black leading-none flex flex-wrap justify-center"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2.6rem, 10vw, 5rem)',
              letterSpacing: '0.12em',
            }}
          >
            {'LA UNI RESTOBAR'.split('').map((char, i) => (
              <motion.span
                key={i}
                className="text-shimmer inline-block"
                style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.3 + i * 0.045,
                  type: 'spring',
                  stiffness: 300,
                  damping: 12,
                  mass: 0.8,
                }}
              >
                {char === ' ' ? ' ' : char}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Ornament + tagline */}
        <motion.div
          className="w-full mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="ornament-line mb-2">
            <span className="text-amber-400/50 text-[10px] tracking-[0.4em] uppercase font-semibold whitespace-nowrap">
              ✦ Restaurant Familiar ✦
            </span>
          </div>
          <p className="text-amber-400/50 text-[11px] tracking-[0.22em] uppercase">
            Sabor · Tradición · Ambiente
          </p>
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
          transition={{ delay: 0.7, duration: 0.5 }}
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
          className="mt-10 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} style={{ color: 'rgba(232,160,32,0.4)' }} />
          </motion.div>
        </motion.div>
      </div>

      {/* News ticker */}
      <div className="absolute bottom-10 left-0 right-0 z-10 overflow-hidden pointer-events-none">
        <div
          className="py-2"
          style={{
            borderTop: '1px solid rgba(224,120,32,0.35)',
            borderBottom: '1px solid rgba(224,120,32,0.35)',
            background: 'linear-gradient(90deg, transparent 0%, rgba(224,120,32,0.08) 20%, rgba(224,120,32,0.08) 80%, transparent 100%)',
          }}
        >
          <div className="ticker-track">
            {/* duplicated for seamless loop */}
            {[0, 1].map((copy) => (
              <span
                key={copy}
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '0.85rem',
                  letterSpacing: '0.35em',
                  color: '#E07820',
                  paddingLeft: '4rem',
                  paddingRight: '4rem',
                  whiteSpace: 'nowrap',
                }}
              >
                {tickerText}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }} />
    </section>
  );
}
