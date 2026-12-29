import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import {
  Space_Grotesk,
  Inter,
  JetBrains_Mono,
  Anton,
  Caveat,
  Barlow_Condensed,
} from 'next/font/google';
import { SmoothScrollProvider } from '@/components/animations/SmoothScrollProvider';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-caveat',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://asif-portfolio-copy.candidlime512.chatgpt.site';

export const viewport: Viewport = {
  themeColor: '#F5F2ED',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Kishan Kumar Suresh Kumar | AI Engineer & Agentic AI Developer',
  description:
    'Kishankumar Sureshkumar is an AI and Machine Learning Engineer in Tiruppur, India specializing in Agentic AI, Generative AI, RAG Systems, and Computer Vision.',
  authors: [{ name: 'Kishankumar Sureshkumar' }],
  keywords: [
    'Kishankumar Sureshkumar',
    'Kishan Kumar',
    'AI Engineer',
    'Machine Learning Engineer',
    'Agentic AI',
    'RAG Systems',
    'Computer Vision',
    'LangGraph',
    'Next.js Portfolio',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'profile',
    title: 'Kishan Kumar Suresh Kumar | AI Engineer',
    description:
      'AI Engineer specializing in Agentic AI, Generative AI, RAG Systems, and Computer Vision.',
    url: siteUrl,
    images: [
      {
        url: '/images/hero-poster.webp',
        width: 1672,
        height: 941,
        alt: 'Kishan Kumar Suresh Kumar — AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kishan Kumar Suresh Kumar | AI Engineer',
    description:
      'AI Engineer specializing in Agentic AI, Generative AI, RAG Systems, and Computer Vision.',
    images: ['/images/hero-poster.webp'],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kishankumar Sureshkumar',
  jobTitle: 'AI / ML Engineer',
  email: 'krss132005@gmail.com',
  url: siteUrl,
  image: `${siteUrl}/images/portrait.png`,
  sameAs: [
    'https://github.com/Kishankumar1328',
    'https://www.linkedin.com/in/kishankumar1328/',
    'https://gitlab.com/krss132005',
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${anton.variable} ${caveat.variable} ${barlowCondensed.variable}`}
    >
      <body className="bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--text-on-accent)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
