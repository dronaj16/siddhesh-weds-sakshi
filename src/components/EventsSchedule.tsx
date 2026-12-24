import React, { useState } from 'react';
import {
  CalendarPlus,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { celebrationTimeline, type EventCategory } from '../data/timeline';
import { downloadEventIcs, getEventGoogleCalendarUrl } from '../utils/calendar';
import { EditorialReveal } from './MotionPrimitives';
import { GoldDivider } from './Ornaments';

const CATEGORIES: { key: EventCategory; label: string }[] = [
  { key: 'All', label: 'All Events' },
  { key: 'Mehendi', label: 'Mehendi' },
  { key: 'Haldi', label: 'Haldi' },
  { key: 'Sangeet', label: 'Sangeet' },
  { key: 'Vaidik', label: 'Vaidik' },
  { key: 'Reception', label: 'Night Reception' },
];

export const EventsSchedule: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');

  const filteredEvents =
    selectedCategory === 'All'
      ? celebrationTimeline
      : celebrationTimeline.filter((ev) => ev.category === selectedCategory);

  return (
    <section
      id="events"
      className="relative border-y border-[#B89658]/20 bg-[#F5EFE6] py-20 sm:py-28"
    >
      <div className="linen-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
            Celebration Timeline
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-5xl">
            Five Moments of <span className="italic text-[#5D6B52]">Celebration</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6E6256] sm:text-base">
            From sunlit Mehendi and joyful Haldi to our musical Sangeet, sacred{' '}
            <strong className="font-medium text-[#2C2621]">Vaidik Wedding Ceremony</strong>, and{' '}
            <strong className="font-medium text-[#2C2621]">Night Wedding Reception</strong> on 26th
            &amp; 27th March 2027.
          </p>
          <GoldDivider className="mt-6" compact />
        </EditorialReveal>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="Filter wedding events"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.key;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.key)}
                className={`rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all sm:px-5 ${
                  active
                    ? 'bg-[#5D6B52] text-[#FFFDF9] shadow-[0_8px_18px_-10px_rgba(93,107,82,0.8)]'
                    : 'border border-[#B89658]/35 bg-[#FFFDF9]/85 text-[#6E6256] hover:border-[#5D6B52]/60 hover:text-[#2C2621]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Numbered Celebration Cards Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.article
                key={event.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col justify-between rounded-3xl border bg-[#FFFDF9] p-6 shadow-[0_18px_45px_-28px_rgba(44,38,33,0.16)] transition-all hover:shadow-[0_24px_55px_-26px_rgba(44,38,33,0.2)] sm:p-8 ${
                  event.featured
                    ? 'border-[#5D6B52]/45 ring-1 ring-[#B89658]/30 md:col-span-2'
                    : 'border-[#B89658]/32'
                }`}
              >
                <div>
                  {/* Top Meta Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7DCCB] pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#B89658]/50 bg-[#FAF6F0] font-serif text-xs font-semibold text-[#5D6B52]">
                        {event.order}
                      </span>
                      <span className="rounded-full bg-[#EFE6D8] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5D6B52]">
                        {event.dateLabel}
                      </span>
                      <span className="rounded-full border border-[#B89658]/35 bg-[#FFFDF9] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6E6256]">
                        {event.dayPartLabel}
                      </span>
                      {event.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#5D6B52] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FFFDF9]">
                          <Sparkles className="h-3 w-3" />
                          Main Ceremony
                        </span>
                      )}
                    </div>
                    <span
                      className="text-sm text-[#B89658]"
                      style={{ fontFamily: 'var(--font-devanagari)' }}
                    >
                      {event.marathiTitle}
                    </span>
                  </div>

                  {/* Body Layout */}
                  <div className={`mt-5 ${event.featured ? 'md:grid md:grid-cols-12 md:gap-8' : ''}`}>
                    <div className={event.featured ? 'md:col-span-7' : ''}>
                      <h3 className="font-serif text-2xl font-medium text-[#2C2621] sm:text-3xl">
                        {event.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6E6256]">
                        {event.description}
                      </p>

                      {/* Event Highlights */}
                      <ul className="mt-4 space-y-2">
                        {event.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-[13px] leading-snug text-[#2C2621]/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89658]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Time & Venue */}
                      <div className="mt-5 space-y-2.5 border-t border-[#EFE6D8] pt-4 text-sm text-[#2C2621]">
                        <div className="flex items-start gap-2.5">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5D6B52]" />
                          <span className="font-medium">{event.displayTime}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B89658]" />
                          <div>
                            <p className="font-medium">{event.venueName}</p>
                            <p className="text-xs text-[#6E6256]">
                              {event.venueArea} — {event.address}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dress Code, Swatches & Guest Guidance */}
                    <div
                      className={`mt-6 flex flex-col justify-between gap-4 ${
                        event.featured ? 'md:col-span-5 md:mt-0' : ''
                      }`}
                    >
                      <div className="rounded-2xl border border-[#E7DCCB] bg-[#FAF6F0]/85 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89658]">
                          Dress Code &amp; Palette
                        </p>
                        <p className="mt-1 font-serif text-lg font-medium text-[#2C2621]">
                          {event.dressCode}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#6E6256]">
                          {event.dressNote}
                        </p>

                        <div className="mt-3.5 flex flex-wrap items-center gap-3">
                          {event.paletteSwatches.map((swatch) => (
                            <div key={swatch.name} className="flex items-center gap-1.5">
                              <span
                                className="h-4 w-4 rounded-full border border-[#2C2621]/15 shadow-inner"
                                style={{ backgroundColor: swatch.hex }}
                                aria-hidden="true"
                              />
                              <span className="text-[11px] text-[#6E6256]">{swatch.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 rounded-2xl border border-[#5D6B52]/20 bg-[#E8ECE4]/45 px-4 py-3 text-xs leading-relaxed text-[#2C2621]/85">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5D6B52]" />
                        <span>{event.guestGuidance}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Per-Event Add to Calendar (.ics + Google Calendar) & Directions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7DCCB]/80 pt-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(event)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D6B52] transition-colors hover:text-[#2C2621]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      Download .ics
                    </button>
                    <a
                      href={getEventGoogleCalendarUrl(event)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E6256] transition-colors hover:text-[#5D6B52]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#B89658]" />
                      Google Calendar
                    </a>
                  </div>
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B89658] transition-colors hover:text-[#2C2621]"
                  >
                    Directions
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 text-center text-xs italic text-[#6E6256]">
          Customize timings, hall names, highlights, and maps links inside{' '}
          <code className="rounded bg-[#EFE6D8] px-1.5 py-0.5 font-mono text-[11px] text-[#2C2621]">
            src/data/timeline.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
};
