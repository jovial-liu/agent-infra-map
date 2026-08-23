import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://agent-infra-map.aj8049020.chatgpt.site'),
  title: 'Agent Infra Map — Small tools. Stronger agents.',
  description: 'Explore 19 local-first open-source tools and five proven workflows for building, debugging, securing, testing, and handing off AI-agent systems.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Agent Infra Map',
    description: '19 local-first tools. 5 proven workflows.',
    type: 'website',
    images: [{ url: '/og.png', width: 1730, height: 909, alt: 'Agent Infra Map — 19 local-first tools and 5 proven workflows' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Infra Map',
    description: '19 local-first tools. 5 proven workflows.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
