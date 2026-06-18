import React, { useMemo, useState } from 'react';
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
import { router, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSplit } from '../../context/SplitContext';
import { useTheme, Theme } from '../../context/SettingsContext';
import { ParticipantChip } from '../../components/ParticipantChip';
import { uuid } from '../../utils/uuid';

export default function SetupScreen() {
  const { state, dispatch } = useSplit();
  const t = useTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const participants = state.session.participants ?? [];
  const [name, setName] = useState('');

  const addParticipant = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_PARTICIPANT', payload: { id: uuid(), name: trimmed } });
    setName('');
  };

  const canProceed = participants.length >= 2;

  const goNext = () => {
    if (!canProceed) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/split/mode');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 「次へ」はヘッダー右に置く（キーボードに隠れず、しまわずに進める） */}
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={goNext} disabled={!canProceed} hitSlop={8}>
              <Text style={[styles.headerNext, !canProceed && styles.headerNextDisabled]}>次へ</Text>
            </Pressable>
          ),
        }}
      />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>イベント名</Text>
          <TextInput
            style={styles.input}
            placeholder="例: 田中さん歓迎会"
            placeholderTextColor={t.colors.textMuted}
            value={state.session.eventName ?? ''}
            onChangeText={(text) => dispatch({ type: 'SET_EVENT_NAME', payload: text })}
          />

          <Text style={[styles.label, styles.sectionGap]}>参加者</Text>
          <View style={styles.addRow}>
            <TextInput
              style={[styles.input, styles.flex]}
              placeholder="名前を入力"
              placeholderTextColor={t.colors.textMuted}
              value={name}
              onChangeText={setName}
              onSubmitEditing={addParticipant}
              returnKeyType="done"
              blurOnSubmit={false}
            />
            <Pressable
              style={[styles.addButton, !name.trim() && styles.addButtonDisabled]}
              onPress={addParticipant}
              disabled={!name.trim()}
            >
              <Text style={styles.addButtonText}>追加</Text>
            </Pressable>
          </View>

          {participants.length === 0 ? (
            <Text style={styles.hint}>2名以上を追加すると、右上の「次へ」が押せます。</Text>
          ) : (
            <>
              <Text style={styles.count}>{participants.length}名</Text>
              <View style={styles.chips}>
                {participants.map((p) => (
                  <ParticipantChip
                    key={p.id}
                    name={p.name}
                    onRemove={() => dispatch({ type: 'REMOVE_PARTICIPANT', payload: p.id })}
                  />
                ))}
              </View>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.colors.background },
    flex: { flex: 1 },
    content: { padding: t.spacing.lg, gap: t.spacing.sm },
    label: { fontSize: t.fs(15), fontWeight: '700', color: t.colors.text, fontFamily: t.ff },
    sectionGap: { marginTop: t.spacing.lg },
    headerNext: { fontSize: t.fs(17), fontWeight: '700', color: t.colors.primary, fontFamily: t.ff },
    headerNextDisabled: { color: t.colors.textMuted, opacity: 0.5 },
    input: {
      backgroundColor: t.colors.card,
      borderRadius: t.radius.md,
      borderWidth: 1,
      borderColor: t.colors.border,
      paddingVertical: t.spacing.md,
      paddingHorizontal: t.spacing.md,
      fontSize: t.fs(16),
      color: t.colors.text,
      fontFamily: t.ff,
    },
    addRow: { flexDirection: 'row', gap: t.spacing.sm, alignItems: 'center' },
    addButton: {
      backgroundColor: t.colors.primary,
      borderRadius: t.radius.md,
      paddingVertical: t.spacing.md,
      paddingHorizontal: t.spacing.lg,
      justifyContent: 'center',
    },
    addButtonDisabled: { opacity: 0.4 },
    addButtonText: { color: t.colors.white, fontWeight: '700', fontSize: t.fs(15), fontFamily: t.ff },
    count: { fontSize: t.fs(13), color: t.colors.textMuted, marginTop: t.spacing.sm, fontFamily: t.ff },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm, marginTop: t.spacing.xs },
    hint: { color: t.colors.textMuted, fontSize: t.fs(14), marginTop: t.spacing.sm, fontFamily: t.ff },
  });
}
