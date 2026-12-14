import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { spacing, typography } from '@/theme';
import type { SessionEnergy } from '@/types/patient';

const wh = (value: number) => `${value.toFixed(1)} Wh`;

function minutes(seconds: number): string {
  const m = Math.round(seconds / 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
}

function Line({ label, energy, start, end }: { label: string; energy: number | null; start: number | null; end: number | null }) {
  if (energy === null) return null;
  const battery = start !== null && end !== null ? ` · battery ${Math.round(start)}% → ${Math.round(end)}%` : '';
  return (
    <Text style={typography.caption}>
      {label}: {wh(energy)}
      {battery}
    </Text>
  );
}

export function SessionEnergyCard({ energy }: { energy: SessionEnergy }) {
  return (
    <Card>
      <View style={styles.box} accessibilityLabel="Energy MIRA used during this session">
        <Text style={typography.label}>Energy used by MIRA</Text>
        <Text style={typography.body}>
          {wh(energy.totalWh)} in {minutes(energy.durationS)}
          {energy.estimate ? ' (estimate)' : ''}
        </Text>
        <Line label="Motors" energy={energy.motorsWh} start={energy.motorsBatteryStart} end={energy.motorsBatteryEnd} />
        <Line label="Computer" energy={energy.jetsonWh} start={energy.jetsonBatteryStart} end={energy.jetsonBatteryEnd} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.xs },
});
