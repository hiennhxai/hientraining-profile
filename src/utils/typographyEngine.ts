/**
 * Typography Engine for Profile Website
 * 100% Vietnamese-verified Google Fonts (all checked against font-data.json with `vietnamese` subset).
 */

export interface FontOption {
  id: string;
  name: string;
  category: 'sans' | 'serif' | 'display' | 'mono';
  googleFontFamily: string;
  weights: string;
}

export const AVAILABLE_FONTS: FontOption[] = [
  // Monospace fonts (100% Vietnamese subset verified)
  { id: 'jetbrains-mono', name: 'JetBrains Mono', category: 'mono', googleFontFamily: 'JetBrains+Mono', weights: 'wght@400;500;600;700' },
  { id: 'ibm-plex-mono', name: 'IBM Plex Mono', category: 'mono', googleFontFamily: 'IBM+Plex+Mono', weights: 'wght@400;500;600;700' },
  { id: 'roboto-mono', name: 'Roboto Mono', category: 'mono', googleFontFamily: 'Roboto+Mono', weights: 'wght@400;500;600;700' },
  { id: 'source-code-pro', name: 'Source Code Pro', category: 'mono', googleFontFamily: 'Source+Code+Pro', weights: 'wght@400;500;600;700' },

  // Top Vietnamese-optimized Sans & Display fonts
  { id: 'montserrat', name: 'Montserrat', category: 'sans', googleFontFamily: 'Montserrat', weights: 'wght@400;500;600;700;800' },
  { id: 'be-vietnam-pro', name: 'Be Vietnam Pro', category: 'sans', googleFontFamily: 'Be+Vietnam+Pro', weights: 'wght@400;500;600;700;800' },
  { id: 'inter', name: 'Inter', category: 'sans', googleFontFamily: 'Inter', weights: 'wght@400;500;600;700;800' },
  { id: 'plus-jakarta', name: 'Plus Jakarta Sans', category: 'sans', googleFontFamily: 'Plus+Jakarta+Sans', weights: 'wght@400;500;600;700;800' },
  { id: 'space-grotesk', name: 'Space Grotesk', category: 'display', googleFontFamily: 'Space+Grotesk', weights: 'wght@400;600;700' },
  { id: 'bricolage-grotesque', name: 'Bricolage Grotesque', category: 'display', googleFontFamily: 'Bricolage+Grotesque', weights: 'wght@400;600;700;800' },
  { id: 'lexend', name: 'Lexend', category: 'sans', googleFontFamily: 'Lexend', weights: 'wght@400;500;600;700' },
  { id: 'manrope', name: 'Manrope', category: 'sans', googleFontFamily: 'Manrope', weights: 'wght@400;600;700;800' },
  { id: 'work-sans', name: 'Work Sans', category: 'sans', googleFontFamily: 'Work+Sans', weights: 'wght@400;600;700' },
  { id: 'roboto', name: 'Roboto', category: 'sans', googleFontFamily: 'Roboto', weights: 'wght@400;500;700' },
  { id: 'oswald', name: 'Oswald', category: 'display', googleFontFamily: 'Oswald', weights: 'wght@500;700' },
  { id: 'quicksand', name: 'Quicksand', category: 'sans', googleFontFamily: 'Quicksand', weights: 'wght@500;700' },
  { id: 'cabin', name: 'Cabin', category: 'sans', googleFontFamily: 'Cabin', weights: 'wght@400;600;700' },
  { id: 'comfortaa', name: 'Comfortaa', category: 'sans', googleFontFamily: 'Comfortaa', weights: 'wght@500;700' },

  // Serif fonts (100% Vietnamese subset verified)
  { id: 'lora', name: 'Lora', category: 'serif', googleFontFamily: 'Lora', weights: 'wght@400;500;600;700' },
  { id: 'playfair-display', name: 'Playfair Display', category: 'serif', googleFontFamily: 'Playfair+Display', weights: 'wght@500;700;800' },
  { id: 'merriweather', name: 'Merriweather', category: 'serif', googleFontFamily: 'Merriweather', weights: 'wght@400;700' },
  { id: 'prata', name: 'Prata', category: 'serif', googleFontFamily: 'Prata', weights: 'wght@400' },
];

const UNSUPPORTED_VIETNAMESE_FALLBACKS: Record<string, string> = {
  'fira code': 'JetBrains Mono',
  'fira-code': 'JetBrains Mono',
  'azeret mono': 'JetBrains Mono',
  'outfit': 'Be Vietnam Pro',
  'cinzel': 'Playfair Display',
};

export function normalizeVietnameseFont(fontInput: string | undefined, fallback: string): string {
  const raw = (fontInput || '').trim();
  if (!raw) return fallback;
  const mapped = UNSUPPORTED_VIETNAMESE_FALLBACKS[raw.toLowerCase()];
  if (mapped) return mapped;
  return raw;
}

const loadedFonts = new Set<string>();

export function getFontOption(input?: string): FontOption | undefined {
  if (!input) return undefined;
  const target = input.toLowerCase().trim();
  return AVAILABLE_FONTS.find(f =>
    f.id.toLowerCase() === target ||
    f.name.toLowerCase() === target ||
    f.googleFontFamily.toLowerCase() === target.replace(/\s+/g, '+') ||
    target.startsWith(f.id.toLowerCase()) ||
    target.startsWith(f.name.toLowerCase())
  );
}

/**
 * Loads selected Vietnamese-supported font from Google Fonts CDN dynamically when non-builtin font is chosen
 */
export function loadGoogleFont(fontInput: string) {
  if (!fontInput || typeof document === 'undefined') return;
  const normalized = normalizeVietnameseFont(fontInput, 'Montserrat').toLowerCase();
  // Self-hosted via next/font/google in RootLayout — skip external Google Fonts request
  if (normalized === 'montserrat' || normalized === 'lora' || normalized === 'jetbrains mono' || normalized === 'jetbrains-mono') {
    return;
  }

  const fontOpt = getFontOption(fontInput);
  const googleFamily = fontOpt ? fontOpt.googleFontFamily : fontInput.trim().replace(/\s+/g, '+');
  const weights = fontOpt ? fontOpt.weights : 'wght@400;500;600;700';

  if (loadedFonts.has(googleFamily)) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${googleFamily}:${weights}&display=swap&subset=vietnamese`;
  document.head.appendChild(link);

  loadedFonts.add(googleFamily);
}

/**
 * Applies custom font variables & global font size scale to root document
 */
export function applyTypography(
  headingFont: string = 'Montserrat',
  bodyFont: string = 'Lora',
  monoFont: string = 'JetBrains Mono',
  sizeScale: number = 100
) {
  const safeHeading = normalizeVietnameseFont(headingFont, 'Montserrat');
  const safeBody = normalizeVietnameseFont(bodyFont, 'Lora');
  const safeMono = normalizeVietnameseFont(monoFont, 'JetBrains Mono');

  const hOpt = getFontOption(safeHeading);
  const bOpt = getFontOption(safeBody);
  const mOpt = getFontOption(safeMono);

  const hFamily = hOpt ? hOpt.name : safeHeading;
  const bFamily = bOpt ? bOpt.name : safeBody;
  const mFamily = mOpt ? mOpt.name : safeMono;

  loadGoogleFont(hFamily);
  loadGoogleFont(bFamily);
  loadGoogleFont(mFamily);

  const hCss = hFamily.toLowerCase() === 'montserrat'
    ? `var(--font-next-heading), 'Montserrat', sans-serif`
    : `'${hFamily}', var(--font-next-heading), sans-serif`;
  const bCss = bFamily.toLowerCase() === 'lora'
    ? `var(--font-next-body), 'Lora', Georgia, serif`
    : `'${bFamily}', var(--font-next-body), sans-serif`;
  const mCss = mFamily.toLowerCase() === 'jetbrains mono'
    ? `var(--font-next-mono), 'JetBrains Mono', monospace`
    : `'${mFamily}', var(--font-next-mono), monospace`;

  document.documentElement.style.setProperty('--disp', hCss);
  document.documentElement.style.setProperty('--body', bCss);
  document.documentElement.style.setProperty('--mono', mCss);

  if (sizeScale && sizeScale !== 100) {
    document.documentElement.style.fontSize = `${(sizeScale / 100) * 100}%`;
  } else {
    document.documentElement.style.fontSize = '';
  }

  let dynamicStyleEl = document.getElementById('dynamic-typography-style') as HTMLStyleElement;
  if (!dynamicStyleEl) {
    dynamicStyleEl = document.createElement('style');
    dynamicStyleEl.id = 'dynamic-typography-style';
    document.head.appendChild(dynamicStyleEl);
  }

  dynamicStyleEl.innerHTML = `
    :root {
      --disp: ${hCss} !important;
      --body: ${bCss} !important;
      --mono: ${mCss} !important;
    }
    body, button, input, textarea, select {
      font-family: ${bCss} !important;
    }
    h1, h2, h3, h4, h5, h6, .font-extrabold, .font-black, .font-bold, .font-display, [class*="font-extrabold"], [class*="font-bold"] {
      font-family: ${hCss} !important;
    }
    .font-mono, [class*="font-mono"] {
      font-family: ${mCss} !important;
    }
  `;
}
