import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter, Great_Vibes } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Daddi Jewellers | 125+ Years of Grace & Trust',
  description: '125+ years of timeless jewellery craftsmanship in Parbhani, Maharashtra. Explore our exclusive collection of gold jewellery, bridal sets, and traditional designs.',
  keywords: 'gold jewellery, bridal jewellery, Parbhani, Maharashtra, necklaces, bangles, earrings, rings, custom jewellery',
  openGraph: {
    title: 'Daddi Jewellers | 125+ Years of Grace & Trust',
    description: 'Timeless jewellery craftsmanship in Parbhani since 1900.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Daddi Jewellers',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} ${greatVibes.variable}`}
    >
      <body>
        <LoadingScreen />
        <CustomCursor />
        {children}
        <WhatsAppButton phone="+919999999999" message="Hello! I would like to inquire about your jewellery." />
      </body>
    </html>
  );
}
