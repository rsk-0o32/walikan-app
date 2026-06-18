import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useSettings } from '../context/SettingsContext';
import { FONT_OPTIONS, PALETTES, SCALE_OPTIONS } from '../constants/themes';
import { formatYen } from '../utils/format';

export default function SettingsScreen() {
  const { paletteId, fontId, scaleId, theme: t, setPalette, setFont, setScale } = useSettings();

  const tap = (fn: () => void) => () => {
    Haptics.selectionAsync();
    fn();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.colors.background }} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* プレビュー */}
        <LinearGradient
          colors={t.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.preview}
        >
          <Text style={{ color: t.colors.white, fontSize: t.fs(15), fontWeight: '700', fontFamily: t.ff }}>
            🍻 プレビュー
          </Text>
          <View style={styles.previewRow}>
            <Text style={{ color: t.colors.white, fontSize: t.fs(17), fontFamily: t.ff }}>田中さん</Text>
            <Text style={{ color: t.colors.white, fontSize: t.fs(17), fontWeight: '800', fontFamily: t.ff }}>
              {formatYen(3600)}
            </Text>
          </View>
        </LinearGradient>

        {/* 配色 */}
        <Text style={[styles.sectionTitle, { color: t.colors.text, fontSize: t.fs(16), fontFamily: t.ff }]}>配色</Text>
        <View style={styles.paletteGrid}>
          {PALETTES.map((p) => {
            const selected = p.id === paletteId;
            return (
              <Pressable
                key={p.id}
                onPress={tap(() => setPalette(p.id))}
                style={[
                  styles.paletteCard,
                  {
                    backgroundColor: t.colors.card,
                    borderColor: selected ? p.palette.primary : t.colors.border,
                    borderWidth: selected ? 2.5 : 1,
                  },
                ]}
              >
                <View style={styles.swatches}>
                  <View style={[styles.swatch, { backgroundColor: p.palette.gradientStart }]} />
                  <View style={[styles.swatch, { backgroundColor: p.palette.gradientEnd }]} />
                  <View style={[styles.swatch, { backgroundColor: p.palette.info }]} />
                </View>
                <Text style={{ color: t.colors.text, fontSize: t.fs(14), fontWeight: '600', fontFamily: t.ff }}>
                  {p.emoji} {p.label}
                </Text>
                {selected && (
                  <Text style={{ color: p.palette.primary, fontSize: t.fs(12), fontWeight: '700', fontFamily: t.ff }}>
                    選択中 ✓
                  </Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* フォント */}
        <Text style={[styles.sectionTitle, { color: t.colors.text, fontSize: t.fs(16), fontFamily: t.ff }]}>フォント</Text>
        <View style={styles.rowGroup}>
          {FONT_OPTIONS.map((f) => {
            const selected = f.id === fontId;
            return (
              <Pressable
                key={f.id}
                onPress={tap(() => setFont(f.id))}
                style={[
                  styles.optionRow,
                  { backgroundColor: t.colors.card, borderColor: selected ? t.colors.primary : t.colors.border, borderWidth: selected ? 2 : 1 },
                ]}
              >
                <Text style={{ color: t.colors.text, fontSize: t.fs(17), fontFamily: f.fontFamily }}>
                  {f.label}　あア亜 Aa
                </Text>
                {selected && <Text style={{ color: t.colors.primary, fontSize: t.fs(16), fontWeight: '700' }}>✓</Text>}
              </Pressable>
            );
          })}
        </View>

        {/* 文字サイズ */}
        <Text style={[styles.sectionTitle, { color: t.colors.text, fontSize: t.fs(16), fontFamily: t.ff }]}>文字サイズ</Text>
        <View style={[styles.segment, { backgroundColor: t.colors.secondaryBg }]}>
          {SCALE_OPTIONS.map((s) => {
            const selected = s.id === scaleId;
            return (
              <Pressable
                key={s.id}
                onPress={tap(() => setScale(s.id))}
                style={[styles.segmentItem, selected && { backgroundColor: t.colors.card }]}
              >
                <Text
                  style={{
                    color: selected ? t.colors.text : t.colors.textMuted,
                    fontWeight: selected ? '700' : '500',
                    fontSize: t.fs(14),
                    fontFamily: t.ff,
                  }}
                >
                  {s.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={{ color: t.colors.textMuted, fontSize: t.fs(13), fontFamily: t.ff, marginTop: 8 }}>
          設定はこの端末に保存され、次回起動時も保持されます。
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 12 },
  preview: { borderRadius: 16, padding: 16, gap: 4, marginBottom: 8 },
  previewRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  sectionTitle: { fontWeight: '800', marginTop: 8 },
  paletteGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  paletteCard: { width: '47%', borderRadius: 12, padding: 12, gap: 6 },
  swatches: { flexDirection: 'row', gap: 4, marginBottom: 4 },
  swatch: { width: 28, height: 28, borderRadius: 8 },
  rowGroup: { gap: 8 },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  segment: { flexDirection: 'row', borderRadius: 12, padding: 4, gap: 4 },
  segmentItem: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
});
