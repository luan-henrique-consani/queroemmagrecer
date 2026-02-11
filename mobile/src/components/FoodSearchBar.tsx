import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type Props = {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
};

/**
 * Barra de busca: fundo arredondado, sem ícone de lupa (design recipe app).
 */
export function FoodSearchBar({
  value = '',
  onChangeText,
  placeholder = 'Find your favorite recipe...',
}: Props) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.foodPlaceholder}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    minHeight: 48,
    justifyContent: 'center',
  },
  input: {
    ...typography.body,
    color: colors.text,
    paddingVertical: spacing.xs,
  },
});
