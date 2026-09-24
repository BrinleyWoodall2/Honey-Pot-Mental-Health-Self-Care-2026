// Master Content File for Honey Pot
// This prevents "undefined" crashes by ensuring all data exists globally.

export const AFFIRMATIONS = [
  "You are doing your best, and that is enough.",
  "Take a deep breath. You are safe here.",
  "Small steps are still steps.",
  "It is okay to rest right now.",
  "Be gentle with yourself today.",
  "Your feelings are valid, whatever they are."
];

export const EXERCISES = {
  'Quick Boost': [
    { id: 'qb1', title: 'Take 3 Deep Breaths', desc: 'Inhale for 4 seconds, hold for 4, exhale for 6.', icon: 'wind' },
    { id: 'qb2', title: 'Hydrate', desc: 'Take a few sips of water right now.', icon: 'droplet' }
  ],
  'Grounding & Sensory': [
    { id: 'g1', title: '5-4-3-2-1 Method', desc: 'Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.', icon: 'eye' },
    { id: 'g2', title: 'Stretch & Shake', desc: 'Shake your hands out and roll your shoulders to release tension.', icon: 'activity' },
    { id: 'g3', title: 'Cold Water Reset', desc: 'Splash cold water on your face or hold an ice cube to reset your nervous system.', icon: 'cloud-snow' }
  ],
  'System & Co-Consciousness': [
    { id: 'sys1', title: 'Internal Check-In', desc: 'Ask internally: Who is close right now? Does anyone need anything?', icon: 'users' },
    { id: 'sys2', title: 'Fronting Anchor', desc: 'State out loud: The body is safe. The year is 2026. We are in our space.', icon: 'anchor' }
  ],
  'Gentle Executive': [
    { id: 'exec1', title: 'One Small Task', desc: 'Pick up one single item and put it away. Stop there.', icon: 'check-circle' }
  ]
};

export const SHOP_ITEMS = [
  { id: 'item1', name: 'Amber Honey Jar', cost: 50, icon: 'archive', type: 'decor' },
  { id: 'item2', name: 'Cozy Scarf for Bear', cost: 150, icon: 'gift', type: 'accessory' },
  { id: 'item3', name: 'Lavender Sprig', cost: 75, icon: 'feather', type: 'decor' }
];
