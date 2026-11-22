import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Roast & Toast - The Digital Birthday Billboard',
  description:
    'Dedicate a public digital billboard spot to playfully roast and celebrate your best friends on their birthday. Viral messages, funny titles, photo galleries, and rank spotlights!',
  keywords: [
    'birthday billboard',
    'birthday dedication',
    'roast your friend',
    'birthday roast and toast',
    'digital greeting card',
    'birthday wall of fame',
  ],
  openGraph: {
    title: 'Roast & Toast - The Digital Birthday Billboard',
    description:
      'Because ordinary birthday cards are boring. Give them the public digital billboard spotlight they secretly crave (and totally deserve).',
    siteName: 'Roast & Toast',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#0d0f17] text-gray-100 antialiased selection:bg-amber-400 selection:text-gray-950">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
