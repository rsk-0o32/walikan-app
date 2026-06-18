import { RoundingMode } from '../types';
import { SegmentOption } from '../components/SegmentedControl';

export const TAX_OPTIONS: SegmentOption<number>[] = [
  { label: 'なし', value: 0 },
  { label: '8%', value: 8 },
  { label: '10%', value: 10 },
];

export const SERVICE_OPTIONS: SegmentOption<number>[] = [
  { label: 'なし', value: 0 },
  { label: '10%', value: 10 },
  { label: '15%', value: 15 },
];

export const ROUNDING_OPTIONS: SegmentOption<RoundingMode>[] = [
  { label: '切り捨て', value: 'down' },
  { label: '切り上げ', value: 'up' },
  { label: '幹事が調整', value: 'kanji' },
];

export const ROUNDING_LABEL: Record<RoundingMode, string> = {
  down: '切り捨て',
  up: '切り上げ',
  kanji: '幹事が調整',
};

/** 閉じた「詳細設定」に出す現在値の要約テキスト */
export function settingsSummary(taxRate: number, serviceFee: number, roundingMode: RoundingMode): string {
  const tax = taxRate ? `税${taxRate}%` : '税なし';
  const service = serviceFee ? `サ${serviceFee}%` : null;
  return [tax, service, ROUNDING_LABEL[roundingMode]].filter(Boolean).join('・');
}
