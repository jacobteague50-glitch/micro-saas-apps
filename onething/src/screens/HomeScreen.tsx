import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  TextInput, KeyboardAvoidingView, Platform,
  Animated, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { format, subDays } from 'date-fns';
import { theme } from '../theme/theme';
import {
  MetricConfig, StreakInfo, DayLog,
  getTodayLog, logToday, updateStreak,
  checkStreakBreak, getLast7DotData, loadStreak,
} from '../storage/storage';

interface HomeScreenProps {
  metric: MetricConfig;
  onReset: () => void;
}

export default function HomeScreen({ metric, onReset }: HomeScreenProps) {
  const [valueInput, setValueInput] = useState('');
  const [todayLog, setTodayLog] = useState<DayLog | null>(null);
  const [streak, setStreak] = useState<StreakInfo | null>(null);
  const [dots, setDots] = useState<{ date: string; label: string; done: boolean; isToday: boolean }[]>([]);
  const [justLogged, setJustLogged] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadState();
  }, []);

  // Pulse animation on the big number
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.04, duration: 1500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
      ])
    );
    if (!todayLog) pulse.start();
    else pulse.stop();
    return () => pulse.stop();
  }, [todayLog]);

  const loadState = async () => {
    const [log, streakData, dotData] = await Promise.all([
      getTodayLog(),
      checkStreakBreak(),
      getLast7DotData(),
    ]);
    setTodayLog(log);
    setStreak(streakData);
    setDots(dotData);
    if (log) setValueInput(String(log.value));
  };

  const handleLog = async () => {
    const num = Number(valueInput);
    if (!num || num <= 0) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1.08, useNativeDriver: true, tension: 80, friction: 4 }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 6 }),
    ]).start();

    const log = await logToday(num, metric.goal);
    const newStreak = await updateStreak();
    const dotData = await getLast7DotData();

    setTodayLog(log);
    setStreak(newStreak);
    setDots(dotData);
    setJustLogged(true);

    if (log.goalMet) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const goalPercent = todayLog
    ? Math.min((todayLog.value / metric.goal) * 100, 100)
    : 0;

  const headerMessage = () => {
    if (!todayLog) return `Log your ${metric.name.toLowerCase()}`;
    if (todayLog.goalMet) return `Goal crushed! 🎉`;
    const pct = Math.round((todayLog.value / metric.goal) * 100);
    return `${pct}% there. Keep going.`;
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.date}>{format(new Date(), 'EEEE, MMM d')}</Text>
            <Text style={styles.metricName}>
              {metric.emoji} {metric.name}
            </Text>
            <Text style={styles.subtitle}>{headerMessage()}</Text>
          </View>

          {/* Streak Hero */}
          <Animated.View style={[styles.streakHero, { transform: [{ scale: scaleAnim }] }]}>
            <View style={[styles.streakCircle, { borderColor: metric.color + '60', shadowColor: metric.color }]}>
              <Text style={styles.streakFlame}>🔥</Text>
              <Text style={[styles.streakNumber, { color: metric.color }]}>
                {streak?.current ?? 0}
              </Text>
              <Text style={styles.streakLabel}>day streak</Text>
            </View>
          </Animated.View>

          {/* Progress Ring */}
          {todayLog && (
            <View style={styles.progressSection}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${goalPercent}%` as any, backgroundColor: metric.color },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                {todayLog.value} / {metric.goal} {metric.unit} today
              </Text>
            </View>
          )}

          {/* Log Input */}
          <View style={styles.logSection}>
            <Text style={styles.logLabel}>Today's {metric.unit}</Text>
            <View style={styles.logRow}>
              <TextInput
                style={styles.logInput}
                value={valueInput}
                onChangeText={setValueInput}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor={theme.colors.textDim}
                maxLength={6}
                returnKeyType="done"
                onSubmitEditing={handleLog}
              />
              <Text style={styles.logUnit}>{metric.unit}</Text>
              <TouchableOpacity
                style={[styles.logBtn, { backgroundColor: metric.color }]}
                onPress={handleLog}
                activeOpacity={0.8}
              >
                <Text style={styles.logBtnText}>
                  {todayLog ? 'Update' : 'Log It'}
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.logHint}>
              Goal: {metric.goal} {metric.unit}/day
            </Text>
          </View>

          {/* 7-Day Dots */}
          <View style={styles.dotsSection}>
            <Text style={styles.dotsTitle}>This Week</Text>
            <View style={styles.dotsRow}>
              {dots.map((d) => (
                <View key={d.date} style={styles.dotWrapper}>
                  <View
                    style={[
                      styles.dot,
                      d.done && { backgroundColor: metric.color },
                      d.isToday && !d.done && styles.dotToday,
                    ]}
                  />
                  <Text style={[styles.dotLabel, d.isToday && { color: metric.color }]}>
                    {d.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Best & Total */}
          {streak && (
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{streak.longest}</Text>
                <Text style={styles.statLabel}>Best streak</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{streak.totalDaysLogged}</Text>
                <Text style={styles.statLabel}>Days logged</Text>
              </View>
            </View>
          )}

          {/* Change metric */}
          <TouchableOpacity onPress={onReset} style={styles.changeBtn}>
            <Text style={styles.changeBtnText}>Change my metric</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  flex: { flex: 1 },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing['3xl'] },
  header: { marginBottom: theme.spacing.xl, paddingTop: theme.spacing.sm },
  date: {
    color: theme.colors.textDim, fontSize: theme.typography.xs,
    fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: theme.spacing.sm,
  },
  metricName: { color: theme.colors.textPrimary, fontSize: theme.typography['2xl'], fontWeight: '900' },
  subtitle: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, marginTop: 4 },
  streakHero: { alignItems: 'center', marginBottom: theme.spacing.xl },
  streakCircle: {
    width: 180, height: 180, borderRadius: 90,
    borderWidth: 3, backgroundColor: theme.colors.surface,
    alignItems: 'center', justifyContent: 'center',
    shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 24, elevation: 12,
  },
  streakFlame: { fontSize: 32, marginBottom: 4 },
  streakNumber: { fontSize: theme.typography['4xl'], fontWeight: '900', lineHeight: 60 },
  streakLabel: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '600' },
  progressSection: { marginBottom: theme.spacing.lg },
  progressBar: {
    height: 6, backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full, overflow: 'hidden', marginBottom: theme.spacing.sm,
  },
  progressFill: { height: '100%', borderRadius: theme.radius.full },
  progressText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, textAlign: 'right' },
  logSection: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    padding: theme.spacing.lg, marginBottom: theme.spacing.lg,
    borderWidth: 1, borderColor: theme.colors.border,
  },
  logLabel: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '600', marginBottom: theme.spacing.sm },
  logRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  logInput: {
    flex: 1, backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radius.md, padding: theme.spacing.md,
    color: theme.colors.textPrimary, fontSize: theme.typography.xl,
    fontWeight: '700', borderWidth: 1, borderColor: theme.colors.border,
    textAlign: 'center',
  },
  logUnit: { color: theme.colors.textDim, fontSize: theme.typography.sm, fontWeight: '600', width: 50 },
  logBtn: { paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.md, borderRadius: theme.radius.full },
  logBtnText: { color: '#fff', fontSize: theme.typography.sm, fontWeight: '800' },
  logHint: { color: theme.colors.textDim, fontSize: theme.typography.xs, marginTop: theme.spacing.sm },
  dotsSection: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    padding: theme.spacing.md, marginBottom: theme.spacing.lg,
    borderWidth: 1, borderColor: theme.colors.border,
  },
  dotsTitle: { color: theme.colors.textSecondary, fontSize: theme.typography.xs, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: theme.spacing.md },
  dotsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dotWrapper: { alignItems: 'center', gap: 6 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: theme.colors.border },
  dotToday: { backgroundColor: theme.colors.textDim, borderWidth: 2, borderColor: theme.colors.textSecondary },
  dotLabel: { color: theme.colors.textDim, fontSize: theme.typography.xs, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.lg },
  statCard: {
    flex: 1, backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    padding: theme.spacing.md, alignItems: 'center',
    borderWidth: 1, borderColor: theme.colors.border,
  },
  statValue: { color: theme.colors.textPrimary, fontSize: theme.typography['2xl'], fontWeight: '900' },
  statLabel: { color: theme.colors.textSecondary, fontSize: theme.typography.xs, marginTop: 2 },
  changeBtn: { alignItems: 'center', paddingVertical: theme.spacing.md },
  changeBtnText: { color: theme.colors.textDim, fontSize: theme.typography.sm, fontWeight: '600' },
});
