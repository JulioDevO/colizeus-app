import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';

export function EvolutionScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Evolução & Ranking</Text>
      <Text style={styles.subtitle}>
        Histórico de frequência, avaliações físicas e rankings (Semanal, Mensal e Anual).
      </Text>
    </SafeAreaView>
  );
}

export function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Você</Text>
      <Text style={styles.subtitle}>
        Meta semanal de treinos, termo de treino autônomo e configurações da conta.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgPrimary, padding: 20 },
  title: { color: colors.textPrimary, fontSize: 26, fontWeight: '800' },
  subtitle: { color: colors.textMuted, fontSize: 14, marginTop: 8, lineHeight: 20 },
});