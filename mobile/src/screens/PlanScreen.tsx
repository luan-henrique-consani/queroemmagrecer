import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';

import { Screen, Card, PrimaryButton, textStyles } from '../components';
import { FOOD, RULES, TRAINING } from '../constants/planContent';
import { PlanContentProvider, usePlanContent } from '../contexts/PlanContentContext';

type PlanTopTabsParamList = {
  Alimentacao: undefined;
  Treino: undefined;
  Regras: undefined;
};

const TopTabs = createMaterialTopTabNavigator<PlanTopTabsParamList>();

/** Converte texto em lista de linhas (para exibição em lista). */
function textToLines(text: string): string[] {
  return text
    .trim()
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function BulletList({ items }: { items: string[] }) {
  return (
    <View style={styles.bulletList}>
      {items.map((t, index) => (
        <Text key={`${index}-${t.slice(0, 30)}`} style={textStyles.body}>
          • {t}
        </Text>
      ))}
    </View>
  );
}

/** Conteúdo da aba Alimentação: padrão ou importado. */
function FoodTabContent() {
  const { customContent } = usePlanContent();
  if (customContent != null) {
    const lines = textToLines(customContent.alimentacao ?? '');
    return (
      <Screen scroll>
        <Text style={textStyles.title}>Alimentação</Text>
        <Card>
          {lines.length > 0 ? (
            <BulletList items={lines} />
          ) : (
            <Text style={textStyles.muted}>Nenhum conteúdo nesta seção.</Text>
          )}
        </Card>
      </Screen>
    );
  }
  return (
    <Screen scroll>
      <Text style={textStyles.title}>Alimentação</Text>
      <Card>
        <Text style={textStyles.subtitle}>{FOOD.calories}</Text>
      </Card>
      <Card>
        <Text style={textStyles.subtitle}>{FOOD.handRuleTitle}</Text>
        <View style={styles.spacer} />
        <BulletList items={FOOD.handRule} />
      </Card>
      <Card>
        <Text style={textStyles.subtitle}>{FOOD.mealsTitle}</Text>
        <View style={styles.spacer} />
        <BulletList items={FOOD.meals} />
      </Card>
    </Screen>
  );
}

/** Conteúdo da aba Treino: padrão ou importado. */
function TrainingTabContent() {
  const { customContent } = usePlanContent();
  if (customContent != null) {
    const lines = textToLines(customContent.treino ?? '');
    return (
      <Screen scroll>
        <Text style={textStyles.title}>Treino</Text>
        <Card>
          {lines.length > 0 ? (
            <BulletList items={lines} />
          ) : (
            <Text style={textStyles.muted}>Nenhum conteúdo nesta seção.</Text>
          )}
        </Card>
      </Screen>
    );
  }
  return (
    <Screen scroll>
      <Text style={textStyles.title}>Treino</Text>
      <Card>
        <Text style={textStyles.subtitle}>{TRAINING.splitTitle}</Text>
        <View style={styles.spacer} />
        <BulletList items={TRAINING.split} />
      </Card>
      <Card>
        <Text style={textStyles.subtitle}>{TRAINING.notesTitle}</Text>
        <View style={styles.spacer} />
        <BulletList items={TRAINING.notes} />
      </Card>
    </Screen>
  );
}

/** Conteúdo da aba Regras: padrão ou importado. */
function RulesTabContent() {
  const { customContent } = usePlanContent();
  if (customContent != null) {
    const lines = textToLines(customContent.regras ?? '');
    return (
      <Screen scroll>
        <Text style={textStyles.title}>Regras</Text>
        <Card>
          {lines.length > 0 ? (
            <BulletList items={lines} />
          ) : (
            <Text style={textStyles.muted}>Nenhum conteúdo nesta seção.</Text>
          )}
        </Card>
      </Screen>
    );
  }
  return (
    <Screen scroll>
      <Text style={textStyles.title}>Regras</Text>
      <Card>
        <Text style={textStyles.subtitle}>{RULES.title}</Text>
        <View style={styles.spacer} />
        <BulletList items={RULES.list} />
      </Card>
    </Screen>
  );
}

function PlanHeader() {
  const { customContent, loading, error, importDocx, resetToDefault } = usePlanContent();

  const handleImport = () => {
    void importDocx();
  };

  const handleReset = () => {
    Alert.alert(
      'Usar plano padrão',
      'Isso remove o plano importado e volta ao conteúdo padrão do app. Continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sim', onPress: () => resetToDefault() },
      ]
    );
  };

  return (
    <View style={styles.header}>
      {loading ? (
        <ActivityIndicator size="small" color="#111111" style={styles.loader} />
      ) : (
        <View style={styles.headerButtons}>
          <PrimaryButton title="Importar .docx" onPress={handleImport} />
          {customContent && (
            <PrimaryButton
              title="Usar plano padrão"
              onPress={handleReset}
            />
          )}
        </View>
      )}
      {error ? (
        <Text style={[textStyles.muted, styles.error]}>{error}</Text>
      ) : null}
      {customContent ? (
        <Text style={textStyles.muted}>Plano atual: importado do seu documento.</Text>
      ) : (
        <Text style={[textStyles.muted, styles.hint]}>
          No .docx use linhas só com: Alimentação, Treino, Regras para separar as seções.
        </Text>
      )}
    </View>
  );
}

function PlanTabs() {
  return (
    <>
      <PlanHeader />
      <TopTabs.Navigator
        screenOptions={{
          tabBarIndicatorStyle: { backgroundColor: '#111111' },
          tabBarLabelStyle: { fontWeight: '700', textTransform: 'none', fontSize: 13 },
          tabBarStyle: { backgroundColor: '#FFFFFF' },
        }}
      >
        <TopTabs.Screen name="Alimentacao" component={FoodTabContent} options={{ title: 'Alimentação' }} />
        <TopTabs.Screen name="Treino" component={TrainingTabContent} options={{ title: 'Treino' }} />
        <TopTabs.Screen name="Regras" component={RulesTabContent} options={{ title: 'Regras' }} />
      </TopTabs.Navigator>
    </>
  );
}

export function PlanScreen() {
  return (
    <PlanContentProvider>
      <PlanTabs />
    </PlanContentProvider>
  );
}

const styles = StyleSheet.create({
  spacer: { height: 8 },
  bulletList: { gap: 8 },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerButtons: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  loader: { marginVertical: 8 },
  error: { color: '#c00', marginTop: 6 },
  hint: { marginTop: 6 },
});
