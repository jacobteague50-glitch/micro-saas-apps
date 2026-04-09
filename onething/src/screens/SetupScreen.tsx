import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';
import { MetricConfig, saveMetric } from '../storage/storage';

const EMOJI_OPTIONS = ['💪', '🏃', '📚', '🧘', '💧', '🥗', '😴', '✍️', '🎯', '🧠', '🚴', '🎸'];
const COLOR_OPTIONS = ['#FF6B35', '#06D6A0', '#FFD166', '#8B5CF6', '#3B82F6', '#EC4899'];

interface SetupScreenProps {
  onComplete: (config: MetricConfig) => void;
}

export default function SetupScreen({ onComplete }: SetupScreenProps) {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');
  const [goal, setGoal] = useState('');
  const [emoji, setEmoji] = useState('🎯');
  const [color, setColor] = useState(theme.colors.primary);

  const isValid = name.trim().length > 0 && unit.trim().length > 0 && Number(goal) > 0;

  const handleStart = async () => {
    if (!isValid) return;
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const config: MetricConfig = {
      name: name.trim(),
      unit: unit.trim(),
      goal: Number(goal),
      emoji,
      color,
    };
    await saveMetric(config);
    onComplete(config);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Hero */}
          <View style={styles.hero}>
            <Text style={styles.heroEmoji}>{emoji}</Text>
            <Text style={styles.heroTitle}>Pick Your One Thing</Text>
            <Text style={styles.heroSub}>
              One metric. One streak. One daily win.{'\n'}That's all it takes.
            </Text>
          </View>

          {/* Emoji picker */}
          <Text style={styles.label}>Choose an icon</Text>
          <View style={styles.emojiRow}>
            {EMOJI_OPTIONS.map((e) => (
              <TouchableOpacity
                key={e}
                onPress={() => setEmoji(e)}
                style={[styles.emojiBtn, emoji === e && styles.emojiBtnSelected]}
              >
                <Text style={styles.emojiText}>{e}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Name */}
          <Text style={styles.label}>What are you tracking?</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Push-ups, Pages read, Glasses of water"
            placeholderTextColor={theme.colors.textDim}
            maxLength={40}
            returnKeyType="next"
          />

          {/* Unit */}
          <Text style={styles.label}>Unit of measurement</Text>
          <TextInput
            style={styles.input}
            value={unit}
            onChangeText={setUnit}
            placeholder="e.g. reps, pages, glasses, minutes"
            placeholderTextColor={theme.colors.textDim}
            maxLength={20}
            returnKeyType="next"
          />

          {/* Goal */}
          <Text style={styles.label}>Daily goal</Text>
          <TextInput
            style={styles.input}
            value={goal}
            onChangeText={setGoal}
            placeholder="e.g. 30"
            placeholderTextColor={theme.colors.textDim}
            keyboardType="number-pad"
            maxLength={5}
            returnKeyType="done"
          />

          {/* Color */}
          <Text style={styles.label}>Pick a color</Text>
          <View style={styles.colorRow}>
            {COLOR_OPTIONS.map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setColor(c)}
                style={[
                  styles.colorBtn,
                  { backgroundColor: c },
                  color === c && styles.colorBtnSelected,
                ]}
              />
            ))}
          </View>

          {/* Preview */}
          {isValid && (
            <View style={[styles.preview, { borderColor: color + '60' }]}>
              <Text style={styles.previewLabel}>YOUR STREAK WILL TRACK</Text>
              <Text style={styles.previewValue} numberOfLines={1}>
                {emoji} {name} · {goal} {unit}/day
              </Text>
            </View>
          )}

          {/* CTA */}
          <TouchableOpacity
            style={[styles.cta, !isValid && styles.ctaDisabled, { backgroundColor: color }]}
            onPress={handleStart}
            disabled={!isValid}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaText}>Start My Streak →</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  flex: { flex: 1 },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing['3xl'] },
  hero: { alignItems: 'center', paddingVertical: theme.spacing.xl, marginBottom: theme.spacing.lg },
  heroEmoji: { fontSize: 56, marginBottom: theme.spacing.md },
  heroTitle: {
    color: theme.colors.textPrimary, fontSize: theme.typography['2xl'],
    fontWeight: '900', marginBottom: theme.spacing.sm, textAlign: 'center',
  },
  heroSub: {
    color: theme.colors.textSecondary, fontSize: theme.typography.sm,
    textAlign: 'center', lineHeight: 22,
  },
  label: {
    color: theme.colors.textDim, fontSize: theme.typography.xs, fontWeight: '700',
    letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.lg,
  },
  input: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    borderWidth: 1, borderColor: theme.colors.border,
    color: theme.colors.textPrimary, fontSize: theme.typography.base,
    padding: theme.spacing.md, fontWeight: '500',
  },
  emojiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  emojiBtn: {
    width: 48, height: 48, borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface, borderWidth: 1,
    borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center',
  },
  emojiBtnSelected: { borderColor: theme.colors.primary, backgroundColor: theme.colors.primaryDim },
  emojiText: { fontSize: 24 },
  colorRow: { flexDirection: 'row', gap: theme.spacing.md },
  colorBtn: { width: 36, height: 36, borderRadius: 18 },
  colorBtnSelected: { borderWidth: 3, borderColor: '#fff' },
  preview: {
    marginTop: theme.spacing.xl, backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg, padding: theme.spacing.md,
    borderWidth: 1,
  },
  previewLabel: {
    color: theme.colors.textDim, fontSize: theme.typography.xs,
    fontWeight: '700', letterSpacing: 1, marginBottom: theme.spacing.xs,
  },
  previewValue: {
    color: theme.colors.textPrimary, fontSize: theme.typography.lg, fontWeight: '700',
  },
  cta: {
    marginTop: theme.spacing.xl, borderRadius: theme.radius.full,
    padding: theme.spacing.md, alignItems: 'center',
  },
  ctaDisabled: { opacity: 0.4 },
  ctaText: { color: '#fff', fontSize: theme.typography.lg, fontWeight: '800' },
});
