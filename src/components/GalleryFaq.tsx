import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { type GalleryItem, weddingConfig } from '../data/weddingConfig';
import { EditorialReveal } from './MotionPrimitives';
import { BotanicalCorner, GoldDivider } from './Ornaments';

const TONE_STYLES: Record<GalleryItem['tone'], string> = {
  champagne: 'from-[#F5EFE6] via-[#EFE6D8] to-[#E5D8C3]',
  sage: 'from-[#ECEFE9] via-[#E3E8DE] to-[#D6DEC8]/80',
  ivory: 'from-[#FFFDF9] via-[#F7F2EA] to-[#EFE6D8]',
  sand: 'from-[#EFE6D8] via-[#E7DCCB] to-[#DDD0B8]',
};

export const GalleryFaq: React.FC = () => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(weddingConfig.faqs[0]?.id ?? '');

  const activePhoto =
    activePhotoIndex !== null ? weddingConfig.gallery[activePhotoIndex] ?? null : null;

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev + 1) % weddingConfig.gallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + weddingConfig.gallery.length) % weddingConfig.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhotoIndex]);

  return (
    <section id="gallery" className="relative bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Photo Gallery */}
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
            Moments &amp; Keepsakes
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-5xl">
            Photo <span className="italic text-[#5D6B52]">Gallery</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#6E6256]">
            Curated frames ready for your engagement and pre-wedding portraits. Tap any frame to
            preview in lightbox view.
          </p>
          <GoldDivider className="mt-5" compact />
        </EditorialReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {weddingConfig.gallery.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              onClick={() => setActivePhotoIndex(idx)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#B89658]/32 bg-[#FFFDF9] p-2.5 text-left shadow-[0_16px_40px_-26px_rgba(44,38,33,0.16)] transition-all hover:border-[#5D6B52]/55 hover:shadow-[0_22px_50px_-24px_rgba(44,38,33,0.24)]"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${
                  TONE_STYLES[item.tone]
                }`}
              >
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    {/* Delicate botanical corner accent inside editorial frame */}
                    <div className="pointer-events-none absolute -top-2 -right-2 w-24 opacity-45">
                      <BotanicalCorner flipX />
                    </div>
                    <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#B89658]/30" />
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89658]/45 bg-[#FFFDF9]/80 text-[#5D6B52] transition-transform duration-300 group-hover:scale-105">
                      <Camera className="h-4 w-4" />
                    </span>
                    <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89658]">
                      {item.category}
                    </span>
                    <p className="mt-1 font-serif text-lg font-medium text-[#2C2621]">
                      {item.title}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 px-2.5 pt-3 pb-1.5">
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-medium text-[#2C2621]">
                    {item.title}
                  </p>
                  <p className="truncate text-[11px] text-[#6E6256]">{item.caption}</p>
                </div>
                <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5D6B52] opacity-80 group-hover:opacity-100">
                  View
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activePhoto && activePhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2621]/78 p-4 backdrop-blur-xs sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              onClick={() => setActivePhotoIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#C9AC72]/50 bg-[#FFFDF9] p-4 shadow-2xl sm:p-6"
              >
                <div className="mb-3 flex items-center justify-between gap-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89658]">
                    {activePhoto.category} • {activePhotoIndex + 1} / {weddingConfig.gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIndex(null)}
                    aria-label="Close gallery preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B89658]/40 bg-[#FAF6F0] text-[#2C2621] transition-colors hover:bg-[#EFE6D8]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${
                    TONE_STYLES[activePhoto.tone]
                  }`}
                >
                  {activePhoto.imageUrl ? (
                    <img
                      src={activePhoto.imageUrl}
                      alt={activePhoto.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      <div className="pointer-events-none absolute -top-3 -left-3 w-36 opacity-50">
                        <BotanicalCorner />
                      </div>
                      <div className="pointer-events-none absolute -right-3 -bottom-3 w-36 opacity-50">
                        <BotanicalCorner flipX flipY />
                      </div>
                      <Camera className="h-9 w-9 text-[#5D6B52]" />
                      <h3 className="mt-4 font-serif text-3xl font-medium text-[#2C2621]">
                        {activePhoto.title}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6E6256]">
                        {activePhoto.caption}
                      </p>
                      <p className="mt-4 rounded-full border border-[#B89658]/40 bg-[#FFFDF9]/80 px-4 py-1 text-[11px] text-[#6E6256]">
                        Add <code className="font-mono">imageUrl</code> in{' '}
                        <code className="font-mono">src/data/weddingConfig.ts</code>
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex(
                        (activePhotoIndex - 1 + weddingConfig.gallery.length) %
                          weddingConfig.gallery.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#B89658]/45 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#2C2621] transition-colors hover:bg-[#F5EFE6]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <p className="hidden truncate font-serif text-lg text-[#2C2621] sm:block">
                    {activePhoto.title}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex((activePhotoIndex + 1) % weddingConfig.gallery.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#B89658]/45 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#2C2621] transition-colors hover:bg-[#F5EFE6]"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAQ Accordion */}
        <div id="faq" className="mt-24 scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
              Helpful Details
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-4xl">
              Frequently Asked <span className="italic text-[#5D6B52]">Questions</span>
            </h2>
            <GoldDivider className="mt-5" compact />
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {weddingConfig.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#B89658]/30 bg-[#FFFDF9] transition-colors hover:border-[#B89658]/55"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                  >
                    <span className="font-serif text-lg font-medium text-[#2C2621] sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5D6B52] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#EFE6D8] px-6 pt-3.5 pb-5 text-sm leading-relaxed text-[#6E6256]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Family Coordinator Contact Strip */}
          <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-[#B89658]/32 bg-[#EFE6D8]/65 p-6 text-center sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89658]">
              With Warm Assistance
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#2C2621]">
              Family Coordinators
            </h3>
            <p className="mt-1.5 text-xs text-[#6E6256]">
              For travel assistance, hotel blocks, or any questions, please reach out anytime.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {weddingConfig.coordinators.map((coord) => (
                <div
                  key={coord.name}
                  className="rounded-2xl border border-[#B89658]/25 bg-[#FFFDF9] p-4"
                >
                  <p className="font-serif text-lg font-medium text-[#2C2621]">{coord.name}</p>
                  <p className="mt-0.5 text-[11px] text-[#6E6256]">{coord.role}</p>
                  <a
                    href={`tel:${coord.phone}`}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#5D6B52] hover:text-[#2C2621]"
                  >
                    <Phone className="h-3 w-3 text-[#B89658]" />
                    {coord.displayPhone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
