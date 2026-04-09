import React, { useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';
import { Task } from '../storage/storage';

interface TaskInputProps {
  task: Task;
  index: number;
  onChangeText: (id: string, text: string) => void;
  onToggle: (id: string) => void;
  onSubmitEditing?: () => void;
  inputRef?: React.RefObject<TextInput>;
}

const NUMBER_LABELS = ['ONE', 'TWO', 'THREE'];

export const TaskInput: React.FC<TaskInputProps> = ({
  task,
  index,
  onChangeText,
  onToggle,
  onSubmitEditing,
  inputRef,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleToggle = async () => {
    if (!task.text.trim()) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.96,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
    onToggle(task.id);
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={[styles.card, task.completed && styles.cardCompleted]}>
        <Text style={styles.numberLabel}>{NUMBER_LABELS[index]}</Text>

        <TextInput
          ref={inputRef}
          style={[styles.input, task.completed && styles.inputCompleted]}
          value={task.text}
          onChangeText={(text) => onChangeText(task.id, text)}
          placeholder="What matters most today?"
          placeholderTextColor={theme.colors.textDim}
          returnKeyType="next"
          onSubmitEditing={onSubmitEditing}
          blurOnSubmit={false}
          maxLength={120}
          editable={!task.completed}
          multiline={false}
        />

        <TouchableOpacity
          onPress={handleToggle}
          style={[
            styles.checkButton,
            task.completed && styles.checkButtonDone,
            !task.text.trim() && styles.checkButtonDisabled,
          ]}
          activeOpacity={0.7}
        >
          {task.completed ? (
            <Text style={styles.checkMark}>✓</Text>
          ) : (
            <View style={styles.checkEmpty} />
          )}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    minHeight: 72,
  },
  cardCompleted: {
    backgroundColor: theme.colors.successDim,
    borderColor: theme.colors.success + '40',
  },
  numberLabel: {
    color: theme.colors.primary,
    fontSize: theme.typography.xs,
    fontWeight: '700',
    letterSpacing: 1.5,
    width: 42,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.base,
    fontWeight: '500',
    paddingHorizontal: theme.spacing.sm,
    lineHeight: 22,
  },
  inputCompleted: {
    color: theme.colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  checkButton: {
    width: 28,
    height: 28,
    borderRadius: theme.radius.full,
    borderWidth: 2,
    borderColor: theme.colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing.sm,
  },
  checkButtonDone: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
  },
  checkButtonDisabled: {
    borderColor: theme.colors.border,
    opacity: 0.4,
  },
  checkEmpty: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  checkMark: {
    color: '#000',
    fontSize: 14,
    fontWeight: '800',
  },
});
