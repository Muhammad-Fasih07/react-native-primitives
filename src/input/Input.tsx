import React from 'react';
import { TextInput, View } from 'react-native';
import type { InputProps } from './types';

/**
 * Input component.
 * All styles will come from theme—no hardcoded values.
 * Implementation placeholder; logic to be added.
 */
export function Input({
  value,
  placeholder,
  onChangeText,
  disabled = false,
  style,
  inputStyle,
  accessibilityLabel,
  secureTextEntry = false,
}: InputProps) {
  // TODO: Resolve styles from theme (colors, spacing, radius)
  return (
    <View style={style}>
      <TextInput
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        editable={!disabled}
        style={inputStyle}
        accessibilityLabel={accessibilityLabel}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}
