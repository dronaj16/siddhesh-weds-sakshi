import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { EventStatusBanner } from './EventStatusBanner';

const NAV_LINKS = [
  { label: 'Invitation', href: '#invitation' },
  { label: 'Timeline', href: '#events' },
  { label: 'Dress Code', href: '#style-guide' },
  { label: 'Venue', href: '#venue' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Wishes', href: '#wishes' },
  { label: 'FAQ', href: '#faq' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40">
        <EventStatusBanner />
        <header
          className={`w-full transition-all duration-500 ${
            scrolled
              ? 'border-b border-[#B89658]/25 bg-[#FAF6F0]/92 py-3 shadow-[0_8px_30px_-20px_rgba(44,38,33,0.18)] backdrop-blur-md'
              : 'bg-transparent py-4 sm:py-5'
          }`}
        >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          {/* Couple Monogram Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-[#2C2621] transition-opacity hover:opacity-80"
            aria-label="Back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B89658]/55 bg-[#FFFDF9]/90 font-serif text-sm italic text-[#5D6B52] transition-colors group-hover:border-[#5D6B52]">
              S&amp;S
            </span>
            <span className="hidden font-serif text-lg tracking-wide text-[#2C2621] sm:inline">
              {weddingConfig.couple.groomFirst} <span className="italic text-[#B89658]">&amp;</span>{' '}
              {weddingConfig.couple.brideFirst}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E6256] transition-colors hover:text-[#5D6B52]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rsvp"
              className="rounded-full bg-[#5D6B52] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9] shadow-sm transition-all hover:bg-[#4A5641]"
            >
              RSVP
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href="#rsvp"
              className="rounded-full bg-[#5D6B52] px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#4A5641]"
            >
              RSVP
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B89658]/45 bg-[#FFFDF9]/90 text-[#2C2621] transition-colors hover:border-[#5D6B52]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2C2621]/30 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="ml-auto flex h-full w-72 max-w-[82vw] flex-col justify-between border-l border-[#B89658]/35 bg-[#FAF6F0] px-7 py-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#B89658]/25 pb-5">
                  <span className="font-serif text-xl italic text-[#5D6B52]">
                    {weddingConfig.couple.groomFirst} &amp; {weddingConfig.couple.brideFirst}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B89658]/40 text-[#2C2621]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-5" aria-label="Mobile navigation">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="border-b border-[#E7DCCB]/70 pb-3 font-serif text-xl text-[#2C2621] transition-colors hover:text-[#5D6B52]"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#rsvp"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-[#5D6B52] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFDF9]"
                  >
                    RSVP Now
                  </a>
                </nav>
              </div>

              <div className="border-t border-[#B89658]/25 pt-5 text-center">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#B89658]">
                  Save the Date
                </p>
                <p className="mt-1 font-serif text-lg tracking-wider text-[#2C2621]">
                  {weddingConfig.date.displayDate}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
