import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';

interface CompletionBannerProps {
  visible: boolean;
  streakCount: number;
}

export const CompletionBanner: React.FC<CompletionBannerProps> = ({
  visible,
  streakCount,
}) => {
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    if (visible) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Animated.parallel([
        Animated.spring(opacityAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 60,
          friction: 8,
        }),
        Animated.spring(translateYAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 60,
          friction: 8,
        }),
      ]).start();
    } else {
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      translateYAnim.setValue(30);
    }
  }, [visible]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: opacityAnim,
          transform: [{ translateY: translateYAnim }],
        },
      ]}
      pointerEvents="none"
    >
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Day Complete!</Text>
      <Text style={styles.subtitle}>
        {streakCount > 1
          ? `${streakCount} day streak — keep going!`
          : 'Your first win. Day 1 of many.'}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.successDim,
    borderWidth: 1,
    borderColor: theme.colors.success + '60',
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  emoji: {
    fontSize: 36,
    marginBottom: theme.spacing.sm,
  },
  title: {
    color: theme.colors.success,
    fontSize: theme.typography.xl,
    fontWeight: '800',
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sm,
    textAlign: 'center',
  },
});
