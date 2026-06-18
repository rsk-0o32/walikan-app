import React from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/SettingsContext';

export interface SegmentOption<T> {
  label: string;
  value: T;
}

interface SegmentedControlProps<T> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const t = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: t.colors.secondaryBg,
        borderRadius: t.radius.md,
        padding: t.spacing.xs,
        gap: t.spacing.xs,
      }}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={String(opt.value)}
            onPress={() => {
              Haptics.selectionAsync();
              onChange(opt.value);
            }}
            style={[
              {
                flex: 1,
                paddingVertical: t.spacing.sm,
                borderRadius: t.radius.sm,
                alignItems: 'center',
              },
              selected && {
                backgroundColor: t.colors.card,
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 4,
                shadowOffset: { width: 0, height: 1 },
                elevation: 2,
              },
            ]}
          >
            <Text
              style={{
                fontSize: t.fs(14),
                color: selected ? t.colors.text : t.colors.textMuted,
                fontWeight: selected ? '700' : '500',
                fontFamily: t.ff,
              }}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
