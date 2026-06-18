import React, { useState } from 'react';
import { LayoutAnimation, Platform, Pressable, Text, UIManager, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/SettingsContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface CollapsibleProps {
  title: string;
  summary?: string; // 閉じている時に右側へ出す現在値の要約
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function Collapsible({ title, summary, defaultOpen = false, children }: CollapsibleProps) {
  const t = useTheme();
  const [open, setOpen] = useState(defaultOpen);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Haptics.selectionAsync();
    setOpen((o) => !o);
  };

  return (
    <View
      style={{
        backgroundColor: t.colors.card,
        borderRadius: t.radius.md,
        borderWidth: 1,
        borderColor: t.colors.border,
        overflow: 'hidden',
      }}
    >
      <Pressable
        onPress={toggle}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: t.spacing.md,
          paddingHorizontal: t.spacing.md,
        }}
      >
        <Text style={{ fontSize: t.fs(15), fontWeight: '700', color: t.colors.text, fontFamily: t.ff }}>{title}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm }}>
          {summary && !open && (
            <Text style={{ fontSize: t.fs(13), color: t.colors.textMuted, fontFamily: t.ff }}>{summary}</Text>
          )}
          <Text style={{ fontSize: t.fs(14), color: t.colors.textMuted, width: 16, textAlign: 'center' }}>
            {open ? '▾' : '▸'}
          </Text>
        </View>
      </Pressable>
      {open && (
        <View style={{ paddingHorizontal: t.spacing.md, paddingBottom: t.spacing.md, gap: t.spacing.sm }}>
          {children}
        </View>
      )}
    </View>
  );
}
