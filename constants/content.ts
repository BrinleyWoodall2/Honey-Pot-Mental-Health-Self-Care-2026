export type BearId = 'milo' | 'fern' | 'bramble';

export interface Bear {
  id: BearId;
  name: string;
  title: string;
  blurb: string;
  fur: string;
  furDark: string;
  muzzle: string;
  accent: string;
}

export const BEARS: Bear[] = [
  {
    id: 'milo',
    name: 'Milo',
    title: 'The Steady Bear',
    blurb: 'Grounded, warm, and good for slow mornings.',
    fur: '#C79A6B',
    furDark: '#A87A4C',
    muzzle: '#F2D9B8',
    accent: '#7FB069',
  },
  {
    id: 'fern',
    name: 'Fern',
    title: 'The Quiet Bear',
    blurb: 'Calm and reflective, for gentle check-ins.',
    fur: '#B8CDAA',
    furDark: '#93AE86',
    muzzle: '#F4E9D6',
    accent: '#8FBED1',
  },
  {
    id: 'bramble',
    name: 'Bramble',
    title: 'The Bright Bear',
    blurb: 'Energetic and playful, for dopamine days.',
    fur: '#E0A87E',
    furDark: '#C2875C',
    muzzle: '#FBE6CC',
    accent: '#F5B93B',
  },
];

export interface FocusArea {
  id: string;
  name: string;
  blurb: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  { id: 'anxiety', name: 'Anxiety', blurb: 'Worry loops, tension, anticipation.' },
  { id: 'ptsd', name: 'PTSD / Trauma', blurb: 'Flashbacks, hypervigilance, safety.' },
  { id: 'ocd', name: 'OCD / Overthinking', blurb: 'Rumination, intrusive thoughts, checking.' },
  { id: 'autism', name: 'Autism Support', blurb: 'Masking, sensory load, rigidity.' },
  { id: 'emotional', name: 'Emotional Regulation', blurb: 'Big feelings, fast shifts, overwhelm.' },
  { id: 'sleep', name: 'Sleep / Nighttime', blurb: 'Racing thoughts, restless nights.' },
  { id: 'perfectionism', name: 'Perfectionism', blurb: 'Harsh standards, never good enough.' },
  { id: 'depression', name: 'Depression / Low Mood', blurb: 'Flatness, heaviness, low drive.' },
  { id: 'burnout', name: 'Stress / Burnout', blurb: 'Running on empty, no capacity.' },
  { id: 'social', name: 'Social Anxiety', blurb: 'Scenes, small talk, being seen.' },
  { id: 'adhd', name: 'ADHD / Impulsivity', blurb: 'Focus, starting, task switching.' },
  { id: 'loneliness', name: 'Loneliness', blurb: 'Connection and belonging.' },
  { id: 'selftalk', name: 'Negative Self-Talk', blurb: 'Inner critic, low self-esteem.' },
  { id: 'anger', name: 'Anger Management', blurb: 'Frustration, irritability, triggers.' },
  { id: 'motivation', name: 'Motivation / Procrastination', blurb: 'Initiation, follow-through.' },
];

export interface Diversion {
  id: string;
  category: string;
  title: string;
  minutes: number;
  steps: string[];
}

export const DIVERSIONS: Diversion[] = [
  {
    id: 'breath-4-6',
    category: 'Quick Boost',
    title: 'Extended exhale breathing',
    minutes: 3,
    steps: ['Inhale for 4 counts', 'Exhale for 6 counts', 'Repeat for 8 rounds'],
  },
  {
    id: 'grounding-5-4-3-2-1',
    category: 'Quick Boost',
    title: '5-4-3-2-1 grounding',
    minutes: 4,
    steps: ['5 things you can see', '4 you can touch', '3 you can hear', '2 you can smell', '1 you can taste'],
  },
  {
    id: 'hydration',
    category: 'Quick Boost',
    title: 'Drink water slowly',
    minutes: 2,
    steps: ['Fill a glass', 'Drink it without a screen', 'Notice the temperature'],
  },
  {
    id: 'stretch',
    category: 'Quick Boost',
    title: 'Shoulder and jaw release',
    minutes: 4,
    steps: ['Roll shoulders back 10 times', 'Unclench jaw', 'Drop hands'],
  },
  {
    id: 'walk',
    category: 'Movement',
    title: 'Ten minute outside walk',
    minutes: 10,
    steps: ['Step outside', 'No headphones for the first half', 'Notice three sounds'],
  },
  {
    id: 'dance',
    category: 'Movement',
    title: 'One song dance break',
    minutes: 5,
    steps: ['Pick a favourite track', 'Dance without mirroring anyone', 'Stop when the song ends'],
  },
  {
    id: 'yoga',
    category: 'Movement',
    title: 'Gentle stretch flow',
    minutes: 12,
    steps: ['Child pose to start', 'Cat and cow x8', 'Reach to each side'],
  },
  {
    id: 'exercise',
    category: 'Movement',
    title: 'Short strength set',
    minutes: 15,
    steps: ['8 squats', '8 wall push ups', '8 glute bridges', 'Repeat twice'],
  },
  {
    id: 'draw',
    category: 'Creative',
    title: 'Ten minute doodle',
    minutes: 10,
    steps: ['Grab anything to draw with', 'Draw without deleting', 'Keep it or bin it'],
  },
  {
    id: 'write',
    category: 'Creative',
    title: 'Free write, five minutes',
    minutes: 5,
    steps: ['Set a timer', 'Keep the pen moving', 'No editing'],
  },
  {
    id: 'music',
    category: 'Creative',
    title: 'Play one song properly',
    minutes: 6,
    steps: ['Headphones on', 'Listen start to finish', 'Name one detail'],
  },
  {
    id: 'colour',
    category: 'Creative',
    title: 'Colour one thing',
    minutes: 15,
    steps: ['Pick an image', 'Colour slowly', 'Leave one part unfinished'],
  },
  {
    id: 'gratitude',
    category: 'Mindful',
    title: 'Three specific good things',
    minutes: 5,
    steps: ['One from today', 'One from your body', 'One from someone else'],
  },
  {
    id: 'body-scan',
    category: 'Mindful',
    title: 'Feet-to-head body scan',
    minutes: 8,
    steps: ['Notice your feet', 'Move slowly upwards', 'Name tension, do not fix it'],
  },
  {
    id: 'sensory-diet',
    category: 'Mindful',
    title: 'Twenty minute sensory reset',
    minutes: 20,
    steps: ['Dim or brighten the room', 'Change one texture', 'Change one sound'],
  },
  {
    id: 'reach-out',
    category: 'Social',
    title: 'One low-pressure message',
    minutes: 5,
    steps: ['Pick one person', 'Send something small', 'No reply needed'],
  },
  {
    id: 'self-kindness',
    category: 'Social',
    title: 'Say one kind sentence out loud',
    minutes: 2,
    steps: ['Stand up', 'Say something true and kind', 'Notice how it lands'],
  },
  {
    id: 'shared-space',
    category: 'Social',
    title: 'Sit somewhere you can be visible',
    minutes: 10,
    steps: ['Choose a cafe, park, or lobby', 'Stay ten minutes', 'Let people come to you'],
  },
];

export const AFFIRMATIONS: string[] = [
  'I can take one small step and that counts today.',
  'My feelings are information, not instructions.',
  'I am allowed to move at the speed I can manage.',
  'Rest is part of the work, not a reward for it.',
  'I can hold a hard thing without being broken by it.',
  'Being tired is not the same as being a failure.',
  'I can ask for what I need.',
  'Today does not have to be perfect to be worth keeping.',
];

export const JOURNAL_PROMPTS: Record<string, string[]> = {
  anxiety: [
    'What is the loudest prediction your mind made today, and how likely is it really?',
    'Where in your body do you feel the worry right now?',
    'What would you say to a friend describing the same thing?',
  ],
  ptsd: [
    'What felt safe today, even briefly?',
    'What did your body do when it was on alert, and what did it need?',
    'What would feeling safe look like in the next hour?',
  ],
  ocd: [
    'What thought kept circling, and what did it ask you to do?',
    'Can you name one moment you did not act on the compulsion?',
    'What would it take to let this thought exist without solving it?',
  ],
  autism: [
    'Where did you mask today, and what did it cost you?',
    'What sensory detail would have made the day easier?',
    'When did you last feel genuinely comfortable in your body?',
  ],
  default: [
    'What went well today, even if it felt small?',
    'What was the hardest moment, and what helped you get through it?',
    'What do you want tomorrow-you to know?',
  ],
};

export const DAILY_REFLECTION = [
  'What drained you today, and what refilled you?',
  'Which coping move helped most, and which one did you skip?',
  'What is one thing you are carrying that is not yours to carry?',
  'If today was a wave, what was its shape?',
];

export const CRISIS_LINES = [
  { label: 'US / Canada', value: 'Call or text 988' },
  { label: 'UK / ROI', value: 'Samaritans 116 123' },
  { label: 'EU', value: 'Find a helpline: findahelpline.com' },
];
