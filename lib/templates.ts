export interface HeadingTemplate {
  id: string;
  category: 'Roast' | 'Savage' | 'Funny' | 'Toast' | 'Legendary';
  label: string;
  badge: string;
  description: string;
}

export const HEADING_TEMPLATES: HeadingTemplate[] = [
  {
    id: 'legend-slacker',
    category: 'Roast',
    label: 'Certified Legend & Professional Slacker',
    badge: '👑 Slacker King',
    description: 'For that friend who works hard at avoiding work.',
  },
  {
    id: 'bad-decisions',
    category: 'Funny',
    label: 'Proud Sponsor of Bad Decisions & Good Stories',
    badge: '🍷 Chaos Creator',
    description: 'For the friend who says "trust me bro, it will be fun".',
  },
  {
    id: 'absolute-menace',
    category: 'Savage',
    label: 'Happy Birthday You Absolute Menace',
    badge: '🚨 Public Threat',
    description: 'For that friend who creates unprovoked chaos everywhere.',
  },
  {
    id: 'too-old',
    category: 'Roast',
    label: 'Officially Too Old For This Shit',
    badge: '👴 Back Pain Gang',
    description: 'For someone whose idea of a wild night is sleeping before 10 PM.',
  },
  {
    id: 'aging-milk',
    category: 'Savage',
    label: 'Aging Like Fine Milk in the Afternoon Sun',
    badge: '🥛 Spoiled Good',
    description: 'Brutal, hilarious, and guaranteed to get a scream.',
  },
  {
    id: 'toddler-salary',
    category: 'Funny',
    label: 'Still Acting Like A Toddler With A Full-Time Salary',
    badge: '🍼 Big Baby',
    description: 'Spends entire paycheck on toys, snacks, and questionable Amazon purchases.',
  },
  {
    id: 'reply-business-days',
    category: 'Roast',
    label: 'World Champion at Replying 3 Business Days Later',
    badge: '📱 Ghost Mode',
    description: 'Can see your story in 2 seconds, but takes 72 hours to text back "lol".',
  },
  {
    id: 'drama-queen',
    category: 'Savage',
    label: 'Master of Starting Drama & Disappearing',
    badge: '🎭 Drama Royalty',
    description: 'Drops a bombshell in the group chat and turns off mobile data.',
  },
  {
    id: 'level-up-chaos',
    category: 'Legendary',
    label: 'Level Up: Unlocked +1 Year of Irresponsible Behavior',
    badge: '🎮 Level Up',
    description: 'A gamer/cool vibe for someone who refuses to grow up.',
  },
  {
    id: 'national-treasure',
    category: 'Toast',
    label: 'Certified National Treasure (Handle With Caution)',
    badge: '💎 Rare Specimen',
    description: 'A mix of genuine love and sarcastic admiration.',
  },
  {
    id: 'custom',
    category: 'Toast',
    label: 'Custom Roast / Heading (Write your own)',
    badge: '✍️ Custom',
    description: 'Write your own unique headline or inside joke.',
  },
];
