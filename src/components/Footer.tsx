import Logo from './Logo';
import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#080706] border-t border-white/6 py-14 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
        {/* Logo + name */}
        <div className="flex flex-col items-center gap-3">
          <Logo size={64} />
          <div>
            <h3
              className="text-3xl font-black text-amber-400"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.08em' }}
            >
              LA UNI RESTOBAR
            </h3>
            <p className="text-white/30 text-xs tracking-widest uppercase mt-0.5">
              Restaurant Familiar
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 w-48">
          <div className="flex-1 h-px bg-amber-400/20" />
          <span className="text-amber-400/40 text-sm">🍺</span>
          <div className="flex-1 h-px bg-amber-400/20" />
        </div>

        {/* Contact */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="tel:9616745242"
            className="flex items-center gap-2 text-white/50 hover:text-amber-400 transition-colors"
          >
            <Phone size={14} />
            961-674-52-42
          </a>
          <span className="flex items-center gap-2 text-white/50">
            <MapPin size={14} />
            Envíos a Domicilio
          </span>
          <a
            href="https://instagram.com/launirestobar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/50 hover:text-pink-400 transition-colors"
          >
            <span>📸</span>
            @La UNI restobar
          </a>
        </div>

        <p className="text-white/15 text-xs">
          © {new Date().getFullYear()} La UNI Restobar · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
