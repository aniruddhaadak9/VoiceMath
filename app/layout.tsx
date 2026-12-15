import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Instrument_Serif } from 'next/font/google';

import { Providers } from '@/components/providers';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const SITE_URL = 'https://voicemath.vercel.app';
const DESCRIPTION =
  'A voice-first mental math trainer. Hear a question, say the answer, and track your personal best. Free, no sign-up.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'VoiceMath · Do math out loud', template: '%s · VoiceMath' },
  description: DESCRIPTION,
  applicationName: 'VoiceMath',
  authors: [{ name: 'Aniruddha Adak', url: 'https://github.com/aniruddhaadak9' }],
  keywords: ['mental math', 'voice', 'speech recognition', 'math quiz', 'practice'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'VoiceMath',
    title: 'VoiceMath · Do math out loud',
    description: DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VoiceMath · Do math out loud',
    description: DESCRIPTION,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#121119' },
    { media: '(prefers-color-scheme: light)', color: '#fbfaff' },
  ],
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable}`}
    >
      <body className="min-h-dvh">
        <Providers>
          <div className="app-backdrop" aria-hidden />
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
