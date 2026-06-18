import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Item, Participant } from '../types';
import { formatYen } from '../utils/format';
import { useTheme } from '../context/SettingsContext';

interface ItemRowProps {
  item: Item;
  participants: Participant[];
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

export function ItemRow({ item, participants, onEdit, onDelete }: ItemRowProps) {
  const t = useTheme();
  const assignees = participants.filter((p) => item.participantIds.includes(p.id));

  // 長押しで削除確認（設計書「スワイプまたは長押しで削除」のうち長押しを採用）
  const handleLongPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert('品目を削除', `「${item.name}」を削除しますか？`, [
      { text: 'キャンセル', style: 'cancel' },
      { text: '削除', style: 'destructive', onPress: () => onDelete(item.id) },
    ]);
  };

  return (
    <Pressable
      onPress={() => onEdit(item)}
      onLongPress={handleLongPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: t.colors.card,
        borderRadius: t.radius.md,
        padding: t.spacing.md,
        borderWidth: 1,
        borderColor: t.colors.border,
        gap: t.spacing.sm,
      }}
    >
      <View style={{ flex: 1, gap: t.spacing.xs }}>
        <Text style={{ fontSize: t.fs(16), fontWeight: '600', color: t.colors.text, fontFamily: t.ff }} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.xs }}>
          {assignees.length === 0 ? (
            <Text style={{ fontSize: t.fs(12), color: t.colors.danger, fontFamily: t.ff }}>担当者なし</Text>
          ) : (
            assignees.map((p) => (
              <View
                key={p.id}
                style={{
                  backgroundColor: t.colors.secondaryBg,
                  borderRadius: t.radius.sm,
                  paddingVertical: 2,
                  paddingHorizontal: t.spacing.sm,
                }}
              >
                <Text style={{ fontSize: t.fs(12), color: t.colors.textMuted, fontFamily: t.ff }}>{p.name}</Text>
              </View>
            ))
          )}
        </View>
      </View>
      <Text style={{ fontSize: t.fs(16), fontWeight: '700', color: t.colors.text, fontFamily: t.ff }}>
        {formatYen(item.amount)}
      </Text>
    </Pressable>
  );
}
