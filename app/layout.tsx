import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nexia ? AI Agency for Modern Businesses',
  description:
    'Nexia builds AI automations, ML solutions, sites, AI callers, dashboards, and growth ops. Full-service from strategy to launch.',
  openGraph: {
    title: 'Nexia ? AI Agency for Modern Businesses',
    description:
      'AI automations, ML, websites, AI callers & messaging, dashboards, social & market management.',
    url: 'https://agentic-90726bd0.vercel.app',
    siteName: 'Nexia',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Nexia ? AI Agency',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-screen antialiased`}>{children}</body>
    </html>
  );
}
