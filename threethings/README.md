# ThreeThings — Claude Desktop Handoff Prompt

Copy everything below the line and paste it directly into Claude Desktop to continue this project.

---

## 📋 PASTE THIS INTO CLAUDE DESKTOP:

```
I have a React Native / Expo app called ThreeThings that is partially built and needs to be completed for Apple App Store submission. Here is every detail you need to take over.

---

## WHAT THIS APP IS

ThreeThings is a minimalist daily productivity app. The entire concept: every morning you write 3 tasks that matter today. Complete all 3 and you win the day. A streak tracks how many days in a row you've won. That's the whole app — no tags, no priorities, no projects. Just 3 things.

Target user: anyone overwhelmed by bloated to-do apps.
Pricing: Free with optional $2.99/mo Pro (streaks, weekly summary, recurring tasks).
App Store category: Productivity.

---

## TECH STACK

- React Native with Expo SDK 51
- TypeScript
- AsyncStorage (all data is local, no backend needed)
- expo-haptics, expo-notifications
- React Navigation (bottom tabs)
- date-fns for date handling

---

## WHAT HAS ALREADY BEEN BUILT

All source files are complete and production-ready:

src/theme/theme.ts          — full design system (dark theme, colors, spacing, typography)
src/storage/storage.ts      — all AsyncStorage logic (tasks, streaks, history, daily reset)
src/hooks/useTasks.ts       — main state hook (load, toggle, update, reset, streak logic)
src/components/TaskInput.tsx         — individual task row with animated checkbox
src/components/CompletionBanner.tsx  — celebration banner when all 3 tasks done
src/components/StreakBadge.tsx       — 7-day dot chain + streak counter
src/screens/HomeScreen.tsx   — main daily task screen
src/screens/StatsScreen.tsx  — history, win rate, longest streak
src/screens/SettingsScreen.tsx — daily reminder notification toggle + time picker
App.tsx                      — bottom tab navigator (Today / Stats / Settings)
app.json                     — Expo config with iOS bundle ID com.threethings.app
package.json                 — all dependencies listed
eas.json                     — EAS Build config (needs Apple credentials filled in)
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

### 2. App Icon (1024×1024 PNG — assets/icon.png)
Design and generate (or write a detailed Midjourney/DALL-E prompt for) the app icon.
Concept: Dark background (#0A0A0F). Three clean white squares or dots arranged vertically with a subtle checkmark or completion glow on the third one. Minimal, modern, slightly glowing. No text on icon.

### 3. Splash Screen (2048×2048 PNG — assets/splash.png)
Same dark background. App name "ThreeThings" in white bold type, centered. Three subtle dots below it.

### 4. adaptive-icon.png (1024×1024 — assets/adaptive-icon.png)
Same as icon but safe zone only (for Android).

### 5. notification-icon.png (96×96 white PNG — assets/notification-icon.png)
Simple white version of the icon for Android notifications.

### 6. Privacy Policy (assets/privacy-policy.html)
Create a simple HTML privacy policy page. Key facts:
- No personal data collected
- All data stored locally on device only
- No analytics, no tracking, no ads
- Contact: [USER FILLS IN EMAIL]

### 7. App Store Screenshots — write descriptions for 4 screenshots in sequence:
The user will need to take these on an iPhone 15 Pro Max simulator:
Screenshot 1: Home screen, tasks partially filled in (2 of 3 done)
Screenshot 2: All 3 tasks checked, completion banner showing "Day Complete! 🎉"
Screenshot 3: Stats screen showing a 14-day streak
Screenshot 4: Settings screen with reminder toggle on

### 8. Missing Pro features (implement these for the Pro tier):
- Recurring tasks (a task that pre-fills every day e.g. "Drink 8 glasses of water")
- Streak freeze (one get-out-of-jail-free per month)
- Weekly email summary (simple mailto: link that composes summary)
- In-app purchase setup using expo-in-app-purchases or RevenueCat

### 9. eas.json — fill in placeholders:
The eas.json has these placeholders that the user needs to fill:
- YOUR_APPLE_ID@email.com
- YOUR_APP_STORE_CONNECT_APP_ID
- YOUR_APPLE_TEAM_ID
Add a comment next to each explaining exactly where to find each value.

### 10. Final submission checklist (create SUBMISSION_CHECKLIST.md):
Write a step-by-step checklist covering:
- npm install
- expo start (test locally)
- Fill in eas.json credentials
- eas login
- eas build --platform ios --profile production
- Create App Store Connect listing
- Upload screenshots
- Set price to Free
- Add privacy policy URL
- Submit for review

---

## APP STORE LISTING COPY (already written — use this exactly)

Name: ThreeThings: Daily Focus
Subtitle: 3 tasks. That's the rule.
Category: Productivity
Keywords: focus, productivity, todo, tasks, minimalist, daily, planner, habit, streak, simple

Description:
Stop managing your to-do list. Start winning your day.

ThreeThings is the simplest productivity app ever made. Every morning, you write down 3 things that matter today. That's it. No tags, no priorities, no color-coding. Just three things.

Complete them? You win the day.
Build a streak? You build a habit.
Miss a day? Tomorrow is day one again.

FEATURES:
• 3 daily tasks — automatically resets at midnight
• Streak tracking — see how many days you've won
• 7-day dot chain — your visual proof of consistency
• Daily reminder notification
• Weekly win rate

THE PHILOSOPHY:
Productivity experts agree: 3-5 important tasks per day is the optimal number. Stop with the 47-item lists. Do 3 things.

No account required. No sync. No bloat. Just 3 things.

---

## DESIGN SYSTEM (use these exact values for any new UI)

Background: #0A0A0F
Surface: #13131A
Primary/Accent: #6C63FF
Success: #4ADE80
Text Primary: #FFFFFF
Text Secondary: #9CA3AF
Text Dim: #4B5563
Streak color: #FF7043
Border: #1F2937
Font weights: 900 for headlines, 700 for labels, 500 for body
Border radius: 16px for cards, 9999 for pills

---

Please complete all 10 items above. Start with babel.config.js (so the app can run), then work through each item in order. For images, provide either the actual file or a detailed generation prompt I can use with an AI image generator.
```
