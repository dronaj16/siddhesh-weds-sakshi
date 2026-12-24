/**
 * Central configuration file for Siddhesh Shirsath & Sakshi Sonawane's wedding website.
 * Update details, timings, venues, photos, and RSVP backend endpoints right here.
 */

export type Language = 'en' | 'mr';

export type EventCategory = 'All' | 'Haldi' | 'Mehendi' | 'Sangeet' | 'Wedding' | 'Reception';

export interface WeddingEvent {
  id: string;
  category: Exclude<EventCategory, 'All'>;
  title: string;
  marathiTitle: string;
  dateLabel: string;
  isoDate: string; // e.g., '2027-03-26'
  startTime: string; // 24h HH:mm in IST
  endTime: string; // 24h HH:mm in IST
  displayTime: string;
  venueName: string;
  venueArea: string;
  address: string;
  mapsUrl: string;
  dressCode: string;
  dressNote: string;
  paletteSwatches: { name: string; hex: string }[];
  description: string;
  featured?: boolean;
}

export interface StoryMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface AccommodationItem {
  id: string;
  name: string;
  distance: string;
  tier: string;
  description: string;
  phone: string;
  websiteUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  aspect: 'tall' | 'wide' | 'square';
  tone: 'champagne' | 'sage' | 'ivory' | 'sand';
  /** Replace with a real photo path (e.g. '/images/engagement-1.jpg') to display an image */
  imageUrl?: string;
}

export interface GuestWish {
  id: string;
  name: string;
  relation: string;
  message: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CoordinatorContact {
  name: string;
  role: string;
  phone: string;
  displayPhone: string;
}

export const weddingConfig = {
  couple: {
    groomFirst: 'Siddhesh',
    groomFull: 'Siddhesh Shirsath',
    brideFirst: 'Sakshi',
    brideFull: 'Sakshi Sonawane',
    monogram: 'S & S',
    hashtag: '#SiddheshWedsSakshi',
    tagline: 'Two souls, one timeless promise',
  },

  date: {
    displayDate: '27 MARCH 2027',
    fullDisplay: 'Saturday, 27th March 2027',
    marathiDate: 'शनिवार, २७ मार्च २०२७',
    /** ISO 8601 timestamp with India Standard Time offset (+05:30) for the live countdown */
    countdownTargetIso: '2027-03-27T11:30:00+05:30',
    muhuratLabel: 'Shubh Muhurat: 11:30 AM IST',
    calendarSummary: 'Wedding of Siddhesh Shirsath & Sakshi Sonawane',
    calendarStartUtc: '20270327T060000Z', // 11:30 AM IST
    calendarEndUtc: '20270327T163000Z', // 10:00 PM IST
    calendarLocation: 'Royal Heritage Lawn & Courtyard, Nashik, Maharashtra (Placeholder)',
    calendarDescription:
      'Join us in celebrating the wedding of Siddhesh Shirsath & Sakshi Sonawane on Saturday, 27th March 2027.',
  },

  hero: {
    eyebrow: 'WE ARE GETTING MARRIED',
    subEyebrow: 'Together with their families',
    locationBadge: 'Maharashtra, India • Details to follow',
  },

  invitation: {
    en: {
      heading: 'A Formal Invitation',
      greeting: 'Dear Family & Friends,',
      body: [
        'With the blessings of our elders and the warmth of your love, we joyfully invite you to join us as we begin our forever together. Your presence has shaped every chapter of our lives, and celebrating our wedding day with you will be our greatest blessing.',
        'From soft morning turmeric rituals and joyful evenings of music to the sacred vows beneath the mandap, we look forward to welcoming you into an intimate celebration filled with grace, laughter, and cherished memories.',
      ],
      closing: 'With love and warm regards,',
      signature: 'Siddhesh & Sakshi',
      familiesNote: 'Shirsath & Sonawane Families',
    },
    mr: {
      heading: 'सस्नेह निमंत्रण',
      greeting: 'सस्नेह नमस्कार,',
      body: [
        'आमच्या वडीलधाऱ्यांच्या आशीर्वादाने आणि आपल्या सर्वांच्या प्रेमळ सदिच्छांसह, सिद्धेश शिरसाठ आणि साक्षी सोनवणे यांच्या शुभविवाहाच्या आनंदी सोहळ्यास आपण सहकुटुंब सहपरिवार उपस्थित राहावे, हेच आमचे मनःपूर्वक आग्रहाचे निमंत्रण.',
        'हळद, मेंदी, संगीत आणि मंगलमय लग्नविधी या प्रत्येक क्षणी आपली उपस्थिती आमच्या या सोहळ्याची शोभा वाढवेल. आपले प्रेम आणि आशीर्वाद हीच आमच्या नव्या प्रवासाची सर्वात मोठी शिदोरी आहे.',
      ],
      closing: 'आपले नम्र,',
      signature: 'सिद्धेश आणि साक्षी',
      familiesNote: 'शिरसाठ व सोनवणे परिवार',
    },
  },

  familyBlessings: [
    {
      side: 'The Groom’s Family',
      surname: 'Shirsath Family',
      parents: 'Mrs. [Mother’s Name] & Mr. [Father’s Name] Shirsath',
      grandparents: 'With the blessings of late & loving elders of the Shirsath family',
      note: 'Warmly welcoming you to celebrate their beloved son, Siddhesh.',
    },
    {
      side: 'The Bride’s Family',
      surname: 'Sonawane Family',
      parents: 'Mrs. [Mother’s Name] & Mr. [Father’s Name] Sonawane',
      grandparents: 'With the blessings of late & loving elders of the Sonawane family',
      note: 'Joyfully inviting you to bless their dearest daughter, Sakshi.',
    },
  ],

  storyMilestones: [
    {
      year: 'Chapter I',
      title: 'When Paths First Crossed',
      subtitle: 'A quiet conversation that stayed',
      description:
        'What began as a warm, unhurried introduction quickly turned into effortless laughter, shared playlists, and conversations that stretched long past sunset. [Customize with your meeting date & city.]',
    },
    {
      year: 'Chapter II',
      title: 'Growing Together',
      subtitle: 'Seasons, travels & little rituals',
      description:
        'Through weekend escapes, monsoon chai dates, and supporting each other’s dreams, our friendship deepened into a steady, comforting companionship. [Add a favourite shared memory here.]',
    },
    {
      year: 'Chapter III',
      title: 'The Families Met',
      subtitle: 'Two homes becoming one',
      description:
        'Over warm hospitality and endless stories, the Shirsath and Sonawane families came together with open hearts, turning a cherished bond into a celebration shared by all. [Update with Sakhar Puda / Roka details.]',
    },
    {
      year: '27 Mar 2027',
      title: 'Forever Begins',
      subtitle: 'Seven vows, one promise',
      description:
        'Surrounded by champagne drapes, soft candlelight, botanical greens, and the people we hold dearest, we step into our next chapter as husband and wife.',
    },
  ] as StoryMilestone[],

  events: [
    {
      id: 'haldi',
      category: 'Haldi',
      title: 'Haldi Ceremony',
      marathiTitle: 'हळदी समारंभ',
      dateLabel: 'Friday, 26 March 2027',
      isoDate: '2027-03-26',
      startTime: '09:30',
      endTime: '12:30',
      displayTime: '9:30 AM – 12:30 PM',
      venueName: 'The Garden Courtyard',
      venueArea: 'Venue Name (Placeholder)',
      address: 'Full street address, City, Maharashtra — 422001',
      mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
      dressCode: 'Sunlit Ivory & Soft Marigold',
      dressNote: 'Breezy cottons, chikankari, or lightweight festive silks.',
      paletteSwatches: [
        { name: 'Soft Ivory', hex: '#F7F1E5' },
        { name: 'Champagne Gold', hex: '#D8B978' },
        { name: 'Buttercup', hex: '#E6C973' },
      ],
      description:
        'A bright, laughter-filled morning bathed in marigold petals, fresh jasmine, and blessings as turmeric marks the auspicious start of the celebrations.',
    },
    {
      id: 'mehendi',
      category: 'Mehendi',
      title: 'Mehendi & High Tea',
      marathiTitle: 'मेंदी सोहळा',
      dateLabel: 'Friday, 26 March 2027',
      isoDate: '2027-03-26',
      startTime: '14:30',
      endTime: '17:30',
      displayTime: '2:30 PM – 5:30 PM',
      venueName: 'The Conservatory Lawn',
      venueArea: 'Venue Name (Placeholder)',
      address: 'Full street address, City, Maharashtra — 422001',
      mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
      dressCode: 'Botanical Sage & Pistachio',
      dressNote: 'Flowing silhouettes, floral prints, and comfortable footwear.',
      paletteSwatches: [
        { name: 'Muted Sage', hex: '#5D6B52' },
        { name: 'Olive Mist', hex: '#98A48C' },
        { name: 'Alabaster', hex: '#FAF6F0' },
      ],
      description:
        'An intimate afternoon of intricate henna artistry, acoustic melodies, artisanal chai, and delicate Maharashtrian treats under the shade of greenery.',
    },
    {
      id: 'sangeet',
      category: 'Sangeet',
      title: 'Sangeet Soirée',
      marathiTitle: 'संगीत संध्या',
      dateLabel: 'Friday, 26 March 2027',
      isoDate: '2027-03-26',
      startTime: '19:30',
      endTime: '23:30',
      displayTime: '7:30 PM onwards',
      venueName: 'The Crystal Ballroom',
      venueArea: 'Venue Name (Placeholder)',
      address: 'Full street address, City, Maharashtra — 422001',
      mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
      dressCode: 'Champagne Shimmer & Antique Gold',
      dressNote: 'Indo-western evening wear, lehengas, bandhgalas, or cocktail attire.',
      paletteSwatches: [
        { name: 'Antique Gold', hex: '#B89658' },
        { name: 'Champagne Silk', hex: '#E3D5BF' },
        { name: 'Espresso', hex: '#3D342C' },
      ],
      description:
        'An enchanting candlelit evening of family performances, heartfelt toasts, and joyful dancing beneath glittering chandelier lights.',
    },
    {
      id: 'wedding',
      category: 'Wedding',
      title: 'The Wedding Ceremony',
      marathiTitle: 'शुभविवाह मुहूर्त',
      dateLabel: 'Saturday, 27 March 2027',
      isoDate: '2027-03-27',
      startTime: '10:30',
      endTime: '13:30',
      displayTime: '10:30 AM (Muhurat: 11:30 AM)',
      venueName: 'The Grand Silk Mandap',
      venueArea: 'Royal Heritage Venue (Placeholder)',
      address: 'Full street address, City, Maharashtra — 422001',
      mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
      dressCode: 'Traditional Silk & Heritage Gold',
      dressNote: 'Paithani sarees, soft pastel silks, dhoti-kurtas, or sherwanis.',
      paletteSwatches: [
        { name: 'Warm Cream', hex: '#FAF6F0' },
        { name: 'Gold Zari', hex: '#C9AC72' },
        { name: 'Heritage Sage', hex: '#5D6B52' },
      ],
      description:
        'Amidst Vedic chants, soft floral showers, and draped champagne silks, Siddhesh and Sakshi exchange varmalas and take their sacred wedding vows.',
      featured: true,
    },
    {
      id: 'reception',
      category: 'Reception',
      title: 'Wedding Reception & Dinner',
      marathiTitle: 'स्वागत समारंभ आणि स्नेहभोजन',
      dateLabel: 'Saturday, 27 March 2027',
      isoDate: '2027-03-27',
      startTime: '19:00',
      endTime: '22:30',
      displayTime: '7:00 PM onwards',
      venueName: 'The Alabaster Pavilion',
      venueArea: 'Royal Heritage Venue (Placeholder)',
      address: 'Full street address, City, Maharashtra — 422001',
      mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
      dressCode: 'Formal Evening Elegance',
      dressNote: 'Classic sarees, evening gowns, tailored suits, or formal ethnic ensembles.',
      paletteSwatches: [
        { name: 'Silk Sand', hex: '#EFE6D8' },
        { name: 'Burnished Brass', hex: '#96763F' },
        { name: 'Deep Olive', hex: '#4A5641' },
      ],
      description:
        'Join the newlyweds for a warm, celebratory evening of blessings, fine dining, champagne toasts, and cherished portraits with family and friends.',
    },
  ] as WeddingEvent[],

  venue: {
    name: 'Royal Heritage Lawn & Courtyard',
    subtitle: 'Venue Placeholder — Update in weddingConfig.ts',
    addressLine1: 'Survey No. [00], Heritage Avenue, Near Landmark',
    addressLine2: 'Nashik, Maharashtra 422001, India',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    /** Optional: paste a Google Maps embed iframe src URL here when ready */
    mapsEmbedUrl: '',
    coordinatesLabel: '19.9975° N, 73.7898° E (Sample)',
    parkingNote:
      'Complimentary valet parking is available at the Main Heritage Gate for all wedding functions. Dedicated drop-off lanes are arranged for senior guests and families with young children.',
    accessibilityNote:
      'Step-free ramps, golf-cart transfers from the gate to the mandap, and shaded indoor seating lounges will be available throughout the venue.',
    travelTips: [
      {
        title: 'By Air',
        detail:
          'Nearest airport is approx. 35 minutes from the venue (or ~3.5 hrs scenic drive from Mumbai / Pune airports). Pre-booked cab details will be shared with outstation guests.',
      },
      {
        title: 'By Train',
        detail:
          'The main railway junction is roughly 20–25 minutes away by taxi or private cab. Let us know your arrival time in the RSVP notes if you need coordination.',
      },
      {
        title: 'By Road & Weather',
        detail:
          'Late March brings warm golden days (22–34°C) and pleasant breezy evenings. Lightweight breathable fabrics and a soft shawl for night events are recommended.',
      },
    ],
    accommodations: [
      {
        id: 'hotel-1',
        name: 'The Alabaster Grand Hotel',
        distance: '8 mins from venue',
        tier: 'Luxury Block • Wedding Rate',
        description:
          'Reserved room block available for family & outstation guests. Mention "Shirsath-Sonawane Wedding" when confirming your stay.',
        phone: '+91 98000 00001',
        websiteUrl: 'https://maps.google.com/?q=Hotels+near+Nashik+Maharashtra',
      },
      {
        id: 'hotel-2',
        name: 'Olive Grove Boutique Suites',
        distance: '12 mins from venue',
        tier: 'Boutique Comfort',
        description:
          'Calm garden-facing suites ideal for couples and small families seeking a quiet retreat between festivities.',
        phone: '+91 98000 00002',
        websiteUrl: 'https://maps.google.com/?q=Boutique+Hotels+Nashik+Maharashtra',
      },
      {
        id: 'hotel-3',
        name: 'Heritage Courtyard Residency',
        distance: '15 mins from venue',
        tier: 'Family-Friendly Stay',
        description:
          'Spacious adjoining rooms with early check-in flexibility and complimentary morning breakfast buffet.',
        phone: '+91 98000 00003',
        websiteUrl: 'https://maps.google.com/?q=Resorts+Nashik+Maharashtra',
      },
    ] as AccommodationItem[],
  },

  rsvp: {
    deadlineLabel: 'Kindly respond by 28th February 2027',
    /**
     * Wire up your preferred backend endpoint here (Formspree, Google Apps Script Web App URL,
     * Supabase Edge Function, or custom API). When left empty, submissions persist cleanly in
     * localStorage and immediately update the live Wishes Wall for demo / static preview.
     */
    endpointUrl: '',
    maxGuests: 8,
  },

  initialWishes: [
    {
      id: 'wish-1',
      name: 'Deshmukh Family',
      relation: 'Family Friends',
      message:
        'Wishing Siddhesh and Sakshi a lifetime of quiet laughter, unwavering partnership, and abundant blessings. Counting down the days to celebrate with you both!',
      date: 'Dec 2026',
    },
    {
      id: 'wish-2',
      name: 'Aarav & Meera Kulkarni',
      relation: 'Friends from College',
      message:
        'Two of the kindest souls we know finding forever in each other—truly a match made in heaven. Cannot wait for the Sangeet dance floor!',
      date: 'Dec 2026',
    },
    {
      id: 'wish-3',
      name: 'Prakash & Sunita Joshi',
      relation: 'Elders & Relatives',
      message:
        'May your home always be blessed with warmth, harmony, prosperity, and graceful traditions. शुभ आशीर्वाद आणि खूप खूप शुभेच्छा!',
      date: 'Dec 2026',
    },
  ] as GuestWish[],

  gallery: [
    {
      id: 'gal-1',
      title: 'The Pre-Wedding Portrait',
      caption: 'Replace with your favourite engagement portrait (3:4 vertical recommended).',
      category: 'Engagement',
      aspect: 'tall',
      tone: 'champagne',
    },
    {
      id: 'gal-2',
      title: 'Champagne & Silk Details',
      caption: 'Add a quiet flat-lay of invitations, rings, or heirloom jewellery.',
      category: 'Details',
      aspect: 'wide',
      tone: 'ivory',
    },
    {
      id: 'gal-3',
      title: 'Evening Light Together',
      caption: 'A golden-hour candid from your pre-wedding shoot.',
      category: 'Candid',
      aspect: 'square',
      tone: 'sage',
    },
    {
      id: 'gal-4',
      title: 'With Both Families',
      caption: 'Cherished moments from the Sakhar Puda & family blessings.',
      category: 'Family',
      aspect: 'wide',
      tone: 'sand',
    },
    {
      id: 'gal-5',
      title: 'The Promise',
      caption: 'Ring exchange or close-up holding hands in warm natural light.',
      category: 'Engagement',
      aspect: 'square',
      tone: 'champagne',
    },
    {
      id: 'gal-6',
      title: 'Botanical Courtyard',
      caption: 'A preview photo of your chosen wedding venue & mandap.',
      category: 'Venue',
      aspect: 'tall',
      tone: 'sage',
    },
  ] as GalleryItem[],

  faqs: [
    {
      id: 'faq-dress',
      question: 'What is the dress code for the celebrations?',
      answer:
        'We have curated a soft, timeless palette inspired by champagne silk, ivory, antique gold, and muted botanical sage. Specific guidance and color swatches are listed under each ceremony card above—comfort and festive elegance come first!',
    },
    {
      id: 'faq-arrival',
      question: 'What time should guests arrive for the wedding ceremony?',
      answer:
        'For the wedding ceremony on Saturday, 27th March 2027, we warmly request guests to arrive by 10:30 AM to enjoy welcome refreshments and settle in comfortably before the auspicious Muhurat at 11:30 AM IST.',
    },
    {
      id: 'faq-gifts',
      question: 'What are your preferences regarding gifts and blessings?',
      answer:
        'Your presence, love, and heartfelt blessings as we begin our married life are truly the most meaningful gifts we could ask for. No boxed gifts are expected—simply bring your smiles and warm wishes.',
    },
    {
      id: 'faq-children',
      question: 'Are children and elderly family members comfortably accommodated?',
      answer:
        'Absolutely! Our venue offers step-free pathways, shaded indoor lounges, golf-cart transfers from valet drop-off, and gentle kids-friendly menu options. Please mention any specific accessibility or dietary notes in your RSVP.',
    },
    {
      id: 'faq-photos',
      question: 'May we take photos during the ceremonies?',
      answer:
        'We kindly ask for an unplugged few minutes during the sacred vows so everyone can stay fully present in the moment. For all other celebrations, please capture freely and share memories using #SiddheshWedsSakshi.',
    },
    {
      id: 'faq-rsvp-change',
      question: 'Can I update my RSVP or guest count later?',
      answer:
        'Yes, of course! Simply re-submit the RSVP form with your updated details or reach out directly to our family coordinators listed below before 28th February 2027.',
    },
  ] as FaqItem[],

  coordinators: [
    {
      name: '[Coordinator Name 1]',
      role: 'Shirsath Family Hospitality',
      phone: '+919800000011',
      displayPhone: '+91 98000 00011',
    },
    {
      name: '[Coordinator Name 2]',
      role: 'Sonawane Family Hospitality',
      phone: '+919800000012',
      displayPhone: '+91 98000 00012',
    },
    {
      name: '[Travel Desk Name]',
      role: 'Outstation Stay & Transfers',
      phone: '+919800000013',
      displayPhone: '+91 98000 00013',
    },
  ] as CoordinatorContact[],
};
