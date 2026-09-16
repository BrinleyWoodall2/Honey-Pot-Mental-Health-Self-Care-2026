# 🍯 Honey Pot - Mental Health & Self-Care App

A warm, empathetic mobile app designed to support your mental wellness journey with mood tracking, journaling (Pond), guided exercises, and AI-assisted emotional support for flagged concerns.

---

## 📱 Features

### **Home Tab - The Clearing** 🏠
- Daily wellness streak counter
- Current mood overview
- Today's wellness pack (focus areas, coping activities)
- Quick access to bear companion
- Honey Drops earned (XP tracking)
- Quick access actions for self-care

### **Pond Tab** 📝 *(Offline Journaling)*
- Write and save journal entries locally
- Mood rating (1-10) with dynamic prompts based on mood & issues
- **Select focus areas** (Anxiety, PTSD, ADHD, OCD, Depression, etc.)
- **Plurality support** - Author tags for system members (PluralKit integration optional)
- Organize entries with custom tags
- Delete entries you no longer need
- **Mood Deltas** - See before/after mood shifts from journaling
- **Flag important entries** to trigger AI insights
- Full offline access — no internet required

### **Calm Tab** 🧘
- **4 Guided Exercises** for mental peace:
  - Breathing exercises with animated ring
  - Countdown timers for structured relaxation
  - Calming visuals and haptic feedback
  - Customizable session lengths
- **Coping Activities** - Quick tasks to shift mood
- Fully offline — no internet dependency

### **Shop** 🛍️
- Spend Honey Drops (XP) earned from journaling & exercises
- Collect bear customizations and forest decorations
- Visual rewards motivate continued self-care

### **Bear Companion** 🐻
- Choose between **Sage**, **Rocky**, or **Bolt**
- Each bear has a unique tone and perspective
- Bears respond to your mood and focus areas
- Forest-and-bear artwork sets the warm, supportive atmosphere

### **Settings** ⚙️
- **Focus Areas Setup** - Choose which issues to track (15+ options)
- **Wellness Notifications** - Customizable reminders (optional)
  - **Pill Reminders** - Set medication or supplement reminders (optional opt-in)
  - **Cycle Tracking** - Link reminders to your cycle (data not stored, local-only)
  - **Affirmation Notifications** - Daily affirmations sent as push notifications
  - **Journal Prompts** - Gentle reminders to check in and journal
  - **Problem Flagging Alerts** - Get reminded to reflect on flagged issues
- **Local Backups** - Manual export/import of journal data
- **Privacy Controls** - All data stays on your device
- **Cloud Sync** - Disabled by default (manual only when configured)

### **AI Insights** 💡 *(Optional, Internet-Connected)*
- **Flagged Journal Entries** - Get AI analysis when you mark entries for help
- **Empathetic Support** - Claude AI provides personalized insights
- **Problem-Solving Prompts** - Custom focus areas shape AI responses
- **Only activates when needed** - No constant connectivity required

### **Design & UX**
- 🟡 Warm honey/amber color scheme for a comforting feel
- Forest-and-bear artwork throughout the app
- Tactile, interactive cards with smooth animations
- Haptic feedback on interactions
- Safe-area handling for all device sizes
- Modal-based mood logging and journal composition

---

## 📲 Download & Install

### **Direct APK Download (Android)**

1. **Download the APK File**
   - Visit: [Releases](https://github.com/BrinleyWoodall2/Honey-Pot-Mental-Health-Self-Care-2026/releases)
   - Download the latest `.apk` file (e.g., `HoneyPot-v1.0.apk`)

2. **Transfer to Your Phone**
   - Connect your Android phone to your computer
   - Copy the `.apk` file to your phone's storage
   - Or scan the QR code from the release page to download directly to your phone

3. **Install the App**
   - Open **Files** or **File Manager** on your Android phone
   - Navigate to the folder where you saved the `.apk` file
   - Tap the file to install
   - If prompted: **Allow installation from unknown sources** (Settings > Security)
   - Wait for installation to complete
   - Tap **Open** to launch the app

4. **First Launch**
   - Grant necessary permissions (storage for local data, notifications)
   - **Bear Setup** - Choose your companion (Sage, Rocky, or Bolt)
   - **Focus Areas** - Select the issues you want to track
   - **Notification Settings** - Enable wellness reminders (optional)
   - Start your mental health journey! 🌟
   - Internet is optional — use locally first, connect for AI insights when needed

---

## 🚀 For Developers: Building from Source

### Prerequisites
- **Node.js** (v18+)
- **npm** or **yarn**
- **Android SDK** (API level 26+)
- **Java Development Kit (JDK)** (v11+)
- **Android Studio** (required for native build)
- **Xcode** (optional, for iOS)

### Tech Stack (Local-First, No Expo)
- **Framework:** React Native CLI (native build)
- **Local Database:** WatermelonDB or SQLite
- **Secure Storage:** react-native-keychain (for PluralKit tokens, if used)
- **Notifications:** @react-native-firebase/messaging or expo-notifications (for push)
- **File System:** react-native-fs, react-native-document-picker
- **Optional Local AI:** Llama.rn or PocketPal (for offline Claude-like insights)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/BrinleyWoodall2/Honey-Pot-Mental-Health-Self-Care-2026.git
   cd Honey-Pot-Mental-Health-Self-Care-2026/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Link native modules** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Configure environment variables** (Optional - only for AI features)
   - Copy `.env.example` to `.env`
   - Add your Claude API key (only needed for flagged journal AI insights):
     ```
     REACT_APP_CLAUDE_KEY=your-key-here
     REACT_APP_PLURALKIT_SECURE_STORAGE=true
     REACT_APP_NOTIFICATIONS_ENABLED=true
     ```

---

## 🔨 Building the APK

### Option 1: Native Build (Using Gradle - Recommended)

```bash
cd android
./gradlew assembleRelease
```

The APK will be generated at: `android/app/build/outputs/apk/release/app-release.apk`

### Option 2: Using React Native CLI

```bash
npx react-native build-android --mode=release
```

---

## 💻 Development

### Run on Android Emulator
```bash
npx react-native run-android
```

### Run on Physical Device
1. Enable USB Debugging on your phone (Settings > Developer Options)
2. Connect phone via USB
3. Run: `npx react-native run-android`

### Hot Reload
Changes to files automatically reload on your connected device — no restart needed!

---

## 📁 Database Schema (Local-First)

```typescript
// Companions
{
  id: string;
  name: 'Sage' | 'Rocky' | 'Bolt';
  tone: string;
  artwork: string;
}

// Focus Areas (User Settings)
{
  userId: string;
  issues: string[]; // ['Anxiety', 'PTSD', 'ADHD', 'Depression', ...]
  customPrompts: Record<string, string>;
}

// Journal Entries
{
  id: string;
  createdAt: number; // timestamp
  moodBefore: number; // 1-10
  moodAfter: number; // 1-10
  selectedIssues: string[];
  entryText: string;
  tags: string[];
  whoIsWriting?: string; // For plurality/systems
  flaggedForAI: boolean;
  aiInsight?: string; // Optional Claude response
}

// Coping Activities
{
  id: string;
  title: string;
  category: string;
  completed: boolean;
  honeyDropsEarned: number;
}

// Wellness Reminders (NEW)
{
  id: string;
  type: 'pill' | 'affirmation' | 'journal_prompt' | 'problem_flag';
  enabled: boolean;
  time: string; // HH:MM format
  frequency: 'daily' | 'every_other_day' | 'weekly' | 'custom';
  daysOfWeek?: number[]; // 0-6 (Sunday-Saturday)
  cycleLinked?: boolean; // For pill reminders only
  cyclePhase?: 'follicular' | 'ovulation' | 'luteal' | 'menstrual'; // Not stored permanently
  content?: string; // For affirmations
  lastSentAt?: number; // timestamp
}

// Local Cycle Data (TEMPORARY - Session Only)
{
  userId: string;
  cycleStartDate?: number; // timestamp
  cycleLength?: number; // days
  lastPeriodDate?: number; // timestamp
  // Note: This data is NOT persisted to disk or cloud - only used for current session
}

// Local Backups
{
  version: string;
  exportedAt: number;
  journals: JournalEntry[];
  companions: Companion;
  focusAreas: FocusAreas;
  reminders: WellnessReminder[];
}
```

---

## 🔔 Notification Features (NEW)

### Pill Reminders
- **Opt-in feature** - Users can enable/disable at any time
- Set time for daily medication or supplement reminders
- **Optional Cycle Linking** - Reminder patterns can adapt to cycle phases
- **Privacy-First** - Cycle data is NOT stored permanently; local session only
- Users control when reminders appear

### Affirmation Notifications
- Receive daily affirmations tailored to your mood and focus areas
- Customizable frequency and time
- Encouraging messages from your bear companion
- Earn small Honey Drop bonuses for engaging with affirmations

### Journal Problem Reminders
- Get gentle nudges to journal when you've flagged entries
- Reminders acknowledge your struggles and offer support
- Customizable frequency to avoid overwhelm

### Privacy & Data Security
- **No cycle data stored** - Local-only, cleared after session
- All reminder settings encrypted in local storage
- No server tracking of reminder engagement
- Users can delete all reminder history at any time

---

## ✨ What's New Since October 2025 (V1.0 - September 2026)

### 🆕 Major Features Added
- **Full Self-Care Suite** - Bear setup, focus areas, journaling, coping activities
- **Journal → Pond** - Renamed with offline-first design & mood deltas
- **Honey Drops & XP** - Earn from journaling, exercises, and activities
- **Shop System** - Spend Honey Drops on customizations and forest decorations
- **Custom Issue Prompts** - Users define what issues shape journaling prompts
- **Bear Companions** - Sage, Rocky, Bolt with distinct tones & personalities
- **Flagged Entry Analysis** - AI only activates when you flag entries for help
- **Today's Wellness Pack** - Daily overview on home clearing
- **Offline-First Architecture** - All core features work without internet
- **Plurality Support** - Optional PluralKit integration for system members
- **Local Mood Deltas** - Track before/after mood shifts from journaling
- **Focus Area Selector** - Choose from 15+ issue categories to track
- **🆕 Pill Reminders** - Optional medication/supplement tracking (cycle-linkable, data not stored)
- **🆕 Affirmation Notifications** - Receive daily encouragement and affirmations
- **🆕 Journal Problem Reminders** - Get nudged to journal on flagged issues
- **🆕 Customizable Notification Settings** - Full user control over reminder frequency and timing

### 🎨 Design Improvements
- Forest-and-bear artwork throughout app
- Professional honey/amber theme system in `src/theme.ts`
- Haptic feedback on interactions
- Tactile, animated card components
- Consistent spacing and typography

### 🔄 Infrastructure
- **Native React Native Build** - No Expo dependency
- **Local-First Data Storage** - WatermelonDB or SQLite (all on-device)
- **Secure Keychain Storage** - PluralKit tokens stored safely
- **Push Notification System** - Firebase Cloud Messaging or Expo Notifications
- **Manual Export/Import** - User-controlled backups via JSON
- **Optional Local AI** - Llama.rn for offline AI capabilities
- **Selective AI Activation** - Claude API only called when needed

---

## 🏗️ Project Structure

```
Honey-Pot-Mental-Health-Self-Care-2026/
├── frontend/
│   ├── app/
│   │   ├── screens/
│   │   │   ├── Clearing.tsx        # Home tab
│   │   │   ├── Pond.tsx            # Journal tab
│   │   │   ├── Calm.tsx            # Exercises & activities
│   │   │   ├── Shop.tsx            # Honey Drops shop
│   │   │   └── Settings.tsx        # Bear, focus areas, backups, notifications
│   │   ├── memory/                 # PRD and documentation
│   │   └── ...
│   ├── src/
│   │   ├── theme.ts                # Honey/amber design system
│   │   ├── components/             # Reusable UI components
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── storage/                # WatermelonDB/SQLite setup
│   │   ├── utils/                  # Prompt generation, mood deltas
│   │   ├── notifications/          # Reminder & notification logic
│   │   ├── ai/                     # Optional AI integration
│   │   └── plurality/              # PluralKit API helpers
│   ├── android/                    # Android native code
│   ├── ios/                        # iOS native code
│   └── package.json
└── README.md
```

---

## 🛠️ Troubleshooting

### App won't install
- Ensure USB Debugging is enabled (Settings > Developer Options)
- Try uninstalling any previous version first
- Clear cache: `npx react-native run-android --reset-cache`

### Build fails
- Clear Android build cache:
  ```bash
  cd android && ./gradlew clean && cd ..
  ```
- Reinstall dependencies: `rm -rf node_modules && npm install`
- For iOS: `cd ios && rm -rf Pods && pod install && cd ..`

### Data not saving offline
- Verify app has storage permissions
- Check device storage is not full
- Restart the app

### AI insights not working
- Verify Claude API key is set in `.env`
- Ensure internet connection is active
- Check entry is flagged for AI analysis

### Notifications not working
- Verify notification permissions are granted (Settings > Apps > Honey Pot)
- Check that reminders are enabled in Settings
- Ensure device is not in Do Not Disturb mode
- Restart the app if notifications were recently enabled

### PluralKit integration not syncing
- Verify secure token storage is set up (react-native-keychain)
- Check PluralKit API is accessible
- Ensure internet is available for API calls

---

## 📋 Next Steps (Planned Features)

- ✅ **Advanced Export** - Sync with cloud storage services
- ✅ **Mood Analytics** - Trends and patterns over time
- ✅ **Custom Bear Artwork** - User-created companions
- ✅ **Social Features** - Optional group journaling with privacy controls
- ✅ **Reminder Analytics** - See patterns in when you engage with reminders

---

## 🤝 Contributing

To contribute:
1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -m "Add my feature"`
3. Push to GitHub: `git push origin feature/my-feature`
4. Open a Pull Request

---

## 📄 License

This project is private. All rights reserved © 2025-2026 Brinley Woodall.

---

## 💡 Support & Feedback

For issues, feature requests, or questions:
- Check the `/app/memory/PRD.md` for detailed product requirements
- Review commit messages for implementation details
- Contact via GitHub Issues

---

## 🎯 Quick Links

- **[React Native Docs](https://reactnative.dev/)**
- **[Android Studio Guide](https://developer.android.com/studio)**
- **[WatermelonDB Docs](https://nozbe.github.io/WatermelonDB/)**
- **[Claude AI Documentation](https://docs.anthropic.com/)**
- **[PluralKit API](https://pluralkit.me/api)**
- **[Llama.rn (Local AI)](https://github.com/talitaransn/llama.rn)**
- **[Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)**

---

**Made with 💛 for your mental wellness journey. Work offline, earn Honey Drops, watch your forest grow.**
