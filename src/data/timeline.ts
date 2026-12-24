export type EventCategory =
  | 'All'
  | 'Mehendi'
  | 'Haldi'
  | 'Sangeet'
  | 'Vaidik'
  | 'Reception';

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface TimelineEvent {
  id: 'mehendi' | 'haldi' | 'sangeet' | 'vaidik' | 'reception';
  order: number;
  category: Exclude<EventCategory, 'All'>;
  title: string;
  shortLabel: string;
  marathiTitle: string;
  dayPartLabel: string;
  dateLabel: string;
  isoDate: string; // YYYY-MM-DD (IST)
  startTime: string; // 24h HH:mm (IST)
  endTime: string; // 24h HH:mm (IST)
  displayTime: string;
  venueName: string;
  venueArea: string;
  address: string;
  mapsUrl: string;
  highlights: string[];
  guestGuidance: string;
  dressCode: string;
  dressNote: string;
  paletteSwatches: PaletteSwatch[];
  description: string;
  featured?: boolean;
}

/**
 * Expanded 5-event wedding celebration timeline for Siddhesh Shirsath & Sakshi Sonawane.
 * Update dates, timings, hall names, highlights, and Google Maps links right here.
 * Chronological order: Mehendi -> Haldi -> Sangeet -> Vaidik Wedding Ceremony -> Night Wedding Reception.
 */
export const celebrationTimeline: TimelineEvent[] = [
  {
    id: 'mehendi',
    order: 1,
    category: 'Mehendi',
    title: 'Mehendi',
    shortLabel: 'Mehendi',
    marathiTitle: 'मेंदी सोहळा',
    dayPartLabel: 'Daytime Gathering',
    dateLabel: 'Friday, 26 March 2027',
    isoDate: '2027-03-26',
    startTime: '12:00',
    endTime: '15:30',
    displayTime: '12:00 PM – 3:30 PM',
    venueName: 'The Conservatory Lawn',
    venueArea: 'Royal Heritage Venue (Placeholder)',
    address: 'Full street address, City, Maharashtra — 422001',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    highlights: [
      'Traditional & minimalist henna artists for guests',
      'Live acoustic melodies & sunlit garden seating',
      'Artisanal chai, floral coolers & Maharashtrian high tea',
    ],
    guestGuidance: 'Arrive anytime from noon; henna stations are open continuously with shaded seating.',
    dressCode: 'Pastel Sage, Pistachio & Warm Neutrals',
    dressNote: 'Festive breathable silhouettes, floral prints, and comfortable lawn footwear.',
    paletteSwatches: [
      { name: 'Muted Sage', hex: '#5D6B52' },
      { name: 'Soft Pistachio', hex: '#98A48C' },
      { name: 'Warm Cream', hex: '#FAF6F0' },
    ],
    description:
      'A relaxed, sunlit afternoon filled with intricate henna artistry, cheerful music, chilled refreshments, and warm conversations amidst botanical greenery.',
  },
  {
    id: 'haldi',
    order: 2,
    category: 'Haldi',
    title: 'Haldi',
    shortLabel: 'Haldi',
    marathiTitle: 'हळदी समारंभ',
    dayPartLabel: 'Joyful Celebration',
    dateLabel: 'Friday, 26 March 2027',
    isoDate: '2027-03-26',
    startTime: '16:00',
    endTime: '18:00',
    displayTime: '4:00 PM – 6:00 PM',
    venueName: 'The Garden Courtyard',
    venueArea: 'Royal Heritage Venue (Placeholder)',
    address: 'Full street address, City, Maharashtra — 422001',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    highlights: [
      'Auspicious turmeric blessing ceremony with family & elders',
      'Marigold petal shower & joyful candid photo moments',
      'Refreshing mocktails, light chaat & dhol beats',
    ],
    guestGuidance: 'Splash-safe towels and freshen-up suites are arranged near the courtyard.',
    dressCode: 'Sunlit Ivory, Soft Yellow & Splash-Safe Attire',
    dressNote: 'Wear comfortable cottons or easy-wash festive outfits you do not mind getting turmeric on.',
    paletteSwatches: [
      { name: 'Soft Ivory', hex: '#F7F1E5' },
      { name: 'Champagne Gold', hex: '#D8B978' },
      { name: 'Marigold Glow', hex: '#E6C973' },
    ],
    description:
      'A vibrant, laughter-filled celebration steeped in turmeric blessings, fresh marigold petals, and golden-hour portraits celebrating the bride and groom.',
  },
  {
    id: 'sangeet',
    order: 3,
    category: 'Sangeet',
    title: 'Sangeet',
    shortLabel: 'Sangeet',
    marathiTitle: 'संगीत संध्या',
    dayPartLabel: 'Musical Evening',
    dateLabel: 'Friday, 26 March 2027',
    isoDate: '2027-03-26',
    startTime: '19:30',
    endTime: '23:00',
    displayTime: '7:30 PM – 11:00 PM',
    venueName: 'The Crystal Ballroom',
    venueArea: 'Royal Heritage Venue (Placeholder)',
    address: 'Full street address, City, Maharashtra — 422001',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    highlights: [
      '7:30 PM — Welcome cocktails, grazing boards & photos',
      '8:15 PM — Curated family & friends dance performances',
      '9:45 PM — Couple spotlight & open dance floor',
    ],
    guestGuidance: 'Share your favourite dance track below using the Sangeet Song Requests box!',
    dressCode: 'Champagne Shimmer & Antique Gold',
    dressNote: 'Festive evening wear — lehengas, sequined sarees, Indo-western sets, or bandhgalas.',
    paletteSwatches: [
      { name: 'Antique Gold', hex: '#B89658' },
      { name: 'Champagne Silk', hex: '#E3D5BF' },
      { name: 'Warm Espresso', hex: '#3D342C' },
    ],
    description:
      'An enchanting evening beneath glittering chandelier lights, celebrating with heartfelt family performances, music, and dancing into the night.',
  },
  {
    id: 'vaidik',
    order: 4,
    category: 'Vaidik',
    title: 'Vaidik Wedding Ceremony',
    shortLabel: 'Vaidik Wedding',
    marathiTitle: 'वैदिक शुभविवाह मुहूर्त',
    dayPartLabel: 'Sacred Vedic Rituals',
    dateLabel: 'Saturday, 27 March 2027',
    isoDate: '2027-03-27',
    startTime: '10:30',
    endTime: '13:30',
    displayTime: '10:30 AM – 1:30 PM (Muhurat: 11:30 AM)',
    venueName: 'The Grand Silk Mandap',
    venueArea: 'Royal Heritage Venue (Placeholder)',
    address: 'Full street address, City, Maharashtra — 422001',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    highlights: [
      '10:30 AM — Guest welcome, refreshing drinks & elder seating',
      '11:00 AM — Antarpaat, Mangalashtak & Varmala exchange',
      '11:30 AM — Shubh Muhurat, Saptapadi & traditional wedding lunch',
    ],
    guestGuidance:
      'Dedicated front-row chairs with shaded canopies are reserved for senior family members; brief unplugged vows kindly requested.',
    dressCode: 'Traditional Silk & Heritage Gold',
    dressNote: 'Paithani or silk sarees, pastel ethnic wear, dhoti-kurtas, or classic sherwanis.',
    paletteSwatches: [
      { name: 'Alabaster Ivory', hex: '#FAF6F0' },
      { name: 'Antique Zari', hex: '#C9AC72' },
      { name: 'Heritage Sage', hex: '#5D6B52' },
    ],
    description:
      'Beneath draped champagne silks and soft botanical florals, Siddhesh and Sakshi honour sacred Vedic rituals and exchange timeless wedding vows.',
    featured: true,
  },
  {
    id: 'reception',
    order: 5,
    category: 'Reception',
    title: 'Night Wedding Reception',
    shortLabel: 'Night Reception',
    marathiTitle: 'रात्रीचा स्वागत समारंभ आणि स्नेहभोजन',
    dayPartLabel: 'Evening & Night Gala',
    dateLabel: 'Saturday, 27 March 2027',
    isoDate: '2027-03-27',
    startTime: '19:00',
    endTime: '23:00',
    displayTime: '7:00 PM – 11:00 PM',
    venueName: 'The Alabaster Pavilion',
    venueArea: 'Royal Heritage Venue (Placeholder)',
    address: 'Full street address, City, Maharashtra — 422001',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    highlights: [
      '7:00 PM — Grand couple entrance & welcome champagne toast',
      '7:45 PM — Stage portraits, blessings & heartfelt family toasts',
      '8:30 PM — Curated banquet dinner & acoustic evening music',
    ],
    guestGuidance: 'Indoor climate-controlled dining & step-free access available from valet drop-off.',
    dressCode: 'Formal Evening Elegance',
    dressNote: 'Evening gowns, classic silk sarees, tailored suits, or formal ethnic ensembles in champagne, antique gold, or sage.',
    paletteSwatches: [
      { name: 'Silk Sand', hex: '#EFE6D8' },
      { name: 'Burnished Gold', hex: '#96763F' },
      { name: 'Deep Olive', hex: '#4A5641' },
    ],
    description:
      'A refined candlelit finale welcoming our newlyweds with grand applause, celebratory toasts, warm portraits, and an exquisite evening banquet.',
  },
];

export const dressCodeGuide = {
  intro:
    'Inspired by draped champagne silk, warm chandelier glow, antique gold, and botanical greenery, our celebration palette is soft, luminous, and timeless. Please feel free to dress within these gentle tones—comfort and joy always come first.',
  palette: [
    {
      name: 'Champagne Cream',
      hex: '#F5EFE6',
      border: '#D8CBB6',
      mood: 'Soft & luminous',
      bestFor: 'Haldi, Vaidik Morning & Reception',
    },
    {
      name: 'Warm Ivory',
      hex: '#FFFDF9',
      border: '#D8CBB6',
      mood: 'Classic & serene',
      bestFor: 'Mehendi, Haldi & Vaidik Ceremony',
    },
    {
      name: 'Antique Gold',
      hex: '#B89658',
      border: '#96763F',
      mood: 'Heritage warmth',
      bestFor: 'Sangeet, Vaidik Zari & Night Gala',
    },
    {
      name: 'Muted Sage / Olive',
      hex: '#5D6B52',
      border: '#4A5641',
      mood: 'Botanical grace',
      bestFor: 'Mehendi & Evening Accents',
    },
  ],
  stylingTips: [
    {
      title: 'Daytime Functions (Mehendi & Haldi)',
      detail:
        'Choose breathable cottons, mulmul, chikankari, linen, or soft organza. For Haldi, opt for easy-wash splash-safe fabrics so you can celebrate freely.',
    },
    {
      title: 'Footwear for Lawns & Courtyards',
      detail:
        'Block heels, wedges, juttis, mojaris, or dressy flats are ideal for garden lawns during Mehendi and Haldi; stilettos are best saved for the Ballroom & Pavilion.',
    },
    {
      title: 'Evening & Night Reception Styling',
      detail:
        'Lean into champagne silk, muted olive, antique gold zari, and pearl or kundan accents. A light stole or shawl is lovely for the breezy March evening.',
    },
  ],
};
