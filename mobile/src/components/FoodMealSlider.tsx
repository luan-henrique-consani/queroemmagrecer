import React, { useCallback, useRef } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  ListRenderItem,
  StyleSheet,
  View,
} from 'react-native';
import { FoodMealCard, FOOD_CARD_WIDTH } from './FoodMealCard';
import type { FoodMealItem } from './FoodMealCard';
import { spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = spacing.lg;
/** Espaço extra para a sombra dos cards atrás não ser cortada */
const SHADOW_PADDING = 18;
const SNAP_INTERVAL = FOOD_CARD_WIDTH + CARD_MARGIN + SHADOW_PADDING * 2;
/** Padding para centralizar o card ativo (estilo carrossel) */
const PADDING_HORIZONTAL = (SCREEN_WIDTH - SNAP_INTERVAL) / 2;

type Props = {
  meals: FoodMealItem[];
  onAdd?: (item: FoodMealItem) => void;
};

/**
 * Carrossel: card do meio bem maior, laterais menores e visíveis;
 * ao arrastar, o da frente vai para trás e o próximo vem para o centro.
 */
export function FoodMealSlider({ meals, onAdd }: Props) {
  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList<FoodMealItem>>(null);

  const onScroll = useCallback(
    Animated.event(
      [{ nativeEvent: { contentOffset: { x: scrollX } } }],
      { useNativeDriver: true }
    ),
    [scrollX]
  );

  const renderItem: ListRenderItem<FoodMealItem> = useCallback(
    ({ item, index }) => {
      /* Card do meio grande (1.2x), laterais menores (0.78) – referência carrossel */
      const scale = scrollX.interpolate({
        inputRange: [
          (index - 1) * SNAP_INTERVAL,
          index * SNAP_INTERVAL,
          (index + 1) * SNAP_INTERVAL,
        ],
        outputRange: [0.78, 1.2, 0.78],
        extrapolate: 'clamp',
      });

      const opacity = scrollX.interpolate({
        inputRange: [
          (index - 1) * SNAP_INTERVAL,
          index * SNAP_INTERVAL,
          (index + 1) * SNAP_INTERVAL,
        ],
        outputRange: [0.65, 1, 0.65],
        extrapolate: 'clamp',
      });

      return (
        <Animated.View
          style={[
            styles.cardWrap,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
          collapsable={false}
        >
          <View style={styles.shadowPadding}>
            <FoodMealCard
              item={item}
              onAdd={() => onAdd?.(item)}
            />
          </View>
        </Animated.View>
      );
    },
    [scrollX, onAdd]
  );

  /** Snap exato em cada refeição (evita parar no meio de duas) */
  const snapToOffsets = React.useMemo(
    () => meals.map((_, i) => i * SNAP_INTERVAL),
    [meals]
  );

  const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

  return (
    <AnimatedFlatList
      ref={listRef}
      data={meals}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToOffsets={snapToOffsets}
      decelerationRate="fast"
      contentContainerStyle={styles.list}
      onScroll={onScroll}
      scrollEventThrottle={16}
      onScrollToIndexFailed={() => {}}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: spacing.xl,
    paddingHorizontal: PADDING_HORIZONTAL,
  },
  cardWrap: {
    width: SNAP_INTERVAL,
    marginRight: 0,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  shadowPadding: {
    padding: SHADOW_PADDING,
  },
});
