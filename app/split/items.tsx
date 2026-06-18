import React, { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useSplit } from '../../context/SplitContext';
import { useTheme, Theme } from '../../context/SettingsContext';
import { Item } from '../../types';
import { ItemRow } from '../../components/ItemRow';
import { ParticipantSelector } from '../../components/ParticipantSelector';
import { SegmentedControl } from '../../components/SegmentedControl';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Collapsible } from '../../components/Collapsible';
import { ROUNDING_OPTIONS, ROUNDING_LABEL } from '../../constants/options';
import { uuid } from '../../utils/uuid';

export default function ItemsScreen() {
  const { state, dispatch } = useSplit();
  const t = useTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const participants = state.session.participants ?? [];
  const items = state.session.items ?? [];
  const { roundingMode = 'kanji' } = state.session;

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<Item | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftAmount, setDraftAmount] = useState('');
  const [draftIds, setDraftIds] = useState<string[]>([]);

  const openAdd = () => {
    setEditing(null);
    setDraftName('');
    setDraftAmount('');
    setDraftIds(participants.map((p) => p.id)); // 初期は全員
    setModalVisible(true);
  };

  const openEdit = (item: Item) => {
    setEditing(item);
    setDraftName(item.name);
    setDraftAmount(String(item.amount));
    setDraftIds(item.participantIds);
    setModalVisible(true);
  };

  const amountNum = parseInt(draftAmount.replace(/[^0-9]/g, ''), 10);
  const canSave = draftName.trim().length > 0 && amountNum > 0 && draftIds.length > 0;

  const save = () => {
    if (!canSave) return;
    const payload: Item = {
      id: editing?.id ?? uuid(),
      name: draftName.trim(),
      amount: amountNum,
      participantIds: draftIds,
    };
    dispatch({ type: editing ? 'UPDATE_ITEM' : 'ADD_ITEM', payload });
    setModalVisible(false);
  };

  const calculate = () => {
    dispatch({ type: 'CALCULATE' });
    router.push('/split/result');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: t.spacing.sm }} />}
        ListEmptyComponent={<Text style={styles.empty}>「品目を追加」から、誰が何を頼んだか登録しましょう。</Text>}
        renderItem={({ item }) => (
          <ItemRow
            item={item}
            participants={participants}
            onEdit={openEdit}
            onDelete={(id) => dispatch({ type: 'REMOVE_ITEM', payload: id })}
          />
        )}
        ListFooterComponent={
          <View style={styles.footerSection}>
            <Pressable style={styles.addButton} onPress={openAdd}>
              <Text style={styles.addButtonText}>＋ 品目を追加</Text>
            </Pressable>
            <View style={styles.gap}>
              <Collapsible title="詳細設定（端数処理）" summary={ROUNDING_LABEL[roundingMode]}>
                <Text style={styles.subLabel}>端数処理</Text>
                <SegmentedControl
                  options={ROUNDING_OPTIONS}
                  value={roundingMode}
                  onChange={(v) => dispatch({ type: 'SET_ROUNDING', payload: v })}
                />
              </Collapsible>
            </View>
          </View>
        }
      />

      <View style={styles.footer}>
        <PrimaryButton label="計算する" disabled={items.length === 0} onPress={calculate} />
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>{editing ? '品目を編集' : '品目を追加'}</Text>

              <TextInput
                style={styles.input}
                placeholder="品目名（例: 生ビール）"
                placeholderTextColor={t.colors.textMuted}
                value={draftName}
                onChangeText={setDraftName}
              />
              <TextInput
                style={styles.input}
                placeholder="金額（税込）"
                placeholderTextColor={t.colors.textMuted}
                keyboardType="number-pad"
                value={draftAmount}
                onChangeText={setDraftAmount}
              />

              <Text style={styles.modalLabel}>注文した人</Text>
              <ParticipantSelector participants={participants} selectedIds={draftIds} onChange={setDraftIds} />

              <View style={styles.modalActions}>
                <PrimaryButton label="キャンセル" variant="secondary" onPress={() => setModalVisible(false)} style={styles.flex} />
                <PrimaryButton label="保存" disabled={!canSave} onPress={save} style={styles.flex} />
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.colors.background },
    flex: { flex: 1 },
    list: { padding: t.spacing.lg },
    empty: { color: t.colors.textMuted, fontSize: t.fs(14), textAlign: 'center', marginVertical: t.spacing.xl, fontFamily: t.ff },
    footerSection: { marginTop: t.spacing.md },
    subLabel: { fontSize: t.fs(14), fontWeight: '600', color: t.colors.textMuted, fontFamily: t.ff },
    gap: { marginTop: t.spacing.lg },
    addButton: {
      borderWidth: 1.5,
      borderColor: t.colors.primary,
      borderStyle: 'dashed',
      borderRadius: t.radius.md,
      paddingVertical: t.spacing.md,
      alignItems: 'center',
    },
    addButtonText: { color: t.colors.primary, fontWeight: '700', fontSize: t.fs(16), fontFamily: t.ff },
    footer: { padding: t.spacing.lg },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    modalCard: {
      backgroundColor: t.colors.card,
      borderTopLeftRadius: t.radius.lg,
      borderTopRightRadius: t.radius.lg,
      padding: t.spacing.lg,
      gap: t.spacing.sm,
    },
    modalTitle: { fontSize: t.fs(18), fontWeight: '800', color: t.colors.text, marginBottom: t.spacing.xs, fontFamily: t.ff },
    modalLabel: { fontSize: t.fs(15), fontWeight: '700', color: t.colors.text, marginTop: t.spacing.sm, fontFamily: t.ff },
    input: {
      backgroundColor: t.colors.background,
      borderRadius: t.radius.md,
      borderWidth: 1,
      borderColor: t.colors.border,
      paddingVertical: t.spacing.md,
      paddingHorizontal: t.spacing.md,
      fontSize: t.fs(16),
      color: t.colors.text,
      fontFamily: t.ff,
    },
    modalActions: { flexDirection: 'row', gap: t.spacing.sm, marginTop: t.spacing.md },
  });
}
