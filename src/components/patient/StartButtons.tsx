import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import type { StartChoice } from '@/services/startChoice';
import { spacing, typography } from '@/theme';

interface Props {
  linked: boolean;
  starting: boolean;
  onStart: (choice: StartChoice | null) => void;
}

export function StartButtons({ linked, starting, onStart }: Props) {
  if (!linked) return <PrimaryButton label="Start Session" onPress={() => onStart(null)} loading={starting} />;
  return (
    <View style={styles.group}>
      <PrimaryButton label="Start here" onPress={() => onStart('stay')} loading={starting} />
      <PrimaryButton label="Come to me" variant="secondary" onPress={() => onStart('come')} disabled={starting} />
      <Text style={[typography.caption, styles.hint]}>
        Start here: MIRA stays where it is. Come to me: MIRA drives to you first.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.sm },
  hint: { textAlign: 'center' },
});
