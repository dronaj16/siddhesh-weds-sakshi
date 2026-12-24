import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { type Language, weddingConfig } from '../data/weddingConfig';
import { GoldDivider, LeafAccent, MonogramSeal } from './Ornaments';

export const InvitationStory: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const invite = weddingConfig.invitation[lang];

  return (
    <section id="invitation" className="relative bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Formal Invitation Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="gold-double-frame mx-auto max-w-3xl rounded-3xl bg-[#FFFDF9] px-6 py-12 text-center shadow-[0_24px_60px_-30px_rgba(44,38,33,0.14)] sm:px-14 sm:py-16"
        >
          {/* Language Switcher (English / Marathi) */}
          <div className="mb-8 flex justify-center">
            <div
              className="inline-flex items-center gap-1 rounded-full border border-[#B89658]/35 bg-[#F5EFE6] p-1"
              role="group"
              aria-label="Invitation language"
            >
              <span className="hidden items-center pl-2.5 pr-1 text-[#B89658] sm:inline-flex">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all ${
                  lang === 'en'
                    ? 'bg-[#5D6B52] text-[#FFFDF9] shadow-xs'
                    : 'text-[#6E6256] hover:text-[#2C2621]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('mr')}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                  lang === 'mr'
                    ? 'bg-[#5D6B52] text-[#FFFDF9] shadow-xs'
                    : 'text-[#6E6256] hover:text-[#2C2621]'
                }`}
                style={{ fontFamily: 'var(--font-devanagari)' }}
              >
                मराठी
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <MonogramSeal className="h-16 w-16" text="S&S" />
          </div>

          <p className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5D6B52]">
            <LeafAccent className="h-3.5 w-3.5 text-[#5D6B52]" />
            <span>{lang === 'en' ? 'Cordially Invited' : 'सस्नेह निमंत्रण'}</span>
            <LeafAccent className="h-3.5 w-3.5 scale-x-[-1] text-[#5D6B52]" />
          </p>

          <h2
            className="mt-3 text-3xl font-medium tracking-wide text-[#2C2621] sm:text-4xl"
            style={{
              fontFamily: lang === 'mr' ? 'var(--font-devanagari)' : 'var(--font-serif)',
            }}
          >
            {invite.heading}
          </h2>

          <GoldDivider className="my-6" compact />

          <div
            className={`mx-auto max-w-xl space-y-4 text-[15px] leading-[1.85] text-[#6E6256] sm:text-base ${
              lang === 'mr' ? 'leading-[1.95]' : ''
            }`}
            style={{
              fontFamily: lang === 'mr' ? 'var(--font-devanagari)' : 'var(--font-sans)',
            }}
          >
            <p className="font-medium text-[#2C2621]">{invite.greeting}</p>
            {invite.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <p
              className="text-sm italic text-[#6E6256]"
              style={{
                fontFamily: lang === 'mr' ? 'var(--font-devanagari)' : 'var(--font-serif)',
              }}
            >
              {invite.closing}
            </p>
            <p
              className={`mt-2 text-[#5D6B52] ${
                lang === 'mr' ? 'text-2xl font-medium' : 'font-script text-4xl sm:text-5xl'
              }`}
              style={{
                fontFamily: lang === 'mr' ? 'var(--font-devanagari)' : undefined,
              }}
            >
              {invite.signature}
            </p>
            <p
              className="mt-2 text-xs uppercase tracking-[0.22em] text-[#B89658]"
              style={{
                fontFamily: lang === 'mr' ? 'var(--font-devanagari)' : undefined,
              }}
            >
              {invite.familiesNote}
            </p>
          </div>

          {/* Family Blessings Columns */}
          <div className="mt-12 grid gap-6 border-t border-[#B89658]/25 pt-10 text-left sm:grid-cols-2 sm:gap-8">
            {weddingConfig.familyBlessings.map((family) => (
              <div
                key={family.side}
                className="rounded-2xl border border-[#E7DCCB] bg-[#FAF6F0]/75 p-5 sm:p-6"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B89658]">
                  {family.side}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#2C2621]">
                  {family.surname}
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#2C2621]/90">
                  {family.parents}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6E6256]">
                  {family.grandparents}
                </p>
                <p className="mt-3 font-serif text-sm italic text-[#5D6B52]">{family.note}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Couple's Story Milestones */}
        <div className="mt-24">
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
              Our Journey
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-4xl">
              The Story of <span className="italic text-[#5D6B52]">Siddhesh &amp; Sakshi</span>
            </h2>
            <GoldDivider className="mt-5" compact />
          </div>

          <div className="relative mx-auto mt-14 max-w-4xl">
            {/* Vertical gold spine on desktop / left spine on mobile */}
            <div
              className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-transparent via-[#B89658]/55 to-transparent md:left-1/2 md:-translate-x-1/2"
              aria-hidden="true"
            />

            <div className="space-y-8 sm:space-y-10">
              {weddingConfig.storyMilestones.map((milestone, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, delay: index * 0.06 }}
                    className={`relative flex items-start md:items-center ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Node dot */}
                    <span
                      className="absolute top-6 left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#B89658] bg-[#FAF6F0] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                      aria-hidden="true"
                    />

                    {/* Card */}
                    <div
                      className={`ml-10 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
                        isEven ? 'md:text-right' : 'md:text-left'
                      }`}
                    >
                      <div className="rounded-2xl border border-[#B89658]/28 bg-[#FFFDF9] p-6 shadow-[0_14px_34px_-24px_rgba(44,38,33,0.16)] transition-colors hover:border-[#B89658]/55">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B89658]">
                          {milestone.year}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#2C2621]">
                          {milestone.title}
                        </h3>
                        <p className="mt-0.5 font-serif text-sm italic text-[#5D6B52]">
                          {milestone.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#6E6256]">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
