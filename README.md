# Siddhesh & Sakshi — Wedding Invitation & Guest Hub

A refined, editorial, mobile-first digital wedding invitation and guest hub for **Siddhesh Shirsath & Sakshi Sonawane**, celebrating their wedding on **Saturday, 27th March 2027**.

---

## Visual Direction

- **Palette:** Warm Alabaster (`#FAF6F0`), Champagne Cream (`#F5EFE6`), Soft Silk Sand (`#EFE6D8`), Warm Ivory (`#FFFDF9`), Antique Gold (`#B89658` / `#C9AC72`), and Muted Botanical Sage (`#5D6B52`).
- **Typography:** *Pinyon Script* (couple names), *Cormorant Garamond* (editorial serif headlines & dates), *Plus Jakarta Sans* (body copy & forms), and *Noto Serif Devanagari* (Marathi invitation greeting).
- **Ornaments:** Pure vector champagne drapery framing, glowing antique-gold crystal chandelier motif, botanical olive/eucalyptus corner sprigs, hairline gold dividers, and circular monogram seal (`S&S`) — zero broken external images.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build static production bundle (outputs to ./dist)
npm run build

# Preview the production build locally
npm run preview
```

---

## Where to Customize Everything

Wedding details are organized in two clean configuration files:

- **`src/data/statusBanner.ts`** — Live / Dynamic Event Status Banner: toggle `manualAnnouncement.enabled = true` for real-time day-of notices (muhurat shifts, shuttles, venue transitions), or leave `false` for automatic schedule-aware status (`UP NEXT`, `LIVE NOW`, `COUNTING DOWN`).
- **`src/data/timeline.ts`** — The 5-event celebration timeline (**Mehendi, Haldi, Sangeet, Vaidik Wedding Ceremony, Night Wedding Reception**), highlights, guest guidance, and the **Dress Code & Palette Guide**.
- **`src/data/weddingConfig.ts`** — Names, countdown, English/Marathi invitation copy, family blessings, story milestones, venue/hotels, coordinators, gallery, FAQ, WhatsApp share text, and RSVP endpoint.

| Section | Key in `weddingConfig.ts` | What to Update |
| --- | --- | --- |
| Couple Names & Hashtag | `couple` | Full names, monogram, and wedding hashtag |
| Wedding Date & Countdown | `date` | `countdownTargetIso` (IST `+05:30`), Muhurat label, and `.ics` / Google Calendar text |
| English & Marathi Invitation | `invitation.en` / `invitation.mr` | Formal invitation greeting, body copy, and closing |
| Family Blessings | `familyBlessings` | Parents' & elders' names for Shirsath & Sonawane families |
| Our Story | `storyMilestones` | Replace placeholder chapters with your real milestones |
| Wedding Events & Dress Codes | `src/data/timeline.ts` (`celebrationTimeline`, `dressCodeGuide`) | Update timings, venue areas, highlights, dress code swatches, and Google Maps links for Mehendi, Haldi, Sangeet, Vaidik Wedding Ceremony & Night Reception |
| WhatsApp & Share Text | `share` | Customize the pre-filled WhatsApp invitation message |
| Background Music | `music` | Built-in serene ambient Raga Yaman plays automatically on click, or set `customAudioUrl: '/audio/wedding-theme.mp3'` to use your own licensed MP3 |
| Sangeet Song Requests & Notes | `initialSongRequests` / `initialCoupleNotes` | Seed songs & advice shown in the interactive prompt feed |
| Venue, Hotels & Travel | `venue` | Address, coordinates, valet notes, travel tips, and hotel block details |
| Live Google Map Embed | `venue.mapsEmbedUrl` | Paste a Google Maps **Embed a map** `src` URL to swap the illustrated map placeholder with an interactive iframe |
| Photo Gallery | `gallery` | Add your image files into `public/images/` and set `imageUrl: '/images/your-photo.jpg'` on each item |
| RSVP Endpoint | `rsvp.endpointUrl` | Connect Formspree, Google Apps Script, or Supabase Edge Function (details below) |
| Wishes Wall Seed Notes | `initialWishes` | Approved wishes displayed before guests submit their own |
| FAQ & Family Coordinators | `faqs` / `coordinators` | Common guest questions and contact phone numbers |

---

## Adding Real Pre-Wedding & Engagement Photos

1. Place your compressed `.jpg` or `.webp` photos in `public/images/` (create the folder if needed).
2. Open `src/data/weddingConfig.ts` and add `imageUrl` to each entry inside `gallery`:

```ts
{
  id: 'gal-1',
  title: 'The Pre-Wedding Portrait',
  caption: 'Golden hour at Sula Vineyard',
  category: 'Engagement',
  aspect: 'tall',
  tone: 'champagne',
  imageUrl: '/images/engagement-1.jpg',
}
```

Recommended photo aspect ratio: **4:3** or **3:4** (high quality, under 600 KB each for fast mobile loading).

---

## Connecting the RSVP Form to a Backend

By default (`rsvp.endpointUrl: ''`), RSVPs work immediately in **preview mode**: submissions validate cleanly, display the confirmation card, persist in `localStorage`, and append any wish/blessing straight to the **Wishes Wall**.

To collect real guest responses, paste any `POST` JSON endpoint into `weddingConfig.rsvp.endpointUrl`:

### Option A — Formspree (Fastest, Free Tier)
1. Create a form at [formspree.io](https://formspree.io/).
2. Copy the form endpoint URL (e.g., `https://formspree.io/f/yourFormId`).
3. Set `endpointUrl: 'https://formspree.io/f/yourFormId'` in `src/data/weddingConfig.ts`.

### Option B — Google Sheets via Apps Script
1. Create a Google Sheet with columns: `Timestamp`, `Full Name`, `Contact`, `Status`, `Guests`, `Events`, `Dietary`, `Wish`.
2. Open **Extensions → Apps Script**, add a `doPost(e)` handler that parses `JSON.parse(e.postData.contents)` and appends a row.
3. Deploy as a **Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Paste the Web App URL into `endpointUrl`.

### Option C — Supabase Edge Function
Deploy a small Edge Function that accepts `POST` JSON and inserts into your `rsvps` table, then set its URL as `endpointUrl`.

---

## Project Structure

```text
├── index.html                  # Fonts & metadata
├── src/
│   ├── index.css               # Theme tokens, silk/linen surfaces & animations
│   ├── App.tsx                 # Main layout assembly
│   ├── data/
│   │   └── weddingConfig.ts    # Single source of truth for all editable content
│   ├── utils/
│   │   └── calendar.ts         # .ics download & Google Calendar link builders
│   └── components/
│       ├── Ornaments.tsx       # Chandelier, botanical foliage, dividers & seal SVGs
│       ├── Header.tsx          # Sticky desktop header & mobile drawer
│       ├── Hero.tsx            # Draped invitation arch, countdown & quick actions
│       ├── InvitationStory.tsx # EN/MR invitation toggle, family blessings & story
│       ├── EventsSchedule.tsx  # Filterable events, dress code swatches & calendar export
│       ├── VenueTravel.tsx     # Venue card, map slot, copy address, hotels & travel tips
│       ├── RsvpWishes.tsx      # RSVP form, confirmation view & live Wishes Wall
│       ├── GalleryFaq.tsx      # Editorial photo grid, lightbox & FAQ accordion
│       └── Footer.tsx          # Monogram colophon & Marathi sign-off
```

---

## Deployment

The app builds to a static `./dist` folder compatible with:
- **Vercel** (`Build Command: npm run build`, `Output Directory: dist`)
- **Netlify** (`Build Command: npm run build`, `Publish Directory: dist`)
- **GitHub Pages** or **Firebase Hosting**
