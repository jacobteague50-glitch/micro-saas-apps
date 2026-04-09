import { useState, useEffect, useCallback } from 'react';
import {
  Task,
  StreakData,
  loadTodayState,
  saveTodayTasks,
  resetTodayTasks,
  getTodayKey,
  loadStreak,
  recordDayCompletion,
  checkAndResetStreak,
  saveDayRecord,
  getDefaultTasks,
} from '../storage/storage';

export interface UseTasksReturn {
  tasks: Task[];
  streak: StreakData | null;
  isLoading: boolean;
  justCompleted: boolean;
  allDone: boolean;
  updateTaskText: (id: string, text: string) => void;
  toggleTask: (id: string) => Promise<void>;
  resetDay: () => Promise<void>;
}

export const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>(getDefaultTasks());
  const [streak, setStreak] = useState<StreakData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [justCompleted, setJustCompleted] = useState(false);

  const allDone = tasks.every((t) => t.completed && t.text.trim().length > 0);

  useEffect(() => {
    initState();
  }, []);

  const initState = async () => {
    setIsLoading(true);
    try {
      const { tasks: stored, storedDate } = await loadTodayState();
      const today = getTodayKey();

      if (storedDate !== today) {
        const fresh = await resetTodayTasks();
        setTasks(fresh);
      } else {
        setTasks(stored);
      }

      const updatedStreak = await checkAndResetStreak();
      setStreak(updatedStreak);
    } catch (e) {
      console.error('Failed to load tasks', e);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTaskText = useCallback(
    (id: string, text: string) => {
      setTasks((prev) => {
        const updated = prev.map((t) => (t.id === id ? { ...t, text } : t));
        saveTodayTasks(updated);
        return updated;
      });
    },
    []
  );

  const toggleTask = useCallback(
    async (id: string) => {
      const task = tasks.find((t) => t.id === id);
      if (!task || !task.text.trim()) return;

      const updated = tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      setTasks(updated);
      await saveTodayTasks(updated);

      const nowAllDone = updated.every(
        (t) => t.completed && t.text.trim().length > 0
      );

      if (nowAllDone && !justCompleted) {
        setJustCompleted(true);
        const newStreak = await recordDayCompletion();
        setStreak(newStreak);
        await saveDayRecord({
          date: getTodayKey(),
          tasks: updated,
          allCompleted: true,
          completedAt: new Date().toISOString(),
        });
        setTimeout(() => setJustCompleted(false), 3000);
      }
    },
    [tasks, justCompleted]
  );

  const resetDay = useCallback(async () => {
    const fresh = await resetTodayTasks();
    setTasks(fresh);
    setJustCompleted(false);
  }, []);

  return {
    tasks,
    streak,
    isLoading,
    justCompleted,
    allDone,
    updateTaskText,
    toggleTask,
    resetDay,
  };
};
