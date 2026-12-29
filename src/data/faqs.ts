export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder: boolean;
}

/**
 * Editable FAQ data file.
 * Replace these placeholder items with verified policies, timings, and answers from Fitness First Studio.
 */
export const faqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is Fitness First Studio strictly a women-only gym?',
    answer:
      'Yes. Fitness First Studio – Ladies Gym in Washermanpet, Chennai is a dedicated women-only fitness centre designed to offer a comfortable, private, and supportive workout environment.',
    isPlaceholder: false,
  },
  {
    id: 'faq-2',
    question: 'Can exercise help improve PCOD/PCOS symptoms?',
    answer:
      "Yes. Regular exercise can help women manage PCOD/PCOS symptoms and improve overall fitness. Some of our members have experienced positive changes through consistent workouts. Every woman's body is different, so results may vary. Exercise should also be combined with appropriate medical care.",
    isPlaceholder: false,
  },
  {
    id: 'faq-3',
    question: 'Can exercise help reduce joint and knee pain?',
    answer:
      'Yes. Suitable exercises can help strengthen muscles, improve joint movement, and reduce discomfort. Some of our members have experienced improvement through regular training. The exercises should be chosen based on individual needs and medical advice.',
    isPlaceholder: false,
  },
  {
    id: 'faq-4',
    question: 'What type of workouts are helpful for weight loss?',
    answer:
      'A combination of cardio, strength training, and regular physical activity can support weight management. Our trainer can help you choose workouts based on your fitness level and personal goals.',
    isPlaceholder: false,
  },
  {
    id: 'faq-5',
    question: 'Is it safe for women in their 40s and 50s to join a gym?',
    answer:
      "Absolutely! It's never too late to start your fitness journey. We encourage women to exercise at their own pace with workouts suited to their age, fitness level, and comfort.",
    isPlaceholder: false,
  },
  {
    id: 'faq-6',
    question: 'Will I get diet plan suggestions along with my workouts?',
    answer:
      'Yes! I will provide diet plan suggestions based on your fitness goals, daily routine, and individual needs to support your fitness journey.',
    isPlaceholder: false,
  },
];
