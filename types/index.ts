export type SplitMode = 'equal' | 'alcohol' | 'items';
// 将来: 'custom-weight' を追加予定（参加者ごとに任意の倍率を設定）

/**
 * up:    全員切り上げ（端数を各自が負担）
 * down:  全員切り捨て（端数は幹事が持ち出し）
 * kanji: 全員切り捨て、差額を幹事（先頭の参加者）が負担
 */
export type RoundingMode = 'up' | 'down' | 'kanji';

export interface Participant {
  id: string; // UUID
  name: string;
}

export interface Item {
  id: string; // UUID
  name: string;
  amount: number; // 金額（円、整数）※税込みで入力する
  participantIds: string[]; // この品目を注文した参加者の id
}

export interface SplitSession {
  id: string;
  eventName: string;
  participants: Participant[];
  mode: SplitMode;

  // 共通設定
  taxRate: number; // 0 | 8 | 10（%）※均等・アルコールモードで適用
  serviceFee: number; // 0 | 10 | 15（%）※均等・アルコールモードで適用
  roundingMode: RoundingMode;

  // 均等割りモード専用
  totalAmount?: number; // 税抜き合計金額

  // アルコール有無割モード専用 ★NEW
  alcoholRatio?: number; // 飲んだ人の負担倍率（デフォルト 1.5）
  drinkerIds?: string[]; // 飲んだ参加者の id リスト
  // ※ totalAmount も共用する（税抜き合計金額を入力）

  // 品目割り振りモード専用
  items?: Item[]; // 品目リスト（金額は税込みで入力）
}

export interface SplitResult {
  participantId: string;
  name: string;
  amount: number; // 端数処理後の支払い金額（円）
}
