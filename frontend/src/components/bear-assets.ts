import type { BearId } from '../content';

// Local bear artwork. Every companion has its own state PNGs so a bear can be
// shown in different moods. Falls back to the idle art if a state file is
// missing so the app never renders an empty portrait.
export type BearState = 'idle' | 'happy' | 'sleeping' | 'sad';

const stateFiles: Record<BearId, Record<BearState, number>> = {
  Sage: {
    idle: require('../../assets/bears/sage_idle.png'),
    happy: require('../../assets/bears/sage_happy.png'),
    sleeping: require('../../assets/bears/sage_sleeping.png'),
    sad: require('../../assets/bears/sage_sad.png'),
  },
  Sun: {
    idle: require('../../assets/bears/sun_idle.png'),
    happy: require('../../assets/bears/sun_happy.png'),
    sleeping: require('../../assets/bears/sun_sleeping.png'),
    sad: require('../../assets/bears/sun_sad.png'),
  },
  Rocky: {
    idle: require('../../assets/bears/rocky_idle.png'),
    happy: require('../../assets/bears/rocky_happy.png'),
    sleeping: require('../../assets/bears/rocky_sleeping.png'),
    sad: require('../../assets/bears/rocky_sad.png'),
  },
};

export function bearImage(bear: BearId, state: BearState = 'idle') {
  return stateFiles[bear]?.[state] ?? stateFiles[bear]?.idle;
}

export const bearStateFiles = stateFiles;
