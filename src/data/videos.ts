export interface StudioVideo {
  id: string;
  /** Paste the 11-character YouTube video ID (e.g. 'dQw4w9WgXcQ') once supplied by the studio */
  youtubeId: string;
  title: string;
  category: string;
  description: string;
  isFeaturedOnHome: boolean;
  isPlaceholder: boolean;
}

/**
 * Editable YouTube video configuration.
 * Replace `youtubeId` with actual video IDs from the Fitness First Studio YouTube channel.
 * When `youtubeId` is provided, thumbnails and responsive embeds load automatically from YouTube.
 */
export const studioVideos: StudioVideo[] = [
  {
    id: 'video-1',
    youtubeId: 'QKGc0rlUNTs',
    title: 'Exercise for periods come fast / reason and solution for irregular periods',
    category: 'Featured Session',
    description:
      'Workout notes from the video: Warmup (15 × 2 sets), Abs (15 × 2 or 3 sets — avoid keeping your arms under your buttocks), followed by a cool-down.',
    isFeaturedOnHome: true,
    isPlaceholder: false,
  },
  {
    id: 'video-2',
    youtubeId: 's81iNANsKMk',
    title: 'Simple exercise for knee pain | knee pain exercise',
    category: 'Mobility & Low-Impact',
    description: 'Simple exercise for knee pain | knee pain exercise.',
    isFeaturedOnHome: true,
    isPlaceholder: false,
  },
  {
    id: 'video-3',
    youtubeId: 'Z8QAFl4Xr7w',
    title: 'Exercise for endometrial thickness',
    category: 'Women’s Wellness',
    description:
      'Hi ladies, definitely you will get nice result when you do this exercise regularly. but you must follow proper food.. 🙏',
    isFeaturedOnHome: true,
    isPlaceholder: false,
  },
  {
    id: 'video-4',
    youtubeId: 'j2KL4PbiW9U',
    title: 'How to Cure PCOD | PCOS Exercises at Home',
    category: 'PCOS/PCOD-Aware',
    description:
      'Hi all, you have to do daily this workout with dedication, definitely you will get result. You must follow healthy diet..',
    isFeaturedOnHome: false,
    isPlaceholder: false,
  },
];
