import { StyleSheet, Text } from 'react-native';

import { APP_VERSION } from '@/constants/app';
import { BRAND_NAME } from '@/constants/branding';
import { spacing, typography } from '@/theme';

export function AppVersionFooter() {
  if (!APP_VERSION) return null;
  return <Text style={styles.text}>{`${BRAND_NAME} v${APP_VERSION}`}</Text>;
}

const styles = StyleSheet.create({
  text: { ...typography.small, textAlign: 'center', marginTop: spacing.sm },
});
