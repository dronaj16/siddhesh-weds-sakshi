import { useState } from 'react';
import { PalaceEntrance } from './components/PalaceEntrance';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InvitationStory } from './components/InvitationStory';
import { EventsSchedule } from './components/EventsSchedule';
import { GuestPromptsAndPalette } from './components/GuestPromptsAndPalette';
import { VenueTravel } from './components/VenueTravel';
import { RsvpWishes } from './components/RsvpWishes';
import { GalleryFaq } from './components/GalleryFaq';
import { Footer } from './components/Footer';

export default function App() {
  const [replayToken, setReplayToken] = useState(0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C2621]">
      <PalaceEntrance replayToken={replayToken} />
      <Header />
      <main>
        <Hero />
        <InvitationStory />
        <EventsSchedule />
        <GuestPromptsAndPalette />
        <VenueTravel />
        <RsvpWishes />
        <GalleryFaq />
      </main>
      <Footer onReplayEntrance={() => setReplayToken((t) => t + 1)} />
    </div>
  );
}
