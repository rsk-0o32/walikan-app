import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/SettingsContext';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  loading,
  variant = 'primary',
  style,
}: PrimaryButtonProps) {
  const t = useTheme();
  const handlePress = () => {
    if (disabled || loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const isSecondary = variant === 'secondary';

  const button: ViewStyle = {
    borderRadius: t.radius.lg,
    paddingVertical: t.spacing.md,
    paddingHorizontal: t.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
  };

  const content = loading ? (
    <ActivityIndicator color={isSecondary ? t.colors.text : t.colors.white} />
  ) : (
    <Text
      style={{
        fontFamily: t.ff,
        fontSize: t.fs(17),
        fontWeight: '700',
        color: isSecondary ? t.colors.text : t.colors.white,
      }}
    >
      {label}
    </Text>
  );

  if (isSecondary) {
    return (
      <Pressable
        onPress={handlePress}
        disabled={disabled || loading}
        style={[button, { backgroundColor: t.colors.secondaryBg }, disabled && styles.disabled, style]}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <Pressable onPress={handlePress} disabled={disabled || loading} style={[disabled && styles.disabled, style]}>
      <LinearGradient colors={t.gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={button}>
        {content}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  disabled: { opacity: 0.4 },
});
