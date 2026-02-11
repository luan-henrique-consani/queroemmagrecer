import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, spacing } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Padding interno; padrão: lg */
  padding?: keyof typeof spacing;
  /** Fundo levemente verde (ex.: destaque Regra da Mão) */
  highlight?: boolean;
};

/**
 * Card reutilizável: bordas arredondadas (20px), sombra suave, fundo branco.
 * Usado em todas as telas para consistência visual.
 */
export function CustomCard({ children, style, padding = 'lg', highlight = false }: Props) {
  return (
    <View
      style={[
        styles.card,
        { padding: spacing[padding] },
        highlight && styles.cardHighlight,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardHighlight: {
    backgroundColor: colors.primaryLight,
  },
});
