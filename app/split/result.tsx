import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useSplit } from '../../context/SplitContext';
import { useTheme, Theme } from '../../context/SettingsContext';
import { SplitMode, SplitSession } from '../../types';
import { calculateAlcohol, calculateEqual, calculateItems } from '../../utils/calculate';
import { PrimaryButton } from '../../components/PrimaryButton';
import { formatYen, generateCopyText } from '../../utils/format';

interface ModeTab {
  mode: SplitMode;
  label: string;
}
const MODE_TABS: ModeTab[] = [
  { mode: 'equal', label: '均等' },
  { mode: 'alcohol', label: 'アルコール' },
  { mode: 'items', label: '品目' },
];

/** 指定モードで計算するための SplitSession を組み立てる（contextは変更しない） */
function sessionForMode(s: Partial<SplitSession>, mode: SplitMode): SplitSession {
  const base = { ...s, mode } as SplitSession;
  if (mode !== 'items' && !base.totalAmount && (s.items?.length ?? 0) > 0) {
    // 品目から合計を流用してプレビュー（品目金額は税込なので税・サは0扱い）
    base.totalAmount = (s.items ?? []).reduce((sum, i) => sum + i.amount, 0);
    base.taxRate = 0;
    base.serviceFee = 0;
  }
  return base;
}

function isModeAvailable(s: Partial<SplitSession>, mode: SplitMode): boolean {
  const hasItems = (s.items?.length ?? 0) > 0;
  if (mode === 'items') return hasItems;
  return (s.totalAmount ?? 0) > 0 || hasItems; // equal / alcohol
}

export default function ResultScreen() {
  const { state, dispatch } = useSplit();
  const t = useTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const { session } = state;
  const eventName = session.eventName?.trim() || '飲み会';

  const [viewMode, setViewMode] = useState<SplitMode>(session.mode ?? 'equal');
  const [copied, setCopied] = useState(false);

  const results = useMemo(() => {
    const s = sessionForMode(session, viewMode);
    if (viewMode === 'equal') return calculateEqual(s);
    if (viewMode === 'alcohol') return calculateAlcohol(s);
    return calculateItems(s);
  }, [session, viewMode]);

  const total = results.reduce((sum, r) => sum + r.amount, 0);
  const isAlcohol = viewMode === 'alcohol';
  const drinkerIds = new Set(session.drinkerIds ?? []);

  const switchMode = (mode: SplitMode) => {
    if (!isModeAvailable(session, mode)) return;
    Haptics.selectionAsync();
    setViewMode(mode);
    setCopied(false);
  };

  const copy = async () => {
    await Clipboard.setStringAsync(generateCopyText(eventName, results));
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const restart = () => {
    dispatch({ type: 'RESET' });
    router.dismissAll();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <LinearGradient colors={t.gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.totalCard}>
          <Text style={styles.totalEvent}>🍻 {eventName}</Text>
          <Text style={styles.totalLabel}>合計</Text>
          <Text style={styles.totalValue}>{formatYen(total)}</Text>
        </LinearGradient>

        <View style={styles.tabSection}>
          <Text style={styles.tabHint}>割り方を切り替えて比べる</Text>
          <View style={styles.tabs}>
            {MODE_TABS.map((tab) => {
              const available = isModeAvailable(session, tab.mode);
              const selected = tab.mode === viewMode;
              return (
                <Pressable
                  key={tab.mode}
                  onPress={() => switchMode(tab.mode)}
                  disabled={!available}
                  style={[styles.tab, selected && styles.tabSelected, !available && styles.tabDisabled]}
                >
                  <Text style={[styles.tabText, selected && styles.tabTextSelected]}>{tab.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          {results.map((r) => (
            <View key={r.participantId} style={styles.row}>
              <View style={styles.nameWrap}>
                <Text style={styles.name}>{r.name}</Text>
                {isAlcohol && (
                  <View style={[styles.tag, drinkerIds.has(r.participantId) ? styles.drinkTag : styles.nonTag]}>
                    <Text style={[styles.tagText, drinkerIds.has(r.participantId) ? styles.drinkTagText : styles.nonTagText]}>
                      {drinkerIds.has(r.participantId) ? '飲む' : '飲まない'}
                    </Text>
                  </View>
                )}
              </View>
              <Text style={styles.amount}>{formatYen(r.amount)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label={copied ? 'コピーしました ✓' : 'クリップボードにコピー'} onPress={copy} />
        <View style={styles.footerRow}>
          <PrimaryButton label="入力に戻って修正" variant="secondary" onPress={() => router.back()} style={styles.flex} />
          <PrimaryButton label="やり直す" variant="secondary" onPress={restart} style={styles.flex} />
        </View>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.colors.background },
    content: { padding: t.spacing.lg, gap: t.spacing.md },
    flex: { flex: 1 },
    totalCard: { borderRadius: t.radius.lg, padding: t.spacing.lg, gap: 2 },
    totalEvent: { fontSize: t.fs(16), fontWeight: '700', color: t.colors.white, opacity: 0.95, fontFamily: t.ff },
    totalLabel: { fontSize: t.fs(13), color: t.colors.white, opacity: 0.9, marginTop: t.spacing.sm, fontFamily: t.ff },
    totalValue: { fontSize: t.fs(34), fontWeight: '800', color: t.colors.white, fontFamily: t.ff },
    tabSection: { gap: t.spacing.sm },
    tabHint: { fontSize: t.fs(13), color: t.colors.textMuted, fontFamily: t.ff },
    tabs: { flexDirection: 'row', backgroundColor: t.colors.secondaryBg, borderRadius: t.radius.md, padding: t.spacing.xs, gap: t.spacing.xs },
    tab: { flex: 1, paddingVertical: t.spacing.sm, borderRadius: t.radius.sm, alignItems: 'center' },
    tabSelected: {
      backgroundColor: t.colors.card,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 1 },
      elevation: 2,
    },
    tabDisabled: { opacity: 0.35 },
    tabText: { fontSize: t.fs(14), color: t.colors.textMuted, fontWeight: '500', fontFamily: t.ff },
    tabTextSelected: { color: t.colors.text, fontWeight: '700' },
    card: {
      backgroundColor: t.colors.card,
      borderRadius: t.radius.lg,
      borderWidth: 1,
      borderColor: t.colors.border,
      padding: t.spacing.lg,
      gap: t.spacing.sm,
    },
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: t.spacing.xs },
    nameWrap: { flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm },
    name: { fontSize: t.fs(17), color: t.colors.text, fontWeight: '600', fontFamily: t.ff },
    amount: { fontSize: t.fs(17), fontWeight: '700', color: t.colors.text, fontFamily: t.ff },
    tag: { borderRadius: t.radius.pill, paddingVertical: 2, paddingHorizontal: t.spacing.sm },
    drinkTag: { backgroundColor: t.colors.infoBg },
    nonTag: { backgroundColor: t.colors.secondaryBg },
    tagText: { fontSize: t.fs(11), fontWeight: '700', fontFamily: t.ff },
    drinkTagText: { color: t.colors.info },
    nonTagText: { color: t.colors.secondary },
    footer: { padding: t.spacing.lg, gap: t.spacing.sm },
    footerRow: { flexDirection: 'row', gap: t.spacing.sm },
  });
}
