# Burn Circle — Claude Desktop Handoff Prompt

Copy everything below the line and paste it directly into Claude Desktop to continue this project.

---

## 📋 PASTE THIS INTO CLAUDE DESKTOP:

```
I have a React Native / Expo app called Burn Circle that is partially built and needs to be completed for Apple App Store submission. Here is every detail you need to take over.

---

## WHAT THIS APP IS

Burn Circle is a private social fitness accountability app. You create or join a small group (max 10 friends). Every day you work out, you take a photo — sweaty selfie, gym setup, whatever proves you showed up — and post it to your circle. Your friends react with 🔥. Your streak grows. If you miss a day, your streak breaks. That's it.

The key differentiator: this is NOT a public social network. It's your private circle of people whose opinion actually matters to you.

Tagline: "Your circle keeps you honest."
Target user: people who struggle with workout consistency and want close-friend accountability without the performance of Instagram.
Pricing: Free (Supabase backend handles storage).
App Store category: Health & Fitness.
Backend: Supabase (PostgreSQL + Storage + Auth).

---

## TECH STACK

- React Native with Expo SDK 51
- TypeScript
- Supabase (auth, database, file storage) — @supabase/supabase-js
- expo-camera, expo-image-picker (workout photo capture)
- expo-image (for fast image rendering)
- expo-notifications (push notifications when crew posts)
- expo-haptics
- AsyncStorage (session persistence)
- React Navigation (bottom tabs + stack)
- date-fns

---

## WHAT HAS ALREADY BEEN BUILT

src/theme/theme.ts              — full dark design system (primary: #FF6B00 orange)
src/services/supabase.ts        — Supabase client + all API functions (auth, groups, posts, reactions, streaks)
schema.sql                      — complete Supabase database schema (run this in Supabase SQL editor)
src/screens/AuthScreen.tsx      — sign up / sign in with email+password
src/screens/FeedScreen.tsx      — main feed showing workout posts from group members, 🔥 reactions, group tabs
src/screens/PostWorkoutScreen.tsx — camera/library photo picker + caption + workout type + group selector
App.tsx                         — auth gate: shows AuthScreen if not logged in, tab navigator if logged in
app.json                        — Expo config, bundle ID: com.burncircle.app
package.json                    — all dependencies
schema.sql                      — Supabase SQL schema with RLS policies and streak update function
eas.json                        — EAS Build config (needs Apple credentials)
tsconfig.json                   — TypeScript config

---

## CRITICAL SETUP REQUIRED BEFORE ANYTHING ELSE

The app won't work until Supabase is configured. In src/services/supabase.ts, replace:
- SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co'  →  real Supabase project URL
- SUPABASE_ANON_KEY = 'YOUR_ANON_KEY'  →  real anon/public key

Steps:
1. Go to supabase.com → New project (free tier)
2. Settings → API → copy Project URL and anon public key
3. Paste into src/services/supabase.ts
4. Go to SQL Editor → paste contents of schema.sql → Run
5. Go to Authentication → Settings → enable Email provider
6. Go to Storage → confirm workout-photos bucket was created by schema.sql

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

### 2. Groups Screen (src/screens/GroupsScreen.tsx) — MISSING, critical feature
This screen currently shows a placeholder. Build the full Groups screen:

Section 1 — My Groups:
- List of groups the user belongs to (name, member count, invite code)
- Tap a group → see member list with each person's current streak
- Long press → Leave group option

Section 2 — Create a Group:
- TextInput for group name
- Button "Create Group" → calls createGroup() from supabase.ts
- Shows the generated invite code in a copyable box: "Share this code: XK94AB"

Section 3 — Join a Group:
- TextInput for invite code (6 characters)
- Button "Join" → calls joinGroupByCode()
- Error handling if code not found

Use the existing supabase.ts functions: createGroup, joinGroupByCode, getUserGroups, getGroupMembers.

### 3. Profile Screen (src/screens/ProfileScreen.tsx) — MISSING
A simple profile screen showing:
- Display name (editable inline)
- Current streak 🔥
- Total posts count
- Total 🔥 reactions received
- Sign out button (calls signOut() from supabase.ts)
- Delete account option (with confirmation Alert)

### 4. Push Notifications when crew posts
When someone posts in your group, other members should get a push notification.
Implement this using Supabase Edge Functions + Expo push notification service:
- On new post insert, trigger a Supabase Edge Function
- The function fetches group members' expo push tokens
- Sends a notification: "[Username] just posted their workout 💪"
Add a function saveExpoPushToken(userId, token) in supabase.ts that saves the token to a push_tokens table.
Add the push_tokens table to schema.sql.
Write the Supabase Edge Function code in supabase/functions/notify-crew/index.ts.

### 5. Add 3 tabs to App.tsx navigation
Currently App.tsx only has a Feed tab. Add:
- Tab 1: Feed (already exists — FeedStack with FeedScreen + PostWorkoutScreen)
- Tab 2: Crew (GroupsScreen)
- Tab 3: Profile (ProfileScreen)
Use these tab icons: 🏠 Feed, 👥 Crew, 👤 Profile

### 6. Leaderboard in FeedScreen
Above the post feed, add a horizontal scrollable leaderboard strip showing:
- Each group member's avatar initial, name, streak count
- Sorted by streak (highest first)
- Highlighted in orange if they posted today
- Grayed out if they haven't posted today

### 7. App Icon (1024×1024 PNG — assets/icon.png)
Design concept: Dark background (#0A0A0A). A circle of small flame/fire icons arranged in a ring — like a ritual circle of fire. Center is dark. Intense, tribal, community energy. Primary color: #FF6B00 orange. No text.

### 8. Splash Screen (2048×2048 PNG — assets/splash.png)
Dark background. "Burn Circle" in bold white type. An orange flame or circle accent beneath. Centered. Energetic.

### 9. adaptive-icon.png (1024×1024 — assets/adaptive-icon.png)
Safe zone icon for Android.

### 10. Privacy Policy (assets/privacy-policy.html)
This app DOES collect data. Privacy policy must include:
- We collect: email address, username, workout photos you share
- Photos are stored securely on Supabase infrastructure
- Photos are only visible to members of your group
- We do not sell data to third parties
- You can delete your account and all data at any time
- Data deletion completed within 30 days
- Contact: [USER FILLS IN EMAIL]
- GDPR note: Data stored on Supabase servers (location depends on project region selected)

### 11. Content Moderation note in app.json
Add to app.json under ios.infoPlist:
"NSPhotoLibraryAddUsageDescription": "Burn Circle saves your workout photos to your camera roll."

### 12. eas.json placeholders — annotate exactly where to find each value.

### 13. SUBMISSION_CHECKLIST.md
Include both the Supabase setup steps AND the EAS build/submit steps.

---

## APP STORE LISTING COPY (use this exactly)

Name: Burn Circle: Workout Accountability
Subtitle: Your circle keeps you honest.
Category: Health & Fitness
Keywords: workout, accountability, fitness, friends, group, challenge, streak, gym, proof, social fitness

Description:
The fitness app your friends are actually in.

Burn Circle is not a social network. It's your crew. Up to 10 people who keep each other accountable. One rule: post a photo or you break the streak.

HOW IT WORKS:
1. Create or join a group with your friends (invite code)
2. Work out
3. Take a photo — sweaty selfie, gym setup, whatever proves it
4. Post it to your circle
5. React with 🔥 to hype each other up
6. Your streak grows every day you post

FEATURES:
• Private groups with 6-character invite codes
• Photo-proof posts (camera or library)
• 🔥 Reaction system
• Workout type tags (Run, Gym, HIIT, Yoga, and more)
• Streak tracking per member
• Group leaderboard
• Push notifications when your crew posts

WHY IT WORKS:
Research shows people are 40% more likely to stick to a workout routine when friends are watching. Burn Circle makes that accountability real — not with a leaderboard of strangers, but with the people whose opinion actually matters to you.

No follower counts. No likes from strangers. Just your circle.

---

## DESIGN SYSTEM

Background: #0A0A0A
Surface: #141414
Surface Elevated: #1C1C1C
Primary: #FF6B00 (orange)
Primary Dim: #2A1400
Accent: #FFD166 (gold)
Success: #4ADE80
Text Primary: #FFFFFF
Text Secondary: #9CA3AF
Text Dim: #4B5563
Border: #1F1F1F
Fire color: #FF6B00
Font weights: 900 headlines, 800 CTAs, 700 labels
Radius: 16 cards, 9999 pills

---

## SUPABASE SCHEMA SUMMARY (schema.sql already exists, DO NOT regenerate)

Tables: profiles, groups, group_members, posts, reactions, (add: push_tokens)
Storage bucket: workout-photos (public)
RLS: enabled on all tables
Key function: update_user_streak(p_user_id uuid) — called after each post

---

Please complete all 13 items, starting with babel.config.js. Then build GroupsScreen and ProfileScreen as the two most critical missing pieces. Match the design system exactly. For images, provide AI generation prompts if you cannot generate files directly.
```
