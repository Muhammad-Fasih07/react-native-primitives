import React from 'react';
import { Pressable, Text } from 'react-native';
import type { ButtonProps } from './types';

/**
 * Button component.
 * Uses Pressable for touch handling. All styles will come from theme—no hardcoded values.
 * Implementation placeholder; logic to be added.
 */
export function Button({
  title,
  disabled = false,
  variant = 'primary',
  onPress,
  style,
  labelStyle,
  accessibilityLabel,
}: ButtonProps) {
  // TODO: Resolve styles from theme (colors, spacing, radius)
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      style={style}
    >
      {title ? <Text style={labelStyle}>{title}</Text> : null}
    </Pressable>
  );
}
