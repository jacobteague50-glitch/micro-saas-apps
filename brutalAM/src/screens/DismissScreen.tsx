import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, Animated, Vibration, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { KeepAwake } from 'expo-keep-awake';
import { useNavigation, useRoute } from '@react-navigation/native';
import { theme } from '../theme/theme';
import { PushUpDetector } from '../utils/pushUpDetector';
import { recordWake, saveWakeRecord, loadStreak, formatTime } from '../storage/storage';

export default function DismissScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const { repsRequired = 10, alarmId = 'manual', alarmHour = 7, alarmMinute = 0 } = route.params ?? {};

  const [repCount, setRepCount] = useState(0);
  const [isDown, setIsDown] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [cameraMode, setCameraMode] = useState(false);

  const detectorRef = useRef<PushUpDetector | null>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Vibration pattern for ringing alarm
  useEffect(() => {
    const pattern = [0, 500, 300, 500, 300, 500];
    Vibration.vibrate(pattern, true);
    return () => Vibration.cancel();
  }, []);

  // Pulse animation
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 400, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      ])
    );
    if (!isDismissed) pulse.start();
    else pulse.stop();
    return () => pulse.stop();
  }, [isDismissed]);

  // Shake animation when almost done
  useEffect(() => {
    if (repCount > 0 && repCount === repsRequired - 1) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
  }, [repCount]);

  const handleRep = useCallback(async (count: number) => {
    setRepCount(count);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Animated.timing(progressAnim, {
      toValue: Math.min(count / repsRequired, 1),
      duration: 200,
      useNativeDriver: false,
    }).start();

    if (count >= repsRequired) {
      await handleDismiss(count);
    }
  }, [repsRequired]);

  const handleStateChange = useCallback((down: boolean) => {
    setIsDown(down);
  }, []);

  // Accelerometer-based detection
  useEffect(() => {
    detectorRef.current = new PushUpDetector(handleRep, handleStateChange);
    Accelerometer.setUpdateInterval(50);

    const subscription = Accelerometer.addListener((data) => {
      detectorRef.current?.feed(data);
    });

    return () => {
      subscription.remove();
      detectorRef.current = null;
    };
  }, [handleRep, handleStateChange]);

  const handleDismiss = async (finalReps: number) => {
    Vibration.cancel();
    setIsDismissed(true);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const streak = await recordWake(finalReps);
    await saveWakeRecord({
      date: new Date().toISOString().split('T')[0],
      alarmTime: formatTime(alarmHour, alarmMinute),
      repsCompleted: finalReps,
      dismissedAt: new Date().toISOString(),
      streakDay: streak.current,
    });

    setTimeout(() => nav.navigate('AlarmList'), 2500);
  };

  const progress = Math.min(repCount / repsRequired, 1);

  if (isDismissed) {
    return (
      <SafeAreaView style={styles.safe}>
        <KeepAwake />
        <View style={styles.successScreen}>
          <Text style={styles.successEmoji}>🎉</Text>
          <Text style={styles.successTitle}>Alarm Dismissed!</Text>
          <Text style={styles.successReps}>{repCount} push-ups done</Text>
          <Text style={styles.successSub}>You won this morning. Now go win the day.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, styles.alarmSafe]}>
      <KeepAwake />

      {/* Alarm header */}
      <View style={styles.alarmHeader}>
        <Text style={styles.alarmTime}>{formatTime(alarmHour, alarmMinute)}</Text>
        <Text style={styles.alarmLabel}>⏰ ALARM RINGING</Text>
      </View>

      {/* Rep counter */}
      <Animated.View style={[styles.repCircle, { transform: [{ scale: pulseAnim }, { translateX: shakeAnim }] }]}>
        <Text style={styles.repCountText}>{repCount}</Text>
        <Text style={styles.repSlash}>/</Text>
        <Text style={styles.repTotal}>{repsRequired}</Text>
        <Text style={styles.repLabel}>push-ups</Text>
      </Animated.View>

      {/* Status */}
      <View style={styles.statusSection}>
        <View style={[styles.statusDot, isDown && styles.statusDotDown]} />
        <Text style={styles.statusText}>
          {isDown ? '⬇ Going DOWN...' : '⬆ Push UP to count!'}
        </Text>
      </View>

      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={styles.instrTitle}>How to use</Text>
        <Text style={styles.instrText}>
          Place phone on floor face-up.{'\n'}
          Do push-ups over the phone.{'\n'}
          Accelerometer counts your reps automatically.
        </Text>
      </View>

      {/* Emergency dismiss (skip, always available but shames you) */}
      <TouchableOpacity onPress={() => handleDismiss(repCount)} style={styles.skipBtn}>
        <Text style={styles.skipText}>Skip (coward mode 😔)</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  alarmSafe: { backgroundColor: '#1A0000' },
  alarmHeader: { alignItems: 'center', paddingTop: theme.spacing.xl, paddingBottom: theme.spacing.lg },
  alarmTime: { color: theme.colors.danger, fontSize: theme.typography['3xl'], fontWeight: '900' },
  alarmLabel: { color: theme.colors.danger, fontSize: theme.typography.sm, fontWeight: '700', letterSpacing: 2, marginTop: 4 },
  repCircle: {
    alignItems: 'center', justifyContent: 'center',
    width: 220, height: 220, borderRadius: 110,
    borderWidth: 4, borderColor: theme.colors.danger + '80',
    backgroundColor: '#200000', alignSelf: 'center',
    shadowColor: theme.colors.danger, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8, shadowRadius: 32, elevation: 20,
    marginBottom: theme.spacing.xl,
  },
  repCountText: { color: theme.colors.danger, fontSize: 80, fontWeight: '900', lineHeight: 90 },
  repSlash: { color: theme.colors.textDim, fontSize: 24, fontWeight: '300' },
  repTotal: { color: theme.colors.textSecondary, fontSize: 32, fontWeight: '700' },
  repLabel: { color: theme.colors.textDim, fontSize: theme.typography.sm, marginTop: 4 },
  statusSection: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: theme.spacing.sm, marginBottom: theme.spacing.lg },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: theme.colors.textDim },
  statusDotDown: { backgroundColor: theme.colors.danger },
  statusText: { color: theme.colors.textSecondary, fontSize: theme.typography.base, fontWeight: '600' },
  progressContainer: {
    height: 6, backgroundColor: theme.colors.surface, borderRadius: 3,
    marginHorizontal: theme.spacing.xl, marginBottom: theme.spacing.xl, overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: theme.colors.danger, borderRadius: 3 },
  instructions: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    padding: theme.spacing.md, marginHorizontal: theme.spacing.xl,
    borderWidth: 1, borderColor: theme.colors.border, marginBottom: theme.spacing.xl,
  },
  instrTitle: { color: theme.colors.textSecondary, fontSize: theme.typography.xs, fontWeight: '700', letterSpacing: 1, marginBottom: theme.spacing.sm },
  instrText: { color: theme.colors.textDim, fontSize: theme.typography.sm, lineHeight: 22 },
  skipBtn: { alignItems: 'center', paddingVertical: theme.spacing.md },
  skipText: { color: theme.colors.textDim, fontSize: theme.typography.xs },
  successScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.xl },
  successEmoji: { fontSize: 72, marginBottom: theme.spacing.lg },
  successTitle: { color: theme.colors.textPrimary, fontSize: theme.typography['2xl'], fontWeight: '900', marginBottom: theme.spacing.sm },
  successReps: { color: theme.colors.success, fontSize: theme.typography.xl, fontWeight: '700', marginBottom: theme.spacing.sm },
  successSub: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, textAlign: 'center' },
});
