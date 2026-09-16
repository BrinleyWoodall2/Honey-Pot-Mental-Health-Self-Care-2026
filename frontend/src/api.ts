// Centralized API client
const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

if (!BACKEND_URL) {
  console.warn("EXPO_PUBLIC_BACKEND_URL is not set");
}

export const API_BASE = `${BACKEND_URL}/api`;

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

// ---------- Moods ----------
export type Mood = {
  id: string;
  mood: string;
  score: number;
  note: string;
  created_at: string;
};

export const listMoods = () => request<Mood[]>("/moods");
export const createMood = (payload: { mood: string; score: number; note?: string }) =>
  request<Mood>("/moods", { method: "POST", body: JSON.stringify(payload) });
export const moodStreak = () => request<{ streak: number; total: number }>("/moods/streak");

// ---------- Journal ----------
export type JournalEntry = {
  id: string;
  title: string;
  body: string;
  tags: string[];
  created_at: string;
};

export const listJournal = () => request<JournalEntry[]>("/journal");
export const createJournal = (payload: { title: string; body: string; tags: string[] }) =>
  request<JournalEntry>("/journal", { method: "POST", body: JSON.stringify(payload) });
export const deleteJournal = (id: string) =>
  request<{ ok: boolean }>(`/journal/${id}`, { method: "DELETE" });

// ---------- Exercises ----------
export type ExerciseStep = { label: string; seconds: number };
export type Exercise = {
  id: string;
  title: string;
  duration_sec: number;
  category: string;
  description: string;
  steps: ExerciseStep[];
  color: string;
};

export const listExercises = () => request<Exercise[]>("/exercises");
export const getExercise = (id: string) => request<Exercise>(`/exercises/${id}`);

// ---------- Chat ----------
export type ChatMessage = {
  id: string;
  session_id: string;
  role: "user" | "assistant";
  text: string;
  created_at: string;
};

export const chatHistory = (sessionId = "default") =>
  request<ChatMessage[]>(`/chat/history?session_id=${sessionId}`);

export const chatSend = (text: string, sessionId = "default") =>
  request<{ user: ChatMessage; assistant: ChatMessage }>(`/chat`, {
    method: "POST",
    body: JSON.stringify({ text, session_id: sessionId }),
  });
