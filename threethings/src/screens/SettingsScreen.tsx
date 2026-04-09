import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from '../theme/theme';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const REMINDER_KEY = 'reminder_settings';

export default function SettingsScreen() {
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderHour, setReminderHour] = useState(8);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const json = await AsyncStorage.getItem(REMINDER_KEY);
    if (json) {
      const s = JSON.parse(json);
      setReminderEnabled(s.enabled);
      setReminderHour(s.hour ?? 8);
    }
  };

  const toggleReminder = async (value: boolean) => {
    if (value) {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission needed',
          'Please enable notifications in Settings to use daily reminders.'
        );
        return;
      }
      await scheduleReminder(reminderHour);
    } else {
      await Notifications.cancelAllScheduledNotificationsAsync();
    }
    setReminderEnabled(value);
    await AsyncStorage.setItem(
      REMINDER_KEY,
      JSON.stringify({ enabled: value, hour: reminderHour })
    );
  };

  const scheduleReminder = async (hour: number) => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "What are your 3 things today? 🎯",
        body: "Set them now before the day runs away.",
        sound: true,
      },
      trigger: {
        hour,
        minute: 0,
        repeats: true,
      },
    });
  };

  const changeHour = (h: number) => {
    setReminderHour(h);
    if (reminderEnabled) scheduleReminder(h);
    AsyncStorage.setItem(REMINDER_KEY, JSON.stringify({ enabled: reminderEnabled, hour: h }));
  };

  const formatHour = (h: number) => {
    const suffix = h >= 12 ? 'PM' : 'AM';
    const display = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${display}:00 ${suffix}`;
  };

  const hourOptions = [6, 7, 8, 9, 10, 11, 12];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Settings</Text>

        {/* Daily Reminder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Reminder</Text>

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.rowLabel}>Morning reminder</Text>
              <Text style={styles.rowSub}>
                Get nudged to set your 3 things
              </Text>
            </View>
            <Switch
              value={reminderEnabled}
              onValueChange={toggleReminder}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor="#fff"
            />
          </View>

          {reminderEnabled && (
            <View style={styles.hourPicker}>
              <Text style={styles.hourPickerLabel}>Reminder time:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.hourOptions}>
                  {hourOptions.map((h) => (
                    <TouchableOpacity
                      key={h}
                      onPress={() => changeHour(h)}
                      style={[
                        styles.hourOption,
                        reminderHour === h && styles.hourOptionSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.hourOptionText,
                          reminderHour === h && styles.hourOptionTextSelected,
                        ]}
                      >
                        {formatHour(h)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>The rule</Text>
            <Text style={styles.infoValue}>3 things. Every day.</Text>
          </View>
        </View>

        <View style={styles.philosophy}>
          <Text style={styles.philosophyText}>
            "If you only did three important things today,{'\n'}you won the day."
          </Text>
        </View>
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
  section: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
    overflow: 'hidden',
  },
  sectionTitle: {
    color: theme.colors.textDim,
    fontSize: theme.typography.xs,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  rowLeft: { flex: 1 },
  rowLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.base,
    fontWeight: '600',
  },
  rowSub: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.xs,
    marginTop: 2,
  },
  hourPicker: {
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  hourPickerLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.xs,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  hourOptions: { flexDirection: 'row', gap: theme.spacing.sm },
  hourOption: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  hourOptionSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  hourOptionText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sm,
    fontWeight: '600',
  },
  hourOptionTextSelected: { color: '#fff' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  infoLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sm,
    fontWeight: '500',
  },
  infoValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
    fontWeight: '600',
  },
  philosophy: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  philosophyText: {
    color: theme.colors.textDim,
    fontSize: theme.typography.sm,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 22,
  },
});
