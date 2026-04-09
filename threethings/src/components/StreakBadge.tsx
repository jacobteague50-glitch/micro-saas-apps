import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';
import { StreakData } from '../storage/storage';
import { format, subDays } from 'date-fns';

interface StreakBadgeProps {
  streak: StreakData;
}

export const StreakBadge: React.FC<StreakBadgeProps> = ({ streak }) => {
  // Build last 7 days for dot display
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = subDays(new Date(), 6 - i);
    const key = format(d, 'yyyy-MM-dd');
    const label = format(d, 'EEEEE'); // M, T, W, etc.
    const done = streak.weeklyHistory?.[key] === true;
    const isToday = i === 6;
    return { key, label, done, isToday };
  });

  return (
    <View style={styles.container}>
      <View style={styles.streakRow}>
        <Text style={styles.flame}>🔥</Text>
        <Text style={styles.streakNumber}>{streak.currentStreak}</Text>
        <Text style={styles.streakLabel}>day streak</Text>
      </View>

      <View style={styles.dotsRow}>
        {days.map((d) => (
          <View key={d.key} style={styles.dotWrapper}>
            <View
              style={[
                styles.dot,
                d.done && styles.dotDone,
                d.isToday && !d.done && styles.dotToday,
              ]}
            />
            <Text style={[styles.dayLabel, d.isToday && styles.dayLabelToday]}>
              {d.label}
            </Text>
          </View>
        ))}
      </View>

      {streak.longestStreak > 0 && (
        <Text style={styles.bestStreak}>
          Best: {streak.longestStreak} days · Total: {streak.totalDaysCompleted} days won
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: theme.spacing.md,
  },
  flame: {
    fontSize: 24,
    marginRight: 6,
  },
  streakNumber: {
    color: theme.colors.streak,
    fontSize: theme.typography['3xl'],
    fontWeight: '900',
    marginRight: 6,
  },
  streakLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sm,
    fontWeight: '500',
    alignSelf: 'flex-end',
    paddingBottom: 4,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  dotWrapper: {
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.border,
  },
  dotDone: {
    backgroundColor: theme.colors.success,
  },
  dotToday: {
    backgroundColor: theme.colors.primary,
  },
  dayLabel: {
    color: theme.colors.textDim,
    fontSize: theme.typography.xs,
    fontWeight: '600',
  },
  dayLabelToday: {
    color: theme.colors.primary,
  },
  bestStreak: {
    color: theme.colors.textDim,
    fontSize: theme.typography.xs,
    marginTop: theme.spacing.xs,
  },
});
