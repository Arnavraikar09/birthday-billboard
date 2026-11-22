import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Happy Birthday Beta - The Digital Birthday Billboard',
  description:
    'Dedicate a public digital billboard screen for your beta. An affectionate, funny, and viral birthday celebration for your best friends with custom titles, quotes, and photo displays!',
  keywords: [
    'happy birthday beta',
    'birthday of my beta',
    'birthday billboard',
    'birthday dedication',
    'digital greeting card',
    'birthday wall of fame',
  ],
  openGraph: {
    title: 'Happy Birthday Beta - The Digital Birthday Billboard',
    description:
      'Today is the birthday of my beta. Dedicate an entire public billboard screen for their birthday!',
    siteName: 'Happy Birthday Beta',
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
      <body className="min-h-screen flex flex-col bg-[#080612] text-gray-100 antialiased selection:bg-pink-500 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
