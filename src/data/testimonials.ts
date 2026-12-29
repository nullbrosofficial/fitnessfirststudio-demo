export interface ReviewExcerpt {
  id: string;
  theme: string;
  quote: string;
  memberLabel: string;
  isPlaceholderNote?: boolean;
}

/**
 * Review themes inspired by verified Google review feedback (4.7/5 across 87 reviews).
 * Replace quotes with exact verbatim Google review excerpts once approved for display.
 */
export const reviewExcerpts: ReviewExcerpt[] = [
  {
    id: 'rev-1',
    theme: 'Atmosphere',
    quote:
      'A peaceful, clean, and motivating women-only space where you immediately feel comfortable working out.',
    memberLabel: 'Google Review Theme • Studio Environment',
  },
  {
    id: 'rev-2',
    theme: 'Coaching',
    quote:
      'Friendly and knowledgeable trainer who pays attention to individual posture, pace, and comfort.',
    memberLabel: 'Google Review Theme • Personal Guidance',
  },
  {
    id: 'rev-3',
    theme: 'Personalization',
    quote:
      'Personalized workouts tailored to your own fitness level instead of forcing everyone into the same routine.',
    memberLabel: 'Google Review Theme • Personalized Workouts',
  },
  {
    id: 'rev-4',
    theme: 'Community',
    quote:
      'Energizing group workout sessions and a genuinely supportive environment that keeps you consistent.',
    memberLabel: 'Google Review Theme • Supportive Community',
  },
];
