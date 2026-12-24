import {
  celebrationTimeline,
  type EventCategory,
  type TimelineEvent,
} from './timeline';

export type { EventCategory, TimelineEvent };
export type WeddingEvent = TimelineEvent;

/**
 * Central configuration file for Siddhesh Shirsath & Sakshi Sonawane's wedding website.
 * Event schedule details now live in `src/data/timeline.ts` and are re-exported here.
 */

export type Language = 'en' | 'mr';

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

export interface SongRequest {
  id: string;
  song: string;
  artist?: string;
  requestedBy: string;
  dedication?: string;
  date: string;
}

export interface CoupleNote {
  id: string;
  author: string;
  category: 'Advice' | 'Memory' | 'Wish';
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
    calendarStartUtc: '20270327T050000Z', // 10:30 AM IST
    calendarEndUtc: '20270327T173000Z', // 11:00 PM IST
    calendarLocation: 'Royal Heritage Lawn & Courtyard, Nashik, Maharashtra (Placeholder)',
    calendarDescription:
      'Join us in celebrating the Vaidik Wedding Ceremony and Night Reception of Siddhesh Shirsath & Sakshi Sonawane on Saturday, 27th March 2027.',
  },

  share: {
    title: 'Siddhesh Shirsath & Sakshi Sonawane — 27th March 2027',
    whatsappMessage:
      'Together with our families, we joyfully invite you to celebrate the wedding of Siddhesh Shirsath & Sakshi Sonawane on 27th March 2027! View the full schedule (Mehendi, Haldi, Sangeet, Vaidik Wedding & Night Reception), venue details, and RSVP here:',
  },

  music: {
    enabled: true,
    /**
     * Leave empty to play the built-in zero-dependency ambient Raga Yaman composition
     * (warm tanpura drone + velvety pads + santoor/harp chimes with hall reverb).
     * Or place a licensed MP3 in `public/audio/wedding-theme.mp3` and set:
     * customAudioUrl: '/audio/wedding-theme.mp3'
     */
    customAudioUrl: '',
    title: 'Royal Shehnai',
    subtitle: 'Indian Wedding Instrumental',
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
        'From afternoon Mehendi artistry and joyful Haldi rituals to an unforgettable Sangeet, sacred Vaidik vows, and a grand Night Reception, we look forward to welcoming you into a celebration filled with grace, laughter, and cherished memories.',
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
        'मेंदी, हळद, संगीत, वैदिक लग्नविधी आणि रात्रीचा स्वागत समारंभ या प्रत्येक क्षणी आपली उपस्थिती आमच्या सोहळ्याची शोभा वाढवेल. आपले प्रेम आणि आशीर्वाद हीच आमच्या नव्या प्रवासाची सर्वात मोठी शिदोरी आहे.',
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

  /** Re-exported from src/data/timeline.ts */
  events: celebrationTimeline,

  venue: {
    name: 'Royal Heritage Lawn & Courtyard',
    subtitle: 'Venue Placeholder — Update in src/data/weddingConfig.ts',
    addressLine1: 'Survey No. [00], Heritage Avenue, Near Landmark',
    addressLine2: 'Nashik, Maharashtra 422001, India',
    mapsUrl: 'https://maps.google.com/?q=Nashik+Maharashtra+India',
    /** Optional: paste a Google Maps embed iframe src URL here when ready */
    mapsEmbedUrl: '',
    coordinatesLabel: '19.9975° N, 73.7898° E (Sample)',
    parkingNote:
      'Complimentary valet parking is available at the Main Heritage Gate for all five celebrations. Dedicated drop-off lanes are arranged for senior guests and families with young children.',
    accessibilityNote:
      'Step-free ramps, golf-cart transfers from the gate to the mandap and pavilion, and shaded indoor seating lounges will be available throughout the venue.',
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
    mealOptions: [
      'Pure Vegetarian',
      'Jain (No Onion/Garlic)',
      'Maharashtrian Traditional',
      'Kids-Friendly Options',
      'Vegan / Dairy-Free',
    ],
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

  initialSongRequests: [
    {
      id: 'song-1',
      song: 'Kesariya',
      artist: 'Arijit Singh',
      requestedBy: 'Team Bride',
      dedication: 'For the couple’s spotlight dance!',
      date: 'Dec 2026',
    },
    {
      id: 'song-2',
      song: 'Zingaat',
      artist: 'Ajay-Atul',
      requestedBy: 'Cousins Squad',
      dedication: 'Guaranteed to bring everyone to the floor.',
      date: 'Dec 2026',
    },
  ] as SongRequest[],

  initialCoupleNotes: [
    {
      id: 'note-1',
      author: 'Uncle & Aunt Joshi',
      category: 'Advice',
      message: 'Always keep a weekly evening free for uninterrupted chai and long conversations together.',
      date: 'Dec 2026',
    },
    {
      id: 'note-2',
      author: 'Rohan Kulkarni',
      category: 'Wish',
      message: 'May every year together feel even calmer, warmer, and brighter than your wedding weekend.',
      date: 'Dec 2026',
    },
  ] as CoupleNote[],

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
        'We have curated a soft, timeless palette inspired by champagne silk, ivory, antique gold, and muted botanical sage. See the Dress Code & Palette Guide above for swatches, fabric notes, and footwear tips.',
    },
    {
      id: 'faq-arrival',
      question: 'What time should guests arrive for the Vaidik Wedding Ceremony?',
      answer:
        'For the Vaidik Wedding Ceremony on Saturday, 27th March 2027, we warmly request guests to arrive by 10:30 AM to enjoy welcome refreshments and elder seating before the auspicious Muhurat at 11:30 AM IST.',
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
        'Absolutely! Our venue offers step-free pathways, shaded indoor lounges, golf-cart transfers from valet drop-off, reserved front seating at the mandap, and kids-friendly meal options. Share specific notes in your RSVP.',
    },
    {
      id: 'faq-photos',
      question: 'May we take photos during the ceremonies?',
      answer:
        'We kindly ask for an unplugged few minutes during the sacred Vedic vows so everyone can stay fully present in the moment. For all other celebrations, please capture freely and share memories using #SiddheshWedsSakshi.',
    },
    {
      id: 'faq-rsvp-change',
      question: 'Can I update my RSVP or event selections later?',
      answer:
        'Yes, of course! Simply re-submit the RSVP form with your updated details or reach out directly to our family coordinators before 28th February 2027.',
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
