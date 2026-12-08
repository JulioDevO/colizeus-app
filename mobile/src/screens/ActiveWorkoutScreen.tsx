import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check } from 'lucide-react-native';
import { colors } from '../theme/colors';
import { FloatingRestTimer } from '../components/FloatingRestTimer';

export function ActiveWorkoutScreen({ route, navigation }: any) {
  const workoutTitle = route?.params?.workoutTitle ?? 'Treino Ativo';
  const [timerVisible, setTimerVisible] = useState(false);
  const [sets, setSets] = useState([
    { id: 1, prev: '60 kg x 12', weight: '60', reps: '12', done: false },
    { id: 2, prev: '60 kg x 10', weight: '65', reps: '10', done: false },
    { id: 3, prev: '65 kg x 8', weight: '65', reps: '8', done: false },
    { id: 4, prev: '65 kg x 6', weight: '70', reps: '6', done: false },
  ]);

  const toggleSet = (id: number) => {
    setSets((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextDone = !item.done;
        if (nextDone) setTimerVisible(true);
        return { ...item, done: nextDone };
      })
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.workoutName}>{workoutTitle}</Text>
          <Text style={styles.subInfo}>Exercício 1 de 6</Text>
        </View>
        <TouchableOpacity
          style={styles.finishBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.finishText}>FINALIZAR</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.exerciseTitle}>Supino Reto</Text>
        <Text style={styles.exerciseNote}>Foco na cadência excêntrica • Descanso 60s</Text>

        <View style={styles.tableHeader}>
          <Text style={[styles.colHeader, { width: 42 }]}>SÉRIE</Text>
          <Text style={[styles.colHeader, { flex: 1 }]}>ANTERIOR</Text>
          <Text style={[styles.colHeader, { width: 64, textAlign: 'center' }]}>CARGA</Text>
          <Text style={[styles.colHeader, { width: 54, textAlign: 'center' }]}>REPS</Text>
          <Text style={[styles.colHeader, { width: 44, textAlign: 'center' }]}>CHECK</Text>
        </View>

        {sets.map((s) => (
          <View key={s.id} style={styles.setRow}>
            <Text style={[styles.cellText, { width: 42, fontWeight: '700' }]}>{s.id}</Text>
            <Text style={[styles.prevText, { flex: 1 }]}>{s.prev}</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={s.weight}
              onChangeText={(val) =>
                setSets((prev) => prev.map((it) => (it.id === s.id ? { ...it, weight: val } : it)))
              }
            />
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={s.reps}
              onChangeText={(val) =>
                setSets((prev) => prev.map((it) => (it.id === s.id ? { ...it, reps: val } : it)))
              }
            />
            <TouchableOpacity
              style={[styles.checkBtn, s.done && styles.checkBtnDone]}
              onPress={() => toggleSet(s.id)}
            >
              <Check color={s.done ? colors.textPrimary : colors.textMuted} size={16} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <FloatingRestTimer
        visible={timerVisible}
        initialSeconds={60}
        onClose={() => setTimerVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bgPrimary },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  workoutName: { color: colors.textPrimary, fontSize: 16, fontWeight: '800' },
  subInfo: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  finishBtn: {
    borderWidth: 1,
    borderColor: colors.accentRed,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  finishText: { color: colors.accentRed, fontWeight: '800', fontSize: 12 },
  content: { padding: 20, paddingBottom: 120 },
  exerciseTitle: { color: colors.textPrimary, fontSize: 22, fontWeight: '800' },
  exerciseNote: { color: colors.textMuted, fontSize: 13, marginTop: 4, marginBottom: 20 },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  colHeader: { color: colors.textMuted, fontSize: 11, fontWeight: '700' },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
    gap: 8,
  },
  cellText: { color: colors.textPrimary, fontSize: 14 },
  prevText: { color: colors.textMuted, fontSize: 13 },
  input: {
    width: 58,
    backgroundColor: colors.bgSurface,
    borderColor: colors.borderSubtle,
    borderWidth: 1,
    borderRadius: 8,
    color: colors.textPrimary,
    textAlign: 'center',
    paddingVertical: 6,
    fontWeight: '700',
  },
  checkBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBtnDone: {
    backgroundColor: colors.accentRed,
    borderColor: colors.accentRed,
  },
});