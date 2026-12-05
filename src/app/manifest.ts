import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hiến Training — Đào Tạo MC, Luyện Giọng & Studio Livestream',
    short_name: 'Hiến Training',
    description:
      'Đào tạo MC dẫn chương trình, luyện giọng nói, kỹ năng livestream 1 kèm 1 và tư vấn setup phòng Studio tại TP.HCM & Online cùng MC Xuân Hiến.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#ea580c',
    lang: 'vi',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
