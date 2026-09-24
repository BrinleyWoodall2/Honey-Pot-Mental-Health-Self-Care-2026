// ==========================================
// 1. Companion & Mascot State
// ==========================================
export type CompanionName = 'Sun' | 'Zen' | 'Sage';

export interface CompanionState {
  id: string;
  name: CompanionName;
  customNickname?: string;
  accessory?: 'none' | 'scarf' | 'glasses' | 'hat';
  // State corresponds to clearing time and mood
  state: 'idle' | 'happy' | 'sleeping' | 'celebrate';
}

// ==========================================
// 2. User Settings, Plurality & Gentle Mode
// ==========================================
export interface PluralMember {
  id: string;
  name: string;
  avatarColor?: string;
  pronouns?: string;
  notes?: string;
}

export interface UserSettings {
  userId: string;
  // Core switches matching the new settings UI
  soundEnabled: boolean;
  nightModeOverride: boolean | null; // null = follow system/time-of-day
  remindersEnabled: boolean;
  gentleMode: boolean; // When true: suppresses streaks, numbers, and high-pressure gamification

  // Therapeutic & Plurality Focus
  focusAreas: string[]; // ['Anxiety', 'PTSD', 'ADHD', 'Sensory Overload', ...]
  isPluralSystem: boolean;
  systemRoster: PluralMember[];
  activeFrontMemberId?: string;

  // Custom user preferences
  crisisContactNumber?: string;
}

// ==========================================
// 3. Economy & Progress (Honey Drops)
// ==========================================
export interface ProgressWallet {
  honeyDrops: number; // 100 XP = 1 Honey Drop
  xpCurrent: number;
  streakDays: number;
  unlockedAccessories: string[];
}

// ==========================================
// 4. Journaling & Self-Reflection
// ==========================================
export interface JournalEntry {
  id: string;
  createdAt: number; // timestamp
  authorId?: string; // Links to PluralMember.id if plurality is used
  authorName?: string; // Fallback display name

  // Mood is preserved, but Gentle Mode handles display (e.g., tags instead of numbers)
  moodScoreBefore?: number; // 1-10
  moodScoreAfter?: number;  // 1-10
  tags: string[];

  text: string;
  associatedFocusAreas: string[];

  // Optional note surfaced to the Clearing "nest"
  isNestNote?: boolean;
}

// ==========================================
// 5. Worry Pond (Non-Persistent Text Clearing)
// ==========================================
// Note: Worry text is deliberately NOT stored long-term to uphold privacy and release mechanics.
export interface WorryReleaseLog {
  id: string;
  releasedAt: number; // timestamp
  stoneSize: 'small' | 'medium' | 'large';
  released: true;
}

// ==========================================
// 6. Dopamine Diversions & Tasks
// ==========================================
export interface CopingTask {
  id: string;
  title: string;
  category: 'Quick Boost' | 'Movement' | 'Creative' | 'Mindful' | 'Social';
  completed: boolean;
  completedAt?: number;
  dropsReward: number;
  linkedFocusArea?: string;
}

// ==========================================
// 7. Local Wellness Reminders
// ==========================================
export interface WellnessReminder {
  id: string;
  type: 'affirmation' | 'grounding' | 'hydration' | 'custom';
  enabled: boolean;
  time: string; // HH:MM (24-hour)
  frequency: 'daily' | 'weekdays' | 'custom';
  daysOfWeek: number[]; // 0 = Sunday, 6 = Saturday
  customText?: string;
  lastFiredAt?: number;
}

// ==========================================
// 8. Encrypted Local Backup File Format
// ==========================================
export interface HoneyPotExportPayload {
  schemaVersion: '2.0.0';
  exportedAt: number;
  companion: CompanionState;
  settings: UserSettings;
  wallet: ProgressWallet;
  journals: JournalEntry[];
  tasks: CopingTask[];
  reminders: WellnessReminder[];
  worryStats: {
    totalWorriesReleased: number;
  };
}
