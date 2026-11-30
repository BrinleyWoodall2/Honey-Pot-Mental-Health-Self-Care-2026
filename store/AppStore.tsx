import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { DiversionLog, FrontingEntry, IntrojectNote, JournalEntry, MoodEntry, Wing } from '@/constants/types';

const STORAGE_KEY = 'honeypot/state/v1';

export interface Profile {
  name: string;
  bearId: string;
  focusAreas: string[];
  onboarded: boolean;
}

export interface AppState {
  profile: Profile;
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

export const initialState: AppState = {
  profile: { name: '', bearId: 'milo', focusAreas: [], onboarded: false },
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  fronting: [],
  introjects: [],
  journal: [],
  moods: [],
  diversions: [],
  completedDiversions: [],
  blockedApps: [],
  symphonyId: null,
  lastSymphonySync: null,
};

type Action =
  | { type: 'hydrate'; state: AppState }
  | { type: 'patch'; patch: Partial<AppState> }
  | { type: 'patchProfile'; patch: Partial<Profile> }
  | { type: 'addFronting'; entry: FrontingEntry }
  | { type: 'addIntroject'; entry: IntrojectNote }
  | { type: 'addJournal'; entry: JournalEntry }
  | { type: 'addMood'; entry: MoodEntry }
  | { type: 'addDiversion'; entry: DiversionLog }
  | { type: 'addXp'; amount: number }
  | { type: 'reset' };

export function dayKey(d: Date = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function wingFor(date: Date = new Date()): Wing {
  const h = date.getHours();
  if (h < 11) return 'morning';
  if (h < 16) return 'midday';
  if (h < 21) return 'evening';
  return 'night';
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'hydrate':
      return action.state;
    case 'patch':
      return { ...state, ...action.patch };
    case 'patchProfile':
      return { ...state, profile: { ...state.profile, ...action.patch } };
    case 'addFronting':
      return { ...state, fronting: [action.entry, ...state.fronting] };
    case 'addIntroject':
      return { ...state, introjects: [action.entry, ...state.introjects] };
    case 'addJournal':
      return { ...state, journal: [action.entry, ...state.journal] };
    case 'addMood':
      return { ...state, moods: [action.entry, ...state.moods] };
    case 'addDiversion':
      return {
        ...state,
        diversions: [action.entry, ...state.diversions],
        completedDiversions: state.completedDiversions.includes(action.entry.diversionId)
          ? state.completedDiversions
          : [...state.completedDiversions, action.entry.diversionId],
      };
    case 'addXp': {
      const today = dayKey();
      const yesterday = dayKey(new Date(Date.now() - 86400000));
      const streak =
        state.lastActiveDay === today
          ? state.streak
          : state.lastActiveDay === yesterday
            ? state.streak + 1
            : 1;
      return { ...state, xp: state.xp + action.amount, streak, lastActiveDay: today };
    }
    case 'reset':
      return { ...initialState };
    default:
      return state;
  }
}

interface Ctx {
  state: AppState;
  hydrated: boolean;
  setProfile: (patch: Partial<Profile>) => void;
  addFronting: (e: Omit<FrontingEntry, 'id' | 'createdAt'>) => void;
  addIntroject: (e: Omit<IntrojectNote, 'id' | 'createdAt'>) => void;
  addJournal: (e: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  addMood: (e: Omit<MoodEntry, 'id' | 'createdAt'>) => void;
  completeDiversion: (diversionId: string, minutes: number) => void;
  awardXp: (amount: number) => void;
  setSymphony: (id: string | null) => void;
  toggleBlockedApp: (app: string) => void;
  reset: () => void;
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [hydrated, setHydrated] = React.useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && active) {
          const parsed = JSON.parse(raw) as Partial<AppState>;
          dispatch({
            type: 'hydrate',
            state: {
              ...initialState,
              ...parsed,
              profile: { ...initialState.profile, ...parsed.profile },
            },
          });
        }
      } catch {
        // keep defaults if storage is unreadable
      } finally {
        if (active) setHydrated(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [state, hydrated]);

  const setProfile = useCallback((patch: Partial<Profile>) => dispatch({ type: 'patchProfile', patch }), []);

  const addFronting = useCallback(
    (e: Omit<FrontingEntry, 'id' | 'createdAt'>) =>
      dispatch({ type: 'addFronting', entry: { ...e, id: `f_${Date.now()}`, createdAt: Date.now() } }),
    [],
  );

  const addIntroject = useCallback(
    (e: Omit<IntrojectNote, 'id' | 'createdAt'>) =>
      dispatch({ type: 'addIntroject', entry: { ...e, id: `i_${Date.now()}`, createdAt: Date.now() } }),
    [],
  );

  const addJournal = useCallback(
    (e: Omit<JournalEntry, 'id' | 'createdAt'>) =>
      dispatch({ type: 'addJournal', entry: { ...e, id: `j_${Date.now()}`, createdAt: Date.now() } }),
    [],
  );

  const addMood = useCallback(
    (e: Omit<MoodEntry, 'id' | 'createdAt'>) =>
      dispatch({ type: 'addMood', entry: { ...e, id: `m_${Date.now()}`, createdAt: Date.now() } }),
    [],
  );

  const completeDiversion = useCallback(
    (diversionId: string, minutes: number) =>
      dispatch({
        type: 'addDiversion',
        entry: { id: `d_${Date.now()}`, createdAt: Date.now(), diversionId, minutes },
      }),
    [],
  );

  const awardXp = useCallback((amount: number) => dispatch({ type: 'addXp', amount }), []);

  const setSymphony = useCallback(
    (id: string | null) => dispatch({ type: 'patch', patch: { symphonyId: id, lastSymphonySync: Date.now() } }),
    [],
  );

  const toggleBlockedApp = useCallback(
    (app: string) =>
      dispatch({
        type: 'patch',
        patch: {
          blockedApps: state.blockedApps.includes(app)
            ? state.blockedApps.filter((a) => a !== app)
            : [...state.blockedApps, app],
        },
      }),
    [state.blockedApps],
  );

  const reset = useCallback(() => dispatch({ type: 'reset' }), []);

  const value = useMemo<Ctx>(
    () => ({
      state,
      hydrated,
      setProfile,
      addFronting,
      addIntroject,
      addJournal,
      addMood,
      completeDiversion,
      awardXp,
      setSymphony,
      toggleBlockedApp,
      reset,
    }),
    [
      state,
      hydrated,
      setProfile,
      addFronting,
      addIntroject,
      addJournal,
      addMood,
      completeDiversion,
      awardXp,
      setSymphony,
      toggleBlockedApp,
      reset,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
