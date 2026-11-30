export type Wing = 'morning' | 'midday' | 'evening' | 'night';

export interface FrontingEntry {
  id: string;
  createdAt: number;
  wing: Wing;
  /** 0-10 how much energy it took to keep the mask on */
  cost: number;
  /** what the mask covered */
  mask: string;
  /** what actually happened underneath */
  truth: string;
  /** 0-10 capacity left after */
  battery: number;
  tags: string[];
}

export interface IntrojectNote {
  id: string;
  createdAt: number;
  wing: Wing;
  /** the inner voice, quoted as heard */
  voice: string;
  /** how true it feels right now, 0-10 */
  conviction: number;
  /** what the person wants to answer back */
  reply: string;
}

export interface JournalEntry {
  id: string;
  createdAt: number;
  prompt: string;
  body: string;
  mood: number;
  wing: Wing;
}

export interface MoodEntry {
  id: string;
  createdAt: number;
  mood: number;
  wing: Wing;
}

export interface DiversionLog {
  id: string;
  createdAt: number;
  diversionId: string;
  minutes: number;
}

export interface AppState {
  profile: {
    name: string;
    bearId: string;
    focusAreas: string[];
    onboarded: boolean;
  };
  xp: number;
  streak: number;
  lastActiveDay: string | null;
  fronting: FrontingEntry[];
  introjects: IntrojectNote[];
  journal: JournalEntry[];
  moods: MoodEntry[];
  diversions: DiversionLog[];
  completedDiversions: string[];
  blockedApps: string[];
  symphonyId: string | null;
  lastSymphonySync: number | null;
}
