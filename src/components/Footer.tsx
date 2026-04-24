import Logo from './Logo';
import { Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-10 px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, var(--bg) 0%, #0E0A06 100%)',
        borderTop: '1px solid rgba(232,160,32,0.15)',
        boxShadow: 'inset 0 1px 0 rgba(232,160,32,0.08)',
      }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(232,160,32,0.07),transparent)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center text-center gap-8">

        {/* Logo + name */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(232,160,32,0.2) 0%, transparent 70%)' }}
            />
            <Logo size={68} />
          </div>
          <div>
            <h3
              className="text-3xl font-black text-shimmer"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
            >
              LA UNI RESTOBAR
            </h3>
            <p className="text-[10px] tracking-[0.35em] uppercase mt-1" style={{ color: 'var(--muted)' }}>
              Restaurant Familiar · Desde 2018
            </p>
          </div>
        </div>

        {/* Ornament divider */}
        <div className="flex items-center gap-4 w-56">
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(232,160,32,0.35))' }} />
          <span style={{ color: 'rgba(232,160,32,0.5)', fontSize: 16 }}>✦</span>
          <span style={{ color: 'rgba(232,160,32,0.7)', fontSize: 12 }}>🍺</span>
          <span style={{ color: 'rgba(232,160,32,0.5)', fontSize: 16 }}>✦</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(232,160,32,0.35))' }} />
        </div>

        {/* Contact info */}
        <div className="flex flex-wrap justify-center gap-5 text-sm">
          <a
            href="tel:9616745242"
            className="flex items-center gap-2 transition-colors hover:text-amber-400"
            style={{ color: 'var(--muted)' }}
          >
            <Phone size={13} />
            961-674-52-42
          </a>
          <span className="flex items-center gap-2" style={{ color: 'var(--muted)' }}>
            <MapPin size={13} />
            Envíos a Domicilio
          </span>
          <span className="flex items-center gap-2" style={{ color: 'var(--muted)' }}>
            <Clock size={13} />
            Lun – Dom · 12:00 – 22:00
          </span>
        </div>

        {/* Copyright */}
        <p className="text-[11px]" style={{ color: 'rgba(255,235,190,0.2)' }}>
          © {new Date().getFullYear()} La UNI Restobar · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
