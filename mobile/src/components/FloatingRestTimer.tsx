import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';

interface FloatingRestTimerProps {
  visible: boolean;
  initialSeconds?: number;
  onClose: () => void;
}

export function FloatingRestTimer({
  visible,
  initialSeconds = 60,
  onClose,
}: FloatingRestTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (visible) {
      setSeconds(initialSeconds);
    }
  }, [visible, initialSeconds]);

  useEffect(() => {
    if (!visible) return;
    if (seconds <= 0) {
      onClose();
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [visible, seconds, onClose]);

  if (!visible) return null;

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <View style={styles.container}>
      <View style={styles.controlsLeft}>
        <TouchableOpacity
          style={styles.adjustBtn}
          onPress={() => setSeconds((s) => Math.max(5, s - 15))}
        >
          <Text style={styles.adjustText}>-15s</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.adjustBtn}
          onPress={() => setSeconds((s) => s + 15)}
        >
          <Text style={styles.adjustText}>+15s</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.timerText}>{`${mins}:${secs}`}</Text>

      <TouchableOpacity onPress={onClose} style={styles.skipBtn}>
        <Text style={styles.skipText}>Pular</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 28,
    left: 20,
    right: 20,
    backgroundColor: colors.accentRed,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
  },
  controlsLeft: {
    flexDirection: 'row',
    gap: 10,
  },
  adjustBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  adjustText: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 13,
  },
  timerText: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  skipBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  skipText: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 14,
  },
});