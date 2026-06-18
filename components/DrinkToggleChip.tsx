import React from 'react';
import { Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/SettingsContext';

interface DrinkToggleChipProps {
  name: string;
  isDrinker: boolean;
  onToggle: () => void;
}

export function DrinkToggleChip({ name, isDrinker, onToggle }: DrinkToggleChipProps) {
  const t = useTheme();
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle();
  };

  const fg = isDrinker ? t.colors.info : t.colors.secondary;

  return (
    <Pressable
      onPress={handlePress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: t.radius.pill,
        paddingVertical: t.spacing.sm,
        paddingHorizontal: t.spacing.md,
        gap: t.spacing.xs,
        borderWidth: 1,
        backgroundColor: isDrinker ? t.colors.infoBg : t.colors.secondaryBg,
        borderColor: isDrinker ? t.colors.info : t.colors.border,
      }}
    >
      <Text style={{ fontSize: t.fs(15), color: fg, fontWeight: isDrinker ? '700' : '500', fontFamily: t.ff }}>
        {isDrinker ? '🍺 ' : ''}
        {name}
      </Text>
      <Text style={{ fontSize: t.fs(12), color: fg, fontWeight: isDrinker ? '700' : '500', fontFamily: t.ff }}>
        {isDrinker ? '飲む' : '飲まない'}
      </Text>
    </Pressable>
  );
}
