import AsyncStorage from '@react-native-async-storage/async-storage';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface DayRecord {
  date: string; // 'yyyy-MM-dd'
  tasks: Task[];
  allCompleted: boolean;
  completedAt?: string;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  totalDaysCompleted: number;
  weeklyHistory: Record<string, boolean>; // date -> completed
}

const KEYS = {
  TODAY_TASKS: 'today_tasks',
  TODAY_DATE: 'today_date',
  STREAK: 'streak_data',
  HISTORY: 'day_history',
};

// ─── Tasks ────────────────────────────────────────────────────────────────────

export const getTodayKey = () => format(new Date(), 'yyyy-MM-dd');

export const getDefaultTasks = (): Task[] => [
  { id: '1', text: '', completed: false },
  { id: '2', text: '', completed: false },
  { id: '3', text: '', completed: false },
];

export const loadTodayState = async (): Promise<{
  tasks: Task[];
  storedDate: string | null;
}> => {
  const [tasksJson, storedDate] = await Promise.all([
    AsyncStorage.getItem(KEYS.TODAY_TASKS),
    AsyncStorage.getItem(KEYS.TODAY_DATE),
  ]);

  const tasks = tasksJson ? JSON.parse(tasksJson) : getDefaultTasks();
  return { tasks, storedDate };
};

export const saveTodayTasks = async (tasks: Task[]) => {
  const today = getTodayKey();
  await Promise.all([
    AsyncStorage.setItem(KEYS.TODAY_TASKS, JSON.stringify(tasks)),
    AsyncStorage.setItem(KEYS.TODAY_DATE, today),
  ]);
};

export const resetTodayTasks = async () => {
  const fresh = getDefaultTasks();
  const today = getTodayKey();
  await Promise.all([
    AsyncStorage.setItem(KEYS.TODAY_TASKS, JSON.stringify(fresh)),
    AsyncStorage.setItem(KEYS.TODAY_DATE, today),
  ]);
  return fresh;
};

// ─── Streak ───────────────────────────────────────────────────────────────────

export const loadStreak = async (): Promise<StreakData> => {
  const json = await AsyncStorage.getItem(KEYS.STREAK);
  if (!json) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      totalDaysCompleted: 0,
      weeklyHistory: {},
    };
  }
  return JSON.parse(json);
};

export const recordDayCompletion = async (): Promise<StreakData> => {
  const streak = await loadStreak();
  const today = getTodayKey();

  if (streak.lastCompletedDate === today) return streak;

  const yesterday = format(
    new Date(Date.now() - 86400000),
    'yyyy-MM-dd'
  );

  const isConsecutive = streak.lastCompletedDate === yesterday;

  const newCurrentStreak = isConsecutive ? streak.currentStreak + 1 : 1;
  const newLongest = Math.max(newCurrentStreak, streak.longestStreak);

  const newStreak: StreakData = {
    currentStreak: newCurrentStreak,
    longestStreak: newLongest,
    lastCompletedDate: today,
    totalDaysCompleted: streak.totalDaysCompleted + 1,
    weeklyHistory: { ...streak.weeklyHistory, [today]: true },
  };

  await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(newStreak));
  return newStreak;
};

export const checkAndResetStreak = async (): Promise<StreakData> => {
  const streak = await loadStreak();
  const today = getTodayKey();
  const yesterday = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd');

  if (
    streak.lastCompletedDate &&
    streak.lastCompletedDate !== today &&
    streak.lastCompletedDate !== yesterday
  ) {
    const reset: StreakData = {
      ...streak,
      currentStreak: 0,
    };
    await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(reset));
    return reset;
  }

  return streak;
};

// ─── History ──────────────────────────────────────────────────────────────────

export const loadHistory = async (): Promise<DayRecord[]> => {
  const json = await AsyncStorage.getItem(KEYS.HISTORY);
  return json ? JSON.parse(json) : [];
};

export const saveDayRecord = async (record: DayRecord) => {
  const history = await loadHistory();
  const existing = history.findIndex((h) => h.date === record.date);
  if (existing >= 0) {
    history[existing] = record;
  } else {
    history.unshift(record);
  }
  await AsyncStorage.setItem(KEYS.HISTORY, JSON.stringify(history.slice(0, 90)));
};
