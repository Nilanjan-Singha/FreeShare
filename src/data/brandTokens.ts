export const BRAND = {
  name: 'FreeShare',
  headline: 'Someone’s unused, someone else’s useful.',
  tagline: 'Give what you don’t need. Find what you do. Keep sharing.',
  process: 'Give → Discover → Pass it on',
  philosophy:
    'We don’t need more things. We need to make better use of the things we already have.',
} as const;

export const BRAND_COLORS = {
  green: '#244B3A',
  greenDark: '#1B3A2D',
  quoteDivider: '#4A6656',
  bg: '#FFFFFF',
  softBg: '#F7F7F5',
  sageBg: '#E9F0E5',
  ink: '#17171A',
  inkMuted: '#55555C',
  inkSubtle: '#6B6B72',
  border: '#E7E7E9',
  borderBtn: '#D9D9DD',
  borderInput: '#8A8A90',
  quoteInk: '#F7F4EC',
  quoteSub: '#CBD8CF',
  placeholderGreen: '#D5DFCB',
  illustrationGreen: '#E4ECDD',
  illustrationWarm: '#F6E7D2',
  illustrationWarmInk: '#5A3B10',
  illustrationBlue: '#DCE7F0',
  illustrationBlueInk: '#1E3A52',
} as const;

export const BRAND_TYPOGRAPHY = {
  fontFamily: "'Inter Tight', sans-serif",
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
  },
  lineHeights: {
    heading: 1.05,
    quote: 1.25,
    body: 1.6,
  },
  tracking: {
    tight: '-0.03em',
    quote: '-0.02em',
  },
} as const;

export const BRAND_RADII = {
  pill: 999,
  xl: 32,
  lg: 24,
  md: 18,
  sm: 14,
} as const;

export const BRAND_MOTION = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  spring: 'cubic-bezier(0.3, 1.3, 0.5, 1)',
} as const;
