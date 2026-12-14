import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { BRAND_NAME, BRAND_TAGLINE, brandImages } from '@/constants/branding';

type Variant = 'standard' | 'compact';

const WIDTH: Record<Variant, number> = { standard: 240, compact: 112 };

interface Props {
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
}

export function MiraBrand({ variant = 'standard', style }: Props) {
  const image = variant === 'standard' ? brandImages.logo : brandImages.mark;
  const width = WIDTH[variant];

  return (
    <View
      style={[styles.container, style]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${BRAND_NAME} — ${BRAND_TAGLINE}`}
    >
      <Image
        source={image.source}
        style={{ width, height: Math.round((width * image.height) / image.width) }}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
});
