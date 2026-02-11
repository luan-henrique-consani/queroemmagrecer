import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from './types';
import { DashboardScreen } from '../screens/DashboardScreen';
import { TreinoScreen } from '../screens/TreinoScreen';
import { AlimentacaoScreen } from '../screens/AlimentacaoScreen';
import { RegrasScreen } from '../screens/RegrasScreen';
import { RegistroScreen } from '../screens/RegistroScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontWeight: '600', fontSize: 12 },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Início', tabBarLabel: 'Início' }}
      />
      <Tab.Screen
        name="Treino"
        component={TreinoScreen}
        options={{ title: 'Treino', tabBarLabel: 'Treino' }}
      />
      <Tab.Screen
        name="Alimentacao"
        component={AlimentacaoScreen}
        options={{ title: 'Alimentação', tabBarLabel: 'Alimentação' }}
      />
      <Tab.Screen
        name="Regras"
        component={RegrasScreen}
        options={{ title: 'Regras', tabBarLabel: 'Regras' }}
      />
      <Tab.Screen
        name="Registro"
        component={RegistroScreen}
        options={{ title: 'Peso', tabBarLabel: 'Peso' }}
      />
    </Tab.Navigator>
  );
}
