import { useEffect } from 'react';
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';

import { BRAND_NAME, BRAND_TAGLINE, brandImages, SPLASH_BACKGROUND } from '@/constants/branding';
import { hideNativeSplash } from '@/lib/splash';

import { useSplashGate } from './SplashGate';

const NATIVE_SPLASH_FALLBACK_MS = 1000;
const MIN_VISIBLE_FRACTION = 0.65;

export function BrandedSplash() {
  const { width, height } = useWindowDimensions();
  const { startMinimumTimer } = useSplashGate();

  useEffect(() => startMinimumTimer(), [startMinimumTimer]);

  useEffect(() => {
    const timer = setTimeout(hideNativeSplash, NATIVE_SPLASH_FALLBACK_MS);
    return () => clearTimeout(timer);
  }, []);

  const { width: imageWidth, height: imageHeight } = brandImages.splash;
  const containScale = Math.min(width / imageWidth, height / imageHeight);
  const coverScale = Math.max(width / imageWidth, height / imageHeight);
  const scale = Math.min(coverScale, containScale / MIN_VISIBLE_FRACTION);

  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${BRAND_NAME} — ${BRAND_TAGLINE}`}
    >
      <Image
        source={brandImages.splash.source}
        style={{ width: imageWidth * scale, height: imageHeight * scale }}
        resizeMode="contain"
        fadeDuration={0}
        onLoadEnd={hideNativeSplash}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: SPLASH_BACKGROUND,
  },
});
