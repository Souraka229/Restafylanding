import type { Metadata, Viewport } from 'next'
import { DM_Sans, DM_Mono, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { StructuredData } from '@/components/structured-data'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
});

const dmMono = DM_Mono({ 
  weight: ['400', '500'],
  subsets: ["latin"],
  variable: '--font-dm-mono',
  display: 'swap',
});

const syne = Syne({
  subsets: ["latin"],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#EA580C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://votredomaine.com'),
  title: {
    default: 'Votre Marque — Votre tagline | Votre proposition',
    template: '%s | Votre Marque',
  },
  description: 'Votre description courte et accrocheuse du produit ou service. Les informations clés qui différencient votre offre.',
  keywords: [
    'votre service',
    'mot-clé 1',
    'mot-clé 2',
    'mot-clé 3',
    'mot-clé 4',
    'mot-clé 5',
    'mot-clé 6',
    'mot-clé 7',
    'mot-clé 8',
  ],
  authors: [{ name: 'Votre Nom', url: 'https://votredomaine.com' }],
  creator: 'Votre Nom',
  publisher: 'Votre Nom',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://restafy.shop',
    languages: {
      'fr-BJ': 'https://restafy.shop',
      'fr': 'https://restafy.shop',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://votredomaine.com',
    siteName: 'Votre Marque',
    title: 'Votre titre accrocheur pour les réseaux sociaux',
    description: 'Votre description pour les réseaux sociaux (max 160 caractères).',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Description de votre image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Votre titre Twitter (max 70 chars)',
    description: 'Votre description Twitter (max 200 chars)',
    images: ['/og-image.jpg'],
    creator: '@votrehandle',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.jpg', sizes: '32x32', type: 'image/jpeg' },
      { url: '/favicon.jpg', sizes: '16x16', type: 'image/jpeg' },
    ],
    apple: [
      { url: '/favicon.jpg', sizes: '180x180', type: 'image/jpeg' },
    ],
  },
  manifest: '/manifest.json',
  category: 'technology',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${dmMono.variable} ${syne.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans antialiased bg-[var(--paper)] text-[var(--ink)] overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
