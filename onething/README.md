# One Thing — Claude Desktop Handoff Prompt

Copy everything below the line and paste it directly into Claude Desktop to continue this project.

---

## 📋 PASTE THIS INTO CLAUDE DESKTOP:

```
I have a React Native / Expo app called One Thing that is partially built and needs to be completed for Apple App Store submission. Here is every detail you need to take over.

---

## WHAT THIS APP IS

One Thing is a habit tracker with a strict rule: you can only track ONE metric. You choose it on setup (e.g. push-ups, pages read, glasses of water, minutes of focus), set a daily goal, and log your number every day. The app builds a streak. Nothing else. No multiple habits, no categories, no complicated dashboards.

Tagline: "One metric. One streak. One win."
Target user: people who start habit trackers, add 12 habits, and quit by day 5.
Pricing: Free with optional $1.99/mo Pro.
App Store category: Health & Fitness.

---

## TECH STACK

- React Native with Expo SDK 51
- TypeScript
- AsyncStorage (all data is local, no backend needed)
- expo-haptics, expo-notifications
- date-fns for date handling
- react-native-svg, victory-native (for chart on stats screen)

---

## WHAT HAS ALREADY BEEN BUILT

src/theme/theme.ts        — full dark design system (primary: #FF6B35 orange)
src/storage/storage.ts    — MetricConfig, DayLog, StreakInfo types + all AsyncStorage logic
src/screens/SetupScreen.tsx  — first-run screen where user picks their one metric (emoji, name, unit, goal, color)
src/screens/HomeScreen.tsx   — daily logging screen (big streak circle, log input, 7-day dots, progress bar)
App.tsx                      — root: shows SetupScreen if no metric saved, HomeScreen if metric exists
app.json                     — Expo config, bundle ID: com.onething.app
package.json                 — all dependencies
eas.json                     — EAS Build config (needs Apple credentials)
tsconfig.json                — TypeScript config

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

### 2. Stats Screen (src/screens/StatsScreen.tsx) — MISSING, needs to be built
A screen showing:
- A 30-day bar chart using victory-native (each bar = daily value logged, colored if goal met)
- Current streak, longest streak, total days logged cards
- Best single day (highest value ever logged)
- Average value over last 30 days
- Scrollable list of recent log history (date + value + goal met checkmark)
Navigation: add this as a second tab "Stats" in App.tsx alongside the home screen.

### 3. Daily Reminder Notification
In HomeScreen.tsx or a new SettingsScreen.tsx, add a toggle to schedule a daily local notification at a user-chosen time (default 8am) that says:
"Time to log your [metric name]! Keep the streak alive 🔥"
Use expo-notifications. Save preference to AsyncStorage.

### 4. App Icon (1024×1024 PNG — assets/icon.png)
Design concept: Deep dark background (#080810). A single bold orange circle (#FF6B35) in the center — like a sun rising or a single glowing orb. Clean, minimal, striking. No text.

### 5. Splash Screen (2048×2048 PNG — assets/splash.png)
Dark background (#080810). App name "One Thing" in white, large bold type, centered. A single orange dot below the text.

### 6. adaptive-icon.png (1024×1024 — assets/adaptive-icon.png)
Same as icon safe zone for Android.

### 7. Privacy Policy (assets/privacy-policy.html)
Simple HTML page:
- No personal data collected
- All data stays on device
- No analytics, no ads, no tracking
- Contact: [USER FILLS IN EMAIL]

### 8. Change Metric Flow
Currently tapping "Change my metric" in HomeScreen calls onReset() which wipes everything. Add a confirmation Alert first:
Alert.alert("Start over?", "This will delete your current streak and all logged data. Are you sure?", [Cancel, Confirm])
Only call clearAll() if user confirms.

### 9. Widget support (iOS Home Screen widget)
Add an expo config plugin or note in README explaining how to add a simple iOS widget showing:
- Current streak number
- Today's logged value vs goal
- "Log now" deep link

### 10. eas.json placeholders — add inline comments explaining where to find each value:
- YOUR_APPLE_ID@email.com → "Your Apple ID login email (the one you use at developer.apple.com)"
- YOUR_APP_STORE_CONNECT_APP_ID → "Found in App Store Connect → My Apps → [Your App] → App Information → Apple ID (a 10-digit number)"
- YOUR_APPLE_TEAM_ID → "Found at developer.apple.com/account → Membership → Team ID (10 characters)"

### 11. SUBMISSION_CHECKLIST.md
Step-by-step from clone to live on App Store.

---

## APP STORE LISTING COPY (use this exactly)

Name: One Thing: Daily Habit Streak
Subtitle: One metric. One streak. One win.
Category: Health & Fitness
Keywords: habit, streak, tracker, one habit, minimalist, daily, goal, fitness, wellness, focus

Description:
The habit tracker that only lets you track ONE thing.

Pick your one metric. Log it every day. Watch your streak grow.

That's the entire app.

Most habit trackers fail because you add 12 habits on day one and abandon them all by day 5. One Thing won't let you do that. You choose ONE thing — push-ups, pages read, glasses of water, minutes of meditation, steps walked — and you track ONLY that.

Every day you log your number. Your streak grows. Simple.

FEATURES:
• Choose any metric with a custom name, unit, and goal
• Satisfying streak counter and dot chain
• 7-day visual history
• Personal bests and total days logged
• Custom emoji and color for your metric
• One-tap daily logging
• 30-day progress chart

PHILOSOPHY:
"The person who chases two rabbits catches neither."
Pick one thing. Be obsessed with it. Watch it compound.

---

## DESIGN SYSTEM

Background: #080810
Surface: #10101C
Primary: #FF6B35 (orange)
Primary Dim: #3A1A0C
Accent: #FFD166 (gold)
Success: #06D6A0
Text Primary: #FFFFFF
Text Secondary: #8B8BA8
Text Dim: #3D3D5C
Border: #1C1C30
Font: System default, weights 900/700/600/500
Radius: 16px cards, 9999 pills

---

Please complete all 11 items above, starting with babel.config.js. For any new screens, match the existing design system exactly. For image assets, provide a detailed AI image generation prompt if you cannot generate the image directly.
```
