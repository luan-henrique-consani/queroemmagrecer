import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type Props = {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (t: string) => void;
  helperText?: string;
};

/**
 * Input numérico (usamos string no estado para controlar vírgula/ponto).
 */
export function NumberField({ label, value, placeholder, onChangeText, helperText }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={typography.h3}>{label}</Text>
      <TextInput
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        style={styles.input}
        placeholderTextColor={colors.textSecondary}
      />
      {helperText ? <Text style={typography.caption}>{helperText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  input: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
  },
});

