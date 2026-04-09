import React, { useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { theme } from '../theme/theme';
import { TaskInput } from '../components/TaskInput';
import { CompletionBanner } from '../components/CompletionBanner';
import { StreakBadge } from '../components/StreakBadge';
import { useTasks } from '../hooks/useTasks';

export default function HomeScreen() {
  const {
    tasks,
    streak,
    isLoading,
    justCompleted,
    allDone,
    updateTaskText,
    toggleTask,
    resetDay,
  } = useTasks();

  const inputRefs = useRef<(TextInput | null)[]>([null, null, null]);
  const today = format(new Date(), 'EEEE, MMMM d');
  const completedCount = tasks.filter((t) => t.completed).length;

  const getMotivationalHeader = () => {
    if (allDone) return 'Day conquered. 👑';
    if (completedCount === 2) return 'One more. You got this.';
    if (completedCount === 1) return 'Keep going.';
    return "What matters today?";
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={resetDay}
              tintColor={theme.colors.primary}
            />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.date}>{today}</Text>
            <Text style={styles.headline}>{getMotivationalHeader()}</Text>
            <Text style={styles.subtitle}>
              {completedCount}/3 complete
            </Text>
          </View>

          {/* Streak */}
          {streak && streak.currentStreak > 0 && (
            <StreakBadge streak={streak} />
          )}

          {/* Completion Banner */}
          <CompletionBanner
            visible={justCompleted}
            streakCount={streak?.currentStreak ?? 1}
          />

          {/* Task Inputs */}
          <View style={styles.tasksContainer}>
            {tasks.map((task, index) => (
              <TaskInput
                key={task.id}
                task={task}
                index={index}
                onChangeText={updateTaskText}
                onToggle={toggleTask}
                inputRef={{ current: inputRefs.current[index] } as any}
                onSubmitEditing={() => {
                  const next = inputRefs.current[index + 1];
                  if (next) next.focus();
                }}
              />
            ))}
          </View>

          {/* Footer hint */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Only 3 things. That's the rule.{'\n'}Do these, and you win the day.
            </Text>
          </View>

          {/* Reset (only show if tasks have content) */}
          {tasks.some((t) => t.text.trim()) && !allDone && (
            <TouchableOpacity onPress={resetDay} style={styles.resetBtn}>
              <Text style={styles.resetText}>Reset today's tasks</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing['3xl'],
  },
  header: {
    marginBottom: theme.spacing.xl,
    paddingTop: theme.spacing.sm,
  },
  date: {
    color: theme.colors.textDim,
    fontSize: theme.typography.sm,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: theme.spacing.sm,
  },
  headline: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography['3xl'],
    fontWeight: '900',
    letterSpacing: -0.5,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.base,
    fontWeight: '500',
  },
  tasksContainer: {
    marginBottom: theme.spacing.lg,
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  footerText: {
    color: theme.colors.textDim,
    fontSize: theme.typography.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
  resetBtn: {
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  resetText: {
    color: theme.colors.danger,
    fontSize: theme.typography.sm,
    fontWeight: '600',
  },
});
