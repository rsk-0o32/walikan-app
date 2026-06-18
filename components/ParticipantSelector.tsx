import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Participant } from '../types';
import { useTheme, Theme } from '../context/SettingsContext';

interface ParticipantSelectorProps {
  participants: Participant[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export function ParticipantSelector({ participants, selectedIds, onChange }: ParticipantSelectorProps) {
  const t = useTheme();
  const allSelected = participants.length > 0 && selectedIds.length === participants.length;

  const toggle = (id: string) => {
    onChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);
  };

  const toggleAll = () => {
    onChange(allSelected ? [] : participants.map((p) => p.id));
  };

  return (
    <View style={{ gap: t.spacing.xs }}>
      <Row t={t} label="全員" checked={allSelected} onPress={toggleAll} emphasized />
      {participants.map((p) => (
        <Row t={t} key={p.id} label={p.name} checked={selectedIds.includes(p.id)} onPress={() => toggle(p.id)} />
      ))}
    </View>
  );
}

function Row({
  t,
  label,
  checked,
  onPress,
  emphasized,
}: {
  t: Theme;
  label: string;
  checked: boolean;
  onPress: () => void;
  emphasized?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: t.spacing.sm, gap: t.spacing.sm }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: t.radius.sm,
          borderWidth: 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: checked ? t.colors.primary : t.colors.card,
          borderColor: checked ? t.colors.primary : t.colors.border,
        }}
      >
        {checked && <Text style={{ color: t.colors.white, fontSize: 14, fontWeight: '700' }}>✓</Text>}
      </View>
      <Text style={{ fontSize: t.fs(16), color: t.colors.text, fontWeight: emphasized ? '700' : '400', fontFamily: t.ff }}>
        {label}
      </Text>
    </Pressable>
  );
}
