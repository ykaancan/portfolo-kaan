import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-jb', display: 'swap' });

const TITLE = 'Kaan Can Yıldırım — Quantitative Developer';
const DESC =
  'Quantitative Developer building AI-powered financial systems and trading infrastructure: '
  + 'LLM orchestration, real-time market data, and automated research tooling for merger arbitrage and special situations.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'AI Engineer',
    'Quantitative Developer',
    'LLM orchestration',
    'capital markets',
    'merger arbitrage',
    'Bloomberg API',
    'RAG',
    'Python',
    'financial technology',
  ],
  authors: [{ name: 'Kaan Can Yıldırım' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://kaancanyildirim.com',
    siteName: 'Kaan Can Yıldırım',
    title: TITLE,
    description: DESC,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
