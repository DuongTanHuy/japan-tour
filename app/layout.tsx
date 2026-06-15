import type {Metadata} from 'next';
import { Oswald, Inter, Cormorant_Garamond } from 'next/font/google';
import SmoothScroll from '@/components/smooth-scroll';
import './globals.css'; // Global styles

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  title: 'Japan Tours | Cinematic Experience',
  description: 'A premium 10-day curated travel experience across Osaka, Kyoto, and Tokyo.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans bg-mist-black text-kimono-white antialiased" suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
