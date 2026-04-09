import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Switch, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';
import {
  AlarmConfig, StreakInfo, loadAlarms, loadStreak,
  toggleAlarm, deleteAlarm, formatTime,
} from '../storage/storage';

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function AlarmListScreen() {
  const [alarms, setAlarms] = useState<AlarmConfig[]>([]);
  const [streak, setStreak] = useState<StreakInfo | null>(null);
  const navigation = useNavigation<any>();

  useFocusEffect(
    useCallback(() => {
      loadState();
    }, [])
  );

  const loadState = async () => {
    const [a, s] = await Promise.all([loadAlarms(), loadStreak()]);
    setAlarms(a.sort((x, y) => x.hour * 60 + x.minute - (y.hour * 60 + y.minute)));
    setStreak(s);
  };

  const handleToggle = async (id: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const updated = await toggleAlarm(id);
    setAlarms(updated.sort((x, y) => x.hour * 60 + x.minute - (y.hour * 60 + y.minute)));
  };

  const handleDelete = (alarm: AlarmConfig) => {
    Alert.alert('Delete Alarm', `Delete alarm for ${formatTime(alarm.hour, alarm.minute)}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          await deleteAlarm(alarm.id);
          await Notifications.cancelScheduledNotificationAsync(alarm.id);
          loadState();
        },
      },
    ]);
  };

  const renderAlarm = ({ item }: { item: AlarmConfig }) => (
    <TouchableOpacity
      style={[styles.alarmCard, !item.enabled && styles.alarmCardDisabled]}
      onLongPress={() => handleDelete(item)}
      onPress={() => navigation.navigate('EditAlarm', { alarm: item })}
      activeOpacity={0.8}
    >
      <View style={styles.alarmLeft}>
        <Text style={[styles.alarmTime, !item.enabled && styles.alarmTimeDisabled]}>
          {formatTime(item.hour, item.minute)}
        </Text>
        <Text style={styles.alarmLabel}>{item.label || 'Alarm'}</Text>
        <View style={styles.daysRow}>
          {DAY_LABELS.map((d, i) => (
            <Text
              key={d}
              style={[styles.dayChip, item.days[i] && styles.dayChipActive]}
            >
              {d}
            </Text>
          ))}
        </View>
        <Text style={styles.repLabel}>
          💪 {item.repsRequired} push-ups to dismiss
        </Text>
      </View>
      <Switch
        value={item.enabled}
        onValueChange={() => handleToggle(item.id)}
        trackColor={{ false: theme.colors.border, true: theme.colors.danger + '80' }}
        thumbColor={item.enabled ? theme.colors.danger : theme.colors.textDim}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Streak Header */}
      {streak && streak.current > 0 && (
        <View style={styles.streakBanner}>
          <Text style={styles.streakText}>
            🔥 {streak.current} day wake streak · 💪 {streak.totalRepsAllTime.toLocaleString()} total reps
          </Text>
        </View>
      )}

      <View style={styles.headerRow}>
        <Text style={styles.title}>Alarms</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('EditAlarm', { alarm: null })}
        >
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {alarms.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>⏰</Text>
          <Text style={styles.emptyTitle}>No alarms yet</Text>
          <Text style={styles.emptySub}>
            Add one. You'll never oversleep again.
          </Text>
          <TouchableOpacity
            style={styles.emptyBtn}
            onPress={() => navigation.navigate('EditAlarm', { alarm: null })}
          >
            <Text style={styles.emptyBtnText}>Set Your First Alarm</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={alarms}
          keyExtractor={(i) => i.id}
          renderItem={renderAlarm}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <View style={styles.hint}>
        <Text style={styles.hintText}>Long press an alarm to delete it</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  streakBanner: {
    backgroundColor: theme.colors.dangerDim, padding: theme.spacing.sm,
    alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border,
  },
  streakText: { color: theme.colors.danger, fontSize: theme.typography.sm, fontWeight: '700' },
  headerRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: theme.spacing.lg, paddingBottom: theme.spacing.md,
  },
  title: { color: theme.colors.textPrimary, fontSize: theme.typography['2xl'], fontWeight: '900' },
  addBtn: {
    backgroundColor: theme.colors.danger, borderRadius: theme.radius.full,
    paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm,
  },
  addBtnText: { color: '#fff', fontSize: theme.typography.sm, fontWeight: '800' },
  list: { paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing['3xl'] },
  alarmCard: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    padding: theme.spacing.md, marginBottom: theme.spacing.md,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: theme.colors.border,
  },
  alarmCardDisabled: { opacity: 0.5 },
  alarmLeft: { flex: 1 },
  alarmTime: { color: theme.colors.textPrimary, fontSize: theme.typography['3xl'], fontWeight: '900' },
  alarmTimeDisabled: { color: theme.colors.textDim },
  alarmLabel: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, marginBottom: 6 },
  daysRow: { flexDirection: 'row', gap: 4, marginBottom: 6 },
  dayChip: { color: theme.colors.textDim, fontSize: theme.typography.xs, fontWeight: '600', width: 22, textAlign: 'center' },
  dayChipActive: { color: theme.colors.danger },
  repLabel: { color: theme.colors.textDim, fontSize: theme.typography.xs },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.xl },
  emptyEmoji: { fontSize: 56, marginBottom: theme.spacing.md },
  emptyTitle: { color: theme.colors.textPrimary, fontSize: theme.typography.xl, fontWeight: '900', marginBottom: theme.spacing.sm },
  emptySub: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, textAlign: 'center', marginBottom: theme.spacing.xl },
  emptyBtn: { backgroundColor: theme.colors.danger, borderRadius: theme.radius.full, paddingHorizontal: theme.spacing.xl, paddingVertical: theme.spacing.md },
  emptyBtnText: { color: '#fff', fontSize: theme.typography.base, fontWeight: '800' },
  hint: { padding: theme.spacing.md, alignItems: 'center' },
  hintText: { color: theme.colors.textDim, fontSize: theme.typography.xs },
});
