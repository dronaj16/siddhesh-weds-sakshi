import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  Send,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { celebrationTimeline } from '../data/timeline';
import { type GuestWish, weddingConfig } from '../data/weddingConfig';
import { EditorialReveal } from './MotionPrimitives';
import { GoldDivider, LeafAccent } from './Ornaments';

type AttendingStatus = 'Joyfully Attending' | 'Regretfully Declining' | 'Will Confirm Soon';

interface RsvpFormState {
  fullName: string;
  contact: string;
  guests: number;
  status: AttendingStatus;
  events: string[];
  mealPreferences: string[];
  accessibilityNotes: string;
  wish: string;
}

const STORAGE_WISHES_KEY = 'ss_wedding_wishes_v1';
const STORAGE_RSVP_KEY = 'ss_wedding_last_rsvp_v1';

const STATUS_OPTIONS: AttendingStatus[] = [
  'Joyfully Attending',
  'Will Confirm Soon',
  'Regretfully Declining',
];

export const RsvpWishes: React.FC = () => {
  const [form, setForm] = useState<RsvpFormState>({
    fullName: '',
    contact: '',
    guests: 2,
    status: 'Joyfully Attending',
    events: celebrationTimeline.map((e) => e.id),
    mealPreferences: ['Pure Vegetarian'],
    accessibilityNotes: '',
    wish: '',
  });
  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<RsvpFormState | null>(null);
  const [wishes, setWishes] = useState<GuestWish[]>(weddingConfig.initialWishes);

  // Standalone quick wish composer
  const [quickWishOpen, setQuickWishOpen] = useState(false);
  const [quickName, setQuickName] = useState('');
  const [quickRelation, setQuickRelation] = useState('');
  const [quickMessage, setQuickMessage] = useState('');
  const [quickError, setQuickError] = useState('');
  const [quickSent, setQuickSent] = useState(false);

  // Hydrate saved wishes and previous RSVP state
  useEffect(() => {
    try {
      const savedWishes = window.localStorage.getItem(STORAGE_WISHES_KEY);
      if (savedWishes) {
        const parsed = JSON.parse(savedWishes) as GuestWish[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes([...parsed, ...weddingConfig.initialWishes]);
        }
      }
      const lastRsvp = window.localStorage.getItem(STORAGE_RSVP_KEY);
      if (lastRsvp) {
        setSubmittedRecord(JSON.parse(lastRsvp) as RsvpFormState);
      }
    } catch {
      // Ignore storage read errors in private browsing
    }
  }, []);

  const persistNewWish = (newWish: GuestWish) => {
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_WISHES_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as GuestWish[]) : [];
      const updatedCustom = [newWish, ...existing].slice(0, 15);
      window.localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(updatedCustom));
      setWishes([...updatedCustom, ...weddingConfig.initialWishes]);
    } catch {
      setWishes((prev) => [newWish, ...prev]);
    }
  };

  const toggleEvent = (eventId: string) => {
    setForm((prev) => ({
      ...prev,
      events: prev.events.includes(eventId)
        ? prev.events.filter((id) => id !== eventId)
        : [...prev.events, eventId],
    }));
  };

  const toggleMeal = (meal: string) => {
    setForm((prev) => ({
      ...prev,
      mealPreferences: prev.mealPreferences.includes(meal)
        ? prev.mealPreferences.filter((m) => m !== meal)
        : [...prev.mealPreferences, meal],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim()) {
      setError('Please enter your full name so we can warmly welcome you.');
      return;
    }
    if (!form.contact.trim()) {
      setError('Please share a phone number or email address for updates.');
      return;
    }
    if (form.status === 'Joyfully Attending' && form.events.length === 0) {
      setError('Please select at least one celebration event you plan to attend.');
      return;
    }

    setSubmitting(true);

    const payload: RsvpFormState & { submittedAt: string } = {
      ...form,
      fullName: form.fullName.trim(),
      contact: form.contact.trim(),
      accessibilityNotes: form.accessibilityNotes.trim(),
      wish: form.wish.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      // Optional backend integration (Formspree, Google Apps Script, Supabase Edge Function, etc.)
      if (weddingConfig.rsvp.endpointUrl) {
        const res = await fetch(weddingConfig.rsvp.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Unable to send RSVP right now. Please try again shortly.');
        }
      }

      if (payload.wish) {
        persistNewWish({
          id: `wish-${Date.now()}`,
          name: payload.fullName,
          relation:
            payload.status === 'Joyfully Attending'
              ? 'Joining the Celebration'
              : 'Sending Blessings',
          message: payload.wish,
          date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
        });
      }

      try {
        window.localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage write errors
      }

      setSubmittedRecord(payload);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong submitting your RSVP. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError('');
    if (!quickName.trim() || !quickMessage.trim()) {
      setQuickError('Please add both your name and a warm wish.');
      return;
    }
    persistNewWish({
      id: `wish-${Date.now()}`,
      name: quickName.trim(),
      relation: quickRelation.trim() || 'Dear Guest',
      message: quickMessage.trim(),
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    });
    setQuickName('');
    setQuickRelation('');
    setQuickMessage('');
    setQuickSent(true);
    window.setTimeout(() => {
      setQuickSent(false);
      setQuickWishOpen(false);
    }, 1800);
  };

  return (
    <section
      id="rsvp"
      className="relative border-y border-[#B89658]/20 bg-[#F5EFE6] py-20 sm:py-28"
    >
      <div className="linen-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
            <LeafAccent className="h-3.5 w-3.5 text-[#5D6B52]" />
            <span>We Hope You Can Join Us</span>
            <LeafAccent className="h-3.5 w-3.5 scale-x-[-1] text-[#5D6B52]" />
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-5xl">
            RSVP &amp; <span className="italic text-[#5D6B52]">Warm Wishes</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#6E6256]">{weddingConfig.rsvp.deadlineLabel}</p>
          <GoldDivider className="mt-5" compact />
        </EditorialReveal>

        {/* Event-Specific RSVP Form */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="gold-double-frame rounded-3xl bg-[#FFFDF9] p-6 shadow-[0_26px_65px_-30px_rgba(44,38,33,0.18)] sm:p-10 md:p-12">
            <AnimatePresence mode="wait">
              {submittedRecord ? (
                <motion.div
                  key="rsvp-success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="py-8 text-center"
                >
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#5D6B52]/30 bg-[#E8ECE4] text-[#5D6B52]">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-serif text-3xl font-medium text-[#2C2621]">
                    Thank You,{' '}
                    <span className="italic text-[#5D6B52]">{submittedRecord.fullName}</span>
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6E6256]">
                    {submittedRecord.status === 'Joyfully Attending'
                      ? `We are overjoyed to celebrate with you! Noted ${submittedRecord.guests} ${
                          submittedRecord.guests === 1 ? 'guest' : 'guests'
                        } for ${submittedRecord.events.length} selected ${
                          submittedRecord.events.length === 1 ? 'celebration' : 'celebrations'
                        }.`
                      : submittedRecord.status === 'Will Confirm Soon'
                        ? 'Thank you for letting us know! We will happily save space for you and look forward to your final confirmation.'
                        : 'You will be warmly missed on our wedding day. Thank you for sending your love and blessings from afar.'}
                  </p>

                  {submittedRecord.status !== 'Regretfully Declining' &&
                    submittedRecord.events.length > 0 && (
                      <div className="mx-auto mt-5 flex max-w-md flex-wrap justify-center gap-2">
                        {submittedRecord.events.map((evId) => {
                          const match = celebrationTimeline.find((e) => e.id === evId);
                          return (
                            <span
                              key={evId}
                              className="rounded-full border border-[#5D6B52]/30 bg-[#E8ECE4]/70 px-3 py-1 text-[11px] font-medium text-[#4A5641]"
                            >
                              {match?.shortLabel ?? evId}
                            </span>
                          );
                        })}
                      </div>
                    )}

                  {submittedRecord.wish && (
                    <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#B89658]/30 bg-[#FAF6F0] px-5 py-4 text-sm italic text-[#2C2621]">
                      “{submittedRecord.wish}”
                      <p className="mt-2 flex items-center justify-center gap-1 text-[10px] font-medium not-italic uppercase tracking-[0.2em] text-[#B89658]">
                        <Sparkles className="h-3 w-3" />
                        Added to the Wishes Wall below
                      </p>
                    </div>
                  )}

                  {!weddingConfig.rsvp.endpointUrl && (
                    <p className="mt-5 text-[11px] text-[#8D8072]">
                      Preview mode: saved locally in this browser. Connect a Formspree / Google Apps
                      Script endpoint in <code className="font-mono">weddingConfig.ts</code> for live
                      collection.
                    </p>
                  )}

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="rounded-full border border-[#B89658]/55 bg-[#FFFDF9] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#2C2621] transition-colors hover:bg-[#F5EFE6]"
                    >
                      Update RSVP Details
                    </button>
                    <a
                      href="#wishes"
                      className="rounded-full bg-[#5D6B52] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#4A5641]"
                    >
                      View Wishes Wall
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="rsvp-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  {/* Name & Contact */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]"
                      >
                        Full Name <span className="text-[#B89658]">*</span>
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        placeholder="e.g., Rohan & Priya Deshmukh"
                        className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2C2621] placeholder:text-[#9A8E80] transition-colors focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="rsvp-contact"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]"
                      >
                        Phone or Email <span className="text-[#B89658]">*</span>
                      </label>
                      <input
                        id="rsvp-contact"
                        type="text"
                        required
                        value={form.contact}
                        onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
                        placeholder="+91 98XXX XXXXX or email"
                        className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2C2621] placeholder:text-[#9A8E80] transition-colors focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Attending Status Pills */}
                  <div>
                    <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]">
                      Will You Be Joining Us?
                    </span>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {STATUS_OPTIONS.map((option) => {
                        const selected = form.status === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, status: option }))}
                            className={`rounded-xl border px-3.5 py-3 text-xs font-medium transition-all ${
                              selected
                                ? 'border-[#5D6B52] bg-[#5D6B52] text-[#FFFDF9] shadow-sm'
                                : 'border-[#D8CBB6] bg-[#FAF6F0]/70 text-[#2C2621] hover:border-[#B89658]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guest Count, Specific Events, Meal Preferences & Elder/Accessibility Notes */}
                  {form.status !== 'Regretfully Declining' && (
                    <div className="grid gap-6 rounded-2xl border border-[#E7DCCB] bg-[#FAF6F0]/65 p-5 sm:p-6">
                      {/* Guest Count */}
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]">
                            Number of Guests
                          </p>
                          <p className="mt-0.5 text-xs text-[#6E6256]">
                            Including yourself and family members attending
                          </p>
                        </div>
                        <div className="flex items-center gap-3 rounded-full border border-[#B89658]/40 bg-[#FFFDF9] p-1">
                          <button
                            type="button"
                            aria-label="Decrease guests"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5D6B52] transition-colors hover:bg-[#F5EFE6]"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-6 text-center font-serif text-xl font-medium text-[#2C2621] tabular-nums">
                            {form.guests}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase guests"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                guests: Math.min(weddingConfig.rsvp.maxGuests, prev.guests + 1),
                              }))
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5D6B52] transition-colors hover:bg-[#F5EFE6]"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Specific Celebrations Attending */}
                      <div className="border-t border-[#E7DCCB] pt-5">
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]">
                          Specific Events Attending
                        </p>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {celebrationTimeline.map((ev) => {
                            const checked = form.events.includes(ev.id);
                            return (
                              <label
                                key={ev.id}
                                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                                  checked
                                    ? 'border-[#5D6B52]/55 bg-[#E8ECE4]/75 text-[#2C2621]'
                                    : 'border-[#E7DCCB] bg-[#FFFDF9] text-[#6E6256] hover:border-[#B89658]/50'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleEvent(ev.id)}
                                  className="h-4 w-4 rounded border-[#B89658] accent-[#5D6B52]"
                                />
                                <div className="leading-tight">
                                  <span className="font-medium text-[#2C2621]">{ev.title}</span>
                                  <span className="block text-[11px] text-[#6E6256]">
                                    {ev.dateLabel.replace(/^[A-Za-z]+,\s*/, '')} ·{' '}
                                    {ev.dayPartLabel}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* Meal / Dietary Preferences */}
                      <div className="border-t border-[#E7DCCB] pt-5">
                        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]">
                          Meal &amp; Dietary Preferences
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {weddingConfig.rsvp.mealOptions.map((meal) => {
                            const active = form.mealPreferences.includes(meal);
                            return (
                              <button
                                key={meal}
                                type="button"
                                onClick={() => toggleMeal(meal)}
                                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                  active
                                    ? 'border-[#5D6B52] bg-[#5D6B52] text-[#FFFDF9]'
                                    : 'border-[#D8CBB6] bg-[#FFFDF9] text-[#6E6256] hover:border-[#B89658]'
                                }`}
                              >
                                {meal}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Elder / Accessibility & Travel Notes */}
                      <div>
                        <label
                          htmlFor="rsvp-accessibility"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]"
                        >
                          Elder Seating, Accessibility or Travel Notes
                        </label>
                        <input
                          id="rsvp-accessibility"
                          type="text"
                          value={form.accessibilityNotes}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, accessibilityNotes: e.target.value }))
                          }
                          placeholder="e.g., Front-row elder seating, wheelchair/golf-cart transfer, arrival time"
                          className="w-full rounded-xl border border-[#D8CBB6] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Blessing / Wish */}
                  <div>
                    <label
                      htmlFor="rsvp-wish"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2621]"
                    >
                      A Blessing or Wish for Siddhesh &amp; Sakshi
                    </label>
                    <textarea
                      id="rsvp-wish"
                      rows={3}
                      value={form.wish}
                      onChange={(e) => setForm((prev) => ({ ...prev, wish: e.target.value }))}
                      placeholder="Share a warm note, blessing, or favourite memory..."
                      className="w-full resize-none rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2C2621] placeholder:text-[#9A8E80] transition-colors focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#9E5A4E]/35 bg-[#FBF2F0] px-4 py-2.5 text-xs font-medium text-[#7C3F35]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5D6B52] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFDF9] shadow-[0_12px_26px_-12px_rgba(93,107,82,0.8)] transition-all hover:bg-[#4A5641] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? 'Sending RSVP...' : 'Send RSVP & Blessings'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Guest Blessings & Wishes Wall */}
        <div id="wishes" className="mt-24 scroll-mt-24">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
                Guestbook &amp; Blessings
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#2C2621] sm:text-4xl">
                Wishes <span className="italic text-[#5D6B52]">Wall</span>
              </h3>
              <p className="mt-1.5 text-sm text-[#6E6256]">
                Warm words and blessings from the hearts we hold dearest.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuickWishOpen((prev) => !prev)}
              className="rounded-full border border-[#B89658]/55 bg-[#FFFDF9] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D6B52] transition-colors hover:border-[#5D6B52] hover:bg-[#5D6B52] hover:text-[#FFFDF9]"
            >
              {quickWishOpen ? 'Close Composer' : '+ Leave a Blessing'}
            </button>
          </div>

          {/* Standalone Wish Composer */}
          <AnimatePresence>
            {quickWishOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleQuickWishSubmit}
                className="mt-6 overflow-hidden rounded-3xl border border-[#B89658]/40 bg-[#FFFDF9] p-6 shadow-[0_18px_40px_-24px_rgba(44,38,33,0.16)]"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="Your name *"
                    className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/75 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={quickRelation}
                    onChange={(e) => setQuickRelation(e.target.value)}
                    placeholder="Family / Friend / Relation (optional)"
                    className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/75 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  value={quickMessage}
                  onChange={(e) => setQuickMessage(e.target.value)}
                  placeholder="Write your blessing or warm wish for Siddhesh & Sakshi *"
                  className="mt-3 w-full resize-none rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/75 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:outline-none"
                />
                {quickError && <p className="mt-2 text-xs font-medium text-[#7C3F35]">{quickError}</p>}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-[#8D8072]">
                    Your blessing appears instantly on the wall below.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#5D6B52] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFFDF9] hover:bg-[#4A5641]"
                  >
                    {quickSent ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Posted!
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Post Blessing
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wishes.map((wish) => (
              <motion.article
                key={wish.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-between rounded-2xl border border-[#B89658]/28 bg-[#FFFDF9] p-6 shadow-[0_14px_34px_-26px_rgba(44,38,33,0.16)]"
              >
                <div>
                  <Heart className="h-4 w-4 fill-[#B89658]/25 text-[#B89658]" aria-hidden="true" />
                  <p className="mt-3.5 font-serif text-[17px] italic leading-relaxed text-[#2C2621]">
                    “{wish.message}”
                  </p>
                </div>
                <div className="mt-5 flex items-end justify-between border-t border-[#EFE6D8] pt-3.5">
                  <div>
                    <p className="text-sm font-medium text-[#2C2621]">{wish.name}</p>
                    <p className="text-[11px] text-[#5D6B52]">{wish.relation}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8D8072]">
                    {wish.date}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
