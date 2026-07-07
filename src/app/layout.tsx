import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlobalChatbot from '@/components/GlobalChatbot';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Smart Bharat - AI-Powered Civic Companion',
  description: 'A Generative AI-powered citizen portal for reporting public complaints, discovering government schemes, and getting instant multilingual assistance.',
  keywords: ['Smart Bharat', 'Civic Companion', 'GovTech India', 'Citizen Portal', 'AI Government Scheme Finder'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ThemeProvider>
          <Navbar />
          <main style={{ flex: 1 }}>{children}</main>
          <GlobalChatbot />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
