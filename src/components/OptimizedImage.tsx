import Image from 'next/image';

const ALLOWED_REMOTE_HOSTS = [
  '.supabase.co',
  'oaidalleapiprodscus.blob.core.windows.net',
  'images.unsplash.com',
  'i.pravatar.cc',
  'd8j0ntlcm91z4.cloudfront.net',
];

function canUseNextImage(src?: string): boolean {
  if (!src || typeof src !== 'string') return false;
  if (src.startsWith('/') && !src.startsWith('//')) {
    // SVG icons/logos do not benefit from raster resizing unless unoptimized
    return !src.toLowerCase().endsWith('.svg');
  }
  try {
    const parsed = new URL(src);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_REMOTE_HOSTS.some(host =>
      host.startsWith('.') ? parsed.hostname.endsWith(host) : parsed.hostname === host
    );
  } catch {
    return false;
  }
}

interface OptimizedFillImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function OptimizedFillImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
}: OptimizedFillImageProps) {
  if (canUseNextImage(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
}
