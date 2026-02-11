import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography } from '../theme';

type GradientPreset = 'purplePink' | 'tealGreen' | 'orange' | 'purpleTeal' | 'bluePurple';

const GRADIENTS: Record<GradientPreset, readonly [string, string]> = {
  purplePink: colors.gradientPurplePink,
  tealGreen: colors.gradientTealGreen,
  orange: colors.gradientOrange,
  purpleTeal: colors.gradientPurpleTeal,
  bluePurple: colors.gradientBluePurple,
};

type Props = {
  title: string;
  description: string;
  gradient?: GradientPreset;
  style?: ViewStyle;
  /** Emoji ou ícone à esquerda (ex: "💪") */
  emoji?: string;
};

/**
 * Card com fundo em gradiente e texto branco, no estilo das referências (Technique Guides, Skills Training, etc.).
 */
export function GradientCard({ title, description, gradient = 'purplePink', style, emoji }: Props) {
  const gradientColors = GRADIENTS[gradient] as [string, string];

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, style]}
    >
      <View style={styles.content}>
        <View style={styles.textBlock}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        </View>
        {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    padding: spacing.xl,
    minHeight: 120,
    justifyContent: 'flex-end',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  textBlock: { flex: 1, paddingRight: spacing.lg },
  title: {
    ...typography.h2,
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.95)',
    lineHeight: 20,
  },
  emoji: {
    fontSize: 48,
  },
});
