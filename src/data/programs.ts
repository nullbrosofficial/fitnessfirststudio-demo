export interface Program {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  intro: string;
  focusAreas: string[];
  suitableFor: string[];
  trainingApproach: string;
  whatToExpect: string[];
  disclaimer?: string;
  whatsappMessage: string;
}

export const programs: Program[] = [
  {
    slug: 'weight-loss',
    number: '01',
    title: 'Weight Loss & Fat Loss',
    shortDescription:
      'Structured workouts designed to support sustainable fat loss, stamina, and steady energy levels.',
    intro:
      'A guided training program focused on helping women build consistent movement habits, improve daily energy, and work toward healthy weight management at a realistic pace.',
    focusAreas: [
      'Full-body metabolic and strength-based conditioning',
      'Building cardiovascular stamina without burnout',
      'Consistent weekly activity habits suited to your routine',
    ],
    suitableFor: [
      'Women looking to reduce excess body fat in a supportive environment',
      'Beginners restarting after a break who need clear structure',
      'Members who prefer guided sessions over unguided treadmill routines',
    ],
    trainingApproach:
      'Sessions combine manageable strength movements with steady-paced conditioning, adjusted to your current fitness level and energy on the day.',
    whatToExpect: [
      'An initial conversation about your routine, comfort level, and goals',
      'Guided workouts with form feedback and steady progression',
      'Practical encouragement to stay consistent week after week',
    ],
    whatsappMessage:
      'Hi Fitness First Studio, I would like to enquire about the Weight Loss & Fat Loss program.',
  },
  {
    slug: 'muscle-building',
    number: '02',
    title: 'Muscle Building',
    shortDescription:
      'Progressive resistance training to build lean muscle, posture support, and functional strength.',
    intro:
      'Designed for women who want to feel stronger, improve body composition, and build lean muscle safely through structured resistance training.',
    focusAreas: [
      'Targeted upper-body, lower-body, and core resistance work',
      'Learning proper lifting technique and controlled tempo',
      'Gradual progression in weights and repetitions',
    ],
    suitableFor: [
      'Women aiming to tone up and build functional muscle',
      'Members ready to move beyond light cardio into structured weights',
      'Anyone wanting better posture and everyday physical capability',
    ],
    trainingApproach:
      'We focus on controlled form, balanced muscle-group training, and progressive challenge so you build confidence with weights at your own pace.',
    whatToExpect: [
      'Hands-on guidance with dumbbells, resistance equipment, and bodyweight',
      'Clear cues for posture, breathing, and safe range of motion',
      'A calm, women-only floor where you can learn without hesitation',
    ],
    whatsappMessage:
      'Hi Fitness First Studio, I would like to enquire about the Muscle Building program.',
  },
  {
    slug: 'strength-training',
    number: '03',
    title: 'Strength Training',
    shortDescription:
      'Foundational strength workouts that build confidence, joint stability, and everyday resilience.',
    intro:
      'Strength training at Fitness First Studio helps women develop real-world physical strength, joint support, and long-term confidence in how their body moves.',
    focusAreas: [
      'Compound movement patterns (squat, hinge, push, pull, carry)',
      'Core stability and balance',
      'Bone and joint-supportive resistance work',
    ],
    suitableFor: [
      'Women of all ages wanting to feel physically stronger',
      'Beginners who have never touched weights before',
      'Members looking to support long-term mobility and everyday stamina',
    ],
    trainingApproach:
      'Training starts from your current baseline. Technique comes first, followed by gradual, structured increases in resistance.',
    whatToExpect: [
      'Step-by-step coaching on foundational strength movements',
      'Individualized weight selection suited to your comfort and capability',
      'A supportive atmosphere focused on capability, not comparison',
    ],
    whatsappMessage:
      'Hi Fitness First Studio, I would like to enquire about the Strength Training program.',
  },
  {
    slug: 'general-fitness',
    number: '04',
    title: 'General Fitness',
    shortDescription:
      'Balanced, energizing workouts to stay active, improve stamina, and feel better day to day.',
    intro:
      'An all-round fitness program for women who want to stay active, relieve daily stiffness, and maintain a healthy, energetic routine without extreme pressure.',
    focusAreas: [
      'Balanced mix of light strength, mobility, and cardio conditioning',
      'Improving everyday stamina and flexibility',
      'Building a regular, enjoyable workout habit',
    ],
    suitableFor: [
      'Homemakers, working professionals, and students seeking an active lifestyle',
      'Women who want variety in their workouts without overcomplication',
      'Anyone looking for a peaceful, clean space to stay consistent',
    ],
    trainingApproach:
      'Workouts blend functional movements, core work, and moderate conditioning so every session leaves you feeling refreshed and capable.',
    whatToExpect: [
      'Varied, engaging routines that keep workouts interesting',
      'Group and individual guidance in a welcoming women-only setting',
      'Flexible pacing that respects your daily schedule and energy',
    ],
    whatsappMessage:
      'Hi Fitness First Studio, I would like to enquire about the General Fitness program.',
  },
  {
    slug: 'pcos-pcod-fitness',
    number: '05',
    title: 'PCOS/PCOD-Aware Fitness',
    shortDescription:
      'Thoughtful, health-aware movement and strength routines tailored for women managing PCOS/PCOD.',
    intro:
      'A supportive, health-aware fitness program designed around gentle strength training, steady conditioning, and stress-conscious pacing for women navigating PCOS or PCOD.',
    focusAreas: [
      'Moderate, sustainable strength and resistance training',
      'Low-to-moderate intensity conditioning without excessive fatigue',
      'Consistency-focused routines that support overall well-being',
    ],
    suitableFor: [
      'Women looking for exercise guidance that respects energy fluctuations',
      'Members who find overly intense workouts exhausting or discouraging',
      'Women seeking a supportive, private space to build steady fitness habits',
    ],
    trainingApproach:
      'We avoid one-size-fits-all high-intensity overload. Instead, sessions emphasize steady strength work, mindful pacing, and sustainable consistency.',
    whatToExpect: [
      'Respectful, private guidance tailored to how you feel',
      'Balanced strength and mobility sessions at a manageable intensity',
      'Supportive check-ins to help you stay regular with movement',
    ],
    disclaimer:
      'Note: Fitness First Studio provides health-aware exercise support, not medical treatment, diagnosis, or cure. We encourage consulting a qualified healthcare professional alongside your fitness routine when appropriate.',
    whatsappMessage:
      'Hi Fitness First Studio, I would like to know more about the PCOS/PCOD-Aware Fitness program.',
  },
  {
    slug: 'mobility',
    number: '06',
    title: 'Mobility & Low-Impact Training',
    shortDescription:
      'Joint-friendly, controlled movement sessions to improve flexibility, balance, and comfort.',
    intro:
      'Focused on gentle, low-impact exercises that support joint comfort, flexibility, balance, and ease of movement in daily life.',
    focusAreas: [
      'Joint mobility for hips, shoulders, knees, and spine',
      'Low-impact strength and balance exercises',
      'Posture awareness and controlled breathing',
    ],
    suitableFor: [
      'Women returning to exercise after a long break',
      'Members who prefer joint-friendly, low-impact routines',
      'Women experiencing everyday stiffness from desk work or household routines',
    ],
    trainingApproach:
      'Movements are slow, intentional, and adapted to your comfortable range of motion, prioritizing safety and steady improvement.',
    whatToExpect: [
      'Guided warm-ups, stretching, and controlled bodyweight exercises',
      'Modifications offered whenever a movement feels uncomfortable',
      'A calm, unhurried pace with personal attention',
    ],
    whatsappMessage:
      'Hi Fitness First Studio, I would like to enquire about the Mobility & Low-Impact Training program.',
  },
  {
    slug: 'personalized-training',
    number: '07',
    title: 'Personalized Training',
    shortDescription:
      'One-on-one attention and customized workout plans built around your body, goals, and pace.',
    intro:
      'Our most tailored option — direct, personalized coaching where every session is structured around your individual starting point, goals, and schedule.',
    focusAreas: [
      'Individualized workout structure based on your personal goals',
      'Close form correction and dedicated trainer attention',
      'Pacing and exercise selection adapted to your lifestyle',
    ],
    suitableFor: [
      'Women who want dedicated one-on-one guidance and accountability',
      'Beginners who feel more comfortable starting with close support',
      'Members with specific personal goals or varied schedules',
    ],
    trainingApproach:
      'Your trainer works closely with you to plan, guide, and adjust your workouts as you progress — ensuring every session feels purposeful and achievable.',
    whatToExpect: [
      'Dedicated attention from the founder and head trainer',
      'Exercises selected and adapted specifically for you',
      'Steady guidance, encouragement, and ongoing adjustments',
    ],
    whatsappMessage:
      'Hi Fitness First Studio, I would like to enquire about Personalized Training.',
  },
];

export function getProgramBySlug(slug: string | undefined): Program | undefined {
  return programs.find((p) => p.slug === slug);
}
