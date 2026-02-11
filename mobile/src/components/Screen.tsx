import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, spacing } from '../theme';

type Props = {
  children: React.ReactNode;
  scroll?: boolean;
  /** Cor de fundo da tela (ex.: colors.foodBg na Alimentação) */
  backgroundColor?: string;
};

export function Screen({ children, scroll = false, backgroundColor }: Props) {
  const safeStyle: ViewStyle[] = [styles.safe];
  if (backgroundColor) safeStyle.push({ backgroundColor });

  if (scroll) {
    return (
      <SafeAreaView style={safeStyle}>
        <ScrollView
          contentContainerStyle={[styles.scrollContent, backgroundColor && { flexGrow: 1 }]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={safeStyle}>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: spacing.screenTop + spacing.lg,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingTop: spacing.screenTop + spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
