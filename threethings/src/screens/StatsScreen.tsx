import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format, parseISO } from 'date-fns';
import { theme } from '../theme/theme';
import { loadStreak, loadHistory, StreakData, DayRecord } from '../storage/storage';

export default function StatsScreen() {
  const [streak, setStreak] = useState<StreakData | null>(null);
  const [history, setHistory] = useState<DayRecord[]>([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const [s, h] = await Promise.all([loadStreak(), loadHistory()]);
    setStreak(s);
    setHistory(h.slice(0, 30));
  };

  const winRate =
    history.length > 0
      ? Math.round(
          (history.filter((d) => d.allCompleted).length / history.length) * 100
        )
      : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Your Stats</Text>

        {/* Summary Cards */}
        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <Text style={styles.cardValue}>{streak?.currentStreak ?? 0}</Text>
            <Text style={styles.cardLabel}>Current{'\n'}Streak</Text>
            <Text style={styles.cardEmoji}>🔥</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardValue}>{streak?.longestStreak ?? 0}</Text>
            <Text style={styles.cardLabel}>Longest{'\n'}Streak</Text>
            <Text style={styles.cardEmoji}>🏆</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardValue}>{winRate}%</Text>
            <Text style={styles.cardLabel}>Win{'\n'}Rate</Text>
            <Text style={styles.cardEmoji}>📈</Text>
          </View>
        </View>

        <View style={styles.cardFull}>
          <Text style={styles.cardValueLg}>{streak?.totalDaysCompleted ?? 0}</Text>
          <Text style={styles.cardLabelLg}>Total days won</Text>
        </View>

        {/* Recent History */}
        <Text style={styles.sectionTitle}>Recent Days</Text>
        {history.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Complete your first 3 things to see history here.
            </Text>
          </View>
        ) : (
          history.map((record) => (
            <View
              key={record.date}
              style={[
                styles.historyRow,
                record.allCompleted && styles.historyRowDone,
              ]}
            >
              <View style={styles.historyLeft}>
                <Text style={styles.historyDate}>
                  {format(parseISO(record.date), 'EEE, MMM d')}
                </Text>
                <Text style={styles.historyTasks}>
                  {record.tasks
                    .filter((t) => t.text.trim())
                    .map((t) => `• ${t.text}`)
                    .join('\n')}
                </Text>
              </View>
              <Text style={styles.historyBadge}>
                {record.allCompleted ? '✓' : `${record.tasks.filter(t => t.completed).length}/3`}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1 },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing['3xl'] },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography['2xl'],
    fontWeight: '900',
    marginBottom: theme.spacing.xl,
    paddingTop: theme.spacing.sm,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  card: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography['2xl'],
    fontWeight: '900',
  },
  cardLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.xs,
    textAlign: 'center',
    marginTop: 2,
    lineHeight: 15,
  },
  cardEmoji: { fontSize: 18, marginTop: 4 },
  cardFull: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.xl,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.md,
  },
  cardValueLg: {
    color: theme.colors.primary,
    fontSize: theme.typography['4xl'],
    fontWeight: '900',
  },
  cardLabelLg: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.base,
    fontWeight: '500',
    alignSelf: 'flex-end',
    paddingBottom: 8,
  },
  sectionTitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sm,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: theme.spacing.md,
  },
  emptyState: { alignItems: 'center', paddingVertical: theme.spacing.xl },
  emptyText: {
    color: theme.colors.textDim,
    fontSize: theme.typography.sm,
    textAlign: 'center',
  },
  historyRow: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  historyRowDone: {
    borderColor: theme.colors.success + '30',
    backgroundColor: theme.colors.successDim,
  },
  historyLeft: { flex: 1 },
  historyDate: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
    fontWeight: '700',
    marginBottom: 4,
  },
  historyTasks: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.xs,
    lineHeight: 18,
  },
  historyBadge: {
    color: theme.colors.success,
    fontSize: theme.typography.lg,
    fontWeight: '800',
    marginLeft: theme.spacing.sm,
  },
});
