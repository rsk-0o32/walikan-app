import React, { createContext, useContext, useReducer } from 'react';
import { SplitSession, SplitResult, Participant, Item, SplitMode, RoundingMode } from '../types';
import { calculateEqual, calculateAlcohol, calculateItems } from '../utils/calculate';

interface SplitState {
  session: Partial<SplitSession>;
  results: SplitResult[];
}

type SplitAction =
  | { type: 'SET_EVENT_NAME'; payload: string }
  | { type: 'ADD_PARTICIPANT'; payload: Participant }
  | { type: 'REMOVE_PARTICIPANT'; payload: string }
  | { type: 'SET_MODE'; payload: SplitMode }
  | { type: 'SET_TOTAL'; payload: number }
  | { type: 'SET_TAX_RATE'; payload: number }
  | { type: 'SET_SERVICE_FEE'; payload: number }
  | { type: 'SET_ROUNDING'; payload: RoundingMode }
  | { type: 'SET_ALCOHOL_RATIO'; payload: number } // ★NEW
  | { type: 'TOGGLE_DRINKER'; payload: string } // ★NEW 参加者 id を渡して飲む/飲まないを切り替え
  | { type: 'ADD_ITEM'; payload: Item }
  | { type: 'UPDATE_ITEM'; payload: Item }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CALCULATE' }
  | { type: 'RESET' };

const initialState: SplitState = {
  session: {
    taxRate: 10,
    serviceFee: 0,
    roundingMode: 'kanji',
    alcoholRatio: 1.5, // ★NEW デフォルト倍率
    drinkerIds: [], // ★NEW 初期値は全員飲まない（画面で切り替える）
  },
  results: [],
};

function reducer(state: SplitState, action: SplitAction): SplitState {
  const s = state.session;
  switch (action.type) {
    case 'SET_EVENT_NAME':
      return { ...state, session: { ...s, eventName: action.payload } };
    case 'ADD_PARTICIPANT':
      return { ...state, session: { ...s, participants: [...(s.participants ?? []), action.payload] } };
    case 'REMOVE_PARTICIPANT':
      return {
        ...state,
        session: {
          ...s,
          participants: (s.participants ?? []).filter((p) => p.id !== action.payload),
          drinkerIds: (s.drinkerIds ?? []).filter((id) => id !== action.payload), // ★NEW 同期削除
        },
      };
    case 'SET_MODE':
      return { ...state, session: { ...s, mode: action.payload } };
    case 'SET_TOTAL':
      return { ...state, session: { ...s, totalAmount: action.payload } };
    case 'SET_TAX_RATE':
      return { ...state, session: { ...s, taxRate: action.payload } };
    case 'SET_SERVICE_FEE':
      return { ...state, session: { ...s, serviceFee: action.payload } };
    case 'SET_ROUNDING':
      return { ...state, session: { ...s, roundingMode: action.payload } };
    case 'SET_ALCOHOL_RATIO': // ★NEW
      return { ...state, session: { ...s, alcoholRatio: action.payload } };
    case 'TOGGLE_DRINKER': {
      // ★NEW
      const ids = s.drinkerIds ?? [];
      const next = ids.includes(action.payload)
        ? ids.filter((id) => id !== action.payload)
        : [...ids, action.payload];
      return { ...state, session: { ...s, drinkerIds: next } };
    }
    case 'ADD_ITEM':
      return { ...state, session: { ...s, items: [...(s.items ?? []), action.payload] } };
    case 'UPDATE_ITEM':
      return {
        ...state,
        session: { ...s, items: (s.items ?? []).map((i) => (i.id === action.payload.id ? action.payload : i)) },
      };
    case 'REMOVE_ITEM':
      return { ...state, session: { ...s, items: (s.items ?? []).filter((i) => i.id !== action.payload) } };
    case 'CALCULATE': {
      const session = state.session as SplitSession;
      const results =
        session.mode === 'equal'
          ? calculateEqual(session)
          : session.mode === 'alcohol'
            ? calculateAlcohol(session) // ★NEW
            : calculateItems(session);
      return { ...state, results };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const SplitContext = createContext<{
  state: SplitState;
  dispatch: React.Dispatch<SplitAction>;
} | null>(null);

export function SplitProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <SplitContext.Provider value={{ state, dispatch }}>{children}</SplitContext.Provider>;
}

export function useSplit() {
  const ctx = useContext(SplitContext);
  if (!ctx) throw new Error('useSplit must be used within SplitProvider');
  return ctx;
}
