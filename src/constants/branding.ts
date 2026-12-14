import type { ImageSourcePropType } from 'react-native';

interface BrandImage {
  source: ImageSourcePropType;
  width: number;
  height: number;
}

export const BRAND_NAME = 'MIRA';
export const BRAND_TAGLINE = 'Mobile Interactive Rehabilitation Assessment';

export const SPLASH_BACKGROUND = '#E4F0FC';

export const brandImages = {
  splash: { source: require('../../assets/branding/mira-splash.png'), width: 941, height: 1672 },
  logo: { source: require('../../assets/branding/mira-logo.png'), width: 522, height: 479 },
  mark: { source: require('../../assets/branding/mira-mark.png'), width: 522, height: 443 },
} as const satisfies Record<string, BrandImage>;
