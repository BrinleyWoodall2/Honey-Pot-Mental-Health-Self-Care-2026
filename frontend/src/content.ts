export const BEARS = [
  { id: 'Sage', type: 'Mindful / Calm', description: 'A quiet, steady presence. Soft mint and sage green.', color: '#B8E6D1', icon: 'feather' },
  { id: 'Sun', type: 'Warm / Uplifting', description: 'Little sparks of possibility. Warm golden honey yellow.', color: '#FFD966', icon: 'sun' },
  { id: 'Rocky', type: 'Grounded / Steady', description: 'Steady steps, room to grow. Warm earthy tan and brown.', color: '#D4B896', icon: 'anchor' },
] as const;
export type BearId = 'Sage' | 'Sun' | 'Rocky';
export const BEAR_IDS: BearId[] = ['Sage', 'Sun', 'Rocky'];
export const BEAR_COLORS: Record<BearId, string> = { Sage: '#B8E6D1', Sun: '#FFD966', Rocky: '#D4B896' };
export const BEAR_COLOR_DETAILS: Record<BearId, string[]> = { Sage: ['#B8E6D1'], Sun: ['#FFD966', '#F9C74F'], Rocky: ['#D4B896'] };
export const FOCUS_AREAS = ['Anxiety', 'PTSD / Trauma', 'OCD / Overthinking', 'Autism Support', 'Emotional Regulation', 'Sleep / Nighttime', 'Perfectionism', 'Depression / Low Mood', 'Stress / Burnout', 'Social Anxiety', 'ADHD / Impulsivity', 'Loneliness', 'Negative Self-Talk', 'Anger Management', 'Motivation / Procrastination', 'Plurality / System Support'];
export const THERAPIES = ['HoneyPot chooses', 'CBT', 'DBT', 'ACT', 'Mindfulness', 'Somatic', 'Self-Compassion'];
export const AFFIRMATIONS = ['I am capable of growth and positive change.', 'I deserve compassion, especially from myself.', 'My feelings are valid. I can make room for them.', 'I am doing my best with what I have today.', 'Small steps forward are still progress.', 'I choose to be kind to myself today.', "My worth isn't determined by my productivity.", 'I can take this one moment at a time.', "It’s okay to rest and recharge.", 'I am enough, just as I am.'];
export const DIVERSION_CATEGORIES: Record<string, string[]> = {
  'Quick Boost': ['Deep breathing (2 min)', 'Stretch arms & neck', 'Drink water', 'Look outside'],
  Movement: ['5-minute walk', 'Dance to a song', 'Gentle yoga', 'Jumping jacks'],
  Creative: ['Doodle/sketch', 'Write 3 things you notice', 'Humming/singing', 'Color something'],
  Mindful: ['Count 5 things you see', '4-7-8 breathing', 'Progressive muscle relaxation', 'Gratitude moment'],
  Social: ['Text a friend', 'Pet an animal', 'Smile at yourself', 'Send encouragement'],
};
export const ACHIEVEMENTS: Record<string, { title: string; note: string; icon: string }> = {
  firstJournal: { title: 'First page', note: 'Write your first reflection', icon: 'book-open' },
  streak3: { title: 'Little rhythm', note: 'Check in on 3 consecutive days', icon: 'sunrise' },
  streak7: { title: 'Rooted in care', note: 'Check in on 7 consecutive days', icon: 'award' },
  nightOwl: { title: 'Night owl', note: 'Journal after 8 pm', icon: 'moon' },
  earlyBird: { title: 'Early bird', note: 'Journal before 9 am', icon: 'sun' },
  selfCare: { title: 'Small steps', note: 'Complete 10 coping activities', icon: 'heart' },
};
export const SHOP_ITEMS = [
  { id: 'wildflower', title: 'Wildflower charm', note: 'A little bloom for your clearing', cost: 1, icon: 'sun' },
  { id: 'starlight', title: 'Starlight charm', note: 'Keep a tiny constellation close', cost: 2, icon: 'star' },
  { id: 'honeyheart', title: 'Honey heart', note: 'A gentle reminder: you matter', cost: 3, icon: 'heart' },
];
export const EXERCISES = [
  { id: 'breathing-478', title: '4-7-8 Breathing', category: 'Breathing', duration_sec: 114, description: 'Six gentle rounds. Breathe normally or stop if holding feels uncomfortable.', steps: [{ label: 'Inhale', seconds: 4 }, { label: 'Hold gently', seconds: 7 }, { label: 'Exhale', seconds: 6 }], repeat: true },
  { id: 'box-breathing', title: 'Box Breathing', category: 'Breathing', duration_sec: 128, description: 'A steady square, at your own pace. Skip breath holds if uncomfortable.', steps: [{ label: 'Inhale', seconds: 4 }, { label: 'Hold gently', seconds: 4 }, { label: 'Exhale', seconds: 4 }, { label: 'Pause', seconds: 4 }], repeat: true },
  { id: 'grounding-54321', title: '5-4-3-2-1 Grounding', category: 'Grounding', duration_sec: 180, description: 'Orient to the room. Adapt or skip any sense that does not feel comfortable.', steps: [{ label: '5 things you see', seconds: 45 }, { label: '4 things you feel', seconds: 40 }, { label: '3 things you hear', seconds: 35 }, { label: '2 things you smell', seconds: 30 }, { label: '1 thing you taste', seconds: 30 }], repeat: false },
  { id: 'meditation-5', title: '5-Minute Meditation', category: 'Mindfulness', duration_sec: 300, description: 'Keep your eyes open if you prefer. Let your breathing find its natural rhythm.', steps: [{ label: 'Settle in', seconds: 60 }, { label: 'Follow the breath', seconds: 120 }, { label: 'Return gently', seconds: 120 }], repeat: false },
];
export const FRONTING_STATUSES = [
  { id: 'fronting', label: 'Fronting' },
  { id: 'co-fronting', label: 'Co-Fronting' },
  { id: 'passive_influence', label: 'Passive Influence' },
  { id: 'blurry', label: 'Blurry' },
] as const;
export const NOURISHMENT_TYPES = [
  { id: 'meal', label: 'Meal' },
  { id: 'snack', label: 'Snack' },
  { id: 'hydration', label: 'Hydration' },
] as const;
export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export function journalPrompt(mood: number, focus: string[], therapy: string, flavor = '') {
  if (mood <= 3) return { weather: 'Heavy weather', style: 'Grounding', text: focus.some(f => /Anxiety|Trauma/.test(f)) ? 'No need to solve anything. What are five things you can see, and one comfort within reach?' : 'Some days ask for gentleness. What is one tiny physical comfort you could offer yourself right now?' };
  const style = therapy === 'HoneyPot chooses' ? (mood <= 5 ? 'Self-Compassion' : 'ACT') : therapy;
  const prompts: Record<string, string> = { CBT: 'What happened, what thought showed up, and what is one kinder or more balanced way to see it?', DBT: 'Name the feeling without judging it. What do you need, and which small skill might support you?', ACT: 'What matters to you today? What tiny step could move you toward that value?', Mindfulness: 'What do you notice in this moment—around you, in your body, and in your thoughts?', Somatic: 'If it feels comfortable, notice where your body meets a surface. What helps you feel a little more settled?', 'Self-Compassion': 'What would you say to someone you care about who was having this kind of day?' };
  return { weather: mood >= 7 ? 'A brighter clearing' : 'Passing clouds', style, text: `${prompts[style] || prompts.Mindfulness}${focus[0] ? ` You can reflect on ${focus[0].toLowerCase()}, or write about anything.` : ''}${flavor.trim() ? ` Your prompt: ${flavor.trim()}` : ''}` };
}
export const crisisScan = (text: string) => /suicid|kill myself|end my life|want to die|hurt myself|can['’]?t go on/i.test(text);
export function deltaMessage(delta: number) {
  if (delta > 0) return 'You noticed a lighter feeling after writing. A small shift worth noticing.';
  if (delta === 0) return 'Your mood stayed steady. Making space for your thoughts still matters.';
  return 'Writing can bring feelings to the surface. You haven’t failed. A gentle pause or some support may help.';
}
export const getMoodDeltaMessage = (delta: number): string => deltaMessage(delta);

export const crisisSupportResources = {
    nationalHotline: "1-800-656-4673",
    victimConnect: "Confidential crime victim support line available 24/7"
};
