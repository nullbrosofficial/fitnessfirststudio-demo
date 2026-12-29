export interface TransformationItem {
  id: string;
  memberLabel: string;
  programCategory: string;
  storyPlaceholder: string;
  beforePhotoLabel: string;
  afterPhotoLabel: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  isPlaceholder: boolean;
}

/**
 * Editable client transformation gallery.
 * IMPORTANT: Only publish genuine client photographs and stories with explicit member permission.
 * Do not add fabricated numbers, timelines, or unverified claims.
 */
export const transformations: TransformationItem[] = [
  {
    id: 'trans-1',
    memberLabel: 'Member Journey 01 (Editable Placeholder)',
    programCategory: 'Weight Loss & Fat Loss',
    storyPlaceholder:
      '[Editable Placeholder: Add member’s approved quote or story about their consistency, energy, and experience at Fitness First Studio.]',
    beforePhotoLabel: 'Before Photo — Upload approved member photo',
    afterPhotoLabel: 'After Photo — Upload approved member photo',
    isPlaceholder: true,
  },
  {
    id: 'trans-2',
    memberLabel: 'Member Journey 02 (Editable Placeholder)',
    programCategory: 'Strength Training',
    storyPlaceholder:
      '[Editable Placeholder: Add member’s approved reflection on building strength and confidence.]',
    beforePhotoLabel: 'Before Photo — Upload approved member photo',
    afterPhotoLabel: 'After Photo — Upload approved member photo',
    isPlaceholder: true,
  },
  {
    id: 'trans-3',
    memberLabel: 'Member Journey 03 (Editable Placeholder)',
    programCategory: 'Personalized Training',
    storyPlaceholder:
      '[Editable Placeholder: Add member’s approved experience with personalized coaching.]',
    beforePhotoLabel: 'Before Photo — Upload approved member photo',
    afterPhotoLabel: 'After Photo — Upload approved member photo',
    isPlaceholder: true,
  },
  {
    id: 'trans-4',
    memberLabel: 'Member Journey 04 (Editable Placeholder)',
    programCategory: 'General Fitness',
    storyPlaceholder:
      '[Editable Placeholder: Add member’s approved story about building a sustainable fitness habit.]',
    beforePhotoLabel: 'Before Photo — Upload approved member photo',
    afterPhotoLabel: 'After Photo — Upload approved member photo',
    isPlaceholder: true,
  },
];
