import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronDown, Download, ExternalLink, Heart, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import {
  downloadMainWeddingIcs,
  getMainWeddingGoogleCalendarUrl,
} from '../utils/calendar';
import { BotanicalCorner, ChandelierMotif, GoldDivider } from './Ornaments';
import { GoldShimmerLine } from './MotionPrimitives';
import { ShareActions } from './ShareActions';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateCountdown(targetIso: string): CountdownTime {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export const Hero: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownTime>(() =>
    calculateCountdown(weddingConfig.date.countdownTargetIso)
  );
  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown(weddingConfig.date.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!calendarOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCalendarOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, [calendarOpen]);

  const countdownUnits = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-silk-wash pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Draped Champagne Silk Curtain Side Panels */}
      <div
        className="drape-pleats-left pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 md:w-44 lg:w-64"
        aria-hidden="true"
      />
      <div
        className="drape-pleats-right pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 md:w-44 lg:w-64"
        aria-hidden="true"
      />

      {/* Subtle Draped Top Silk Valance Curves */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full opacity-55 sm:h-32 md:h-40"
        aria-hidden="true"
      >
        <path
          d="M0 0 H1440 V68 Q1120 148 720 42 Q320 148 0 68 Z"
          fill="#EFE6D8"
          fillOpacity="0.6"
        />
        <path
          d="M0 68 Q320 148 720 42 Q1120 148 1440 68"
          fill="none"
          stroke="#B89658"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <path
          d="M0 44 Q320 116 720 26 Q1120 116 1440 44"
          fill="none"
          stroke="#C9AC72"
          strokeWidth="0.7"
          strokeOpacity="0.35"
        />
      </svg>

      {/* Linen texture overlay */}
      <div className="linen-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Botanical Sage & Olive Corner Foliage */}
      <div className="pointer-events-none absolute -top-2 -left-2 w-40 opacity-85 sm:w-56 md:w-72 animate-gentle-sway">
        <BotanicalCorner />
      </div>
      <div className="pointer-events-none absolute -top-2 -right-2 w-40 opacity-85 sm:w-56 md:w-72 animate-gentle-sway">
        <BotanicalCorner flipX />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -left-3 hidden w-44 opacity-50 md:block lg:w-56">
        <BotanicalCorner flipY />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -right-3 hidden w-44 opacity-50 md:block lg:w-56">
        <BotanicalCorner flipX flipY />
      </div>

      {/* Central Architectural Invitation Arch Card */}
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex flex-col items-center rounded-t-[180px] rounded-b-[28px] border border-[#B89658]/42 bg-[#FFFDF9]/82 px-6 pt-2 pb-10 text-center shadow-[0_32px_80px_-34px_rgba(44,38,33,0.22)] backdrop-blur-sm sm:rounded-t-[260px] sm:px-12 sm:pb-14 md:px-16"
        >
          {/* Inner Delicate Gold Hairline Arch */}
          <div
            className="pointer-events-none absolute inset-2.5 rounded-t-[172px] rounded-b-[22px] border border-[#C9AC72]/35 sm:inset-3.5 sm:rounded-t-[250px]"
            aria-hidden="true"
          />

          {/* Crystal Chandelier Motif at Crown of Arch */}
          <div className="relative -mt-1 w-56 sm:w-72 md:w-80">
            <ChandelierMotif className="w-full" />
          </div>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="-mt-1 text-[11px] font-medium uppercase tracking-[0.34em] text-[#6E6256] sm:text-xs"
          >
            {weddingConfig.hero.eyebrow}
          </motion.p>

          <p className="mt-2 font-serif text-base italic text-[#8D8072] sm:text-lg">
            {weddingConfig.hero.subEyebrow}
          </p>

          {/* Flowing Script Couple Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.85 }}
            className="mt-3 px-2 font-script text-[clamp(3.15rem,9.5vw,5.75rem)] leading-[1.08] font-normal text-[#5D6B52] drop-shadow-[0_1px_0_rgba(255,253,249,0.9)]"
          >
            {weddingConfig.couple.groomFirst}{' '}
            <span className="text-[0.82em] text-[#B89658]">&amp;</span>{' '}
            {weddingConfig.couple.brideFirst}
          </motion.h1>

          {/* Full Names Presentation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.38, duration: 0.8 }}
            className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-serif text-lg tracking-[0.06em] text-[#2C2621] sm:text-xl"
          >
            <span>{weddingConfig.couple.groomFull}</span>
            <Heart className="h-3.5 w-3.5 fill-[#B89658]/30 text-[#B89658]" aria-hidden="true" />
            <span>{weddingConfig.couple.brideFull}</span>
          </motion.div>

          <GoldDivider className="mt-6 mb-2 w-full" />
          <GoldShimmerLine className="mb-4 max-w-xs" />

          {/* Prominent Wedding Date */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.75 }}
            className="flex flex-col items-center"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B89658]">
              Saturday
            </p>
            <p className="mt-1 font-serif text-3xl font-medium tracking-[0.2em] text-[#2C2621] sm:text-4xl md:text-[2.6rem]">
              {weddingConfig.date.displayDate}
            </p>
            <p className="mt-1.5 text-xs tracking-[0.16em] text-[#6E6256]">
              {weddingConfig.date.muhuratLabel}
            </p>
          </motion.div>

          {/* Live Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.75 }}
            className="mt-8 w-full max-w-md"
            aria-label="Countdown to the wedding"
          >
            {countdown.isPast ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B89658]/40 bg-[#F5EFE6] px-5 py-2.5 font-serif text-lg italic text-[#5D6B52]">
                <Sparkles className="h-4 w-4 text-[#B89658]" />
                Celebrating our forever together
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 sm:gap-3.5">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center rounded-2xl border border-[#B89658]/30 bg-[#FAF6F0]/90 px-2 py-3 sm:px-3 sm:py-3.5"
                  >
                    <span className="font-serif text-2xl font-semibold tabular-nums text-[#5D6B52] sm:text-3xl">
                      {unit.value}
                    </span>
                    <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] text-[#6E6256] sm:text-[10px]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Quick-Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.75 }}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <a
              href="#rsvp"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#5D6B52] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF9] shadow-[0_10px_24px_-12px_rgba(93,107,82,0.75)] transition-all hover:bg-[#4A5641] sm:w-auto"
            >
              RSVP Now
            </a>
            <a
              href="#invitation"
              className="inline-flex w-full items-center justify-center rounded-full border border-[#B89658]/60 bg-[#FFFDF9] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#2C2621] transition-colors hover:border-[#5D6B52] hover:bg-[#F5EFE6] sm:w-auto"
            >
              View Invitation &amp; Events
            </a>

            {/* Add to Calendar Dropdown (.ics + Google Calendar) */}
            <div ref={calendarRef} className="relative w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setCalendarOpen((prev) => !prev)}
                aria-expanded={calendarOpen}
                aria-haspopup="menu"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B89658]/45 bg-[#EFE6D8]/70 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#2C2621] transition-colors hover:border-[#B89658] hover:bg-[#EFE6D8] sm:w-auto"
              >
                <Calendar className="h-3.5 w-3.5 text-[#5D6B52]" />
                Add to Calendar
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#6E6256] transition-transform ${
                    calendarOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {calendarOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    role="menu"
                    className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[#B89658]/40 bg-[#FFFDF9] p-1.5 text-left shadow-[0_18px_40px_-16px_rgba(44,38,33,0.22)] sm:left-auto sm:w-56"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        downloadMainWeddingIcs();
                        setCalendarOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#2C2621] transition-colors hover:bg-[#F5EFE6]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#5D6B52]" />
                      Download .ics (Apple / Outlook)
                    </button>
                    <a
                      href={getMainWeddingGoogleCalendarUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setCalendarOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#2C2621] transition-colors hover:bg-[#F5EFE6]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#B89658]" />
                      Open Google Calendar
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* One-Tap WhatsApp & Copy-Link Share */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-5"
          >
            <ShareActions compact />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
