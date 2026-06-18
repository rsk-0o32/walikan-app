import { Platform } from 'react-native';

/** パレットが持つ色キー（全パレット共通で同じキーを定義する） */
export interface Palette {
  primary: string;
  primaryDark: string;
  gradientStart: string;
  gradientEnd: string;
  accent: string;
  accentDark: string;
  accentBg: string;
  info: string;
  infoBg: string;
  secondary: string;
  secondaryBg: string;
  blue: string;
  blueBg: string;
  success: string;
  danger: string;
  warning: string;
  text: string;
  textMuted: string;
  border: string;
  card: string;
  background: string;
  white: string;
}

export interface ThemeOption {
  id: string;
  label: string;
  emoji: string;
  isDark: boolean;
  palette: Palette;
}

export const PALETTES: ThemeOption[] = [
  {
    id: 'sunset',
    label: 'サンセット',
    emoji: '🌅',
    isDark: false,
    palette: {
      primary: '#FF6B35', primaryDark: '#E8551F', gradientStart: '#FF8A3D', gradientEnd: '#FF4D8D',
      accent: '#0FC2AE', accentDark: '#0AA192', accentBg: '#E3FAF6',
      info: '#6C5CE7', infoBg: '#EDEAFF', secondary: '#94A0B8', secondaryBg: '#EEF1F7',
      blue: '#2D8CFF', blueBg: '#E6F1FF', success: '#22B07D', danger: '#FF5A6A', warning: '#FFB020',
      text: '#211F2B', textMuted: '#7A8094', border: '#EFE7E1', card: '#FFFFFF', background: '#FFF7F2', white: '#FFFFFF',
    },
  },
  {
    id: 'ocean',
    label: 'オーシャン',
    emoji: '🌊',
    isDark: false,
    palette: {
      primary: '#2E86DE', primaryDark: '#1B6FC4', gradientStart: '#36C5F0', gradientEnd: '#2E6CF6',
      accent: '#00C2A8', accentDark: '#00A892', accentBg: '#DFF7F2',
      info: '#5B6CFF', infoBg: '#E8EBFF', secondary: '#8A98B8', secondaryBg: '#EAEFF7',
      blue: '#2D8CFF', blueBg: '#E6F1FF', success: '#1FB57A', danger: '#FF5A6A', warning: '#FFB020',
      text: '#1A2433', textMuted: '#6E7A90', border: '#E2EAF2', card: '#FFFFFF', background: '#F3F8FE', white: '#FFFFFF',
    },
  },
  {
    id: 'forest',
    label: 'フォレスト',
    emoji: '🌿',
    isDark: false,
    palette: {
      primary: '#2EA86A', primaryDark: '#1F8E57', gradientStart: '#4FD18A', gradientEnd: '#16A34A',
      accent: '#14B8A6', accentDark: '#0E9488', accentBg: '#DEF7F1',
      info: '#7C6CF0', infoBg: '#ECEAFC', secondary: '#93A29B', secondaryBg: '#ECF2EE',
      blue: '#2D8CFF', blueBg: '#E6F1FF', success: '#22B07D', danger: '#E5564E', warning: '#E0A100',
      text: '#1C2A22', textMuted: '#6B7B71', border: '#E1EEE6', card: '#FFFFFF', background: '#F3FBF5', white: '#FFFFFF',
    },
  },
  {
    id: 'berry',
    label: 'ベリー',
    emoji: '🍇',
    isDark: false,
    palette: {
      primary: '#C2407E', primaryDark: '#A8316A', gradientStart: '#FF5FA2', gradientEnd: '#A24BD0',
      accent: '#00B8A9', accentDark: '#009E90', accentBg: '#DFF6F3',
      info: '#7C5CFF', infoBg: '#EDE8FF', secondary: '#A091A8', secondaryBg: '#F3EDF5',
      blue: '#6A6CFF', blueBg: '#ECEDFF', success: '#22B07D', danger: '#E5564E', warning: '#E0A100',
      text: '#2A2030', textMuted: '#84788C', border: '#F0E6EE', card: '#FFFFFF', background: '#FDF5FA', white: '#FFFFFF',
    },
  },
  {
    id: 'night',
    label: 'ナイト',
    emoji: '🌙',
    isDark: true,
    palette: {
      primary: '#FF7A45', primaryDark: '#FF6B35', gradientStart: '#FF8A3D', gradientEnd: '#FF4D8D',
      accent: '#2DD4BF', accentDark: '#14B8A6', accentBg: '#143433',
      info: '#8B7CFF', infoBg: '#2A2550', secondary: '#8A93A8', secondaryBg: '#232838',
      blue: '#4D9BFF', blueBg: '#16243A', success: '#34D399', danger: '#FB7185', warning: '#FBBF24',
      text: '#F2F2F7', textMuted: '#9AA0AE', border: '#2C3142', card: '#1B1F2A', background: '#12141C', white: '#FFFFFF',
    },
  },
];

export interface FontOption {
  id: string;
  label: string;
  /** undefined はシステム標準フォント */
  fontFamily?: string;
}

export const FONT_OPTIONS: FontOption[] = [
  { id: 'system', label: '標準', fontFamily: undefined },
  {
    id: 'rounded',
    label: '丸ゴシック',
    fontFamily: Platform.select({ ios: 'Hiragino Maru Gothic ProN', android: 'sans-serif', default: undefined }),
  },
  {
    id: 'mincho',
    label: '明朝',
    fontFamily: Platform.select({ ios: 'Hiragino Mincho ProN', android: 'serif', default: undefined }),
  },
];

export interface ScaleOption {
  id: string;
  label: string;
  value: number;
}

export const SCALE_OPTIONS: ScaleOption[] = [
  { id: 'sm', label: '小', value: 0.9 },
  { id: 'md', label: '標準', value: 1.0 },
  { id: 'lg', label: '大', value: 1.15 },
  { id: 'xl', label: '特大', value: 1.3 },
];

export const DEFAULTS = { paletteId: 'sunset', fontId: 'system', scaleId: 'md' } as const;
