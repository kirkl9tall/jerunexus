import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '404 - Seite nicht gefunden | Jerumed Nexus',
  description: 'Die angeforderte Seite konnte leider nicht gefunden werden.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div style={{ background: '#081326', minHeight: '100vh', display: 'flex', flexDirection: 'column', color: '#FFFFFF' }}>
      <Navbar />
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '160px 24px 80px',
          background: 'radial-gradient(900px 520px at 50% 30%, rgba(37, 99, 235, 0.18), transparent 70%), linear-gradient(160deg, #0c1f3d 0%, #0a1830 55%, #081326 100%)',
        }}
      >
        <div
          style={{
            maxWidth: '640px',
            width: '100%',
            padding: '48px 36px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono, 'DM Mono'), monospace",
              fontSize: '13px',
              letterSpacing: '.18em',
              color: '#3B82F6',
              textTransform: 'uppercase',
              marginBottom: '16px',
              fontWeight: 500,
            }}
          >
            HTTP 404
          </div>
          <h1
            style={{
              fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif",
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-.02em',
              lineHeight: 1.15,
              marginBottom: '18px',
            }}
          >
            Seite nicht gefunden
          </h1>
          <p
            style={{
              fontSize: '16px',
              color: '#9CA3AF',
              lineHeight: 1.7,
              marginBottom: '32px',
            }}
          >
            Die von Ihnen angeforderte Seite existiert nicht oder wurde an eine andere Adresse verschoben.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '14px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link
              href="/de-CH"
              style={{
                padding: '13px 28px',
                background: '#2563EB',
                color: '#FFFFFF',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '14px',
                letterSpacing: '.01em',
                transition: 'background 0.2s ease',
              }}
            >
              Zur Startseite
            </Link>
            <Link
              href="/de-CH/leistungen"
              style={{
                padding: '13px 28px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#FFFFFF',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '14px',
                letterSpacing: '.01em',
                transition: 'background 0.2s ease',
              }}
            >
              Unsere Leistungen
            </Link>
            <Link
              href="/de-CH/kontakt"
              style={{
                padding: '13px 28px',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#9CA3AF',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '14px',
                letterSpacing: '.01em',
                transition: 'color 0.2s ease',
              }}
            >
              Kontakt
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
