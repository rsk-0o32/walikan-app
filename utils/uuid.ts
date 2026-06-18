/**
 * 簡易 UUID 生成。バックエンドなし・ローカル完結のMVPでは衝突可能性が
 * 無視できるため、外部依存を増やさず軽量な実装で十分。
 */
export function uuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
