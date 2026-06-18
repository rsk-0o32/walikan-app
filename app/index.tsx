import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSplit } from '../context/SplitContext';
import { useTheme } from '../context/SettingsContext';
import { PrimaryButton } from '../components/PrimaryButton';

export default function HomeScreen() {
  const { dispatch } = useSplit();
  const t = useTheme();

  const startNew = () => {
    dispatch({ type: 'RESET' });
    router.push('/split/setup');
  };

  const openSettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/settings');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: t.colors.background }]} edges={['top', 'bottom']}>
      <Pressable
        onPress={openSettings}
        hitSlop={10}
        style={[styles.gear, { backgroundColor: t.colors.card, borderColor: t.colors.border }]}
        accessibilityLabel="設定"
      >
        <Text style={{ fontSize: 22 }}>⚙️</Text>
      </Pressable>

      <View style={styles.hero}>
        <LinearGradient
          colors={t.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.badge, { shadowColor: t.colors.primary }]}
        >
          <Text style={styles.emoji}>🍻</Text>
        </LinearGradient>
        <Text style={{ fontSize: t.fs(32), fontWeight: '800', color: t.colors.text, fontFamily: t.ff }}>割り勘くん</Text>
        <Text style={{ fontSize: t.fs(16), color: t.colors.textMuted, fontFamily: t.ff }}>
          飲み会の会計を、もう迷わない。
        </Text>
      </View>
      <View style={styles.actions}>
        <PrimaryButton label="新しい精算を始める" onPress={startNew} />
        {/* v1.1 追加予定: 過去の精算履歴リスト */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  gear: {
    position: 'absolute',
    top: 56,
    right: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    zIndex: 10,
  },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  badge: {
    width: 120,
    height: 120,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  emoji: { fontSize: 60 },
  actions: { paddingBottom: 32 },
});
