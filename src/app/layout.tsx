import type { Metadata } from 'next';
import { Libre_Baskerville, Inter } from 'next/font/google';
import './globals.css';
import { Header, Footer, CartDrawer } from '@/components';

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Atelier Thila | Sculptural Jewelry',
    template: '%s | Atelier Thila',
  },
  description:
    'Sculptural jewelry designed to feel intentional and deeply personal. Where elegance meets mysticism. Handcrafted in Sweden.',
  keywords: [
    'jewelry',
    'sculptural jewelry',
    'handcrafted jewelry',
    'Swedish jewelry',
    'luxury jewelry',
    'necklaces',
    'rings',
    'earrings',
    'bracelets',
  ],
  authors: [{ name: 'Atelier Thila' }],
  creator: 'Atelier Thila',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://atelierthila.com',
    siteName: 'Atelier Thila',
    title: 'Atelier Thila | Sculptural Jewelry',
    description:
      'Sculptural jewelry designed to feel intentional and deeply personal. Where elegance meets mysticism.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Atelier Thila - Sculptural Jewelry',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atelier Thila | Sculptural Jewelry',
    description:
      'Sculptural jewelry designed to feel intentional and deeply personal. Where elegance meets mysticism.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-warm-white text-soft-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-soft-black focus:text-warm-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
