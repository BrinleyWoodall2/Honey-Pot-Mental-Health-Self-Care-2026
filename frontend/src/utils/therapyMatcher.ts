export interface TherapyRecommendation {
  modality: string;
  description: string;
  bestFor: string[];
}

export function recommendTherapy(selectedFocusAreas: string[]): TherapyRecommendation[] {
  const recs: TherapyRecommendation[] = [];
  const lower = selectedFocusAreas.map(a => a.toLowerCase());

  if (lower.some(a => a.includes('ocd') || a.includes('rumination'))) {
    recs.push({
      modality: 'ERP (Exposure & Response Prevention)',
      description: 'Break mental and physical compulsions safely through gentle, paced response prevention.',
      bestFor: ['OCD', 'Intrusive Thoughts', 'Rumination']
    });
  }

  if (lower.some(a => a.includes('osdd') || a.includes('did') || a.includes('system'))) {
    recs.push({
      modality: 'DBT & Internal Communication',
      description: 'Strengthens internal cooperation, co-consciousness, grounding, and distress tolerance.',
      bestFor: ['OSDD/DID', 'System Grounding', 'Dissociation']
    });
  }

  if (lower.some(a => a.includes('ptsd') || a.includes('trauma'))) {
    recs.push({
      modality: 'Somatic Grounding & Trauma Pacing',
      description: 'Regulates nervous system activation through physical cues and safe anchoring.',
      bestFor: ['PTSD', 'Trauma Triggers']
    });
  }

  if (lower.some(a => a.includes('adhd') || a.includes('add') || a.includes('anxiety'))) {
    recs.push({
      modality: 'Neurodivergent CBT & Micro-Task Structuring',
      description: 'Low-friction executive functioning support with zero-punishment task pacing.',
      bestFor: ['ADHD/ADD', 'Task Paralysis', 'Anxiety']
    });
  }

  if (lower.some(a => a.includes('asd') || a.includes('autism'))) {
    recs.push({
      modality: 'Sensory-Affirming Pacing & Energy Accounting',
      description: 'Burnout prevention honoring sensory thresholds and unmasking safety.',
      bestFor: ['ASD', 'Sensory Overload', 'Burnout']
    });
  }

  if (recs.length === 0) {
    recs.push({
      modality: 'Gentle Mindfulness & Self-Compassion (ACT)',
      description: 'Observing emotions without pressure, judgment, or required daily output.',
      bestFor: ['General Reflection', 'Emotional Grounding']
    });
  }

  return recs;
}
