import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';
// Vercel injects its feedback toolbar (vercel.live) on preview deployments only.
const isVercelPreview = process.env.VERCEL_ENV === 'preview';

const vercelLive = isVercelPreview ? ' https://vercel.live' : '';

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js and next-themes rely on small inline scripts; there is no third-party JS.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${vercelLive}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? ' ws: wss:' : ''}${isVercelPreview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}`,
  "media-src 'self'",
  `frame-src ${isVercelPreview ? 'https://vercel.live' : "'none'"}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  // The microphone is only ever requested by this origin (voice answers).
  {
    key: 'Permissions-Policy',
    value:
      'microphone=(self), camera=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
