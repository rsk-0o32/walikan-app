import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSplit } from '../../context/SplitContext';
import { useTheme, Theme } from '../../context/SettingsContext';
import { SplitMode } from '../../types';

interface ModeCard {
  mode: SplitMode;
  emoji: string;
  title: string;
  description: string;
  route: '/split/equal' | '/split/alcohol' | '/split/items';
  accent: (t: Theme) => string;
  accentBg: (t: Theme) => string;
  recommended?: boolean;
}

const CARDS: ModeCard[] = [
  {
    mode: 'equal',
    emoji: '⚡️',
    title: '均等割り',
    description: '合計金額を人数で割る。最速。',
    route: '/split/equal',
    accent: (t) => t.colors.accent,
    accentBg: (t) => t.colors.accentBg,
  },
  {
    mode: 'alcohol',
    emoji: '🍺',
    title: 'アルコール有無割',
    description: '飲んだ人と飲まなかった人で負担に差をつける。',
    route: '/split/alcohol',
    accent: (t) => t.colors.info,
    accentBg: (t) => t.colors.infoBg,
    recommended: true,
  },
  {
    mode: 'items',
    emoji: '🧾',
    title: '品目割り振り',
    description: '誰が何を頼んだか入力。最も正確。',
    route: '/split/items',
    accent: (t) => t.colors.blue,
    accentBg: (t) => t.colors.blueBg,
  },
];

export default function ModeScreen() {
  const { dispatch } = useSplit();
  const t = useTheme();
  const styles = useMemo(() => makeStyles(t), [t]);

  const select = (card: ModeCard) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    dispatch({ type: 'SET_MODE', payload: card.mode });
    router.push(card.route);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>割り勘の方法を選んでください</Text>
        {CARDS.map((card) => {
          const accent = card.accent(t);
          return (
            <Pressable key={card.mode} style={[styles.card, { borderColor: accent }]} onPress={() => select(card)}>
              {card.recommended && (
                <View style={[styles.badge, { backgroundColor: accent }]}>
                  <Text style={styles.badgeText}>おすすめ</Text>
                </View>
              )}
              <View style={[styles.emojiCircle, { backgroundColor: card.accentBg(t) }]}>
                <Text style={styles.cardEmoji}>{card.emoji}</Text>
              </View>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDescription}>{card.description}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.colors.background },
    content: { padding: t.spacing.lg, gap: t.spacing.md },
    heading: { fontSize: t.fs(18), fontWeight: '700', color: t.colors.text, marginBottom: t.spacing.xs, fontFamily: t.ff },
    card: {
      backgroundColor: t.colors.card,
      borderRadius: t.radius.lg,
      padding: t.spacing.lg,
      borderWidth: 1.5,
      gap: t.spacing.xs,
    },
    emojiCircle: {
      width: 52,
      height: 52,
      borderRadius: 26,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: t.spacing.xs,
    },
    cardEmoji: { fontSize: 26 },
    cardTitle: { fontSize: t.fs(18), fontWeight: '800', color: t.colors.text, fontFamily: t.ff },
    cardDescription: { fontSize: t.fs(14), color: t.colors.textMuted, fontFamily: t.ff },
    badge: {
      position: 'absolute',
      top: t.spacing.md,
      right: t.spacing.md,
      borderRadius: t.radius.pill,
      paddingVertical: 4,
      paddingHorizontal: t.spacing.sm,
    },
    badgeText: { color: t.colors.white, fontSize: t.fs(12), fontWeight: '700', fontFamily: t.ff },
  });
}
