import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DoorOpen, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { BotanicalCorner, ChandelierMotif, MonogramSeal } from './Ornaments';

/**
 * Deterministic 6-phase state machine matching the Wedding Entrance Animation Flow:
 * doors_closed -> doors_opening -> balcony_reveal -> varmimala_exchange -> floral_reveal -> complete
 */
type EntrancePhase =
  | 'doors_closed'
  | 'doors_opening'
  | 'balcony_reveal'
  | 'varmimala_exchange'
  | 'floral_reveal'
  | 'complete';

interface PalaceEntranceProps {
  /** Incrementing signal from the footer "Replay Entrance" button */
  replayToken: number;
}

const SESSION_SEEN_KEY = 'ss_palace_intro_seen_v2';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  color: string;
  accent: string;
  delay: string;
  dur: string;
  txStart: string;
  txEnd: string;
  rotStart: string;
  rotEnd: string;
}

/**
 * Full-height ornate royal palace door panel rendered in champagne cream,
 * warm ivory, antique gold inlays, botanical sage lotus crest, and brass knocker.
 */
const RoyalDoorPanel: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const isLeft = side === 'left';
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-b from-[#FAF5EC] via-[#EFE5D4] to-[#E2D2B8] shadow-[inset_0_0_70px_rgba(148,116,58,0.16)] ${
        isLeft
          ? 'border-r border-[#B89658]/80'
          : 'border-l border-[#B89658]/80'
      }`}
    >
      {/* Subtle vertical fluted silk/panel grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(184,150,88,0.09) 0px, rgba(184,150,88,0.09) 1px, transparent 1px, transparent 34px)',
        }}
        aria-hidden="true"
      />

      {/* Outer antique gold palace molding */}
      <div className="pointer-events-none absolute inset-3 sm:inset-6 md:inset-8 border border-[#B89658]/60">
        <div className="absolute inset-1.5 sm:inset-2.5 flex flex-col justify-between gap-4 border border-[#C9AC72]/45 p-3 sm:p-6">
          {/* Upper carved arched panel */}
          <div className="relative h-[48%] w-full rounded-t-[180px] border border-[#B89658]/55 bg-[#FFFDF9]/52 shadow-[inset_0_6px_28px_rgba(154,121,64,0.12)]">
            <div className="absolute inset-2 sm:inset-3 flex items-center justify-center rounded-t-[170px] border border-[#C9AC72]/40">
              <svg viewBox="0 0 96 96" className="h-14 w-14 opacity-80 sm:h-20 sm:w-20" fill="none">
                <circle cx="48" cy="48" r="38" stroke="#B89658" strokeWidth="1" />
                <circle cx="48" cy="48" r="28" stroke="#C9AC72" strokeWidth="0.7" strokeDasharray="3 3" />
                <path
                  d="M48 16 L62 48 L48 80 L34 48 Z"
                  stroke="#5D6B52"
                  strokeWidth="1"
                  fill="#5D6B52"
                  fillOpacity="0.14"
                />
                <path
                  d="M16 48 L48 34 L80 48 L48 62 Z"
                  stroke="#B89658"
                  strokeWidth="0.9"
                  fill="#C9AC72"
                  fillOpacity="0.12"
                />
                <circle cx="48" cy="48" r="5" fill="#B89658" />
              </svg>
            </div>
          </div>

          {/* Lower carved geometric medallion panel */}
          <div className="relative h-[44%] w-full border border-[#B89658]/55 bg-[#FFFDF9]/42 shadow-[inset_0_6px_24px_rgba(154,121,64,0.12)]">
            <div className="absolute inset-2 sm:inset-3 flex items-center justify-center border border-[#C9AC72]/40">
              <div className="flex h-12 w-12 rotate-45 items-center justify-center border border-[#B89658]/60 bg-[#EFE6D8]/75 sm:h-16 sm:w-16">
                <div className="h-5 w-5 rounded-full border border-[#5D6B52]/55 bg-[#5D6B52]/18 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ornate Antique Brass Ring Knocker aligned near center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? 'right-4 sm:right-8 md:right-12' : 'left-4 sm:left-8 md:left-12'
        }`}
        aria-hidden="true"
      >
        <div className="relative flex flex-col items-center">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#96763F] bg-gradient-to-br from-[#F0DAB0] via-[#C9AC72] to-[#96763F] shadow-[0_8px_18px_rgba(44,38,33,0.3)] sm:h-11 sm:w-11">
            <span className="h-2.5 w-2.5 rounded-full border border-[#96763F] bg-[#FAF6F0]/90 sm:h-3.5 sm:w-3.5" />
          </span>
          <span className="-mt-3 h-10 w-10 rounded-full border-[3px] border-[#B89658] shadow-[0_6px_14px_rgba(44,38,33,0.22)] sm:h-12 sm:w-12" />
        </div>
      </div>
    </div>
  );
};

/**
 * Full-screen Grand Palace Balcony & Couple Scene (z-index: 10), revealed as the doors part.
 * Includes the illuminated jharokha gallery, Siddhesh & Sakshi standing together,
 * animated vermilion glow, and the floating Varmimala (garland) layer (z-index: 20).
 */
const BalconyAndCoupleScene: React.FC<{
  exchangeActive: boolean;
}> = ({ exchangeActive }) => (
  <div className="balcony-scene-layer flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5E8CE] via-[#F5EFE6] to-[#E8DAC2]">
    {/* Soft chandelier halo */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 68% 60% at 50% 34%, rgba(255, 250, 232, 0.92) 0%, rgba(239, 214, 158, 0.42) 45%, rgba(245, 239, 230, 0) 80%)',
      }}
      aria-hidden="true"
    />

    {/* Botanical corner framing */}
    <div className="pointer-events-none absolute -top-2 -left-2 w-40 opacity-75 sm:w-56 md:w-72">
      <BotanicalCorner />
    </div>
    <div className="pointer-events-none absolute -top-2 -right-2 w-40 opacity-75 sm:w-56 md:w-72">
      <BotanicalCorner flipX />
    </div>

    {/* Chandelier hanging above the balcony */}
    <div className="pointer-events-none absolute top-0 left-1/2 w-52 -translate-x-1/2 opacity-90 sm:w-72">
      <ChandelierMotif />
    </div>

    {/* Upper Palace Gallery & Couple Composition */}
    <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-4 pt-20 sm:pt-24">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#96763F] sm:text-xs">
        {weddingConfig.couple.groomFull} &amp; {weddingConfig.couple.brideFull}
      </p>

      <div className="relative w-full max-w-[520px]">
        <svg
          viewBox="0 0 460 270"
          className="h-auto w-full overflow-visible drop-shadow-[0_24px_44px_rgba(44,38,33,0.16)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Palace balcony with Siddhesh and Sakshi exchanging vermilion and varmimala garlands"
        >
          <defs>
            <linearGradient id="balconyInnerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF5DF" />
              <stop offset="55%" stopColor="#F5E5C4" />
              <stop offset="100%" stopColor="#E9D3AD" />
            </linearGradient>
            <linearGradient id="goldFrameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#96763F" />
              <stop offset="50%" stopColor="#DAC083" />
              <stop offset="100%" stopColor="#B89658" />
            </linearGradient>
            <radialGradient id="vermilionAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D14635" stopOpacity="0.92" />
              <stop offset="48%" stopColor="#E89A64" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F5DFAB" stopOpacity="0" />
            </radialGradient>
            <clipPath id="balconyGalleryClip">
              <path d="M52 224 V108 C52 44, 134 18, 230 18 C326 18, 408 44, 408 108 V224 Z" />
            </clipPath>
          </defs>

          {/* Outer Palace Jharokha Arch */}
          <path
            d="M30 228 V100 C30 24, 128 2, 230 2 C332 2, 430 24, 430 100 V228 Z"
            fill="#FAF6F0"
            stroke="url(#goldFrameGrad)"
            strokeWidth="2.4"
          />
          <path
            d="M42 226 V104 C42 35, 132 12, 230 12 C328 12, 418 35, 418 104 V226 Z"
            fill="#FFFDF9"
            stroke="#C9AC72"
            strokeWidth="1"
          />

          <g clipPath="url(#balconyGalleryClip)">
            <rect x="46" y="14" width="368" height="214" fill="url(#balconyInnerGrad)" />

            {/* Scalloped inner gallery arch */}
            <path
              d="M72 224 V114 C72 60, 142 34, 230 34 C318 34, 388 60, 388 114 V224"
              stroke="#B89658"
              strokeWidth="0.9"
              strokeOpacity="0.42"
            />

            {/* Hanging warm palace lanterns */}
            {[114, 230, 346].map((lx, i) => (
              <g key={lx}>
                <line
                  x1={lx}
                  y1="18"
                  x2={lx}
                  y2={i === 1 ? '48' : '64'}
                  stroke="#B89658"
                  strokeWidth="1"
                />
                <circle
                  cx={lx}
                  cy={i === 1 ? 56 : 72}
                  r={exchangeActive ? 24 : 16}
                  fill="#FBE2A2"
                  opacity={exchangeActive ? 0.42 : 0.28}
                  style={{ transition: 'opacity 700ms ease, r 700ms ease' }}
                />
                <path
                  d={`M${lx - 5} ${i === 1 ? 52 : 68} H${lx + 5} L${lx + 7} ${i === 1 ? 62 : 78} H${lx - 7} Z`}
                  fill="#FCE7A8"
                  stroke="#96763F"
                  strokeWidth="0.9"
                />
              </g>
            ))}

            {/* Botanical sage foliage garlands draped inside gallery corners */}
            <path d="M56 76 Q100 84 128 116" stroke="#5D6B52" strokeWidth="1.3" strokeOpacity="0.52" />
            <path d="M404 76 Q360 84 332 116" stroke="#5D6B52" strokeWidth="1.3" strokeOpacity="0.52" />
            {[
              { x: 74, y: 81, r: -18 },
              { x: 96, y: 92, r: 22 },
              { x: 116, y: 106, r: -14 },
              { x: 386, y: 81, r: 18 },
              { x: 364, y: 92, r: -22 },
              { x: 344, y: 106, r: 14 },
            ].map((leaf, i) => (
              <ellipse
                key={i}
                cx={leaf.x}
                cy={leaf.y}
                rx="10"
                ry="3.8"
                transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
                fill="#5D6B52"
                fillOpacity="0.34"
              />
            ))}

            {/* Groom Figure — Siddhesh (left, facing Sakshi) */}
            <g
              style={{
                transform: exchangeActive ? 'translateX(14px)' : 'translateX(0px)',
                transition: 'transform 1050ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Ivory sherwani */}
              <path
                d="M156 226 L163 160 C166 146, 178 139, 192 139 C205 139, 215 147, 216 161 L220 226 Z"
                fill="#FFFDF9"
                stroke="#B89658"
                strokeWidth="1.3"
              />
              <path d="M196 140 V224" stroke="#C9AC72" strokeWidth="1.3" />
              {/* Sage-olive stole with gold trim */}
              <path
                d="M172 144 C186 166, 200 176, 214 185 L217 199 C198 189, 178 175, 165 158 Z"
                fill="#5D6B52"
                fillOpacity="0.78"
                stroke="#B89658"
                strokeWidth="0.7"
              />
              {/* Head */}
              <circle cx="192" cy="118" r="14" fill="#E9D3BE" stroke="#96763F" strokeWidth="0.9" />
              {/* Champagne royal safa */}
              <path
                d="M176 116 C176 100, 190 92, 203 97 C210 100, 211 107, 207 112 C197 106, 184 109, 176 116 Z"
                fill="#EFE6D8"
                stroke="#B89658"
                strokeWidth="1.2"
              />
              <path d="M201 99 L205 88 L208 99" stroke="#B89658" strokeWidth="1.1" fill="#F4DFAC" />
              {/* Cross-browser shoulder-pivoting arm applying vermilion */}
              <g
                style={{
                  transformOrigin: '204px 154px',
                  transform: exchangeActive ? 'rotate(-62deg)' : 'rotate(0deg)',
                  transition: 'transform 1050ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <path d="M204 154 Q224 156 244 150" stroke="#FFFDF9" strokeWidth="8.5" strokeLinecap="round" />
                <path d="M204 154 Q224 156 244 150" stroke="#B89658" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="246" cy="149.5" r="3.6" fill="#E9D3BE" stroke="#96763F" strokeWidth="0.65" />
              </g>
            </g>

            {/* Bride Figure — Sakshi (right, facing Siddhesh) */}
            <g
              style={{
                transform: exchangeActive ? 'translateX(-14px)' : 'translateX(0px)',
                transition: 'transform 1050ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Flowing champagne silk odhani / veil */}
              <path
                d="M270 104 C295 102, 312 126, 320 166 L328 226 H270 Z"
                fill="#F5EFE6"
                fillOpacity="0.94"
                stroke="#C9AC72"
                strokeWidth="1.1"
              />
              {/* Bridal saree / lehenga silhouette */}
              <path
                d="M248 226 L254 162 C256 149, 264 142, 276 142 C288 142, 297 150, 300 164 L310 226 Z"
                fill="#FAF6F0"
                stroke="#B89658"
                strokeWidth="1.3"
              />
              <path d="M254 178 C272 167, 287 158, 298 151" stroke="#B89658" strokeWidth="1.5" />
              <path d="M252 192 C271 180, 288 171, 302 164" stroke="#B84A39" strokeWidth="1.1" strokeOpacity="0.58" />
              {/* Head */}
              <circle cx="272" cy="121" r="13.5" fill="#E9D3BE" stroke="#96763F" strokeWidth="0.9" />
              {/* Hair bun & jasmine gajra */}
              <path
                d="M263 114 C268 103, 284 104, 287 119 C287 125, 284 129, 281 130 C280 120, 275 113, 263 114 Z"
                fill="#3B302A"
              />
              <circle cx="288" cy="121" r="5.6" fill="#3B302A" />
              <path
                d="M285 114 C291 114, 293 123, 287 127"
                stroke="#FFFDF9"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="0.1 3.2"
              />
              {/* Maang tikka & luminous vermilion sindoor */}
              <circle cx="262" cy="112" r="1.6" fill="#C9AC72" />
              <circle
                cx="263"
                cy="111.5"
                r={exchangeActive ? 3 : 0.9}
                fill="#C84534"
                opacity={exchangeActive ? 0.98 : 0.45}
                style={{ transition: 'r 700ms ease 550ms, opacity 700ms ease 550ms' }}
              />
            </g>

            {/* Vermilion glow bloom at Sakshi's hairline */}
            <g
              style={{
                opacity: exchangeActive ? 1 : 0,
                transform: exchangeActive ? 'scale(1)' : 'scale(0.35)',
                transformOrigin: '246px 111px',
                transition: 'opacity 700ms ease 450ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) 450ms',
              }}
            >
              <circle cx="246" cy="111" r="28" fill="url(#vermilionAura)" />
              <circle cx="246" cy="111" r="3.4" fill="#C84534" />
              <circle cx="246" cy="111" r="7" stroke="#F4DFAC" strokeWidth="1" opacity="0.88" />
            </g>

            {/* Floor trim */}
            <rect x="44" y="220" width="372" height="8" fill="#DFD0B1" />
          </g>

          {/* Ornate Jharokha Balcony Balustrade */}
          <rect
            x="24"
            y="218"
            width="412"
            height="42"
            rx="4"
            fill="#FAF6F0"
            stroke="url(#goldFrameGrad)"
            strokeWidth="2"
          />
          <rect x="24" y="218" width="412" height="8" fill="#EFE6D8" stroke="#B89658" strokeWidth="1" />
          <rect x="24" y="252" width="412" height="8" fill="#EFE6D8" stroke="#B89658" strokeWidth="1" />
          {Array.from({ length: 14 }).map((_, idx) => {
            const bx = 42 + idx * 27.5;
            return (
              <path
                key={bx}
                d={`M${bx} 251 V236 C${bx} 229, ${bx + 14} 229, ${bx + 14} 236 V251 Z`}
                fill="#EFE6D8"
                stroke="#C9AC72"
                strokeWidth="0.9"
              />
            );
          })}
        </svg>

        {/* Z-INDEX 20: Varmimala (Garland) Exchange Arc Layer */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          style={{ paddingTop: '6%' }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 180 120"
            className="varmimala-garland h-24 w-36 drop-shadow-[0_10px_20px_rgba(184,74,57,0.22)] sm:h-28 sm:w-44"
            fill="none"
          >
            {/* Garland draped floral cord */}
            <path
              d="M36 22 C44 82, 74 102, 90 102 C106 102, 136 82, 144 22"
              stroke="#B89658"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Alternating jasmine ivory, antique gold, muted sage leaves & rose-vermilion blossoms */}
            {[
              { x: 39, y: 34, c: '#FFFDF9', r: 6.5 },
              { x: 46, y: 50, c: '#D8B978', r: 6 },
              { x: 55, y: 66, c: '#C84534', r: 6.2 },
              { x: 66, y: 80, c: '#FFFDF9', r: 6.5 },
              { x: 78, y: 92, c: '#D8B978', r: 6 },
              { x: 90, y: 96, c: '#C84534', r: 7.5 },
              { x: 102, y: 92, c: '#D8B978', r: 6 },
              { x: 114, y: 80, c: '#FFFDF9', r: 6.5 },
              { x: 125, y: 66, c: '#C84534', r: 6.2 },
              { x: 134, y: 50, c: '#D8B978', r: 6 },
              { x: 141, y: 34, c: '#FFFDF9', r: 6.5 },
            ].map((b, i) => (
              <g key={i}>
                <circle cx={b.x} cy={b.y} r={b.r} fill={b.c} stroke="#B89658" strokeWidth="0.9" />
                <circle cx={b.x} cy={b.y} r={b.r * 0.34} fill="#F8E7BA" opacity="0.8" />
              </g>
            ))}
            {/* Small botanical sage leaves nestled along the garland */}
            <ellipse cx="48" cy="42" rx="6" ry="2.6" transform="rotate(35 48 42)" fill="#5D6B52" fillOpacity="0.7" />
            <ellipse cx="132" cy="42" rx="6" ry="2.6" transform="rotate(-35 132 42)" fill="#5D6B52" fillOpacity="0.7" />
          </svg>
        </div>
      </div>

      {/* Refined Phase Caption */}
      <div className="mt-5 min-h-[3.2rem] text-center">
        <AnimatePresence mode="wait">
          {exchangeActive ? (
            <motion.div
              key="varmimala-caption"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45 }}
            >
              <p className="inline-flex items-center gap-2 font-serif text-lg italic text-[#5D6B52] sm:text-2xl">
                <Sparkles className="h-4 w-4 text-[#C84534]" aria-hidden="true" />
                Vermilion &amp; Varmimala — Two Souls United
                <Sparkles className="h-4 w-4 text-[#B89658]" aria-hidden="true" />
              </p>
              <p
                className="mt-1 text-xs text-[#96763F]"
                style={{ fontFamily: 'var(--font-devanagari)' }}
              >
                शुभ विवाह · {weddingConfig.date.marathiDate}
              </p>
            </motion.div>
          ) : (
            <motion.p
              key="balcony-caption"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="font-serif text-lg italic text-[#6E6256] sm:text-xl"
            >
              Welcome to the palace celebration of{' '}
              <span className="text-[#5D6B52]">Siddhesh &amp; Sakshi</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  </div>
);

/**
 * Lush overlapping flower petal cascade (z-index: 40) that sweeps over the balcony
 * and clears seamlessly into the main wedding homepage.
 */
const FloralOverlapCurtain: React.FC<{ petals: PetalSpec[] }> = ({ petals }) => (
  <div className="floral-curtain-layer" aria-hidden="true">
    {/* Soft champagne & rose blush wash that smoothly clears via opacity */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(255, 253, 249, 0.72) 0%, rgba(245, 233, 212, 0.56) 52%, rgba(232, 218, 194, 0.25) 100%)',
      }}
    />

    {petals.map((p) => (
      <svg
        key={p.id}
        viewBox="0 0 36 44"
        className="petal-drop"
        style={
          {
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.2}px`,
            '--delay': p.delay,
            '--dur': p.dur,
            '--tx-start': p.txStart,
            '--tx-end': p.txEnd,
            '--rot-start': p.rotStart,
            '--rot-end': p.rotEnd,
          } as React.CSSProperties
        }
        fill="none"
      >
        <path
          d="M18 2 C30 8, 35 22, 28 34 C23 41, 13 41, 8 34 C1 22, 6 8, 18 2 Z"
          fill={p.color}
          stroke={p.accent}
          strokeWidth="0.9"
        />
        <path d="M18 6 C17 18, 17 28, 18 37" stroke={p.accent} strokeWidth="0.6" strokeOpacity="0.45" />
      </svg>
    ))}
  </div>
);

export const PalaceEntrance: React.FC<PalaceEntranceProps> = ({ replayToken }) => {
  const [phase, setPhase] = useState<EntrancePhase>(() => {
    if (typeof window === 'undefined') return 'complete';
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has('intro') || params.has('replay')) {
        window.sessionStorage.removeItem(SESSION_SEEN_KEY);
        return 'doors_closed';
      }
      return window.sessionStorage.getItem(SESSION_SEEN_KEY) ? 'complete' : 'doors_closed';
    } catch {
      return 'doors_closed';
    }
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timersRef = useRef<number[]>([]);
  const doorTransitionedRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Clear pending timers only on unmount (never mid-choreography!)
  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Footer "Replay Entrance" button trigger
  useEffect(() => {
    if (replayToken === 0) return;
    clearTimers();
    doorTransitionedRef.current = false;
    try {
      window.sessionStorage.removeItem(SESSION_SEEN_KEY);
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhase('doors_closed');
  }, [replayToken]);

  const isActive = phase !== 'complete';

  // Lock body scroll & listen for Escape while entrance overlay is mounted
  useEffect(() => {
    if (!isActive) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearTimers();
        try {
          window.sessionStorage.setItem(SESSION_SEEN_KEY, '1');
        } catch {
          // Ignore storage errors
        }
        setPhase('complete');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isActive]);

  // Lush overlapping palette-harmonized flower petals (champagne, ivory, antique gold, muted sage, vermilion rose)
  const petals = useMemo<PetalSpec[]>(() => {
    const swatches = [
      { color: '#FFFDF9', accent: '#D8CBB6' }, // Ivory jasmine
      { color: '#F5EFE6', accent: '#C9AC72' }, // Champagne cream
      { color: '#E8CF96', accent: '#B89658' }, // Antique gold
      { color: '#D67B6A', accent: '#B84A39' }, // Soft vermilion rose
      { color: '#B7C1AD', accent: '#5D6B52' }, // Botanical sage leaf
      { color: '#F4DFB0', accent: '#C9AC72' }, // Marigold champagne
    ];
    return Array.from({ length: 42 }).map((_, i) => {
      const swatch = swatches[i % swatches.length];
      return {
        id: i,
        left: `${(i * 2.45 + (i % 3) * 1.1) % 98}%`,
        size: 18 + (i % 4) * 9,
        color: swatch.color,
        accent: swatch.accent,
        delay: `${((i % 9) * 0.085).toFixed(2)}s`,
        dur: `${(1.25 + (i % 4) * 0.22).toFixed(2)}s`,
        txStart: `${((i % 5) - 2) * 16}px`,
        txEnd: `${((i % 7) - 3) * 28}px`,
        rotStart: `${((i * 23) % 120) - 60}deg`,
        rotEnd: `${((i * 41) % 240) + 90}deg`,
      };
    });
  }, []);

  const finishIntro = () => {
    clearTimers();
    try {
      window.sessionStorage.setItem(SESSION_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setPhase('complete');
  };

  const advanceToBalcony = () => {
    if (doorTransitionedRef.current) return;
    doorTransitionedRef.current = true;
    clearTimers();

    // Phase 3: Balcony Reveal & Couple
    setPhase('balcony_reveal');
    // Phase 4: Vermilion & Varmimala Exchange
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('varmimala_exchange');
      }, 650)
    );
    // Phase 5: Floral Overlap Curtain
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('floral_reveal');
      }, 2850)
    );
    // Phase 6: Unmount overlay & reveal homepage seamlessly
    timersRef.current.push(
      window.setTimeout(() => {
        finishIntro();
      }, 4550)
    );
  };

  const handleOpenDoor = () => {
    if (phase !== 'doors_closed') return;
    clearTimers();
    doorTransitionedRef.current = false;

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    // Phase 2: Doors swing open in 3D perspective
    setPhase('doors_opening');
    // Fallback timer in case CSS onAnimationEnd is throttled
    timersRef.current.push(window.setTimeout(advanceToBalcony, 1750));
  };

  if (phase === 'complete') return null;

  return (
    <div
      className={`entrance-overlay phase-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding palace door entrance for Siddhesh Shirsath and Sakshi Sonawane"
    >
      {/* LAYER 10 (+ LAYER 20 garland): Grand Palace Balcony & Couple (revealed behind doors) */}
      <BalconyAndCoupleScene
        exchangeActive={phase === 'varmimala_exchange' || phase === 'floral_reveal'}
      />

      {/* LAYER 30: Full-Screen Ornate Royal Palace Doors & "Open Palace Door" CTA */}
      <div className="palace-doors-layer">
        <div
          className="palace-door palace-door-left"
          onAnimationEnd={(e) => {
            if (e.animationName === 'palaceSwingLeft' && phase === 'doors_opening') {
              advanceToBalcony();
            }
          }}
        >
          <RoyalDoorPanel side="left" />
        </div>
        <div className="palace-door palace-door-right">
          <RoyalDoorPanel side="right" />
        </div>

        {/* Centered CTA Medallion on closed palace doors */}
        <AnimatePresence>
          {phase === 'doors_closed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-30 flex items-center justify-center p-5"
            >
              {/* Soft outer botanical sprigs hugging the entrance viewport */}
              <div className="pointer-events-none absolute -top-3 -left-3 w-40 opacity-85 sm:w-56 md:w-72">
                <BotanicalCorner />
              </div>
              <div className="pointer-events-none absolute -top-3 -right-3 w-40 opacity-85 sm:w-56 md:w-72">
                <BotanicalCorner flipX />
              </div>

              <div className="gold-double-frame flex w-full max-w-sm flex-col items-center rounded-3xl bg-[#FFFDF9]/95 px-7 py-8 text-center shadow-[0_32px_80px_-24px_rgba(44,38,33,0.34)] backdrop-blur-sm sm:px-9 sm:py-10">
                <MonogramSeal className="h-14 w-14 sm:h-16 sm:w-16" text="S&S" />
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B89658]">
                  Together with their families
                </p>
                <h2 className="mt-2 font-script text-4xl leading-tight text-[#5D6B52] sm:text-5xl">
                  {weddingConfig.couple.groomFirst}{' '}
                  <span className="text-[0.82em] text-[#B89658]">&amp;</span>{' '}
                  {weddingConfig.couple.brideFirst}
                </h2>
                <p className="mt-1 font-serif text-sm tracking-[0.24em] text-[#2C2621]">
                  {weddingConfig.date.displayDate}
                </p>

                <button
                  type="button"
                  onClick={handleOpenDoor}
                  className="hover-lift mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#5D6B52] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFFDF9] shadow-[0_12px_28px_-10px_rgba(93,107,82,0.85)] transition-colors hover:bg-[#4A5641]"
                >
                  <DoorOpen className="h-4 w-4" />
                  Open Palace Door
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* LAYER 40: Lush Overlapping Flower Petal Cascade */}
      <FloralOverlapCurtain petals={petals} />

      {/* Subtle Skip Intro button (always reachable until reveal finishes) */}
      {phase !== 'floral_reveal' && (
        <button
          type="button"
          onClick={finishIntro}
          className="fixed top-4 right-4 z-[60] rounded-full border border-[#B89658]/50 bg-[#FFFDF9]/90 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6E6256] shadow-sm backdrop-blur-sm transition-colors hover:border-[#5D6B52] hover:text-[#2C2621] sm:top-6 sm:right-6"
        >
          Skip Intro
        </button>
      )}
    </div>
  );
};
