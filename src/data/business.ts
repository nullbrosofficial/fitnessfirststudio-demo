export interface BusinessConfig {
  name: string;
  shortName: string;
  category: string;
  coreMessage: string;
  positioning: string;
  rating: string;
  reviewCount: number;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  address: {
    doorNo: string;
    floor: string;
    street: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  youtubeChannelUrl: string;
  youtubeChannelHandle: string;
  openingHoursPlaceholder: string;
  founder: {
    namePlaceholder: string;
    role: string;
    shortIntro: string;
    philosophy: string;
    reasonForStarting: string;
    qualificationsPlaceholder: string;
    photoPlaceholderLabel: string;
  };
  socialLinks: {
    instagram: string;
    youtube: string;
    facebook: string;
  };
}

export const businessConfig: BusinessConfig = {
  name: 'Fitness First Studio – Ladies Gym',
  shortName: 'Fitness First Studio',
  category: 'Women-only Fitness Centre',
  coreMessage: 'Every Woman Is Different. Every Fitness Journey Should Be Personal.',
  positioning:
    'Fitness First Studio is a women-only fitness centre focused on helping women improve their fitness through personalized workouts, supportive training, and programs designed around individual needs.',
  rating: '4.7/5',
  reviewCount: 87,
  phoneDisplay: '+91 95008 45121',
  phoneHref: 'tel:+919500845121',
  whatsappNumber: '919500845121',
  defaultWhatsappMessage:
    'Hi Fitness First Studio, I would like to know more about your fitness programs.',
  address: {
    doorNo: 'Door No: 110/202',
    floor: '1st Floor',
    street: 'Gollavar Agraharam Road',
    landmark: 'Above State Bank',
    area: 'Washermanpet',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600021',
    full: 'Door No: 110/202, 1st Floor, Gollavar Agraharam Road, Above State Bank, Washermanpet, Chennai, Tamil Nadu – 600021.',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Fitness+First+Studio+Ladies+Gym+Washermanpet+Chennai',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Fitness+First+Studio+Ladies+Gym+Washermanpet+Chennai&output=embed',
  youtubeChannelUrl: 'https://youtube.com/@fitnessfirststudio5161?si=KK8WHCvzm0_9EIU6',
  youtubeChannelHandle: '@fitnessfirststudio5161',
  openingHoursPlaceholder:
    'Opening hours to be confirmed by Fitness First Studio (editable placeholder).',
  founder: {
    namePlaceholder: 'Jayalakshmi',
    role: 'Founder & Head Trainer',
    shortIntro:
      'At Fitness First Studio, the founder personally leads training sessions, working closely with women across different age groups and fitness starting points in Washermanpet, Chennai.',
    philosophy:
      'Fitness should never feel intimidating or one-size-fits-all. When training respects a woman’s body, routine, and pace, consistency becomes natural.',
    reasonForStarting:
      'Fitness First Studio was started to give women in North Chennai a dedicated, welcoming, women-only space where they receive personal attention rather than feeling lost in a crowded gym.',
    qualificationsPlaceholder:
      '[Editable Placeholder: Add verified certifications, training background, and experience once supplied by the founder.]',
    photoPlaceholderLabel:
      'Founder & Trainer Portrait — Replace with verified photograph',
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/', // Editable placeholder until verified
    youtube: 'https://youtube.com/@fitnessfirststudio5161?si=KK8WHCvzm0_9EIU6',
    facebook: 'https://www.facebook.com/', // Editable placeholder until verified
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? businessConfig.defaultWhatsappMessage;
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
