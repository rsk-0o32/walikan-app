import { SplitResult } from '../types';

/** LINE等に貼り付けられるテキストを生成する */
export function generateCopyText(eventName: string, results: SplitResult[]): string {
  const maxLen = Math.max(...results.map((r) => r.name.length));
  const separator = '──────────────';

  const lines = results.map((r) => {
    const padding = '　'.repeat(maxLen - r.name.length);
    const amount = r.amount.toLocaleString('ja-JP');
    return `${r.name}${padding}　${amount}円`;
  });

  const total = results.reduce((sum, r) => sum + r.amount, 0);

  return [
    `🍻 ${eventName}の割り勘`,
    separator,
    ...lines,
    separator,
    `合計　${total.toLocaleString('ja-JP')}円`,
  ].join('\n');
}

/** 金額を日本円フォーマットで表示 */
export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString('ja-JP')}`;
}
