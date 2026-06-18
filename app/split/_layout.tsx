import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from '../../context/SettingsContext';

export default function SplitLayout() {
  const t = useTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: t.colors.background },
        headerTintColor: t.colors.text,
        headerTitleStyle: { color: t.colors.text, fontFamily: t.ff },
        headerShadowVisible: false,
        headerBackTitle: '戻る',
        contentStyle: { backgroundColor: t.colors.background },
      }}
    >
      <Stack.Screen name="setup" options={{ title: 'セットアップ' }} />
      <Stack.Screen name="mode" options={{ title: '割り勘モード' }} />
      <Stack.Screen name="equal" options={{ title: '均等割り' }} />
      <Stack.Screen name="alcohol" options={{ title: 'アルコール有無割' }} />
      <Stack.Screen name="items" options={{ title: '品目割り振り' }} />
      <Stack.Screen name="result" options={{ title: '精算結果', headerBackTitle: '修正' }} />
    </Stack>
  );
}
