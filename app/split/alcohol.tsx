import React, { useMemo } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { router } from 'expo-router';
import { useSplit } from '../../context/SplitContext';
import { useTheme, Theme } from '../../context/SettingsContext';
import { SegmentedControl } from '../../components/SegmentedControl';
import { DrinkToggleChip } from '../../components/DrinkToggleChip';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Collapsible } from '../../components/Collapsible';
import { ROUNDING_OPTIONS, SERVICE_OPTIONS, TAX_OPTIONS, settingsSummary } from '../../constants/options';

export default function AlcoholScreen() {
  const { state, dispatch } = useSplit();
  const t = useTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const {
    totalAmount,
    taxRate = 10,
    serviceFee = 0,
    roundingMode = 'kanji',
    alcoholRatio = 1.5,
    drinkerIds = [],
  } = state.session;
  const participants = state.session.participants ?? [];

  const canCalculate = (totalAmount ?? 0) > 0;

  const setAllDrinkers = (drinking: boolean) => {
    participants.forEach((p) => {
      const isDrinker = drinkerIds.includes(p.id);
      if (drinking !== isDrinker) {
        dispatch({ type: 'TOGGLE_DRINKER', payload: p.id });
      }
    });
  };

  const calculate = () => {
    dispatch({ type: 'CALCULATE' });
    router.push('/split/result');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>合計金額（税抜き）</Text>
          <View style={styles.amountWrap}>
            <Text style={styles.yen}>¥</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0"
              placeholderTextColor={t.colors.textMuted}
              keyboardType="number-pad"
              value={totalAmount ? String(totalAmount) : ''}
              onChangeText={(text) => {
                const n = parseInt(text.replace(/[^0-9]/g, ''), 10);
                dispatch({ type: 'SET_TOTAL', payload: Number.isNaN(n) ? 0 : n });
              }}
            />
          </View>

          <View>
            <Text style={styles.label}>飲んだ人の負担倍率</Text>
            <View style={styles.ratioRow}>
              <Text style={styles.ratioValue}>{alcoholRatio.toFixed(1)}×</Text>
              <Text style={styles.ratioHint}>飲んだ人はそうでない人の{alcoholRatio.toFixed(1)}倍払う</Text>
            </View>
            <Slider
              minimumValue={1.0}
              maximumValue={3.0}
              step={0.1}
              value={alcoholRatio}
              minimumTrackTintColor={t.colors.info}
              maximumTrackTintColor={t.colors.border}
              thumbTintColor={t.colors.info}
              onValueChange={(v) => dispatch({ type: 'SET_ALCOHOL_RATIO', payload: Math.round(v * 10) / 10 })}
            />
          </View>

          <View>
            <Text style={styles.label}>誰が飲みましたか？</Text>
            <View style={styles.bulkRow}>
              <Pressable onPress={() => setAllDrinkers(true)} style={[styles.bulkButton, styles.bulkDrink]}>
                <Text style={styles.bulkDrinkText}>🍺 全員飲む</Text>
              </Pressable>
              <Pressable onPress={() => setAllDrinkers(false)} style={[styles.bulkButton, styles.bulkNon]}>
                <Text style={styles.bulkNonText}>全員飲まない</Text>
              </Pressable>
            </View>
            <View style={styles.chips}>
              {participants.map((p) => (
                <DrinkToggleChip
                  key={p.id}
                  name={p.name}
                  isDrinker={drinkerIds.includes(p.id)}
                  onToggle={() => dispatch({ type: 'TOGGLE_DRINKER', payload: p.id })}
                />
              ))}
            </View>
          </View>

          <Collapsible
            title="詳細設定（税・サービス料・端数）"
            summary={settingsSummary(taxRate, serviceFee, roundingMode)}
          >
            <Text style={styles.subLabel}>税率</Text>
            <SegmentedControl options={TAX_OPTIONS} value={taxRate} onChange={(v) => dispatch({ type: 'SET_TAX_RATE', payload: v })} />
            <Text style={[styles.subLabel, styles.subGap]}>サービス料</Text>
            <SegmentedControl options={SERVICE_OPTIONS} value={serviceFee} onChange={(v) => dispatch({ type: 'SET_SERVICE_FEE', payload: v })} />
            <Text style={[styles.subLabel, styles.subGap]}>端数処理</Text>
            <SegmentedControl options={ROUNDING_OPTIONS} value={roundingMode} onChange={(v) => dispatch({ type: 'SET_ROUNDING', payload: v })} />
          </Collapsible>
        </ScrollView>

        <View style={styles.footer}>
          <PrimaryButton label="計算する" disabled={!canCalculate} onPress={calculate} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.colors.background },
    flex: { flex: 1 },
    content: { padding: t.spacing.lg, gap: t.spacing.md },
    label: { fontSize: t.fs(15), fontWeight: '700', color: t.colors.text, marginBottom: t.spacing.sm, fontFamily: t.ff },
    subLabel: { fontSize: t.fs(14), fontWeight: '600', color: t.colors.textMuted, fontFamily: t.ff },
    subGap: { marginTop: t.spacing.sm },
    amountWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: t.colors.card,
      borderRadius: t.radius.md,
      borderWidth: 1,
      borderColor: t.colors.border,
      paddingHorizontal: t.spacing.md,
    },
    yen: { fontSize: t.fs(24), fontWeight: '700', color: t.colors.textMuted, fontFamily: t.ff },
    amountInput: {
      flex: 1,
      fontSize: t.fs(28),
      fontWeight: '700',
      color: t.colors.text,
      paddingVertical: t.spacing.md,
      marginLeft: t.spacing.sm,
      fontFamily: t.ff,
    },
    ratioRow: { flexDirection: 'row', alignItems: 'baseline', gap: t.spacing.sm },
    ratioValue: { fontSize: t.fs(22), fontWeight: '800', color: t.colors.info, fontFamily: t.ff },
    ratioHint: { fontSize: t.fs(13), color: t.colors.textMuted, flex: 1, fontFamily: t.ff },
    bulkRow: { flexDirection: 'row', gap: t.spacing.sm, marginBottom: t.spacing.md },
    bulkButton: { flex: 1, borderRadius: t.radius.md, paddingVertical: t.spacing.md, alignItems: 'center', borderWidth: 1.5 },
    bulkDrink: { backgroundColor: t.colors.infoBg, borderColor: t.colors.info },
    bulkNon: { backgroundColor: t.colors.secondaryBg, borderColor: t.colors.secondary },
    bulkDrinkText: { fontSize: t.fs(15), fontWeight: '700', color: t.colors.info, fontFamily: t.ff },
    bulkNonText: { fontSize: t.fs(15), fontWeight: '700', color: t.colors.secondary, fontFamily: t.ff },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm },
    footer: { padding: t.spacing.lg },
  });
}
