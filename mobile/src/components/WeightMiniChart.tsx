import React, { useMemo } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import type { WeightEntry } from '../types';
import { colors, spacing } from '../theme';
import { typography } from '../theme/typography';
import { toMiniChartData } from '../utils';

type Props = {
  weights: WeightEntry[];
  height?: number;
  maxPoints?: number;
};

/**
 * Mini gráfico da evolução do peso (últimos N registros).
 */
export function WeightMiniChart({ weights, height = 160, maxPoints = 14 }: Props) {
  const width = Dimensions.get('window').width - spacing.lg * 2;

  const data = useMemo(() => toMiniChartData(weights, maxPoints), [weights, maxPoints]);

  if (data.values.length < 2) {
    return (
      <View style={styles.empty}>
        <Text style={[typography.bodySmall, { color: colors.textSecondary }]}>
          Adicione pelo menos 2 registros para ver o gráfico.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <LineChart
        width={width}
        height={height}
        withInnerLines={false}
        withOuterLines={false}
        withDots={true}
        yAxisSuffix="kg"
        data={{
          labels: data.labels,
          datasets: [{ data: data.values }],
        }}
        chartConfig={{
          backgroundGradientFrom: colors.surface,
          backgroundGradientTo: colors.surface,
          decimalPlaces: 1,
          color: () => colors.primary,
          labelColor: () => colors.textSecondary,
          propsForDots: { r: '4', strokeWidth: '2', stroke: colors.primary },
        }}
        bezier
        style={styles.chart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: 20, overflow: 'hidden', backgroundColor: colors.surface },
  chart: { paddingRight: 16 },
  empty: {
    height: 140,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});

