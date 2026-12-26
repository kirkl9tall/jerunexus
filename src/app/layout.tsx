import '@/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, Space_Grotesk, DM_Mono } from 'next/font/google';

/* ── Self-hosted Google Fonts via next/font ──
   Eliminates render-blocking external CSS requests to fonts.googleapis.com.
   Each font exposes a CSS variable so any component can reference it without
   importing the font object directly. */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space',
});

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

// Google Analytics 4. The measurement ID is public (it ships in the page
// source), so it lives here rather than in an env var — that way analytics
// keeps working on any deploy without extra server configuration.
const GA_ID = 'G-H9BYQ4L49S';

export const metadata: Metadata = {
  metadataBase: new URL('https://jerumed-nexus.ch'),
  title: 'Jerumed Nexus — IT Solutions for Healthcare',
  description: 'Professional IT services for medical practices in Switzerland.',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Jerumed Nexus',
    images: [{ url: '/brand/logo-mark-dark.png', width: 512, height: 512, alt: 'Jerumed Nexus' }],
  },
  alternates: {
    languages: {
      'x-default': '/de-CH',
      'de-CH': '/de-CH',
      'en': '/en',
    },
  },
  verification: {
    google: '5HSu-H3nbHHLB_qaMqFsdXGf5g8pyWlAHKfkmaf9daM',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1F3A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={`${inter.variable} ${spaceGrotesk.variable} ${dmMono.variable}`}>
      <body>
        {children}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
