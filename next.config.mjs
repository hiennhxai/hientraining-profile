/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'oaidalleapiprodscus.blob.core.windows.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'd8j0ntlcm91z4.cloudfront.net',
        port: '',
        pathname: '/**',
      }
    ],
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/logos/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/.well-known/ard.json',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/json; charset=utf-8',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600',
          },
        ],
      },
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value: '</.well-known/ard.json>; rel="ard"',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
             key: 'Permissions-Policy',
             value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            // SECURITY FIX: Content-Security-Policy — tuyến phòng thủ thứ 2 chống XSS
            // Ngăn mã độc gọi ra ngoài hoặc load script từ nguồn lạ
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // Scripts: Chỉ cho phép từ chính web, Google (Analytics/Tag/reCAPTCHA), Facebook Pixel
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net https://translate.google.com https://translate.googleapis.com https://www.google.com https://www.gstatic.com https://www.clarity.ms https://*.clarity.ms",
              // Styles: cho phép Google Fonts và inline styles
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              // Fonts: chỉ Google Fonts
              "font-src 'self' https://fonts.gstatic.com",
              // Images: cho phép supabase, unsplash, cloudfront, pravatar, và data URLs
              "img-src 'self' data: blob: https://*.supabase.co https://images.unsplash.com https://d8j0ntlcm91z4.cloudfront.net https://i.pravatar.cc https://www.facebook.com https://www.googletagmanager.com https://*.google-analytics.com",
              // API connections: cho phép gọi đến Supabase, Gemini, Facebook
              "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://generativelanguage.googleapis.com https://api.gemini.google.com https://translate.googleapis.com https://www.google.com https://www.googletagmanager.com https://*.google-analytics.com https://www.facebook.com https://www.clarity.ms https://*.clarity.ms",
              // Frames: chỉ YouTube embed, Google Drive, Google Maps, reCAPTCHA, Google Calendar
              "frame-src https://www.youtube.com https://drive.google.com https://www.google.com https://calendar.google.com",
              // Media: supabase storage và cloudfront
              "media-src 'self' https://*.supabase.co https://d8j0ntlcm91z4.cloudfront.net blob:",
            ].join('; ')
          }
        ],
      },
    ];
  },
};

export default nextConfig;
