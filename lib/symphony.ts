import { AppState } from '@/store/AppStore';
import { Wing } from '@/constants/types';

export const WINGS: { id: Wing; label: string; window: string; blurb: string }[] = [
  { id: 'morning', label: 'Morning movement', window: 'before 11am', blurb: 'Set the shape of the day.' },
  { id: 'midday', label: 'Midday movement', window: '11am to 4pm', blurb: 'Peak demand, least reserve.' },
  { id: 'evening', label: 'Evening movement', window: '4pm to 9pm', blurb: 'Land and release the day.' },
  { id: 'night', label: 'Night movement', window: 'after 9pm', blurb: 'Quiet hours, low light.' },
];

export interface SymphonyNote {
  id: string;
  wing: Wing;
  kind: 'fronting' | 'introject' | 'journal' | 'mood' | 'diversion';
  summary: string;
  cost: number;
  at: number;
}

export interface SymphonyArc {
  wing: Wing;
  label: string;
  notes: SymphonyNote[];
  /** average fronting cost in that wing, 0-10 */
  pressure: number;
  /** how much energy was left, 0-10 */
  battery: number | null;
}

export interface SymphonyPayload {
  symphonyId: string;
  generatedAt: number;
  day: string;
  profile: { name: string; bearId: string; focusAreas: string[] };
  arcs: SymphonyArc[];
  summary: {
    totalFronting: number;
    averageCost: number;
    averageBattery: number | null;
    introjectCount: number;
    journalCount: number;
    moodAverage: number | null;
    diversionMinutes: number;
  };
}

export function summarise(state: AppState): SymphonyNote[] {
  const notes: SymphonyNote[] = [];

  state.fronting.forEach((f) => {
    notes.push({
      id: f.id,
      wing: f.wing,
      kind: 'fronting',
      summary: f.mask ? `Masked: ${f.mask}` : 'Fronting logged',
      cost: f.cost,
      at: f.createdAt,
    });
  });

  state.introjects.forEach((i) => {
    notes.push({
      id: i.id,
      wing: i.wing,
      kind: 'introject',
      summary: i.voice,
      cost: i.conviction,
      at: i.createdAt,
    });
  });

  state.journal.forEach((j) => {
    notes.push({
      id: j.id,
      wing: j.wing,
      kind: 'journal',
      summary: j.body.slice(0, 120) || j.prompt,
      cost: 10 - Math.min(10, j.mood),
      at: j.createdAt,
    });
  });

  state.moods.forEach((m) => {
    notes.push({
      id: m.id,
      wing: m.wing,
      kind: 'mood',
      summary: `Mood ${m.mood}/10`,
      cost: 10 - m.mood,
      at: m.createdAt,
    });
  });

  state.diversions.forEach((d) => {
    notes.push({
      id: d.id,
      wing: 'midday',
      kind: 'diversion',
      summary: `Diversion, ${d.minutes} min`,
      cost: 0,
      at: d.createdAt,
    });
  });

  return notes.sort((a, b) => a.at - b.at);
}

export function buildArcs(state: AppState): SymphonyArc[] {
  const notes = summarise(state);
  return WINGS.map((w) => {
    const wingNotes = notes.filter((n) => n.wing === w.id);
    const costs = wingNotes.filter((n) => n.kind === 'fronting').map((n) => n.cost);
    const batteries = state.fronting.filter((f) => f.wing === w.id).map((f) => f.battery);
    return {
      wing: w.id,
      label: w.label,
      notes: wingNotes,
      pressure: costs.length ? costs.reduce((a, b) => a + b, 0) / costs.length : 0,
      battery: batteries.length ? batteries.reduce((a, b) => a + b, 0) / batteries.length : null,
    };
  });
}

export function buildPayload(state: AppState): SymphonyPayload {
  const batteryValues = state.fronting.map((f) => f.battery);
  const moodValues = state.moods.map((m) => m.mood);
  return {
    symphonyId: state.symphonyId ?? 'local',
    generatedAt: Date.now(),
    day: new Date().toISOString().slice(0, 10),
    profile: state.profile,
    arcs: buildArcs(state),
    summary: {
      totalFronting: state.fronting.length,
      averageCost: state.fronting.length
        ? state.fronting.reduce((a, f) => a + f.cost, 0) / state.fronting.length
        : 0,
      averageBattery: batteryValues.length
        ? batteryValues.reduce((a, b) => a + b, 0) / batteryValues.length
        : null,
      introjectCount: state.introjects.length,
      journalCount: state.journal.length,
      moodAverage: moodValues.length ? moodValues.reduce((a, b) => a + b, 0) / moodValues.length : null,
      diversionMinutes: state.diversions.reduce((a, d) => a + d.minutes, 0),
    },
  };
}

export function payloadToText(payload: SymphonyPayload) {
  const lines: string[] = [];
  lines.push(`Honey Pot Symphony, ${payload.day}`);
  lines.push(`Fronting events: ${payload.summary.totalFronting}`);
  lines.push(
    `Average fronting cost: ${payload.summary.averageCost.toFixed(1)}/10` +
      (payload.summary.averageBattery !== null
        ? `, average battery left: ${payload.summary.averageBattery.toFixed(1)}/10`
        : ''),
  );
  lines.push(`Introject notes: ${payload.summary.introjectCount}`);
  lines.push('');
  payload.arcs.forEach((arc) => {
    lines.push(`== ${arc.label} ==`);
    if (!arc.notes.length) {
      lines.push('(nothing logged)');
    } else {
      arc.notes.forEach((n) => lines.push(`- [${n.kind}] ${n.summary}`));
    }
    lines.push('');
  });
  return lines.join('\n');
}

export function makeSymphonyId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `OS-${stamp}-${rand}`;
}
