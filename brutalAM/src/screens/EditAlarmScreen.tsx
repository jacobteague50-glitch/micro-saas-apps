import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Platform, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';
import { AlarmConfig, saveAlarm, formatTime } from '../storage/storage';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
const REP_OPTIONS = [5, 10, 15, 20, 25, 30, 40, 50];

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function EditAlarmScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const existing: AlarmConfig | null = route.params?.alarm ?? null;

  const [hour, setHour] = useState(existing?.hour ?? 7);
  const [minute, setMinute] = useState(existing?.minute ?? 0);
  const [days, setDays] = useState<boolean[]>(
    existing?.days ?? [false, true, true, true, true, true, false]
  );
  const [reps, setReps] = useState(existing?.repsRequired ?? 10);

  const toggleDay = (i: number) => {
    const d = [...days];
    d[i] = !d[i];
    setDays(d);
  };

  const scheduleNotification = async (alarm: AlarmConfig) => {
    await Notifications.cancelScheduledNotificationAsync(alarm.id).catch(() => {});

    const activeDays = days.map((on, i) => ({ on, day: i + 1 })).filter((d) => d.on);
    if (activeDays.length === 0) {
      // One-time alarm today/tomorrow
      const trigger = new Date();
      trigger.setHours(alarm.hour, alarm.minute, 0, 0);
      if (trigger <= new Date()) trigger.setDate(trigger.getDate() + 1);

      await Notifications.scheduleNotificationAsync({
        identifier: alarm.id,
        content: {
          title: '⏰ Brutal AM — Time to rise!',
          body: `Do ${alarm.repsRequired} push-ups to dismiss this alarm.`,
          sound: true,
          data: { alarmId: alarm.id, repsRequired: alarm.repsRequired },
        },
        trigger,
      });
    } else {
      for (const { day } of activeDays) {
        await Notifications.scheduleNotificationAsync({
          identifier: `${alarm.id}_${day}`,
          content: {
            title: '⏰ Brutal AM — Time to rise!',
            body: `Do ${alarm.repsRequired} push-ups to dismiss.`,
            sound: true,
            data: { alarmId: alarm.id, repsRequired: alarm.repsRequired },
          },
          trigger: { weekday: day, hour: alarm.hour, minute: alarm.minute, repeats: true },
        });
      }
    }
  };

  const handleSave = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Brutal AM needs notification permission to ring your alarm.');
      return;
    }

    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const alarm: AlarmConfig = {
      id: existing?.id ?? generateId(),
      hour, minute,
      label: `${formatTime(hour, minute)} alarm`,
      repsRequired: reps,
      enabled: true,
      days,
    };

    await saveAlarm(alarm);
    if (alarm.enabled) await scheduleNotification(alarm);
    nav.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Time Preview */}
        <View style={styles.timePreview}>
          <Text style={styles.timeDisplay}>{formatTime(hour, minute)}</Text>
          <Text style={styles.timeSubtitle}>
            {days.some(Boolean)
              ? days.map((on, i) => on ? DAY_LABELS[i] : null).filter(Boolean).join(', ')
              : 'Once (next occurrence)'}
          </Text>
        </View>

        {/* Hour Picker */}
        <Text style={styles.label}>Hour</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerScroll}>
          <View style={styles.pickerRow}>
            {HOURS.map((h) => (
              <TouchableOpacity
                key={h} onPress={() => setHour(h)}
                style={[styles.pickerItem, hour === h && styles.pickerItemActive]}
              >
                <Text style={[styles.pickerText, hour === h && styles.pickerTextActive]}>
                  {h.toString().padStart(2, '0')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Minute Picker */}
        <Text style={styles.label}>Minute</Text>
        <View style={styles.minuteGrid}>
          {MINUTES.map((m) => (
            <TouchableOpacity
              key={m} onPress={() => setMinute(m)}
              style={[styles.minuteItem, minute === m && styles.pickerItemActive]}
            >
              <Text style={[styles.pickerText, minute === m && styles.pickerTextActive]}>
                :{m.toString().padStart(2, '0')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Days */}
        <Text style={styles.label}>Repeat</Text>
        <View style={styles.daysRow}>
          {DAY_LABELS.map((d, i) => (
            <TouchableOpacity
              key={d} onPress={() => toggleDay(i)}
              style={[styles.dayBtn, days[i] && styles.dayBtnActive]}
            >
              <Text style={[styles.dayText, days[i] && styles.dayTextActive]}>{d}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Reps */}
        <Text style={styles.label}>Push-ups required to dismiss</Text>
        <View style={styles.repGrid}>
          {REP_OPTIONS.map((r) => (
            <TouchableOpacity
              key={r} onPress={() => setReps(r)}
              style={[styles.repItem, reps === r && styles.repItemActive]}
            >
              <Text style={[styles.repText, reps === r && styles.repTextActive]}>{r}</Text>
              <Text style={[styles.repUnit, reps === r && styles.repUnitActive]}>reps</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.repHint}>
          <Text style={styles.repHintText}>
            💡 Start with 5-10 reps. Even 5 is enough to break the snooze loop.
          </Text>
        </View>

        {/* Save */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
          <Text style={styles.saveBtnText}>
            {existing ? 'Update Alarm' : 'Set Alarm'} →
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.goBack()} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing['3xl'] },
  timePreview: { alignItems: 'center', paddingVertical: theme.spacing.xl, marginBottom: theme.spacing.lg },
  timeDisplay: { color: theme.colors.textPrimary, fontSize: theme.typography['4xl'], fontWeight: '900' },
  timeSubtitle: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, marginTop: 4 },
  label: {
    color: theme.colors.textDim, fontSize: theme.typography.xs, fontWeight: '700',
    letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: theme.spacing.sm, marginTop: theme.spacing.lg,
  },
  pickerScroll: { marginBottom: theme.spacing.sm },
  pickerRow: { flexDirection: 'row', gap: theme.spacing.sm, paddingVertical: 4 },
  pickerItem: {
    paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface, minWidth: 52, alignItems: 'center',
  },
  pickerItemActive: { backgroundColor: theme.colors.danger, borderColor: theme.colors.danger },
  pickerText: { color: theme.colors.textSecondary, fontSize: theme.typography.base, fontWeight: '700' },
  pickerTextActive: { color: '#fff' },
  minuteGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  minuteItem: {
    paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface, minWidth: 64, alignItems: 'center',
  },
  daysRow: { flexDirection: 'row', gap: theme.spacing.sm, flexWrap: 'wrap' },
  dayBtn: {
    paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  dayBtnActive: { backgroundColor: theme.colors.danger, borderColor: theme.colors.danger },
  dayText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '700' },
  dayTextActive: { color: '#fff' },
  repGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  repItem: {
    width: 80, paddingVertical: theme.spacing.md, borderRadius: theme.radius.lg,
    borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface,
    alignItems: 'center',
  },
  repItemActive: { backgroundColor: theme.colors.dangerDim, borderColor: theme.colors.danger },
  repText: { color: theme.colors.textPrimary, fontSize: theme.typography.xl, fontWeight: '900' },
  repTextActive: { color: theme.colors.danger },
  repUnit: { color: theme.colors.textDim, fontSize: theme.typography.xs },
  repUnitActive: { color: theme.colors.danger },
  repHint: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.md,
    padding: theme.spacing.md, marginTop: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border,
  },
  repHintText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, lineHeight: 20 },
  saveBtn: {
    backgroundColor: theme.colors.danger, borderRadius: theme.radius.full,
    padding: theme.spacing.md, alignItems: 'center', marginTop: theme.spacing.xl,
  },
  saveBtnText: { color: '#fff', fontSize: theme.typography.lg, fontWeight: '800' },
  cancelBtn: { alignItems: 'center', paddingVertical: theme.spacing.md, marginTop: theme.spacing.sm },
  cancelText: { color: theme.colors.textDim, fontSize: theme.typography.sm },
});
