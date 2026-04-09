# Brutal AM — Claude Desktop Handoff Prompt

Copy everything below the line and paste it directly into Claude Desktop to continue this project.

---

## 📋 PASTE THIS INTO CLAUDE DESKTOP:

```
I have a React Native / Expo app called Brutal AM that is partially built and needs to be completed for Apple App Store submission. Here is every detail you need to take over.

---

## WHAT THIS APP IS

Brutal AM is an alarm clock that you CANNOT snooze. The only way to dismiss the alarm is to complete a set of push-ups. Place your phone on the floor face-up. Do push-ups over it. The accelerometer counts your reps automatically. When you hit your target, the alarm stops.

Tagline: "Do push-ups. Dismiss alarm. No snooze."
Target user: chronic oversleepers, anyone who sets 5 alarms and hits snooze on all of them.
Pricing: Free with optional $3.99/mo Pro (camera-based detection, streak insurance, friend challenges).
App Store category: Health & Fitness.

---

## TECH STACK

- React Native with Expo SDK 51
- TypeScript
- expo-sensors (Accelerometer for push-up detection)
- expo-notifications (alarm scheduling)
- expo-av (alarm sound playback)
- expo-haptics
- expo-keep-awake (screen stays on during alarm)
- expo-camera (Pro feature, camera-based rep counting)
- AsyncStorage (all streak/alarm data stored locally)
- React Navigation (stack navigator)
- date-fns

---

## WHAT HAS ALREADY BEEN BUILT

src/theme/theme.ts             — full dark design system (primary danger red: #FF3B30)
src/storage/storage.ts         — AlarmConfig, WakeRecord, StreakInfo types + all storage logic
src/utils/pushUpDetector.ts    — PushUpDetector class (accelerometer-based) + CameraPushUpDetector class (camera-based skeleton)
src/screens/AlarmListScreen.tsx  — main screen listing all alarms with toggle switches
src/screens/EditAlarmScreen.tsx  — create/edit alarm (hour/minute picker, day-of-week, rep count 5–50)
src/screens/DismissScreen.tsx    — the alarm ringing screen with live rep counter, progress bar, skip button
App.tsx                          — stack navigator (AlarmList → EditAlarm → Dismiss)
app.json                         — Expo config, bundle ID: com.brutalAM.app
package.json                     — all dependencies
eas.json                         — EAS Build config (needs Apple credentials)
tsconfig.json                    — TypeScript config

---

## WHAT STILL NEEDS TO BE DONE

Please complete ALL of the following:

### 1. babel.config.js (REQUIRED to run)
Create this file in the root:
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-reanimated/plugin'],
  };
};

### 2. Alarm Sound (assets/alarm.mp3)
The app needs a real alarm sound file. Either:
a) Provide instructions for downloading a royalty-free alarm sound and placing it at assets/alarm.mp3
b) Write the expo-av code to use the system default alarm sound on iOS
In DismissScreen.tsx, the Vibration.vibrate() call works but there is no audio. Add expo-av Audio.Sound playback that loops until dismissed. The sound should play even when the phone is on silent (use Audio.setAudioModeAsync with playsInSilentModeIOS: true).

### 3. Stats / History Screen (src/screens/StatsScreen.tsx) — MISSING
Build a screen showing:
- Current wake streak + longest wake streak
- Total push-ups done all time (big number, e.g. "3,441 push-ups")
- Recent wake history list: date, alarm time, reps completed
- Average reps per morning
Add this as a new tab in App.tsx. The current App.tsx uses a stack navigator — convert it to a bottom tab navigator with two tabs: "Alarms" (current stack) and "History" (new StatsScreen).

### 4. Deep Link from Notification to DismissScreen
Currently when the alarm notification fires, it shows a banner but doesn't auto-open DismissScreen. Fix this:
- In App.tsx, add a Notifications.addNotificationResponseReceivedListener
- When a notification with data.alarmId is tapped, navigate to DismissScreen with the alarm's repsRequired and time data
- Use a navigationRef (React.createRef) to enable navigation from outside component tree

### 5. Background Audio
On iOS, the alarm must play even when the app is in the background. Add UIBackgroundModes: ["audio"] to app.json (already there) and ensure expo-av is configured to continue playing in background mode.

### 6. App Icon (1024×1024 PNG — assets/icon.png)
Design concept: Pure black background. A bold red alarm clock icon (#FF3B30) with a cracked or shattered appearance — like something aggressive and uncompromising. Or: a red fist punching upward. Dark, intense, memorable. No text.

### 7. Splash Screen (2048×2048 PNG — assets/splash.png)
Black background. "Brutal AM" in aggressive bold white type (slightly condensed). Red underline or accent. Centered. Threatening energy.

### 8. adaptive-icon.png (1024×1024 — assets/adaptive-icon.png)
Safe zone version of icon.

### 9. Privacy Policy (assets/privacy-policy.html)
Simple HTML:
- No personal data collected
- All alarm and streak data stored locally on device
- Camera (Pro only) — video never leaves device, detection runs locally
- No analytics, no tracking, no ads
- Contact: [USER FILLS IN EMAIL]

### 10. Streak screen motivational copy
In AlarmListScreen.tsx, when streak.current >= 7, add a special message below the streak banner:
- 7 days: "One week. You are not the person you were last Monday."
- 14 days: "Two weeks. This is who you are now."
- 30 days: "30 days. Legendary."
- 100 days: "100 days. You are built different."

### 11. "Coward mode" shame screen
Currently the skip button in DismissScreen says "Skip (coward mode 😔)" and just calls handleDismiss. Improve this:
- Show a modal confirmation: "Are you sure? This breaks your streak." with options [Skip anyway] [Do the push-ups]
- If they skip, show a red "Skipped 😔" badge on that day in history

### 12. eas.json placeholders — annotate exactly where to find each value.

### 13. SUBMISSION_CHECKLIST.md — step-by-step from install to live on App Store.

---

## APP STORE LISTING COPY (use this exactly)

Name: Brutal AM: Push-Up Alarm
Subtitle: Do push-ups. Dismiss alarm. No snooze.
Category: Health & Fitness
Keywords: alarm, push-ups, wake up, morning, exercise, sleep, fitness, no snooze, habit, morning routine

Description:
The alarm you literally cannot snooze.

Brutal AM only turns off after you complete real push-ups. No fake taps. No rolling over. No "just 5 more minutes."

Place your phone on the floor. Do push-ups over it. The accelerometer counts your reps automatically. Alarm stops when you hit your goal.

BEFORE BRUTAL AM:
7 alarms. 7 snoozes. Scrolling half-asleep. Rushing out the door feeling like a failure.

AFTER BRUTAL AM:
1 alarm. 10 push-ups. Fully awake. A small win before your day even starts.

FEATURES:
• Multiple alarms with custom schedules
• Accelerometer-based push-up counting (works offline, no camera needed)
• Choose 5–50 reps to dismiss
• Repeat by day of week
• Wake streak — track how many mornings you've won
• Total reps counter (you've done 3,400 push-ups this year)
• "Coward mode" skip button (it judges you)

THE SCIENCE:
Even 5–10 reps of exercise immediately after waking raises heart rate, core temperature, oxygen delivery, and dopamine. The alarm becomes the trigger. Push-ups become the habit.

Start with 5 reps. It's enough to break the snooze loop.

---

## DESIGN SYSTEM

Background: #0D0D0D
Surface: #161616
Primary / Danger: #FF3B30 (iOS red)
Danger Dim: #2D0A08
Success: #30D158
Text Primary: #FFFFFF
Text Secondary: #8E8E93
Text Dim: #3A3A3C
Border: #2C2C2E
Font weights: 900 headlines, 700 labels
Radius: 16 cards, 9999 pills

---

Please complete all 13 items above, starting with babel.config.js. Match the existing design system for all new screens. For images, provide AI image generation prompts if you cannot generate files directly.
```
