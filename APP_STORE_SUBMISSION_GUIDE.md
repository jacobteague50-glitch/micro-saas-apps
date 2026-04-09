# 📱 App Store Submission Package — All 4 Apps

---

## ✅ PRE-SUBMISSION CHECKLIST (do once)

```bash
# 1. Install dependencies in each app
cd /path/to/threethings && npm install
cd /path/to/onething && npm install
cd /path/to/brutalAM && npm install
cd /path/to/burncircle && npm install

# 2. Login to EAS (Expo's build service)
eas login

# 3. Login to Apple (for submission)
eas credentials  # follow prompts for iOS
```

---

## 🏗️ BUILD & SUBMIT — SAME COMMANDS FOR ALL 4

```bash
# Production build (compiles in cloud, no Mac needed)
eas build --platform ios --profile production

# After build completes, submit directly to App Store Connect
eas submit --platform ios
```

---

## 📋 APP STORE CONNECT — LISTING DETAILS

### APP 1: ThreeThings

**Name:** ThreeThings: Daily Focus  
**Subtitle:** 3 tasks. That's the rule.  
**Category:** Productivity  
**Price:** Free (with optional $2.99/mo Pro)  
**Age Rating:** 4+  

**Description:**
```
Stop managing your to-do list. Start winning your day.

ThreeThings is the simplest productivity app ever made. 
Every morning, you write down 3 things that matter today. 
That's it. No tags, no priorities, no color-coding. 
Just three things.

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
Productivity experts agree: 3-5 important tasks per day is 
the optimal number. Stop with the 47-item lists. Do 3 things.

No account required. No sync. No bloat. Just 3 things.
```

**Keywords:** focus, productivity, todo, tasks, minimalist, daily, planner, habit, streak, simple

---

### APP 2: One Thing

**Name:** One Thing: One Habit Tracker  
**Subtitle:** One metric. One streak. One win.  
**Category:** Health & Fitness  
**Price:** Free (with optional $1.99/mo Pro)  
**Age Rating:** 4+  

**Description:**
```
The habit tracker that only lets you track ONE thing.

Pick your one metric. Log it every day. Watch your streak grow.

That's the entire app.

Most habit trackers fail because you add 12 habits on day one 
and abandon them all by day 5. One Thing won't let you do that.
You choose ONE thing — push-ups, pages read, glasses of water, 
minutes of meditation, steps walked — and you track ONLY that.

Every day you log your number. Your streak grows. Simple.

FEATURES:
• Choose any metric with a custom name and unit
• Set a daily goal and track progress
• Satisfying streak counter and dot chain
• 7-day visual history
• Personal bests and total days logged
• Custom emoji and color for your metric
• One-tap daily logging

PHILOSOPHY:
"The person who chases two rabbits catches neither." 
Pick one thing. Be obsessed with it. Watch it compound.
```

**Keywords:** habit, streak, tracker, one habit, minimalist, daily, goal, fitness, wellness, focus

---

### APP 3: Brutal AM

**Name:** Brutal AM: Push-Up Alarm  
**Subtitle:** Do push-ups. Dismiss alarm. No snooze.  
**Category:** Health & Fitness  
**Price:** Free (with optional $3.99/mo Pro)  
**Age Rating:** 4+  

**Description:**
```
The alarm you literally cannot snooze.

Brutal AM only turns off after you complete real push-ups. 
No fake taps. No rolling over. No "just 5 more minutes."

Place your phone on the floor. Do push-ups over it. 
The accelerometer counts your reps automatically.
Alarm stops when you hit your goal.

BEFORE WAKEFORCE:
7 alarms. 7 snoozes. Scrolling half-asleep. 
Rushing out the door feeling like a failure.

AFTER WAKEFORCE:
1 alarm. 10 push-ups. Fully awake.
A small win before your day even starts.

FEATURES:
• Multiple alarms with custom schedules
• Accelerometer-based push-up counting (works offline, no camera needed)
• Choose 5–50 reps to dismiss
• Repeat by day of week
• Wake streak — track how many mornings you've won
• Total reps counter — you've done 3,400 push-ups this year
• "Coward mode" skip button (it judges you)

THE SCIENCE:
Even 5–10 reps of exercise immediately after waking raises 
heart rate, core temperature, oxygen delivery, and dopamine.
The alarm becomes the trigger. Push-ups become the habit.

Start with 5 reps. It's enough to break the snooze loop.
```

**Keywords:** alarm, push-ups, wake up, morning, exercise, sleep, fitness, no snooze, habit, morning routine

---

### APP 4: Burn Circle

**Name:** Burn Circle: Workout Accountability  
**Subtitle:** Post your proof. Keep your crew honest.  
**Category:** Health & Fitness  
**Price:** Free  
**Age Rating:** 4+  

**Description:**
```
The fitness app your friends are actually in.

Burn Circle is not a social network. It's your crew.
5 people who keep each other accountable.
One rule: post a sweaty photo or you break the streak.

HOW IT WORKS:
1. Create or join a group with your friends (max 10 people)
2. Work out
3. Take a photo — sweaty selfie, gym setup, whatever proves it
4. Post it to your crew
5. React with 🔥 to hype each other up
6. Your streak grows every day you post

FEATURES:
• Private groups with invite codes
• Photo-proof posts (camera or library)
• 🔥 Reaction system
• Workout type tags (Run, Gym, HIIT, Yoga, and more)
• Streak tracking per member
• Group leaderboard

WHY IT WORKS:
Research shows people are 40% more likely to stick to a 
workout routine when friends are watching. Burn Circle makes 
that accountability real — not with a leaderboard of strangers,
but with the 5 people whose opinion actually matters to you.

No follower counts. No likes from strangers. Just your crew.
```

**Keywords:** workout, accountability, fitness, friends, group, challenge, streak, gym, proof, social fitness

---

## 📸 SCREENSHOT REQUIREMENTS

For each app, you need screenshots in:
- iPhone 6.9" (iPhone 15 Pro Max) — 1320 × 2868 px
- iPhone 6.7" (iPhone 14 Plus) — 1284 × 2778 px  
- iPad Pro 12.9" (if supporting tablet)

### Screenshot sequence for each app:

**ThreeThings:**
1. Home screen with 3 tasks partially complete
2. Completion celebration (all 3 done)
3. Streak screen showing 14-day streak
4. Stats screen

**One Thing:**
1. Setup screen choosing metric
2. Home screen with streak circle (day 12)
3. Progress bar nearly full
4. 7-day dot chain all filled

**Brutal AM:**
1. Alarm list screen with alarm set
2. Edit alarm screen (rep picker)
3. Dismiss screen mid push-up (counter showing 7/10)
4. Success screen after dismissal

**Burn Circle:**
1. Feed with 2-3 workout posts
2. Post workout screen (photo selected)
3. Group leaderboard showing streaks
4. Reaction animation

---

## 🔐 PRIVACY POLICIES

Each app needs a privacy policy URL. Host these on a simple webpage.

Template for ThreeThings / One Thing / Brutal AM (no backend):
```
Privacy Policy for [App Name]

Last updated: [Date]

[App Name] does not collect, store, or transmit any personal data.
All data (tasks, streaks, settings) is stored locally on your device 
using iOS device storage and never leaves your device.

We do not use analytics, advertising, or tracking of any kind.

Contact: your@email.com
```

For Burn Circle (Supabase backend):
```
Privacy Policy for Burn Circle

Last updated: [Date]

We collect: email address (for authentication), username, 
workout photos you choose to share, and workout post data.

Your data is stored securely using Supabase (supabase.com).
Photos are stored in Supabase Storage.

We do not sell your data to third parties.
You may delete your account and all data at any time by 
contacting us at your@email.com.

Data retention: account data is deleted within 30 days 
of account deletion request.
```

---

## ⚡ FINAL SUBMISSION STEPS

```bash
# For each app directory:

# Step 1: Update eas.json with your Apple credentials
# - appleId: your Apple ID email
# - ascAppId: the numeric ID from App Store Connect 
# - appleTeamId: your 10-character team ID

# Step 2: Build production
eas build --platform ios --profile production

# Step 3: When build completes, submit
eas submit --platform ios

# Step 4: In App Store Connect:
# - Fill in metadata (use descriptions above)
# - Upload screenshots (4 per size)
# - Set price (Free)
# - Add privacy policy URL
# - Submit for review

# Apple review typically takes 24-48 hours for new apps.
```

---

## 🎯 SUPABASE SETUP (Burn Circle only)

```bash
# 1. Create project at supabase.com (free tier)
# 2. Copy your project URL and anon key
# 3. Replace in src/services/supabase.ts:
#    SUPABASE_URL = 'https://xxxx.supabase.co'
#    SUPABASE_ANON_KEY = 'eyJ...'
# 4. Run schema.sql in Supabase SQL Editor
# 5. Enable email auth in Supabase Auth settings
```
