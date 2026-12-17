import type { Metadata, Viewport } from 'next';
import { Assistant, Montserrat } from 'next/font/google';
import './globals.css';

const display = Montserrat({ subsets: ['latin'], variable: '--display', display: 'swap' });
const text = Assistant({ subsets: ['latin'], variable: '--text', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'www.grandmashotel.com'}`),
  title: 'Grandmas Plus Hotel Legian | Cozy rooms near Kuta Beach, Bali',
  description:
    'A compact, stylish hotel around a green courtyard in Legian, within easy walking distance of the beach. Cozy double, twin and triple rooms, Courtyard Restaurant and Rehat Massage & Reflexology.',
  alternates: { canonical: 'https://www.grandmashotel.com/legian' },
  openGraph: {
    title: 'Grandmas Plus Hotel Legian',
    description: 'Comfortable, cozy and stylish. Within easy walking distance of the beach.',
    images: ['/img/courtyard-1920.webp'],
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
