import { Platform } from 'react-native';
import { colors } from './colors';

export const typography = {
  /** Título principal (ex.: nome da tela) */
  h1: {
    fontSize: 26,
    fontWeight: '700' as const,
    color: colors.text,
    letterSpacing: -0.5,
  },
  /** Subtítulo / card title */
  h2: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.text,
  },
  /** Seção */
  h3: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: colors.text,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: colors.text,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
    color: colors.textSecondary,
  },
  /** Número grande (ex.: peso atual) */
  display: {
    fontSize: 36,
    fontWeight: '700' as const,
    color: colors.text,
    ...(Platform.OS === 'ios' ? { letterSpacing: -1 } : {}),
  },
} as const;
