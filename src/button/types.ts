import type { StyleProp, ViewStyle, TextStyle } from 'react-native';

/**
 * Button component props.
 * Styles will be derived from theme only—no hardcoded values.
 */
export interface ButtonProps {
  /** Button label. */
  title?: string;
  /** Disabled state. */
  disabled?: boolean;
  /** Variant for theming (e.g. primary, secondary). */
  variant?: 'primary' | 'secondary';
  /** Optional style overrides (should prefer theme where possible). */
  style?: StyleProp<ViewStyle>;
  /** Optional label style overrides. */
  labelStyle?: StyleProp<TextStyle>;
  /** Press handler. Uses Pressable under the hood. */
  onPress?: () => void;
  /** Accessibility label. */
  accessibilityLabel?: string;
}
