export const BEARS = [
  { id: 'Zen', type: 'Black Bear', description: 'Grounded and calm. A steady companion.', icon: 'wind' },
  { id: 'Sage', type: 'Grizzly Bear', description: 'Strong and wise. Here for the long path.', icon: 'anchor' },
  { id: 'Sun', type: 'Sun Bear', description: 'Warm and present. Bringing light to dark days.', icon: 'sun' },
] as const;

export const FOCUS_AREAS = ['Anxiety', 'PTSD / Trauma', 'OCD / Overthinking', 'Autism Support', 'Emotional Regulation', 'Sleep / Nighttime', 'Perfectionism', 'Depression / Low Mood', 'Stress / Burnout', 'Social Anxiety', 'ADHD / Impulsivity', 'Loneliness', 'Negative Self-Talk', 'Anger Management', 'Motivation / Procrastination', 'Plurality / System Support'];

export const THERAPIES = ['HoneyPot chooses', 'CBT', 'DBT', 'ACT', 'Mindfulness', 'Somatic', 'Self-Compassion'];

export const AFFIRMATIONS = ['I am capable of growth and positive change.', 'I deserve compassion, especially from myself.', 'My feelings are valid. I can make room for them.', 'I am doing my best with what I have today.', 'Small steps forward are still progress.', 'I choose to be kind to myself today.', "My worth isn't determined by my productivity.", 'I can take this one moment at a time.', "It's okay to rest and recharge.", 'I am enough, just as I am.'];

export const DIVERSION_CATEGORIES: Record<string, string[]> = {
  'Quick Boost': ['Deep breathing (2 min)', 'Stretch arms & neck', 'Drink water', 'Look outside'],
  'Movement': ['5-minute walk', 'Dance to a song', 'Gentle yoga', 'Jumping jacks'],
  'Creative': ['Doodle/sketch', 'Write 3 things you notice', 'Humming/singing', 'Color something'],
  'Mindful': ['Count 5 things you see', '4-7-8 breathing', 'Progressive muscle relaxation', 'Gratitude moment'],
  'Social': ['Text a friend', 'Pet an animal', 'Smile at yourself', 'Send encouragement'],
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
  { id: 'breathing-478', title: '4-7-8 Breathing', category: 'Breathing', duration_sec: 114, description: 'Six gentle rounds. Breathe normally or stop if holding feels uncomfortable.', steps: [{ label: 'Settle in', seconds: 30 }, { label: 'Breathe in (4)', seconds: 4 }, { label: 'Hold (7)', seconds: 7 }, { label: 'Out (8)', seconds: 8 }], repeat: true },
  { id: 'box-breathing', title: 'Box Breathing', category: 'Breathing', duration_sec: 128, description: 'A steady square, at your own pace. Skip breath holds if uncomfortable.', steps: [{ label: 'In (4)', seconds: 4 }, { label: 'Hold (4)', seconds: 4 }, { label: 'Out (4)', seconds: 4 }, { label: 'Hold (4)', seconds: 4 }], repeat: true },
  { id: 'grounding-54321', title: '5-4-3-2-1 Grounding', category: 'Grounding', duration_sec: 180, description: 'Orient to the room. Adapt or skip any sense that does not feel comfortable.', steps: [{ label: '5 things you see', seconds: 45 }, { label: '4 things you feel', seconds: 40 }, { label: '3 things you hear', seconds: 35 }, { label: '2 things you smell', seconds: 30 }, { label: '1 thing you taste', seconds: 30 }], repeat: false },
  { id: 'meditation-5', title: '5-Minute Meditation', category: 'Mindfulness', duration_sec: 300, description: 'Keep your eyes open if you prefer. Let your breathing find its natural rhythm.', steps: [{ label: 'Settle in', seconds: 60 }, { label: 'Follow the breath', seconds: 180 }, { label: 'Return gently', seconds: 60 }], repeat: false },
];

export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export function journalPrompt(mood: number, focus: string[], therapy: string, flavor = '') {
  if (mood <= 3) return { weather: 'Heavy weather', style: 'Grounding', text: focus.some(f => /Anxiety|Trauma/.test(f)) ? 'No need to solve anything. What are five things you can see, and one comfort within reach?' : 'Some days ask for gentleness. What is one tiny physical comfort you could offer yourself right now?' };
  const style = therapy === 'HoneyPot chooses' ? (mood <= 5 ? 'Self-Compassion' : 'ACT') : therapy;
  const prompts: Record<string, string> = { CBT: 'What happened, what thought showed up, and what is one kinder or more balanced way to see it?', DBT: 'Name the feeling without judging it. What do you need, and which small skill might support you?', ACT: 'What matters to you today? What tiny step could move you toward that value?', Mindfulness: 'What do you notice in this moment—around you, in your body, and in your thoughts?', Somatic: 'If it feels comfortable, notice where your body meets a surface. What helps you feel a little more settled?', 'Self-Compassion': 'What would you say to someone you care about who was having this kind of day?' };
  return { weather: mood >= 7 ? 'A brighter clearing' : 'Passing clouds', style, text: `${prompts[style] || prompts.Mindfulness}${focus[0] ? ` You can reflect on ${focus[0].toLowerCase()}, or write about anything.` : ''}${flavor.trim() ? ` Your prompt: ${flavor.trim()}` : ''}` };
}

/**
 * Crisis Detection Scanner
 * Detects content indicating suicidal, homicidal, or self-harm ideation
 * Includes variations, contractions, and common expressions
 * IMPORTANT: This is a detection tool, not a substitute for professional intervention
 */
export const crisisScan = (text: string): boolean => {
  if (!text || typeof text !== 'string') return false;
  
  const crisisPatterns = [
    // Suicidal ideation - direct statements
    /\bsuicid/i,
    /kill\s+myself|kill\s+me\b/i,
    /end\s+my\s+life|end\s+it\s+all/i,
    /want\s+to\s+die|wanna\s+die|don't\s+want\s+to\s+live/i,
    /can't?\s+go\s+on|cannot\s+go\s+on|can't\s+take\s+it/i,
    /should\s+be\s+dead|better\s+off\s+dead|be\s+better\s+if\s+i\s+died/i,
    /take\s+my\s+own\s+life|take\s+my\s+life/i,
    /no\s+point\s+in\s+living|not\s+worth\s+living|worthless|useless/i,
    
    // Suicidal methods
    /hanging|hanging\s+myself|overdose|take\s+pills|pills.*overdose/i,
    /slit|razor|cut.*wrist|cut.*throat/i,
    /jump\s+off|jumping\s+off|jump.*building|jump.*bridge|jump.*cliff/i,
    /gas|carbon\s+monoxide|exhaust|car.*garage/i,
    
    // Self-harm ideation
    /hurt\s+myself|harm\s+myself|self[\s-]?harm|self[\s-]?injur/i,
    /cut\s+myself|cutting\s+myself|cut\s+myself|slash/i,
    /burn\s+myself|burning\s+myself|starv/i,
    /punish\s+myself|deserve\s+to\s+suffer|deserve\s+pain/i,
    
    // Homicidal ideation
    /want\s+to\s+kill|kill\s+someone|kill\s+people|murder/i,
    /homicid|want\s+to\s+hurt|hurt\s+others|harm\s+others/i,
    /violent\s+thought|urge\s+to\s+hurt/i,
    /voice[s]?\s+telling\s+(me\s+)?to\s+hurt|command\s+to\s+harm/i,
    /kill\s+my\s+(family|kids?|children|partner|spouse)/i,
    
    // Severe hopelessness and despair
    /no\s+hope|hopeless|can't\s+be\s+helped|beyond\s+help/i,
    /everyone\s+would\s+be\s+better\s+off/i,
    /family.*better.*without\s+me|better\s+off\s+without\s+me/i,
    /permanent\s+solution/i,
    /goodbye|farewell|final\s+goodbye/i,
    
    // Giving away possessions / preparation
    /giving\s+away|giving\s+things\s+away|give\s+away\s+my/i,
  ];

  return crisisPatterns.some(pattern => {
    try {
      return pattern.test(text);
    } catch {
      return false;
    }
  });
};

export function deltaMessage(delta: number) {
  if (delta > 0) return 'You noticed a lighter feeling after writing. A small shift worth noticing.';
  if (delta === 0) return 'Your mood stayed steady. Making space for your thoughts still matters.';
  return 'Writing can bring feelings to the surface. You haven't failed. A gentle pause or some support may help.';
}

export const crisisSupportResources = {
  title: 'If you need immediate support:',
  resources: [
    { label: '988 Suicide & Crisis Lifeline', note: 'Call or text 988 (US, available 24/7)', url: 'tel:988' },
    { label: 'Crisis Text Line', note: 'Text HOME to 741741', url: 'sms:741741' },
    { label: 'International Association for Suicide Prevention', note: 'https://www.iasp.info/resources/Crisis_Centres/', url: 'https://www.iasp.info/resources/Crisis_Centres/' },
    { label: 'Emergency Services', note: 'Call 911 (US) or your local emergency number', url: 'tel:911' },
  ],
};
