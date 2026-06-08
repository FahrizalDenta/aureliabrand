import './globals.css';
import type { Metadata } from 'next';
import { Montserrat, Cormorant_Garamond } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'AURÉLIA | Premium Haircare for Modern Beauty',
  description: 'Discover premium haircare crafted with luxury ingredients and modern innovation. AURÉLIA brings professional beauty to your daily ritual.',
  openGraph: {
    title: 'AURÉLIA | Premium Haircare for Modern Beauty',
    description: 'Discover premium haircare crafted with luxury ingredients and modern innovation.',
    images: [
      {
        url: 'https://images.pexels.com/photos/705183/pexels-photo-705183.jpeg?auto=compress&cs=tinysrgb&w=1200',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURÉLIA | Premium Haircare for Modern Beauty',
    description: 'Discover premium haircare crafted with luxury ingredients and modern innovation.',
    images: [
      {
        url: 'https://images.pexels.com/photos/705183/pexels-photo-705183.jpeg?auto=compress&cs=tinysrgb&w=1200',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body className={`${montserrat.className} antialiased`}>{children}</body>
    </html>
  );
}
