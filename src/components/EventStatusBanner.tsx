import React, { useEffect, useState } from 'react';
import { ArrowRight, Bell, Radio, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  resolveActiveBanner,
  type ResolvedStatusBanner,
  type StatusBannerTone,
} from '../data/statusBanner';

const DISMISS_STORAGE_KEY = 'ss_wedding_banner_dismissed_id';

const TONE_CLASSES: Record<
  StatusBannerTone,
  {
    bar: string;
    badge: string;
    text: string;
    detail: string;
    cta: string;
    dismiss: string;
    dot: string;
  }
> = {
  sage: {
    bar: 'border-b border-[#4A5641]/45 bg-[#5D6B52] text-[#FFFDF9]',
    badge: 'border-[#FFFDF9]/30 bg-[#FFFDF9]/15 text-[#FFFDF9]',
    text: 'text-[#FFFDF9]',
    detail: 'text-[#E8ECE4]/90',
    cta: 'text-[#FFFDF9] decoration-[#E3D5BF]/70 hover:text-[#F5EFE6]',
    dismiss: 'text-[#E8ECE4]/80 hover:bg-[#FFFDF9]/15 hover:text-[#FFFDF9]',
    dot: 'bg-[#F4DFAC]',
  },
  gold: {
    bar: 'border-b border-[#B89658]/45 bg-[#EFE6D8] text-[#2C2621]',
    badge: 'border-[#B89658]/50 bg-[#FFFDF9] text-[#96763F]',
    text: 'text-[#2C2621]',
    detail: 'text-[#6E6256]',
    cta: 'text-[#5D6B52] decoration-[#B89658]/60 hover:text-[#2C2621]',
    dismiss: 'text-[#6E6256] hover:bg-[#B89658]/15 hover:text-[#2C2621]',
    dot: 'bg-[#B89658]',
  },
  warm: {
    bar: 'border-b border-[#B89658]/30 bg-[#FAF6F0]/95 text-[#2C2621] backdrop-blur-md',
    badge: 'border-[#B89658]/40 bg-[#F5EFE6] text-[#5D6B52]',
    text: 'text-[#2C2621]',
    detail: 'text-[#6E6256]',
    cta: 'text-[#5D6B52] decoration-[#B89658]/60 hover:text-[#2C2621]',
    dismiss: 'text-[#6E6256] hover:bg-[#EFE6D8] hover:text-[#2C2621]',
    dot: 'bg-[#5D6B52]',
  },
};

export const EventStatusBanner: React.FC = () => {
  const [banner, setBanner] = useState<ResolvedStatusBanner | null>(() =>
    resolveActiveBanner(Date.now())
  );
  const [dismissedId, setDismissedId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return window.sessionStorage.getItem(DISMISS_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  // Re-evaluate dynamic schedule-aware status every 60 seconds
  useEffect(() => {
    const tick = () => setBanner(resolveActiveBanner(Date.now()));
    const intervalId = window.setInterval(tick, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (!banner) return null;

  const isDismissed = dismissedId === banner.id;
  const styles = TONE_CLASSES[banner.tone];

  const handleDismiss = () => {
    setDismissedId(banner.id);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, banner.id);
    } catch {
      // Ignore sessionStorage restrictions
    }
  };

  const handleReopen = () => {
    setDismissedId(null);
    try {
      window.sessionStorage.removeItem(DISMISS_STORAGE_KEY);
    } catch {
      // Ignore sessionStorage restrictions
    }
  };

  const BadgeIcon = banner.pulse ? Radio : banner.mode === 'manual' ? Bell : Sparkles;

  return (
    <>
      <AnimatePresence initial={false}>
        {!isDismissed && (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className={`relative w-full transition-colors ${styles.bar}`}
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-8">
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-left">
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] ${styles.badge}`}
                >
                  {banner.pulse ? (
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      <span
                        className={`animate-beacon-pulse absolute inline-flex h-full w-full rounded-full ${styles.dot}`}
                      />
                      <span
                        className={`relative inline-flex h-1.5 w-1.5 rounded-full ${styles.dot}`}
                      />
                    </span>
                  ) : (
                    <BadgeIcon className="h-2.5 w-2.5" aria-hidden="true" />
                  )}
                  {banner.badge}
                </span>

                <p className={`truncate text-xs font-medium sm:text-[12.5px] ${styles.text}`}>
                  {banner.message}
                  {banner.detail && (
                    <span className={`ml-2 hidden font-normal lg:inline ${styles.detail}`}>
                      — {banner.detail}
                    </span>
                  )}
                </p>

                {banner.ctaLabel && banner.ctaHref && (
                  <a
                    href={banner.ctaHref}
                    className={`inline-flex shrink-0 items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] underline underline-offset-4 transition-colors ${styles.cta}`}
                  >
                    {banner.ctaLabel}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Minimize event status banner"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${styles.dismiss}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discreet reopen chip when banner is minimized */}
      <AnimatePresence>
        {isDismissed && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleReopen}
            aria-label="Show event status update"
            className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#B89658]/55 bg-[#FFFDF9]/95 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#5D6B52] shadow-[0_12px_28px_-12px_rgba(44,38,33,0.28)] backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-[#5D6B52]"
          >
            {banner.pulse ? (
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-beacon-pulse absolute inline-flex h-full w-full rounded-full bg-[#B89658]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5D6B52]" />
              </span>
            ) : (
              <Sparkles className="h-3 w-3 text-[#B89658]" aria-hidden="true" />
            )}
            <span>{banner.badge}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
