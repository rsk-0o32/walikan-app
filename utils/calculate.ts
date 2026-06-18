import { SplitSession, SplitResult } from '../types';

/** 均等割りの計算 */
export function calculateEqual(session: SplitSession): SplitResult[] {
  const { participants, totalAmount = 0, taxRate = 0, serviceFee = 0, roundingMode } = session;
  const n = participants.length;

  const afterTax = Math.round(totalAmount * (1 + taxRate / 100));
  const finalTotal = Math.round(afterTax * (1 + serviceFee / 100));
  const rawPerPerson = finalTotal / n;

  if (roundingMode === 'up') {
    const amount = Math.ceil(rawPerPerson);
    return participants.map((p) => ({ participantId: p.id, name: p.name, amount }));
  }
  if (roundingMode === 'down') {
    const amount = Math.floor(rawPerPerson);
    return participants.map((p) => ({ participantId: p.id, name: p.name, amount }));
  }
  // 'kanji'
  const base = Math.floor(rawPerPerson);
  const remainder = finalTotal - base * n;
  return participants.map((p, i) => ({
    participantId: p.id,
    name: p.name,
    amount: i === 0 ? base + remainder : base,
  }));
}

/** アルコール有無割の計算 ★NEW
 *
 *  計算式:
 *    divisor       = 飲んだ人数 × ratio + 飲まなかった人数
 *    飲まない負担   = finalTotal / divisor
 *    飲んだ負担     = ratio × (finalTotal / divisor)
 *
 *  ratio=1.0 のとき全員均等になる（均等割りと同じ結果）
 */
export function calculateAlcohol(session: SplitSession): SplitResult[] {
  const {
    participants,
    totalAmount = 0,
    taxRate = 0,
    serviceFee = 0,
    roundingMode,
    alcoholRatio = 1.5,
    drinkerIds = [],
  } = session;

  const afterTax = Math.round(totalAmount * (1 + taxRate / 100));
  const finalTotal = Math.round(afterTax * (1 + serviceFee / 100));

  const drinkerSet = new Set(drinkerIds);
  const nd = drinkerIds.length;
  const nnd = participants.length - nd;
  const r = alcoholRatio;

  const divisor = nd * r + nnd;
  if (divisor === 0) {
    return participants.map((p) => ({ participantId: p.id, name: p.name, amount: 0 }));
  }

  const base = finalTotal / divisor;
  const drinkerRaw = r * base;
  const nonDrinkRaw = base;

  if (roundingMode === 'up') {
    return participants.map((p) => ({
      participantId: p.id,
      name: p.name,
      amount: drinkerSet.has(p.id) ? Math.ceil(drinkerRaw) : Math.ceil(nonDrinkRaw),
    }));
  }
  if (roundingMode === 'down') {
    return participants.map((p) => ({
      participantId: p.id,
      name: p.name,
      amount: drinkerSet.has(p.id) ? Math.floor(drinkerRaw) : Math.floor(nonDrinkRaw),
    }));
  }
  // 'kanji': 全員切り捨て、差額を先頭の参加者（幹事）が負担
  const dAmt = Math.floor(drinkerRaw);
  const ndAmt = Math.floor(nonDrinkRaw);
  const collected = nd * dAmt + nnd * ndAmt;
  const remainder = finalTotal - collected;

  return participants.map((p, i) => {
    const baseAmt = drinkerSet.has(p.id) ? dAmt : ndAmt;
    return { participantId: p.id, name: p.name, amount: i === 0 ? baseAmt + remainder : baseAmt };
  });
}

/** 品目割り振りの計算 */
export function calculateItems(session: SplitSession): SplitResult[] {
  const { participants, items = [], roundingMode } = session;

  const rawTotals: Record<string, number> = {};
  participants.forEach((p) => {
    rawTotals[p.id] = 0;
  });

  items.forEach((item) => {
    const n = item.participantIds.length;
    if (n === 0) return;
    const share = item.amount / n;
    item.participantIds.forEach((pid) => {
      if (pid in rawTotals) rawTotals[pid] += share;
    });
  });

  const grandTotal = items.reduce((sum, item) => sum + item.amount, 0);

  if (roundingMode === 'up') {
    return participants.map((p) => ({
      participantId: p.id,
      name: p.name,
      amount: Math.ceil(rawTotals[p.id]),
    }));
  }
  if (roundingMode === 'down') {
    return participants.map((p) => ({
      participantId: p.id,
      name: p.name,
      amount: Math.floor(rawTotals[p.id]),
    }));
  }
  // 'kanji'
  const othersTotal = participants.slice(1).reduce((sum, p) => sum + Math.floor(rawTotals[p.id]), 0);
  return participants.map((p, i) => ({
    participantId: p.id,
    name: p.name,
    amount: i === 0 ? grandTotal - othersTotal : Math.floor(rawTotals[p.id]),
  }));
}
