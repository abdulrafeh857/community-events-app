import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import { AppText } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type AppTextFieldProps = AccessibilityProps &
  TextInputProps & {
    label: string;
    errorMessage?: string;
    testID?: string;
  };

export function AppTextField({
  label,
  errorMessage,
  accessibilityLabel,
  testID,
  style,
  ...inputProps
}: AppTextFieldProps) {
  const hasError = errorMessage !== undefined && errorMessage.length > 0;

  return (
    <View style={styles.container}>
      <AppText color="textSecondary" variant="label">
        {label}
      </AppText>

      <TextInput
        accessibilityLabel={accessibilityLabel ?? label}
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, hasError && styles.inputError, style]}
        testID={testID}
        {...inputProps}
      />

      {hasError ? (
        <AppText color="error" testID={testID ? `${testID}-error` : undefined} variant="caption">
          {errorMessage}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.extraSmall,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.medium,
    borderWidth: 1,
    color: colors.textPrimary,
    minHeight: spacing.massive,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    ...typography.body,
  },
  inputError: {
    borderColor: colors.error,
  },
});
