import React from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/SettingsContext';

interface ParticipantChipProps {
  name: string;
  onRemove?: () => void; // undefined なら×ボタンを非表示
}

export function ParticipantChip({ name, onRemove }: ParticipantChipProps) {
  const t = useTheme();
  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onRemove?.();
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: t.colors.secondaryBg,
        borderRadius: t.radius.pill,
        paddingVertical: t.spacing.sm,
        paddingHorizontal: t.spacing.md,
        gap: t.spacing.xs,
      }}
    >
      <Text
        style={{ color: t.colors.text, fontSize: t.fs(15), fontWeight: '600', maxWidth: 160, fontFamily: t.ff }}
        numberOfLines={1}
      >
        {name}
      </Text>
      {onRemove && (
        <Pressable
          onPress={handleRemove}
          hitSlop={8}
          style={{
            width: 20,
            height: 20,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: t.colors.secondary,
          }}
        >
          <Text style={{ color: t.colors.white, fontSize: 14, lineHeight: 16, fontWeight: '700' }}>×</Text>
        </Pressable>
      )}
    </View>
  );
}
