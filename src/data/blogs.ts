export type BlogCategory =
  | "Women's Fitness"
  | 'Strength Training'
  | 'General Wellness'
  | 'Workout Guidance'
  | 'Fitness Habits';

export interface BlogArticle {
  slug: string;
  title: string;
  category: BlogCategory;
  readTime: string;
  summary: string;
  isDemoContent: boolean;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const blogCategories: BlogCategory[] = [
  "Women's Fitness",
  'Strength Training',
  'General Wellness',
  'Workout Guidance',
  'Fitness Habits',
];

/**
 * Sample blog articles for layout demonstration.
 * Clearly labelled as demo content until reviewed and approved by Fitness First Studio.
 */
export const blogArticles: BlogArticle[] = [
  {
    slug: 'starting-strength-training-as-a-beginner',
    title: 'Why Strength Training Belongs in Every Woman’s Routine',
    category: 'Strength Training',
    readTime: '3 min read • Demo Article',
    summary:
      'How foundational resistance movements build confidence, posture support, and everyday energy without intimidation.',
    isDemoContent: true,
    sections: [
      {
        heading: 'Moving Past Common Myths',
        body: 'Many women hesitate to pick up weights because they worry about looking bulky or doing exercises incorrectly. In reality, structured strength training helps support posture, joint stability, and daily stamina.',
      },
      {
        heading: 'Starting at Your Own Pace',
        body: 'You do not need heavy weights on day one. Learning proper movement patterns with light dumbbells or bodyweight builds a strong, safe foundation.',
      },
      {
        heading: 'The Value of Guided Coaching',
        body: 'Having a trainer observe your form and adjust exercises to your comfort level makes starting strength training approachable and rewarding.',
      },
    ],
  },
  {
    slug: 'building-a-consistent-workout-habit',
    title: 'How to Stay Consistent When Life Gets Busy',
    category: 'Fitness Habits',
    readTime: '3 min read • Demo Article',
    summary:
      'Practical ways to build a realistic workout schedule around family, work, and daily responsibilities.',
    isDemoContent: true,
    sections: [
      {
        heading: 'Consistency Over Perfection',
        body: 'Missing a single day does not undo your progress. A sustainable fitness habit is built by showing up regularly over weeks and months, not by pushing to exhaustion.',
      },
      {
        heading: 'Choosing a Supportive Environment',
        body: 'Working out in a calm, women-only studio where you feel welcomed removes much of the mental friction of getting to the gym.',
      },
    ],
  },
  {
    slug: 'low-impact-movement-for-daily-energy',
    title: 'The Role of Mobility and Low-Impact Movement',
    category: 'General Wellness',
    readTime: '2 min read • Demo Article',
    summary:
      'Why gentle, joint-friendly movement matters just as much as intense workouts for long-term comfort.',
    isDemoContent: true,
    sections: [
      {
        heading: 'Supporting Your Joints',
        body: 'Long hours at a desk or managing household work can leave shoulders, hips, and lower backs feeling stiff. Regular mobility work restores comfortable range of motion.',
      },
      {
        heading: 'Respecting Your Energy Levels',
        body: 'On days when energy is lower, a focused mobility and low-impact session keeps your routine alive without draining you.',
      },
    ],
  },
  {
    slug: 'personalized-fitness-for-every-woman',
    title: 'Why Every Woman’s Fitness Plan Should Be Personal',
    category: "Women's Fitness",
    readTime: '3 min read • Demo Article',
    summary:
      'Different goals, body types, and life stages call for thoughtful, individualized workout guidance.',
    isDemoContent: true,
    sections: [
      {
        heading: 'No Two Journeys Look the Same',
        body: 'What works for a college student may not suit a working mother or someone returning to exercise after years away. Personalized training respects your starting point.',
      },
      {
        heading: 'Listening and Adapting',
        body: 'Good coaching adapts exercises, intensity, and progression so you feel supported rather than overwhelmed.',
      },
    ],
  },
];

export function getBlogBySlug(slug: string | undefined): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}
