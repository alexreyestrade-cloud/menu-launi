import type { Metadata } from 'next';
import { Bebas_Neue, Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  variable: '--font-bebas',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'La UNI Restobar · Menú Digital',
  description:
    'Menú digital del Restaurant Familiar La UNI Restobar. Carnes, mariscos, botanitas, bebidas y más. Envíos a domicilio al 961-674-52-42.',
  keywords: 'la uni restobar, menú, restaurante, mariscos, carnes, chiapas',
  openGraph: {
    title: 'La UNI Restobar · Menú Digital',
    description: 'Disfruta nuestra carta completa. Envíos a domicilio.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${playfair.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased font-dm bg-[#0D0B08]">
        {children}
      </body>
    </html>
  );
}
