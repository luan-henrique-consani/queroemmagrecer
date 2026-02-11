import React, { useCallback, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { NumberField, PrimaryButton, Screen, StatCard, textStyles } from '../components';
import { getPlanSettings, savePlanSettings } from '../storage/planStorage';
import { getWeights, upsertTodayWeight } from '../storage/weightsStorage';
import { formatDateBR, getLatestMovingAverage7, getTodayISO } from '../utils';

export function WeightEntryScreen() {
  const [weightInput, setWeightInput] = useState('');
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

  const today = getTodayISO();
  const avg7 = useMemo(() => getLatestMovingAverage7(weights), [weights]);

  const onSave = useCallback(async () => {
    const normalized = weightInput.replace(',', '.').trim();
    const n = Number(normalized);

    if (!Number.isFinite(n) || n <= 0) {
      Alert.alert('Peso inválido', 'Digite um número válido (ex.: 83.2).');
      return;
    }

    const before = await getWeights();
    const next = await upsertTodayWeight(n);
    setWeights(next);
    setWeightInput('');

    // Se for o primeiro registro, definimos startDate do plano como hoje.
    if (before.length === 0) {
      const plan = await getPlanSettings();
      await savePlanSettings({ ...plan, startDate: today, durationDays: 60 });
    }

    Alert.alert('Salvo', `Peso registrado para ${formatDateBR(today)}.`);
  }, [today, weightInput]);

  return (
    <Screen scroll>
      <Text style={textStyles.title}>Registro de Peso</Text>

      <View style={styles.row}>
        <StatCard label="Data" value={formatDateBR(today)} />
      </View>

      <NumberField
        label="Peso (kg)"
        value={weightInput}
        placeholder="Ex.: 83.2"
        onChangeText={setWeightInput}
        helperText="A data é salva automaticamente (hoje). Se já existir registro do dia, ele será substituído."
      />

      <PrimaryButton title="Salvar" onPress={onSave} disabled={weightInput.trim().length === 0} />

      <View style={styles.row}>
        <StatCard
          label="Média móvel (7 registros)"
          value={avg7 != null ? `${avg7.toFixed(1)} kg` : '—'}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { maxWidth: 260 },
});

