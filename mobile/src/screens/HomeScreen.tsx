import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Play } from 'lucide-react-native';
import { colors } from '../theme/colors';

export function HomeScreen({ navigation }: any) {
  const diasSemana = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const concluidos = [true, true, false, true, false, false, false];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>COLIZEUS</Text>
            <Text style={styles.greeting}>Olá, Júlio</Text>
          </View>
          <View style={styles.planBadge}>
            <Text style={styles.planText}>Plano Ativo</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>CONSTÂNCIA SEMANAL</Text>
          <Text style={styles.cardTitle}>3 de 4 treinos concluídos</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '75%' }]} />
          </View>
          <View style={styles.daysRow}>
            {diasSemana.map((dia, index) => (
              <View key={dia} style={styles.dayItem}>
                <Text style={styles.dayText}>{dia}</Text>
                <View
                  style={[
                    styles.dayDot,
                    concluidos[index] && styles.dayDotActive,
                  ]}
                />
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate('ActiveWorkout', {
              workoutTitle: 'Treino B • Costas e Bíceps',
            })
          }
        >
          <View>
            <Text style={styles.ctaTitle}>INICIAR TREINO B</Text>
            <Text style={styles.ctaSubtitle}>Costas e Bíceps • 6 exercícios</Text>
          </View>
          <Play color={colors.textPrimary} fill={colors.textPrimary} size={22} />
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>MURAL DA ACADEMIA</Text>
          <Text style={styles.cardTitle}>Horário de Fim de Ano</Text>
          <Text style={styles.cardBody}>
            Funcionamento normal até 24/12. Confira os horários especiais no mural da recepção.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bgPrimary },
  container: { padding: 20, gap: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  brand: { color: colors.accentGold, fontWeight: '800', fontSize: 16, letterSpacing: 1 },
  greeting: { color: colors.textMuted, fontSize: 14, marginTop: 2 },
  planBadge: {
    backgroundColor: 'rgba(212, 175, 55, 0.14)',
    borderColor: colors.accentGold,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  planText: { color: colors.accentGold, fontSize: 12, fontWeight: '700' },
  card: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.borderSubtle,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  cardLabel: { color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  cardTitle: { color: colors.textPrimary, fontSize: 17, fontWeight: '700', marginTop: 6 },
  cardBody: { color: colors.textMuted, fontSize: 14, marginTop: 6, lineHeight: 20 },
  progressTrack: {
    height: 6,
    backgroundColor: colors.borderSubtle,
    borderRadius: 999,
    marginVertical: 14,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: colors.accentGold },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayItem: { alignItems: 'center', gap: 6 },
  dayText: { color: colors.textMuted, fontSize: 12 },
  dayDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  dayDotActive: { backgroundColor: colors.accentRed, borderColor: colors.accentRed },
  ctaButton: {
    backgroundColor: colors.accentRed,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
  ctaSubtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 4 },
});