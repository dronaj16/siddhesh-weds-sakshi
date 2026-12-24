import React, { useEffect, useState } from 'react';
import { CheckCircle2, Heart, Music2, Palette, Send, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { dressCodeGuide } from '../data/timeline';
import { type CoupleNote, type SongRequest, weddingConfig } from '../data/weddingConfig';
import { EditorialReveal, GoldShimmerLine } from './MotionPrimitives';
import { GoldDivider, LeafAccent } from './Ornaments';

const STORAGE_SONGS_KEY = 'ss_wedding_song_requests_v1';
const STORAGE_NOTES_KEY = 'ss_wedding_couple_notes_v1';

type PromptTab = 'song' | 'note';

export const GuestPromptsAndPalette: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PromptTab>('song');

  // Sangeet Song Requests state
  const [songs, setSongs] = useState<SongRequest[]>(weddingConfig.initialSongRequests);
  const [songTitle, setSongTitle] = useState('');
  const [songArtist, setSongArtist] = useState('');
  const [songBy, setSongBy] = useState('');
  const [songDedication, setSongDedication] = useState('');
  const [songToast, setSongToast] = useState(false);

  // Note / Advice for the Couple state
  const [notes, setNotes] = useState<CoupleNote[]>(weddingConfig.initialCoupleNotes);
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteCategory, setNoteCategory] = useState<CoupleNote['category']>('Advice');
  const [noteMessage, setNoteMessage] = useState('');
  const [noteToast, setNoteToast] = useState(false);

  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      const savedSongs = window.localStorage.getItem(STORAGE_SONGS_KEY);
      if (savedSongs) {
        const parsed = JSON.parse(savedSongs) as SongRequest[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSongs([...parsed, ...weddingConfig.initialSongRequests]);
        }
      }
      const savedNotes = window.localStorage.getItem(STORAGE_NOTES_KEY);
      if (savedNotes) {
        const parsed = JSON.parse(savedNotes) as CoupleNote[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setNotes([...parsed, ...weddingConfig.initialCoupleNotes]);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSongSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!songTitle.trim()) {
      setFormError('Please enter a song title for our Sangeet playlist.');
      return;
    }

    const newSong: SongRequest = {
      id: `song-${Date.now()}`,
      song: songTitle.trim(),
      artist: songArtist.trim() || undefined,
      requestedBy: songBy.trim() || 'Wedding Guest',
      dedication: songDedication.trim() || undefined,
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_SONGS_KEY);
      const existing = raw ? (JSON.parse(raw) as SongRequest[]) : [];
      const updated = [newSong, ...existing].slice(0, 15);
      window.localStorage.setItem(STORAGE_SONGS_KEY, JSON.stringify(updated));
      setSongs([...updated, ...weddingConfig.initialSongRequests]);
    } catch {
      setSongs((prev) => [newSong, ...prev]);
    }

    setSongTitle('');
    setSongArtist('');
    setSongBy('');
    setSongDedication('');
    setSongToast(true);
    window.setTimeout(() => setSongToast(false), 3200);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!noteMessage.trim()) {
      setFormError('Please share a short note, wish, or tip for Siddhesh & Sakshi.');
      return;
    }

    const newNote: CoupleNote = {
      id: `note-${Date.now()}`,
      author: noteAuthor.trim() || 'A Loving Guest',
      category: noteCategory,
      message: noteMessage.trim(),
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_NOTES_KEY);
      const existing = raw ? (JSON.parse(raw) as CoupleNote[]) : [];
      const updated = [newNote, ...existing].slice(0, 15);
      window.localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(updated));
      setNotes([...updated, ...weddingConfig.initialCoupleNotes]);
    } catch {
      setNotes((prev) => [newNote, ...prev]);
    }

    setNoteAuthor('');
    setNoteMessage('');
    setNoteToast(true);
    window.setTimeout(() => setNoteToast(false), 3200);
  };

  return (
    <section
      id="style-guide"
      className="relative border-b border-[#B89658]/20 bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* 1. Dress Code & Palette Guide */}
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
            <Palette className="h-3.5 w-3.5 text-[#5D6B52]" />
            <span>Attire Inspiration</span>
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-5xl">
            Dress Code &amp; <span className="italic text-[#5D6B52]">Palette Guide</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6E6256] sm:text-base">
            {dressCodeGuide.intro}
          </p>
          <GoldDivider className="mt-6" compact />
        </EditorialReveal>

        {/* Visual Color Swatches */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dressCodeGuide.palette.map((swatch) => (
            <motion.div
              key={swatch.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-3xl border border-[#B89658]/30 bg-[#FFFDF9] p-3 shadow-[0_14px_34px_-24px_rgba(44,38,33,0.16)]"
            >
              <div
                className="h-24 w-full rounded-2xl border"
                style={{ backgroundColor: swatch.hex, borderColor: swatch.border }}
                aria-hidden="true"
              />
              <div className="px-2 pt-3.5 pb-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-medium text-[#2C2621]">{swatch.name}</h3>
                  <span className="font-mono text-[10px] text-[#8D8072]">{swatch.hex}</span>
                </div>
                <p className="mt-0.5 text-xs italic text-[#5D6B52]">{swatch.mood}</p>
                <p className="mt-1.5 text-[11px] leading-snug text-[#6E6256]">{swatch.bestFor}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Practical Fabric, Footwear & Day vs Night Tips */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {dressCodeGuide.stylingTips.map((tip) => (
            <div
              key={tip.title}
              className="rounded-2xl border border-[#E7DCCB] bg-[#EFE6D8]/55 p-5 sm:p-6"
            >
              <h3 className="font-serif text-xl font-medium text-[#2C2621]">{tip.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6E6256] sm:text-sm">{tip.detail}</p>
            </div>
          ))}
        </div>

        <GoldShimmerLine className="my-16 max-w-lg" />

        {/* 2. Sangeet Song Requests & Note / Advice for the Couple */}
        <div id="guest-prompts" className="scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
              <LeafAccent className="h-3.5 w-3.5 text-[#5D6B52]" />
              <span>Join the Celebration</span>
              <LeafAccent className="h-3.5 w-3.5 scale-x-[-1] text-[#5D6B52]" />
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-4xl">
              Sangeet Song Requests &amp;{' '}
              <span className="italic text-[#5D6B52]">Notes for the Couple</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#6E6256]">
              Help curate the Sangeet dance floor or drop a piece of marriage advice, a favourite
              memory, or a warm tip for Siddhesh &amp; Sakshi.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-12">
            {/* Interactive Prompt Form */}
            <div className="gold-double-frame rounded-3xl bg-[#FFFDF9] p-6 shadow-[0_22px_55px_-28px_rgba(44,38,33,0.16)] sm:p-8 lg:col-span-6">
              <div
                className="mb-6 grid grid-cols-2 gap-1 rounded-full border border-[#B89658]/35 bg-[#F5EFE6] p-1"
                role="tablist"
                aria-label="Guest prompt options"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'song'}
                  onClick={() => {
                    setActiveTab('song');
                    setFormError('');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                    activeTab === 'song'
                      ? 'bg-[#5D6B52] text-[#FFFDF9] shadow-xs'
                      : 'text-[#6E6256] hover:text-[#2C2621]'
                  }`}
                >
                  <Music2 className="h-3.5 w-3.5" />
                  Song Request
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'note'}
                  onClick={() => {
                    setActiveTab('note');
                    setFormError('');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                    activeTab === 'note'
                      ? 'bg-[#5D6B52] text-[#FFFDF9] shadow-xs'
                      : 'text-[#6E6256] hover:text-[#2C2621]'
                  }`}
                >
                  <Heart className="h-3.5 w-3.5" />
                  Couple Advice
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'song' ? (
                  <motion.form
                    key="song-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleSongSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="song-title"
                        className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C2621]"
                      >
                        Song Title <span className="text-[#B89658]">*</span>
                      </label>
                      <input
                        id="song-title"
                        type="text"
                        value={songTitle}
                        onChange={(e) => setSongTitle(e.target.value)}
                        placeholder="e.g., Gallan Goodiyaan"
                        className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="song-artist"
                          className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C2621]"
                        >
                          Artist / Movie
                        </label>
                        <input
                          id="song-artist"
                          type="text"
                          value={songArtist}
                          onChange={(e) => setSongArtist(e.target.value)}
                          placeholder="Optional"
                          className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="song-by"
                          className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C2621]"
                        >
                          Your Name
                        </label>
                        <input
                          id="song-by"
                          type="text"
                          value={songBy}
                          onChange={(e) => setSongBy(e.target.value)}
                          placeholder="Optional"
                          className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="song-dedication"
                        className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C2621]"
                      >
                        Dedication / Moment
                      </label>
                      <input
                        id="song-dedication"
                        type="text"
                        value={songDedication}
                        onChange={(e) => setSongDedication(e.target.value)}
                        placeholder="e.g., Must-play when cousins hit the floor!"
                        className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#7C3F35]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5D6B52] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#4A5641]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Add to Sangeet Playlist
                    </button>

                    {songToast && (
                      <p className="inline-flex w-full items-center justify-center gap-1.5 text-xs font-medium text-[#5D6B52]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Added! We cannot wait to dance to it.
                      </p>
                    )}
                  </motion.form>
                ) : (
                  <motion.form
                    key="note-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleNoteSubmit}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap gap-2">
                      {(['Advice', 'Memory', 'Wish'] as CoupleNote['category'][]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setNoteCategory(cat)}
                          className={`rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                            noteCategory === cat
                              ? 'border-[#5D6B52] bg-[#E8ECE4] text-[#4A5641]'
                              : 'border-[#D8CBB6] bg-[#FAF6F0]/70 text-[#6E6256] hover:border-[#B89658]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label
                        htmlFor="note-author"
                        className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C2621]"
                      >
                        Your Name
                      </label>
                      <input
                        id="note-author"
                        type="text"
                        value={noteAuthor}
                        onChange={(e) => setNoteAuthor(e.target.value)}
                        placeholder="e.g., Aunty & Uncle Patil"
                        className="w-full rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="note-message"
                        className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C2621]"
                      >
                        Your Note / Advice <span className="text-[#B89658]">*</span>
                      </label>
                      <textarea
                        id="note-message"
                        rows={3}
                        value={noteMessage}
                        onChange={(e) => setNoteMessage(e.target.value)}
                        placeholder="Share a date-night idea, marriage tip, or favourite memory..."
                        className="w-full resize-none rounded-xl border border-[#D8CBB6] bg-[#FAF6F0]/70 px-4 py-2.5 text-sm text-[#2C2621] placeholder:text-[#9A8E80] focus:border-[#5D6B52] focus:bg-[#FFFDF9] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#7C3F35]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5D6B52] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#4A5641]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Share Note with Couple
                    </button>

                    {noteToast && (
                      <p className="inline-flex w-full items-center justify-center gap-1.5 text-xs font-medium text-[#5D6B52]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Thank you for your thoughtful note!
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Live Community Feed */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              {activeTab === 'song' ? (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B89658]">
                    Sangeet Dance Floor Queue ({songs.length})
                  </p>
                  <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
                    {songs.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#B89658]/28 bg-[#FFFDF9] p-4 shadow-[0_10px_24px_-20px_rgba(44,38,33,0.16)]"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B89658]/40 bg-[#F5EFE6] text-[#5D6B52]">
                          <Music2 className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-serif text-lg font-medium text-[#2C2621]">
                              {item.song}
                              {item.artist && (
                                <span className="ml-1.5 font-sans text-xs font-normal text-[#6E6256]">
                                  · {item.artist}
                                </span>
                              )}
                            </p>
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8D8072]">
                              {item.date}
                            </span>
                          </div>
                          {item.dedication && (
                            <p className="mt-1 text-xs italic text-[#6E6256]">
                              “{item.dedication}”
                            </p>
                          )}
                          <p className="mt-1.5 text-[11px] font-medium text-[#5D6B52]">
                            Requested by {item.requestedBy}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B89658]">
                    Notes &amp; Advice for Siddhesh &amp; Sakshi ({notes.length})
                  </p>
                  <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
                    {notes.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-[#B89658]/28 bg-[#FFFDF9] p-4 shadow-[0_10px_24px_-20px_rgba(44,38,33,0.16)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#EFE6D8] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5D6B52]">
                            {item.category}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#8D8072]">
                            {item.date}
                          </span>
                        </div>
                        <p className="mt-2.5 font-serif text-[17px] italic leading-relaxed text-[#2C2621]">
                          “{item.message}”
                        </p>
                        <p className="mt-2 text-[11px] font-medium text-[#B89658]">
                          — {item.author}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-[11px] italic text-[#8D8072]">
                Saved locally in preview mode — ready to connect to your backend API alongside RSVP
                submissions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
