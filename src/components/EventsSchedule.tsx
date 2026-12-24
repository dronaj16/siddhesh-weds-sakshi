import React, { useState } from 'react';
import { CalendarPlus, Clock, MapPin, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { type EventCategory, weddingConfig } from '../data/weddingConfig';
import { downloadEventIcs } from '../utils/calendar';
import { GoldDivider } from './Ornaments';

const CATEGORIES: EventCategory[] = ['All', 'Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'];

export const EventsSchedule: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');

  const filteredEvents =
    selectedCategory === 'All'
      ? weddingConfig.events
      : weddingConfig.events.filter((ev) => ev.category === selectedCategory);

  return (
    <section
      id="events"
      className="relative border-y border-[#B89658]/20 bg-[#F5EFE6] py-20 sm:py-28"
    >
      <div className="linen-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
            Celebration Itinerary
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-5xl">
            Wedding Events &amp; <span className="italic text-[#5D6B52]">Schedule</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6E6256] sm:text-base">
            Two graceful days of rituals, music, and warmth leading to our wedding ceremony on{' '}
            <strong className="font-medium text-[#2C2621]">27th March 2027</strong>.
          </p>
          <GoldDivider className="mt-6" compact />
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="Filter wedding events"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-all sm:px-5 ${
                  active
                    ? 'bg-[#5D6B52] text-[#FFFDF9] shadow-[0_8px_18px_-10px_rgba(93,107,82,0.8)]'
                    : 'border border-[#B89658]/35 bg-[#FFFDF9]/85 text-[#6E6256] hover:border-[#5D6B52]/60 hover:text-[#2C2621]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Event Cards Grid */}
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
                  {/* Top meta bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7DCCB] pb-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#EFE6D8] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5D6B52]">
                        {event.dateLabel}
                      </span>
                      {event.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#5D6B52] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9]">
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

                  {/* Title & Description */}
                  <div className={`mt-5 ${event.featured ? 'md:grid md:grid-cols-12 md:gap-8' : ''}`}>
                    <div className={event.featured ? 'md:col-span-7' : ''}>
                      <h3 className="font-serif text-2xl font-medium text-[#2C2621] sm:text-3xl">
                        {event.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6E6256]">
                        {event.description}
                      </p>

                      <div className="mt-5 space-y-2.5 text-sm text-[#2C2621]">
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

                    {/* Dress Code & Color Palette Note */}
                    <div
                      className={`mt-6 rounded-2xl border border-[#E7DCCB] bg-[#FAF6F0]/85 p-4 ${
                        event.featured ? 'md:col-span-5 md:mt-0 md:flex md:flex-col md:justify-center' : ''
                      }`}
                    >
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
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7DCCB]/80 pt-4">
                  <button
                    type="button"
                    onClick={() => downloadEventIcs(event)}
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D6B52] transition-colors hover:text-[#2C2621]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    Save Event (.ics)
                  </button>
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
          Note: All event timings and venue names above are customizable placeholders in{' '}
          <code className="rounded bg-[#EFE6D8] px-1.5 py-0.5 font-mono text-[11px] text-[#2C2621]">
            src/data/weddingConfig.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
};
