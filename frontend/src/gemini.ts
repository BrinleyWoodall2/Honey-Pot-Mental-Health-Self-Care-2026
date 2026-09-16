import Constants from 'expo-constants';
import { fetch } from 'expo/fetch';
export async function generateGeminiPrompt(mood: number, focusAreas: string[], signal: AbortSignal, onPartial: (text: string) => void) {
  const base = Constants.expoConfig?.extra?.backendUrl;
  if (typeof base !== 'string' || !base) throw new Error('Online prompts are not configured. Your offline prompt is still available.');
  const response = await fetch(`${base.replace(/\/$/, '')}/api/journal-prompts`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' }, body: JSON.stringify({ mood, focus_areas: focusAreas, consent: true }), signal });
  if (!response.ok) {
    if (response.status === 429) throw new Error('Gemini is busy. Please wait a minute or use your offline prompt.');
    throw new Error('Gemini could not be reached. Your offline prompt is still available.');
  }
  const reader = response.body?.getReader();
  if (!reader) throw new Error('This device could not read the suggestion. Please use your offline prompt.');
  const decoder = new TextDecoder(); let buffer = ''; let partial = ''; let result: { prompt: string; model: string } | null = null;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n'); buffer = lines.pop() || '';
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const event = JSON.parse(line.slice(6));
        if (event.error) throw new Error(String(event.error));
        if (typeof event.delta === 'string') { partial += event.delta; onPartial(partial); }
        if (event.done && typeof event.prompt === 'string') result = { prompt: event.prompt, model: String(event.model || 'Gemini') };
      }
    }
  } finally { reader.releaseLock(); }
  if (!result) throw new Error('The connection ended before the prompt was complete. No changes were applied.');
  return result;
}