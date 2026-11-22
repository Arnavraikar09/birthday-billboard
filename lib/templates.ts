export interface HeadingTemplate {
  id: string;
  category: 'Beta Banter' | 'Affectionate' | 'Funny' | 'Sweet' | 'Custom';
  label: string;
  badge: string;
  description: string;
}

export const HEADING_TEMPLATES: HeadingTemplate[] = [
  {
    id: 'birthday-of-my-beta',
    category: 'Beta Banter',
    label: 'Today is the birthday of my beta',
    badge: '👑 Beta of the Day',
    description: 'The signature title for that special friend who will always be your beta.',
  },
  {
    id: 'favourite-beta',
    category: 'Affectionate',
    label: 'Happy birthday to my favourite beta',
    badge: '❤️ Number One Beta',
    description: 'A perfect mix of playful seniority and pure squad love.',
  },
  {
    id: 'tu-beta-hi-rahega',
    category: 'Beta Banter',
    label: 'Tu beta hi rahega chahe kitna bhi bada ho jaye',
    badge: '🍼 Forever Junior',
    description: 'For the friend who tries to act wise but is still the group toddler.',
  },
  {
    id: 'bada-ho-gaya-beta',
    category: 'Sweet',
    label: 'Ek saal aur bada ho gaya mera pyara beta',
    badge: '🎂 Level Up',
    description: 'Affectionate birthday celebration for someone you cherish deeply.',
  },
  {
    id: 'dramatic-beta',
    category: 'Funny',
    label: 'Happy birthday to the most dramatic beta on earth',
    badge: '🎭 Drama King/Queen',
    description: 'For that friend who turns everyday minor inconveniences into daily soap operas.',
  },
  {
    id: 'late-replies-beta',
    category: 'Beta Banter',
    label: 'Beta ji, party kab de rahe ho?',
    badge: '🍕 Party Dedo',
    description: 'The universal friend reminder that birthdays mean food.',
  },
  {
    id: 'uncle-beta',
    category: 'Funny',
    label: 'Officially one year closer to back pain, beta ji',
    badge: '👴 Aging Gracefully',
    description: 'Lighthearted aging banter without harsh insults.',
  },
  {
    id: 'custom',
    category: 'Custom',
    label: 'Custom heading (Write your own)',
    badge: '✍️ Custom',
    description: 'Write your own unique title or inside joke for your beta.',
  },
];
