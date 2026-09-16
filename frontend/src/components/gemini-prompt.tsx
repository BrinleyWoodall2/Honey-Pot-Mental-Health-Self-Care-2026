import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { FOCUS_AREAS, slug } from '../content';
import { generateGeminiPrompt } from '../gemini';
import { makeStyles, useTheme } from '../theme';
import { Button, Chip, Icon, layout, T } from './ui';
export function GeminiPrompt({ mood, focusAreas, onUse }: { mood: number; focusAreas: string[]; onUse: (prompt: string, model: string) => void }) {
  const s = useStyles(); const { colors } = useTheme(); const [review, setReview] = useState(false); const [selected, setSelected] = useState(() => focusAreas.filter(f => FOCUS_AREAS.includes(f)));
  const [loading, setLoading] = useState(false); const [partial, setPartial] = useState(''); const [error, setError] = useState(''); const [result, setResult] = useState<{ prompt: string; model: string } | null>(null);
  const controller = useRef<AbortController | null>(null); const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; controller.current?.abort(); }; }, []);
  const generate = async () => {
    if (loading) return; setLoading(true); setError(''); setResult(null); setPartial(''); const request = new AbortController(); controller.current = request;
    const timeout = setTimeout(() => request.abort(), 42000);
    try { const response = await generateGeminiPrompt(mood, selected, request.signal, text => { if (alive.current) setPartial(text); }); if (alive.current) setResult(response); }
    catch (e) { if (alive.current) { setPartial(''); setError(request.signal.aborted ? 'Generation stopped. Your offline prompt is unchanged.' : e instanceof Error ? e.message : 'Gemini is unavailable. Your offline prompt is unchanged.'); } }
    finally { clearTimeout(timeout); if (alive.current) setLoading(false); }
  };
  return <View style={s.section}><View style={layout.row}><Icon name="sunrise" /><T id="gemini-heading" kind="label">A fresh question from Gemini</T></View><T id="gemini-optional-note" kind="caption">Optional and online. Your journal writing stays on this device.</T>{!review ? <Button id="gemini-review-sharing" title="Review what to share" secondary onPress={() => setReview(true)} /> : <>
    <T id="gemini-consent-disclosure">Only the mood and selected focus areas below will be sent through our backend to Google Gemini. Your name, journal text, author tags, and notes are not included. We don’t save this request on our server; Google’s processing policies apply.</T>
    <T id="gemini-shared-mood" kind="label">Mood to share: {mood}/10</T><T id="gemini-focus-label" kind="caption">Choose which focus areas to share, or deselect all.</T><View style={layout.wrap}>{focusAreas.filter(f => FOCUS_AREAS.includes(f)).map(f => <Chip key={f} id={`gemini-focus-${slug(f)}`} label={f} selected={selected.includes(f)} onPress={() => { if (!loading) { setSelected(items => items.includes(f) ? items.filter(x => x !== f) : [...items, f]); setResult(null); setPartial(''); } }} />)}</View>{!selected.length && <T id="gemini-no-focus" kind="caption">No focus areas selected. Only your mood will be shared.</T>}
    {!loading && !result && <Button id="gemini-consent-generate" title="I agree · generate a prompt" icon="sunrise" onPress={generate} />}
    {loading && <><ActivityIndicator testID="gemini-loading" color={colors.brandPrimary} /><T id="gemini-loading-label" kind="caption">Gemini is creating a gentle question…</T></>}
    {!!partial && <T id="gemini-prompt-preview">{partial}</T>}{!!error && <T id="gemini-error" style={s.error}>{error}</T>}
    {result && <><T id="gemini-ai-notice" kind="caption">AI-generated; it may not fit your needs. You decide whether to use it.</T><Button id="gemini-use-prompt" title="Use this question" icon="check" onPress={() => { onUse(result.prompt, result.model); setReview(false); }} /><Button id="gemini-another-prompt" title="Review another request" secondary onPress={() => { setResult(null); setPartial(''); }} /></>}
    <Button id="gemini-keep-local" title={loading ? 'Cancel generation' : 'Keep my offline prompt'} secondary onPress={() => { controller.current?.abort(); setReview(false); setResult(null); setPartial(''); setError(''); }} />
  </>}</View>;
}
const useStyles = makeStyles(c => ({ section: { paddingVertical: 20, gap: 14, borderTopWidth: 1, borderTopColor: c.border }, error: { color: c.error } }));