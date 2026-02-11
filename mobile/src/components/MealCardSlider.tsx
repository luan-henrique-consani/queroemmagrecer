import React, { useCallback } from 'react';
import {
  Dimensions,
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from 'react-native';
import { CustomCard } from './CustomCard';
import { colors, spacing, typography } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = spacing.md;
const CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 2 - CARD_MARGIN * 2;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN;

export type MealItem = {
  id: string;
  title: string;
  description: string;
  emoji: string;
};

type Props = {
  meals: MealItem[];
};

/**
 * Slider horizontal de cards de refeições (estilo "Most Popular" / recipe cards).
 * Cada card: emoji, título, descrição; bordas bem arredondadas, sombra suave.
 */
export function MealCardSlider({ meals }: Props) {
  const renderItem: ListRenderItem<MealItem> = useCallback(({ item }) => (
    <View style={styles.cardWrapper}>
      <CustomCard padding="xl" style={styles.card}>
        <View style={styles.emojiRow}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={3}>
          {item.description}
        </Text>
      </CustomCard>
    </View>
  ), []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: SNAP_INTERVAL,
      offset: SNAP_INTERVAL * index,
      index,
    }),
    []
  );

  const onViewableItemsChanged = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    // Opcional: atualizar indicador de página ou estado
    if (viewableItems.length > 0 && viewableItems[0].index != null) {
      // Pode setar índice ativo aqui se quiser dots
    }
  }, []);

  const viewabilityConfig = { viewAreaCoveragePercentThreshold: 50 };

  return (
    <FlatList
      data={meals}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={SNAP_INTERVAL}
      snapToAlignment="start"
      decelerationRate="fast"
      contentContainerStyle={styles.listContent}
      getItemLayout={getItemLayout}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginRight: CARD_MARGIN,
  },
  card: {
    minHeight: 180,
  },
  emojiRow: {
    marginBottom: spacing.md,
  },
  emoji: {
    fontSize: 40,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
