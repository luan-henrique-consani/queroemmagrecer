import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CustomCard, GradientCard, Screen, SegmentedControl } from '../components';
import { getTodayWorkout } from '../constants/trainingByDay';
import { colors, spacing, typography } from '../theme';

type SegmentKey = 'todos' | 'forca' | 'cardio';

const SEGMENTS = [
  { key: 'todos' as SegmentKey, label: 'Todos' },
  { key: 'forca' as SegmentKey, label: 'Força' },
  { key: 'cardio' as SegmentKey, label: 'Cardio' },
];

/** Cards de categorias no estilo das referências (Technique Guides, Skills Training, Strength). */
const CATEGORY_CARDS = [
  {
    id: 'tecnica',
    gradient: 'purplePink' as const,
    title: 'Alongamento & Técnica',
    description: 'Aqueça e melhore a execução dos exercícios',
    emoji: '🧘',
    segment: 'todos' as SegmentKey,
  },
  {
    id: 'cardio',
    gradient: 'tealGreen' as const,
    title: 'Cardio',
    description: 'Caminhada, esteira, bicicleta – queime calorias',
    emoji: '🏃',
    segment: 'cardio' as SegmentKey,
  },
  {
    id: 'forca',
    gradient: 'orange' as const,
    title: 'Treino de Força',
    description: 'Treine a qualquer hora e fique em forma!',
    emoji: '💪',
    segment: 'forca' as SegmentKey,
  },
];

export function TreinoScreen() {
  const [segment, setSegment] = useState<SegmentKey>('todos');
  const workout = getTodayWorkout();

  const visibleCards = useMemo(() => {
    if (segment === 'todos') return CATEGORY_CARDS;
    return CATEGORY_CARDS.filter((c) => c.segment === segment);
  }, [segment]);

  return (
    <Screen scroll>
      {/* Header no estilo referência: saudação + subtítulo */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá!</Text>
        <Text style={styles.subtitle}>Bora treinar e conquistar resultados!</Text>
      </View>

      {/* Segmented control: Todos | Força | Cardio */}
      <View style={styles.segmentWrap}>
        <SegmentedControl
          segments={SEGMENTS}
          selectedKey={segment}
          onSelect={setSegment}
        />
      </View>

      {/* Cards em gradiente (estilo Technique Guides / Skills / Strength) */}
      <View style={styles.cardsWrap}>
        {visibleCards.map((card) => (
          <GradientCard
            key={card.id}
            title={card.title}
            description={card.description}
            gradient={card.gradient}
            emoji={card.emoji}
            style={styles.gradientCard}
          />
        ))}
      </View>

      {/* Card branco: treino do dia (estilo Handstand Pushups card) */}
      <View style={styles.todaySection}>
        <Text style={styles.sectionTitle}>Treino de hoje</Text>
        <CustomCard padding="xl">
          <View style={styles.titleRow}>
            <Text style={styles.cardEmoji}>
              {workout.type === 'strength' ? '🟥' : workout.type === 'cardio' ? '🚶' : '😴'}
            </Text>
            <Text style={typography.h2}>{workout.title}</Text>
          </View>

          {workout.type === 'strength' && (
            <View style={styles.exerciseList}>
              {workout.exercises.map((line, i) => (
                <View key={`${i}-${line}`} style={styles.exerciseRow}>
                  <View style={styles.bullet} />
                  <Text style={typography.body}>{line}</Text>
                </View>
              ))}
            </View>
          )}

          {workout.type === 'cardio' && (
            <>
              <Text style={[typography.bodySmall, { marginTop: spacing.sm }]}>Detalhes:</Text>
              {workout.details.map((line, i) => (
                <View key={i} style={styles.exerciseRow}>
                  <View style={styles.bullet} />
                  <Text style={typography.body}>{line}</Text>
                </View>
              ))}
            </>
          )}

          {workout.type === 'descanso' && (
            <Text style={[typography.body, { marginTop: spacing.md, lineHeight: 22 }]}>
              Aproveite para recuperar. Opcional: caminhada leve ou alongamento.
            </Text>
          )}
        </CustomCard>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xl,
  },
  greeting: {
    ...typography.h1,
    fontSize: 28,
  },
  subtitle: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
  segmentWrap: {
    marginBottom: spacing.xl,
  },
  cardsWrap: {
    gap: spacing.lg,
    marginBottom: spacing.xxl,
  },
  gradientCard: {
    marginBottom: 0,
  },
  todaySection: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  cardEmoji: {
    fontSize: 32,
  },
  exerciseList: {
    gap: spacing.md,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accentBlue,
  },
});
