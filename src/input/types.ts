import type { StyleProp, ViewStyle, TextStyle } from 'react-native';

/**
 * Input component props.
 * Styles will be derived from theme only—no hardcoded values.
 */
export interface InputProps {
  /** Current value. */
  value?: string;
  /** Placeholder text. */
  placeholder?: string;
  /** Change handler. */
  onChangeText?: (text: string) => void;
  /** Disabled state. */
  disabled?: boolean;
  /** Optional style overrides (should prefer theme where possible). */
  style?: StyleProp<ViewStyle>;
  /** Optional text input style overrides. */
  inputStyle?: StyleProp<TextStyle>;
  /** Accessibility label. */
  accessibilityLabel?: string;
  /** Secure text entry (e.g. password). */
  secureTextEntry?: boolean;
}
