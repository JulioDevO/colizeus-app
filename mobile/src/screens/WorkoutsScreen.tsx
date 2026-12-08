import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';
import { colors } from '../theme/colors';

type FilterType = 'TODOS' | 'PRESCRITO' | 'PROPRIO';

const MOCK_WORKOUTS = [
  { id: '1', title: 'Treino A - Peito e Tríceps', exercises: 6, origin: 'PRESCRITO' as const },
  { id: '2', title: 'Treino B - Costas e Bíceps', exercises: 6, origin: 'PROPRIO' as const },
  { id: '3', title: 'Treino C - Pernas e Abdômen', exercises: 7, origin: 'PRESCRITO' as const },
];

export function WorkoutsScreen({ navigation }: any) {
  const [filter, setFilter] = useState<FilterType>('TODOS');

  const filtered = MOCK_WORKOUTS.filter((item) =>
    filter === 'TODOS' ? true : item.origin === filter
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.screenTitle}>Treinos</Text>

        <View style={styles.filterRow}>
          {(['TODOS', 'PRESCRITO', 'PROPRIO'] as FilterType[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.filterPill, filter === tab && styles.filterPillActive]}
              onPress={() => setFilter(tab)}
            >
              <Text style={[styles.filterText, filter === tab && styles.filterTextActive]}>
                {tab === 'TODOS' ? 'Todos' : tab === 'PRESCRITO' ? 'Prescritos' : 'Meus Treinos'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View
                style={[
                  styles.originBadge,
                  item.origin === 'PRESCRITO' && styles.originBadgeGold,
                ]}
              >
                <Text
                  style={[
                    styles.originText,
                    item.origin === 'PRESCRITO' && styles.originTextGold,
                  ]}
                >
                  {item.origin === 'PRESCRITO' ? 'Prescrito' : 'Próprio'}
                </Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.cardMeta}>{item.exercises} exercícios</Text>
              <TouchableOpacity
                style={styles.startSmallBtn}
                onPress={() =>
                  navigation.navigate('ActiveWorkout', { workoutTitle: item.title })
                }
              >
                <Text style={styles.startSmallText}>Começar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.createBtn}>
          <Plus color={colors.textPrimary} size={18} />
          <Text style={styles.createText}>Criar Novo Treino</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bgPrimary },
  container: { padding: 20, gap: 14 },
  screenTitle: { color: colors.textPrimary, fontSize: 26, fontWeight: '800' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: colors.bgSurface,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  filterPillActive: { borderColor: colors.accentGold },
  filterText: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: colors.textPrimary },
  card: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.borderSubtle,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 14,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: '700', flex: 1 },
  originBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  originBadgeGold: { borderColor: colors.accentGold },
  originText: { color: colors.textMuted, fontSize: 11, fontWeight: '700' },
  originTextGold: { color: colors.accentGold },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardMeta: { color: colors.textMuted, fontSize: 13 },
  startSmallBtn: {
    backgroundColor: colors.accentRed,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  startSmallText: { color: colors.textPrimary, fontWeight: '700', fontSize: 13 },
  createBtn: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderSubtle,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  createText: { color: colors.textPrimary, fontWeight: '700', fontSize: 15 },
});