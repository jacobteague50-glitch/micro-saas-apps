import AsyncStorage from '@react-native-async-storage/async-storage';
import { format, subDays, eachDayOfInterval, startOfDay } from 'date-fns';

export interface MetricConfig {
  name: string;           // e.g. "Push-ups"
  unit: string;           // e.g. "reps"
  goal: number;           // e.g. 30
  emoji: string;          // e.g. "💪"
  color: string;
}

export interface DayLog {
  date: string;           // 'yyyy-MM-dd'
  value: number;
  goalMet: boolean;
  loggedAt: string;
}

export interface StreakInfo {
  current: number;
  longest: number;
  totalDaysLogged: number;
  lastLoggedDate: string | null;
}

const KEYS = {
  METRIC: 'metric_config',
  LOGS: 'day_logs',
  STREAK: 'streak_info',
};

export const todayKey = () => format(new Date(), 'yyyy-MM-dd');
export const yesterdayKey = () => format(subDays(new Date(), 1), 'yyyy-MM-dd');

// ─── Metric Config ────────────────────────────────────────────────────────────

export const loadMetric = async (): Promise<MetricConfig | null> => {
  const json = await AsyncStorage.getItem(KEYS.METRIC);
  return json ? JSON.parse(json) : null;
};

export const saveMetric = async (config: MetricConfig) => {
  await AsyncStorage.setItem(KEYS.METRIC, JSON.stringify(config));
};

// ─── Logs ─────────────────────────────────────────────────────────────────────

export const loadLogs = async (): Promise<DayLog[]> => {
  const json = await AsyncStorage.getItem(KEYS.LOGS);
  return json ? JSON.parse(json) : [];
};

export const getTodayLog = async (): Promise<DayLog | null> => {
  const logs = await loadLogs();
  return logs.find((l) => l.date === todayKey()) ?? null;
};

export const logToday = async (value: number, goal: number): Promise<DayLog> => {
  const logs = await loadLogs();
  const today = todayKey();
  const goalMet = value >= goal;

  const newLog: DayLog = {
    date: today,
    value,
    goalMet,
    loggedAt: new Date().toISOString(),
  };

  const existing = logs.findIndex((l) => l.date === today);
  if (existing >= 0) {
    logs[existing] = newLog;
  } else {
    logs.unshift(newLog);
  }

  await AsyncStorage.setItem(KEYS.LOGS, JSON.stringify(logs.slice(0, 365)));
  return newLog;
};

// ─── Streak ───────────────────────────────────────────────────────────────────

export const loadStreak = async (): Promise<StreakInfo> => {
  const json = await AsyncStorage.getItem(KEYS.STREAK);
  return json
    ? JSON.parse(json)
    : { current: 0, longest: 0, totalDaysLogged: 0, lastLoggedDate: null };
};

export const updateStreak = async (): Promise<StreakInfo> => {
  const streak = await loadStreak();
  const today = todayKey();

  if (streak.lastLoggedDate === today) return streak;

  const isConsecutive = streak.lastLoggedDate === yesterdayKey();
  const newCurrent = isConsecutive ? streak.current + 1 : 1;

  const updated: StreakInfo = {
    current: newCurrent,
    longest: Math.max(newCurrent, streak.longest),
    totalDaysLogged: streak.totalDaysLogged + 1,
    lastLoggedDate: today,
  };

  await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(updated));
  return updated;
};

export const checkStreakBreak = async (): Promise<StreakInfo> => {
  const streak = await loadStreak();
  const today = todayKey();
  const yesterday = yesterdayKey();

  if (
    streak.lastLoggedDate &&
    streak.lastLoggedDate !== today &&
    streak.lastLoggedDate !== yesterday &&
    streak.current > 0
  ) {
    const broken = { ...streak, current: 0 };
    await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(broken));
    return broken;
  }
  return streak;
};

// ─── Chart Data ───────────────────────────────────────────────────────────────

export const getLast30DaysData = async (): Promise<
  { date: string; value: number; goalMet: boolean }[]
> => {
  const logs = await loadLogs();
  const logMap = new Map(logs.map((l) => [l.date, l]));

  const days = eachDayOfInterval({
    start: subDays(new Date(), 29),
    end: new Date(),
  });

  return days.map((d) => {
    const key = format(d, 'yyyy-MM-dd');
    const log = logMap.get(key);
    return { date: key, value: log?.value ?? 0, goalMet: log?.goalMet ?? false };
  });
};

export const getLast7DotData = async (): Promise<
  { date: string; label: string; done: boolean; isToday: boolean }[]
> => {
  const logs = await loadLogs();
  const logMap = new Map(logs.map((l) => [l.date, l]));

  return Array.from({ length: 7 }, (_, i) => {
    const d = subDays(new Date(), 6 - i);
    const key = format(d, 'yyyy-MM-dd');
    return {
      date: key,
      label: format(d, 'EEEEE'),
      done: logMap.get(key)?.goalMet ?? false,
      isToday: i === 6,
    };
  });
};

export const clearAll = async () => {
  await AsyncStorage.multiRemove([KEYS.METRIC, KEYS.LOGS, KEYS.STREAK]);
};
