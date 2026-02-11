import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from './Card';
import { textStyles } from './TextStyles';

type Props = {
  label: string;
  value: string;
};

export function StatCard({ label, value }: Props) {
  return (
    <Card>
      <View style={styles.wrap}>
        <Text style={textStyles.statValue}>{value}</Text>
        <Text style={textStyles.statLabel}>{label}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
});

