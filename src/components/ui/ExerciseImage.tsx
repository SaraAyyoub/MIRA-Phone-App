import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { exerciseIcon } from '@/components/patient/exerciseVisuals';
import { getExerciseImage, type ExerciseRef } from '@/constants/exerciseMedia';
import { colors, radius } from '@/theme';

import { IconCircle } from './IconCircle';

interface ThumbnailProps extends ExerciseRef {
  size?: number;
}

export function ExerciseThumbnail({ code, name, size = 48 }: ThumbnailProps) {
  const [failed, setFailed] = useState(false);
  const source = getExerciseImage({ code, name });

  if (!source || failed) return <IconCircle name={exerciseIcon(code)} size={size} />;

  return (
    <View
      style={[styles.thumbFrame, { width: size, height: size, borderRadius: radius.md }]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Image
        source={source}
        style={styles.fill}
        resizeMode="contain"
        resizeMethod="resize"
        onError={() => setFailed(true)}
      />
    </View>
  );
}

interface HeroProps extends ExerciseRef {
  height?: number;
}

export function ExerciseHero({ code, name, height = 240 }: HeroProps) {
  const [failed, setFailed] = useState(false);
  const source = getExerciseImage({ code, name });

  return (
    <View style={[styles.heroFrame, { height }]}>
      {!source || failed ? (
        <IconCircle name={exerciseIcon(code)} size={96} background={colors.surface} />
      ) : (
        <Image
          source={source}
          style={styles.fill}
          resizeMode="contain"
          accessibilityLabel={name ? `${name} illustration` : 'Exercise illustration'}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  thumbFrame: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    overflow: 'hidden',
    padding: 2,
  },
  heroFrame: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.primaryMuted,
    overflow: 'hidden',
    padding: 12,
  },
});
