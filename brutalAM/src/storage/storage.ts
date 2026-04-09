import AsyncStorage from '@react-native-async-storage/async-storage';
import { format, subDays } from 'date-fns';

export interface AlarmConfig {
  id: string;
  hour: number;
  minute: number;
  label: string;
  repsRequired: number;
  enabled: boolean;
  days: boolean[]; // Sun-Sat
}

export interface WakeRecord {
  date: string;
  alarmTime: string;
  repsCompleted: number;
  dismissedAt: string;
  streakDay: number;
}

export interface StreakInfo {
  current: number;
  longest: number;
  totalRepsAllTime: number;
  lastWakeDate: string | null;
}

const KEYS = {
  ALARMS: 'alarms',
  RECORDS: 'wake_records',
  STREAK: 'wake_streak',
};

export const todayKey = () => format(new Date(), 'yyyy-MM-dd');
export const yesterdayKey = () => format(subDays(new Date(), 1), 'yyyy-MM-dd');

export const formatTime = (hour: number, minute: number): string => {
  const h = hour % 12 || 12;
  const m = minute.toString().padStart(2, '0');
  const ampm = hour >= 12 ? 'PM' : 'AM';
  return `${h}:${m} ${ampm}`;
};

// ─── Alarms ───────────────────────────────────────────────────────────────────

export const loadAlarms = async (): Promise<AlarmConfig[]> => {
  const json = await AsyncStorage.getItem(KEYS.ALARMS);
  return json ? JSON.parse(json) : [];
};

export const saveAlarm = async (alarm: AlarmConfig) => {
  const alarms = await loadAlarms();
  const idx = alarms.findIndex((a) => a.id === alarm.id);
  if (idx >= 0) alarms[idx] = alarm;
  else alarms.push(alarm);
  await AsyncStorage.setItem(KEYS.ALARMS, JSON.stringify(alarms));
};

export const deleteAlarm = async (id: string) => {
  const alarms = await loadAlarms();
  await AsyncStorage.setItem(KEYS.ALARMS, JSON.stringify(alarms.filter((a) => a.id !== id)));
};

export const toggleAlarm = async (id: string): Promise<AlarmConfig[]> => {
  const alarms = await loadAlarms();
  const updated = alarms.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a));
  await AsyncStorage.setItem(KEYS.ALARMS, JSON.stringify(updated));
  return updated;
};

// ─── Streak ───────────────────────────────────────────────────────────────────

export const loadStreak = async (): Promise<StreakInfo> => {
  const json = await AsyncStorage.getItem(KEYS.STREAK);
  return json
    ? JSON.parse(json)
    : { current: 0, longest: 0, totalRepsAllTime: 0, lastWakeDate: null };
};

export const recordWake = async (reps: number): Promise<StreakInfo> => {
  const streak = await loadStreak();
  const today = todayKey();

  if (streak.lastWakeDate === today) {
    return { ...streak, totalRepsAllTime: streak.totalRepsAllTime + reps };
  }

  const isConsecutive = streak.lastWakeDate === yesterdayKey();
  const newCurrent = isConsecutive ? streak.current + 1 : 1;

  const updated: StreakInfo = {
    current: newCurrent,
    longest: Math.max(newCurrent, streak.longest),
    totalRepsAllTime: streak.totalRepsAllTime + reps,
    lastWakeDate: today,
  };

  await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(updated));
  return updated;
};

// ─── Records ──────────────────────────────────────────────────────────────────

export const saveWakeRecord = async (record: WakeRecord) => {
  const json = await AsyncStorage.getItem(KEYS.RECORDS);
  const records: WakeRecord[] = json ? JSON.parse(json) : [];
  records.unshift(record);
  await AsyncStorage.setItem(KEYS.RECORDS, JSON.stringify(records.slice(0, 90)));
};

export const loadRecords = async (): Promise<WakeRecord[]> => {
  const json = await AsyncStorage.getItem(KEYS.RECORDS);
  return json ? JSON.parse(json) : [];
};
