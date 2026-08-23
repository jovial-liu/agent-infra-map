import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const publicOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://agent-infra-map.aj8049020.chatgpt.site';
const publicBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? '';
const publicPath = (path: string) => `${publicBasePath}${path}`;

export const metadata: Metadata = {
  metadataBase: new URL(publicOrigin),
  title: 'Agent Infra Map — Small tools. Stronger agents.',
  description: 'Explore 21 local-first open-source tools and seven proven workflows for building, debugging, securing, testing, and handing off AI-agent systems.',
  alternates: { canonical: publicPath('/') },
  openGraph: {
    title: 'Agent Infra Map',
    description: '21 local-first tools. 7 proven workflows.',
    type: 'website',
    images: [{ url: publicPath('/og.png'), width: 1730, height: 909, alt: 'Agent Infra Map — 21 local-first tools and 7 proven workflows' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Infra Map',
    description: '21 local-first tools. 7 proven workflows.',
    images: [publicPath('/og.png')],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
