import React, { useMemo } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useSplit } from '../../context/SplitContext';
import { useTheme, Theme } from '../../context/SettingsContext';
import { SegmentedControl } from '../../components/SegmentedControl';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Collapsible } from '../../components/Collapsible';
import { ROUNDING_OPTIONS, SERVICE_OPTIONS, TAX_OPTIONS, settingsSummary } from '../../constants/options';

export default function EqualScreen() {
  const { state, dispatch } = useSplit();
  const t = useTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const { totalAmount, taxRate = 10, serviceFee = 0, roundingMode = 'kanji' } = state.session;

  const canCalculate = (totalAmount ?? 0) > 0;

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
    label: { fontSize: t.fs(15), fontWeight: '700', color: t.colors.text, fontFamily: t.ff },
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
    footer: { padding: t.spacing.lg },
  });
}
