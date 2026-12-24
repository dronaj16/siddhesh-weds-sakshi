import React from 'react';
import { RotateCcw } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { BotanicalCorner, GoldDivider, MonogramSeal } from './Ornaments';
import { ShareActions } from './ShareActions';

interface FooterProps {
  onReplayEntrance?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayEntrance }) => (
  <footer className="relative overflow-hidden border-t border-[#B89658]/30 bg-[#EFE6D8] py-16 text-center">
    <div className="pointer-events-none absolute -bottom-4 -left-4 w-44 opacity-45">
      <BotanicalCorner flipY />
    </div>
    <div className="pointer-events-none absolute -right-4 -bottom-4 w-44 opacity-45">
      <BotanicalCorner flipX flipY />
    </div>

    <div className="relative z-10 mx-auto max-w-4xl px-6">
      <div className="flex justify-center">
        <MonogramSeal className="h-16 w-16" text="S&S" />
      </div>

      <p className="mt-5 font-script text-4xl text-[#5D6B52] sm:text-5xl">
        {weddingConfig.couple.groomFirst}{' '}
        <span className="text-[0.82em] text-[#B89658]">&amp;</span>{' '}
        {weddingConfig.couple.brideFirst}
      </p>
      <p className="mt-1 font-serif text-sm tracking-[0.26em] text-[#2C2621] uppercase">
        {weddingConfig.date.displayDate}
      </p>
      <p
        className="mt-2 text-sm text-[#6E6256]"
        style={{ fontFamily: 'var(--font-devanagari)' }}
      >
        आपले स्वागत आहे • {weddingConfig.date.marathiDate}
      </p>

      <GoldDivider className="my-7" compact />

      <ShareActions className="mb-6" compact />

      {onReplayEntrance && (
        <div className="mb-7 flex justify-center">
          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B89658]/45 bg-[#FFFDF9]/85 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6E6256] transition-colors hover:border-[#5D6B52] hover:text-[#5D6B52]"
          >
            <RotateCcw className="h-3 w-3 text-[#B89658]" />
            Replay Entrance
          </button>
        </div>
      )}

      <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#6E6256]">
        <a href="#top" className="hover:text-[#5D6B52]">
          Top
        </a>
        <a href="#invitation" className="hover:text-[#5D6B52]">
          Invitation
        </a>
        <a href="#events" className="hover:text-[#5D6B52]">
          Timeline
        </a>
        <a href="#style-guide" className="hover:text-[#5D6B52]">
          Dress Code
        </a>
        <a href="#venue" className="hover:text-[#5D6B52]">
          Venue
        </a>
        <a href="#rsvp" className="hover:text-[#5D6B52]">
          RSVP
        </a>
        <a href="#gallery" className="hover:text-[#5D6B52]">
          Gallery
        </a>
        <a href="#faq" className="hover:text-[#5D6B52]">
          FAQ
        </a>
      </nav>

      <p className="mt-7 font-serif text-sm italic text-[#B89658]">
        {weddingConfig.couple.hashtag}
      </p>
      <p className="mt-2 text-[11px] text-[#8D8072]">
        With love from the Shirsath &amp; Sonawane Families
      </p>
    </div>
  </footer>
);
