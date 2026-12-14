import Ionicons from '@expo/vector-icons/Ionicons';
import type { ColorValue } from 'react-native';

type IconName = keyof typeof Ionicons.glyphMap;

export function tabIcon(name: IconName) {
  return function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} color={typeof color === 'number' || color == null ? undefined : color} size={size} />;
  };
}
