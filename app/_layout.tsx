import 'react-native-reanimated';
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SplitProvider } from '../context/SplitContext';
import { SettingsProvider, useTheme } from '../context/SettingsContext';

function ThemedStack() {
  const t = useTheme();
  return (
    <>
      <StatusBar style={t.isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: t.colors.background },
          headerTintColor: t.colors.text,
          headerTitleStyle: { color: t.colors.text, fontFamily: t.ff },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: t.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="split" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ title: '設定', presentation: 'modal' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <SplitProvider>
        <ThemedStack />
      </SplitProvider>
    </SettingsProvider>
  );
}
