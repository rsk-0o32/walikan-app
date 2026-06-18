/** アプリ全体で使う配色・余白・角丸の定義 */
export const colors = {
  // メイン: サンセット（オレンジ→ピンク）
  primary: '#FF6B35',
  primaryDark: '#E8551F',
  gradientStart: '#FF8A3D',
  gradientEnd: '#FF4D8D',

  // アクセント: ミントグリーン（均等割りなど爽やか系）
  accent: '#0FC2AE',
  accentDark: '#0AA192',
  accentBg: '#E3FAF6',

  // 「飲む」表現に使うグレープ系
  info: '#6C5CE7',
  infoBg: '#EDEAFF',

  // 「飲まない」など控えめ表現
  secondary: '#94A0B8',
  secondaryBg: '#EEF1F7',

  // 品目モードのアクセント（ブルー）
  blue: '#2D8CFF',
  blueBg: '#E6F1FF',

  success: '#22B07D',
  danger: '#FF5A6A',
  warning: '#FFB020',

  text: '#211F2B',
  textMuted: '#7A8094',
  border: '#EFE7E1',
  card: '#FFFFFF',
  background: '#FFF7F2', // 温かみのあるオフホワイト
  white: '#FFFFFF',
} as const;

/** よく使うグラデーションのカラーペア（expo-linear-gradient の colors に渡す） */
export const gradients = {
  sunset: [colors.gradientStart, colors.gradientEnd] as const,
  mint: ['#19D3BE', colors.accentDark] as const,
  grape: ['#8B7CFF', colors.info] as const,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;
