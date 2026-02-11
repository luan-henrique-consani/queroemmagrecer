import React, { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { Card, Divider, Screen, StatCard, textStyles } from '../components';
import { getWeights } from '../storage/weightsStorage';
import type { WeightEntry } from '../types';
import { formatDateBR, getLatestMovingAverage7, getWeekAverages } from '../utils';

function Item({ item }: { item: WeightEntry }) {
  return (
    <View style={styles.item}>
      <Text style={[textStyles.body, styles.itemDate]}>{formatDateBR(item.date)}</Text>
      <Text style={[textStyles.body, styles.itemWeight]}>{item.weight.toFixed(1)} kg</Text>
    </View>
  );
}

export function HistoryScreen() {
  const [weights, setWeights] = useState<Awaited<ReturnType<typeof getWeights>>>([]);

  const load = useCallback(async () => {
    const w = await getWeights();
    setWeights(w);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
      return () => {};
    }, [load])
  );

  const avg7 = useMemo(() => getLatestMovingAverage7(weights), [weights]);
  const week = useMemo(() => getWeekAverages(weights), [weights]);

  return (
    <Screen scroll>
      <Text style={textStyles.title}>Histórico</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCol}>
          <StatCard label="Registros" value={String(weights.length)} />
        </View>
        <View style={styles.statCol}>
          <StatCard label="Média (7 reg.)" value={avg7 != null ? `${avg7.toFixed(1)} kg` : '—'} />
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCol}>
          <StatCard
            label="Média semana atual"
            value={week.currentWeekAvg != null ? `${week.currentWeekAvg.toFixed(1)} kg` : '—'}
          />
        </View>
        <View style={styles.statCol}>
          <StatCard
            label="Taxa de perda (kg/sem)"
            value={week.weeklyLossKg != null ? `${week.weeklyLossKg.toFixed(2)}` : '—'}
          />
        </View>
      </View>

      <Divider />

      <Card>
        <Text style={textStyles.subtitle}>Pesos registrados</Text>
        <View style={{ height: 10 }} />

        {weights.length === 0 ? (
          <Text style={textStyles.muted}>Nenhum registro ainda.</Text>
        ) : (
          <View style={styles.list}>
            {[...weights].reverse().map((item, i, arr) => (
              <React.Fragment key={item.date}>
                <Item item={item} />
                {i < arr.length - 1 ? <View style={styles.sep} /> : null}
              </React.Fragment>
            ))}
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: 'row', gap: 12 },
  statCol: { flex: 1 },
  list: { gap: 4 },
  item: { flexDirection: 'row', justifyContent: 'space-between' },
  itemDate: { color: '#222222' },
  itemWeight: { fontWeight: '700', color: '#111111' },
  sep: { height: 6 },
});

