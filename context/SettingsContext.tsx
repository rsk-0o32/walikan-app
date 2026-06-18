import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULTS,
  FONT_OPTIONS,
  PALETTES,
  Palette,
  SCALE_OPTIONS,
} from '../constants/themes';
import { spacing, radius } from '../constants/theme';

const STORAGE_KEY = 'warikan.settings.v1';

interface SettingsState {
  paletteId: string;
  fontId: string;
  scaleId: string;
}

export interface Theme {
  colors: Palette;
  gradients: { primary: [string, string] };
  ff?: string; // fontFamily（undefined はシステム標準）
  fs: (size: number) => number; // 文字サイズを倍率で換算
  isDark: boolean;
  spacing: typeof spacing;
  radius: typeof radius;
}

interface SettingsContextValue extends SettingsState {
  theme: Theme;
  setPalette: (id: string) => void;
  setFont: (id: string) => void;
  setScale: (id: string) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

function buildTheme(s: SettingsState): Theme {
  const themeOpt = PALETTES.find((p) => p.id === s.paletteId) ?? PALETTES[0];
  const fontOpt = FONT_OPTIONS.find((f) => f.id === s.fontId) ?? FONT_OPTIONS[0];
  const scaleOpt = SCALE_OPTIONS.find((sc) => sc.id === s.scaleId) ?? SCALE_OPTIONS[1];
  const c = themeOpt.palette;
  return {
    colors: c,
    gradients: { primary: [c.gradientStart, c.gradientEnd] },
    ff: fontOpt.fontFamily,
    fs: (size: number) => Math.round(size * scaleOpt.value),
    isDark: themeOpt.isDark,
    spacing,
    radius,
  };
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SettingsState>({ ...DEFAULTS });

  // 起動時に保存済み設定を読み込む
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setState((prev) => ({ ...prev, ...JSON.parse(raw) }));
      })
      .catch(() => {});
  }, []);

  const update = (patch: Partial<SettingsState>) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...state,
      theme: buildTheme(state),
      setPalette: (id) => update(id ? { paletteId: id } : {}),
      setFont: (id) => update({ fontId: id }),
      setScale: (id) => update({ scaleId: id }),
    }),
    [state],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}

export function useTheme(): Theme {
  return useSettings().theme;
}
