import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DoorOpen, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { BotanicalCorner } from './Ornaments';

type EntranceStage = 'gate' | 'balcony' | 'opening' | 'done';

interface PalaceEntranceProps {
  /** Incrementing signal from the footer "Replay Entrance" button */
  replayToken: number;
}

const SESSION_SEEN_KEY = 'ss_palace_intro_seen_v1';

interface LightParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
}

/**
 * Stylized editorial fine-art SVG balcony scene depicting Siddhesh (groom) & Sakshi (bride)
 * facing each other inside a carved champagne-and-gold palace jharokha gallery.
 */
const BalconyVermilionScene: React.FC<{ illuminated: boolean; exchangeActive: boolean }> = ({
  illuminated,
  exchangeActive,
}) => (
  <div className="relative mx-auto w-full max-w-[440px]">
    {/* Warm radial lantern aura behind the balcony arch */}
    <div
      className="pointer-events-none absolute inset-x-4 -top-4 -bottom-2 rounded-t-[200px] transition-all duration-[1100ms] ease-out"
      style={{
        opacity: illuminated ? 1 : 0.22,
        transform: illuminated ? 'scale(1.04)' : 'scale(0.96)',
        background:
          'radial-gradient(ellipse 68% 65% at 50% 42%, rgba(244, 219, 156, 0.72) 0%, rgba(226, 182, 118, 0.32) 48%, rgba(245, 239, 230, 0) 80%)',
      }}
      aria-hidden="true"
    />

    <svg
      viewBox="0 0 420 210"
      className="relative z-10 h-auto w-full overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Palace balcony illustration showing Siddhesh and Sakshi exchanging vermilion"
    >
      <defs>
        <linearGradient id="balconyBackdrop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={illuminated ? '#FCEFD4' : '#E7DCCB'} />
          <stop offset="65%" stopColor={illuminated ? '#F5E4C3' : '#DCD0BC'} />
          <stop offset="100%" stopColor={illuminated ? '#EAD4AE' : '#CFC2AC'} />
        </linearGradient>
        <linearGradient id="palaceGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A7940" />
          <stop offset="50%" stopColor="#D6BA7C" />
          <stop offset="100%" stopColor="#B89658" />
        </linearGradient>
        <radialGradient id="sindoorGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D64A3B" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E68A5C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5D796" stopOpacity="0" />
        </radialGradient>
        <clipPath id="jharokhaArchClip">
          <path d="M56 172 V88 C56 38, 128 18, 210 18 C292 18, 364 38, 364 88 V172 Z" />
        </clipPath>
      </defs>

      {/* Outer ornamental palace gallery arch frame */}
      <path
        d="M36 176 V82 C36 22, 122 4, 210 4 C298 4, 384 22, 384 82 V176 Z"
        fill="#FAF6F0"
        stroke="url(#palaceGold)"
        strokeWidth="2"
      />
      <path
        d="M46 174 V85 C46 31, 126 12, 210 12 C294 12, 374 31, 374 85 V174 Z"
        fill="#FFFDF9"
        stroke="#C9AC72"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />

      {/* Inner arched gallery interior */}
      <g clipPath="url(#jharokhaArchClip)">
        <rect
          x="50"
          y="14"
          width="320"
          height="164"
          fill="url(#balconyBackdrop)"
          style={{ transition: 'fill 900ms ease' }}
        />

        {/* Delicate interior scalloped arch tracery */}
        <path
          d="M72 172 V94 C72 52, 136 30, 210 30 C284 30, 348 52, 348 94 V172"
          stroke="#B89658"
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />

        {/* Hanging mini brass lanterns inside the balcony */}
        {[112, 210, 308].map((lx, i) => (
          <g key={lx}>
            <line
              x1={lx}
              y1="18"
              x2={lx}
              y2={i === 1 ? '44' : '56'}
              stroke="#B89658"
              strokeWidth="0.9"
            />
            <circle
              cx={lx}
              cy={i === 1 ? 50 : 62}
              r={illuminated ? 18 : 8}
              fill="#F8DF9C"
              opacity={illuminated ? 0.36 : 0.08}
              style={{ transition: 'opacity 900ms ease, r 900ms ease' }}
            />
            <path
              d={`M${lx - 4} ${i === 1 ? 47 : 59} H${lx + 4} L${lx + 6} ${i === 1 ? 55 : 67} H${lx - 6} Z`}
              fill={illuminated ? '#FCE6A4' : '#DFD0B1'}
              stroke="#B89658"
              strokeWidth="0.8"
            />
          </g>
        ))}

        {/* Soft botanical sage draped corner vines inside the balcony */}
        <path
          d="M58 66 Q94 74 114 98"
          stroke="#5D6B52"
          strokeWidth="1.2"
          strokeOpacity="0.48"
        />
        <path
          d="M362 66 Q326 74 306 98"
          stroke="#5D6B52"
          strokeWidth="1.2"
          strokeOpacity="0.48"
        />
        {[
          { x: 74, y: 71, r: -18 },
          { x: 92, y: 79, r: 24 },
          { x: 106, y: 90, r: -12 },
          { x: 346, y: 71, r: 18 },
          { x: 328, y: 79, r: -24 },
          { x: 314, y: 90, r: 12 },
        ].map((l, idx) => (
          <ellipse
            key={idx}
            cx={l.x}
            cy={l.y}
            rx="8"
            ry="3.2"
            transform={`rotate(${l.r} ${l.x} ${l.y})`}
            fill="#5D6B52"
            fillOpacity="0.34"
          />
        ))}

        {/* Stylized Editorial Groom Figure — Siddhesh (facing right) */}
        <g
          style={{
            transform: exchangeActive ? 'translateX(14px)' : 'translateX(0px)',
            transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Sherwani & shoulder drape (shawl/stole in muted sage-gold) */}
          <path
            d="M148 176 L154 128 C156 118, 166 112, 176 112 C185 112, 193 118, 194 128 L198 176 Z"
            fill="#FFFDF9"
            stroke="#B89658"
            strokeWidth="1.2"
          />
          {/* Gold sherwani placket & collar */}
          <path d="M180 112 V174" stroke="#C9AC72" strokeWidth="1.2" />
          {/* Heritage sage-olive stole draped gently */}
          <path
            d="M161 116 C172 134, 184 142, 193 148 L195 159 C180 152, 166 142, 155 128 Z"
            fill="#5D6B52"
            fillOpacity="0.72"
            stroke="#B89658"
            strokeWidth="0.6"
          />
          {/* Head */}
          <circle cx="177" cy="96" r="11.5" fill="#E8D2BE" stroke="#9A7940" strokeWidth="0.8" />
          {/* Classic royal safa (turban) in champagne & antique gold */}
          <path
            d="M164 95 C164 82, 175 76, 186 80 C191 82, 192 88, 189 92 C181 87, 171 89, 164 95 Z"
            fill="#EFE6D8"
            stroke="#B89658"
            strokeWidth="1.1"
          />
          {/* Delicate kalgi ornament on safa */}
          <path d="M184 82 L187 74 L189 82" stroke="#B89658" strokeWidth="1" fill="#F4DFAC" />
          {/* Arm gracefully pivoting at shoulder to lift vermilion toward Sakshi's hairline */}
          <g
            style={{
              transformOrigin: '186px 124px',
              transform: exchangeActive ? 'rotate(-58deg)' : 'rotate(0deg)',
              transition: 'transform 1050ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <path
              d="M186 124 Q202 126 218 122"
              stroke="#FFFDF9"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M186 124 Q202 126 218 122"
              stroke="#B89658"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {/* Delicate hand touching pinch of sindoor */}
            <circle cx="220" cy="121.5" r="3" fill="#E8D2BE" stroke="#9A7940" strokeWidth="0.6" />
          </g>
        </g>

        {/* Stylized Editorial Bride Figure — Sakshi (facing left) */}
        <g
          style={{
            transform: exchangeActive ? 'translateX(-14px)' : 'translateX(0px)',
            transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Flowing bridal odhani / veil behind in champagne silk */}
          <path
            d="M244 86 C264 84, 276 102, 282 132 L288 176 H244 Z"
            fill="#F5EFE6"
            fillOpacity="0.92"
            stroke="#C9AC72"
            strokeWidth="0.95"
          />
          {/* Saree / bridal lehenga silhouette */}
          <path
            d="M224 176 L228 130 C230 120, 236 115, 245 115 C254 115, 262 121, 264 132 L272 176 Z"
            fill="#FAF6F0"
            stroke="#B89658"
            strokeWidth="1.2"
          />
          {/* Subtle antique gold & muted vermilion zari border accent */}
          <path
            d="M229 144 C242 136, 254 128, 263 122"
            stroke="#B89658"
            strokeWidth="1.3"
            strokeOpacity="0.85"
          />
          <path
            d="M227 154 C242 146, 256 138, 266 133"
            stroke="#B84A39"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          {/* Head */}
          <circle cx="243" cy="99" r="11" fill="#E8D2BE" stroke="#9A7940" strokeWidth="0.8" />
          {/* Graceful dark-espresso hair bun with ivory jasmine gajra */}
          <path
            d="M236 93 C240 85, 253 86, 255 98 C255 103, 252 106, 250 107 C250 99, 245 93, 236 93 Z"
            fill="#3B302A"
          />
          <circle cx="256" cy="99" r="4.8" fill="#3B302A" />
          <path
            d="M253 94 C258 94, 260 101, 255 104"
            stroke="#FFFDF9"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="0.1 2.8"
          />
          {/* Delicate maang tikka gold drop on forehead */}
          <circle cx="235" cy="92" r="1.4" fill="#C9AC72" />
          {/* Subtle vermilion bindi / sindoor highlight on Sakshi's hairline */}
          <circle
            cx="236"
            cy="91.5"
            r={exchangeActive ? 2.4 : 0.8}
            fill="#C0392B"
            opacity={exchangeActive ? 0.96 : 0.4}
            style={{ transition: 'r 700ms ease 500ms, opacity 700ms ease 500ms' }}
          />
        </g>

        {/* Luminous Vermilion & Antique Gold Exchange Aura */}
        <g
          style={{
            opacity: exchangeActive ? 1 : 0,
            transform: exchangeActive ? 'scale(1)' : 'scale(0.4)',
            transformOrigin: '220px 92px',
            transition: 'opacity 750ms ease 420ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) 420ms',
          }}
        >
          <circle cx="220" cy="92" r="24" fill="url(#sindoorGlow)" />
          <circle cx="220" cy="92" r="3" fill="#C84534" opacity="0.9" />
          <circle cx="220" cy="92" r="6" stroke="#F4DFAC" strokeWidth="0.9" opacity="0.85" />
        </g>

        {/* Carved Balcony Floor Strip */}
        <rect x="46" y="170" width="328" height="6" fill="#DFD0B1" />
      </g>

      {/* Ornate Jharokha Balcony Balustrade / Railing */}
      <rect
        x="30"
        y="168"
        width="360"
        height="34"
        rx="4"
        fill="#FAF6F0"
        stroke="url(#palaceGold)"
        strokeWidth="1.6"
      />
      <rect x="30" y="168" width="360" height="6" fill="#EFE6D8" stroke="#B89658" strokeWidth="0.9" />
      <rect x="30" y="196" width="360" height="6" fill="#EFE6D8" stroke="#B89658" strokeWidth="0.9" />

      {/* Delicate Balustrade Arch Cutouts */}
      {Array.from({ length: 13 }).map((_, idx) => {
        const bx = 46 + idx * 27;
        return (
          <path
            key={bx}
            d={`M${bx} 195 V182 C${bx} 176, ${bx + 14} 176, ${bx + 14} 182 V195 Z`}
            fill="#EFE6D8"
            stroke="#C9AC72"
            strokeWidth="0.8"
          />
        );
      })}
    </svg>
  </div>
);

/**
 * Reusable carved Palace Door leaf (left or right) rendered with antique gold trim,
 * arched recessed moldings, floral lotus medallion, and brass ring handle.
 */
const PalaceDoorLeaf: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const isLeft = side === 'left';
  return (
    <div
      className={`relative h-full w-full overflow-hidden border-y border-[#B89658]/65 bg-gradient-to-b from-[#F9F4EB] via-[#F0E6D6] to-[#E5D7BF] shadow-[inset_0_0_40px_rgba(154,121,64,0.14)] ${
        isLeft
          ? 'border-l-2 border-r border-r-[#B89658]/70'
          : 'border-r-2 border-l border-l-[#B89658]/70'
      }`}
    >
      {/* Subtle vertical wood/lacquer panel grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(184,150,88,0.08) 0px, rgba(184,150,88,0.08) 1px, transparent 1px, transparent 22px)',
        }}
        aria-hidden="true"
      />

      {/* Outer gold inlay frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#B89658]/55 rounded-[2px]">
        {/* Inner double hairline */}
        <div className="absolute inset-1.5 border border-[#C9AC72]/40 flex flex-col justify-between p-3 sm:p-5">
          {/* Top arched recessed panel */}
          <div className="relative h-[44%] w-full rounded-t-[90px] border border-[#B89658]/50 bg-[#FFFDF9]/55 shadow-[inset_0_4px_18px_rgba(154,121,64,0.12)]">
            <div className="absolute inset-2 rounded-t-[82px] border border-[#C9AC72]/35 flex items-center justify-center">
              {/* Ornate sage & gold lotus diamond */}
              <svg viewBox="0 0 60 60" className="h-10 w-10 sm:h-12 sm:w-12 opacity-75" fill="none">
                <circle cx="30" cy="30" r="24" stroke="#B89658" strokeWidth="0.9" />
                <path
                  d="M30 10 L40 30 L30 50 L20 30 Z"
                  stroke="#5D6B52"
                  strokeWidth="0.9"
                  fill="#5D6B52"
                  fillOpacity="0.14"
                />
                <circle cx="30" cy="30" r="4" fill="#C9AC72" />
              </svg>
            </div>
          </div>

          {/* Lower geometric recessed panel */}
          <div className="relative h-[44%] w-full border border-[#B89658]/50 bg-[#FFFDF9]/45 shadow-[inset_0_4px_18px_rgba(154,121,64,0.12)]">
            <div className="absolute inset-2 border border-[#C9AC72]/35 flex items-center justify-center">
              <div className="h-8 w-8 sm:h-11 sm:w-11 rotate-45 border border-[#B89658]/55 bg-[#EFE6D8]/70 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full border border-[#5D6B52]/55 bg-[#5D6B52]/20" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ornate Antique Brass Ring Knocker positioned near center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? 'right-4 sm:right-7' : 'left-4 sm:left-7'
        }`}
        aria-hidden="true"
      >
        <div className="relative flex flex-col items-center">
          <span className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 border-[#9A7940] bg-gradient-to-br from-[#E7CE93] via-[#C9AC72] to-[#9A7940] shadow-[0_6px_16px_rgba(44,38,33,0.28)]">
            <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#FAF6F0]/85 border border-[#9A7940]" />
          </span>
          <span className="-mt-2.5 h-8 w-8 sm:h-10 sm:w-10 rounded-full border-[3px] border-[#B89658] shadow-[0_6px_12px_rgba(44,38,33,0.2)]" />
        </div>
      </div>
    </div>
  );
};

export const PalaceEntrance: React.FC<PalaceEntranceProps> = ({ replayToken }) => {
  const [stage, setStage] = useState<EntranceStage>(() => {
    if (typeof window === 'undefined') return 'done';
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has('intro') || params.has('replay')) {
        window.sessionStorage.removeItem(SESSION_SEEN_KEY);
        return 'gate';
      }
      return window.sessionStorage.getItem(SESSION_SEEN_KEY) ? 'done' : 'gate';
    } catch {
      return 'gate';
    }
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Clear pending timers only on component unmount (never on stage transitions!)
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Replay trigger from footer button
  useEffect(() => {
    if (replayToken === 0) return;
    clearTimers();
    try {
      window.sessionStorage.removeItem(SESSION_SEEN_KEY);
    } catch {
      // Ignore storage restrictions
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStage('gate');
  }, [replayToken]);

  const isOverlayOpen = stage !== 'done';

  // Lock body scroll & listen for Escape only while the overlay is open
  useEffect(() => {
    if (!isOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearTimers();
        try {
          window.sessionStorage.setItem(SESSION_SEEN_KEY, '1');
        } catch {
          // Ignore storage restrictions
        }
        setStage('done');
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOverlayOpen]);

  // Stable deterministic golden & vermilion light particles (GPU-only transform + opacity)
  const particles = useMemo<LightParticle[]>(
    () =>
      Array.from({ length: 18 }).map((_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const radius = 58 + (i % 4) * 28;
        return {
          id: i,
          x: 50 + Math.cos(angle) * 6,
          y: 26 + Math.sin(angle) * 4,
          dx: Math.cos(angle) * radius,
          dy: Math.sin(angle) * radius * 0.68 - 18,
          size: 4 + (i % 3) * 2.5,
          color: i % 3 === 0 ? '#C84534' : i % 2 === 0 ? '#D8B978' : '#F6E3B0',
          delay: (i % 5) * 0.14,
          duration: 1.9 + (i % 3) * 0.4,
        };
      }),
    []
  );

  const markSeenAndFinish = () => {
    clearTimers();
    try {
      window.sessionStorage.setItem(SESSION_SEEN_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setStage('done');
  };

  const handleOpenPalace = () => {
    if (stage !== 'gate') return;
    clearTimers();

    if (prefersReducedMotion) {
      setStage('balcony');
      timersRef.current.push(window.setTimeout(markSeenAndFinish, 1050));
      return;
    }

    // 1. Illuminate upper palace balcony & begin vermilion exchange
    setStage('balcony');
    // 2. Swing open the grand double palace doors in 3D perspective
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('opening');
      }, 2750)
    );
    // 3. Cleanly dissolve into the home page
    timersRef.current.push(
      window.setTimeout(() => {
        markSeenAndFinish();
      }, 4250)
    );
  };

  const handleSkip = () => {
    markSeenAndFinish();
  };

  const balconyActive = stage === 'balcony' || stage === 'opening';
  const doorsOpen = stage === 'opening';

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="palace-entrance-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: doorsOpen ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.4 : 0.75,
            delay: doorsOpen && !prefersReducedMotion ? 0.65 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F5EFE6]"
          role="dialog"
          aria-modal="true"
          aria-label="Palace door wedding entrance for Siddhesh Shirsath and Sakshi Sonawane"
        >
          {/* Ambient palace plaster wall texture */}
          <div className="bg-silk-wash linen-grain pointer-events-none absolute inset-0" aria-hidden="true" />

          {/* Botanical sage-olive corner foliage framing the palace */}
          <div className="pointer-events-none absolute -top-2 -left-2 z-20 w-36 opacity-80 sm:w-52 md:w-64">
            <BotanicalCorner />
          </div>
          <div className="pointer-events-none absolute -top-2 -right-2 z-20 w-36 opacity-80 sm:w-52 md:w-64">
            <BotanicalCorner flipX />
          </div>

          {/* Discreet Skip Intro Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-4 right-4 z-40 rounded-full border border-[#B89658]/45 bg-[#FFFDF9]/88 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6E6256] backdrop-blur-sm transition-colors hover:border-[#5D6B52] hover:text-[#2C2621] sm:top-6 sm:right-6"
          >
            Skip Intro
          </button>

          {/* Main Palace Architectural Composition */}
          <div className="relative z-10 flex h-full w-full max-w-4xl flex-col items-center justify-between px-4 pt-12 pb-6 sm:px-8 sm:pt-10 sm:pb-8">
            {/* UPPER PALACE BALCONY / GALLERY */}
            <motion.div
              className="relative flex w-full flex-col items-center"
              animate={{
                opacity: stage === 'gate' ? 0.42 : 1,
                scale: stage === 'balcony' && !prefersReducedMotion ? 1.03 : 1,
              }}
              transition={{ duration: prefersReducedMotion ? 0.3 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.34em] text-[#B89658] sm:text-[11px]">
                {weddingConfig.couple.groomFull} &amp; {weddingConfig.couple.brideFull}
              </p>

              <BalconyVermilionScene
                illuminated={balconyActive}
                exchangeActive={balconyActive}
              />

              {/* Gentle Golden & Vermilion Light Particles on Exchange */}
              {balconyActive && !prefersReducedMotion && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  {particles.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                      animate={{
                        opacity: [0, 0.95, 0],
                        x: p.dx,
                        y: p.dy,
                        scale: [0.4, 1.15, 0.25],
                      }}
                      transition={{
                        duration: p.duration,
                        delay: p.delay + 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        position: 'absolute',
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        backgroundColor: p.color,
                        borderRadius: '9999px',
                        boxShadow: `0 0 12px ${p.color}`,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Refined Vermilion Exchange Caption */}
              <div className="mt-2 min-h-[2.75rem] text-center">
                <AnimatePresence mode="wait">
                  {stage === 'gate' ? (
                    <motion.p
                      key="cap-gate"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35 }}
                      className="font-serif text-sm italic text-[#6E6256] sm:text-base"
                    >
                      A celebration of grace, vows &amp; timeless warmth · {weddingConfig.date.displayDate}
                    </motion.p>
                  ) : (
                    <motion.div
                      key="cap-balcony"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.55 }}
                    >
                      <p className="inline-flex items-center gap-1.5 font-serif text-base italic text-[#5D6B52] sm:text-lg">
                        <Sparkles className="h-3.5 w-3.5 text-[#C84534]" aria-hidden="true" />
                        A sacred promise — Siddhesh &amp; Sakshi
                        <Sparkles className="h-3.5 w-3.5 text-[#B89658]" aria-hidden="true" />
                      </p>
                      <p
                        className="text-[11px] text-[#B89658]"
                        style={{ fontFamily: 'var(--font-devanagari)' }}
                      >
                        शुभ आशीर्वाद · {weddingConfig.date.marathiDate}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* GRAND 3D DOUBLE PALACE DOORS */}
            <div
              className="relative mt-2 flex w-full max-w-2xl flex-1 items-stretch justify-center min-h-[250px] max-h-[420px]"
              style={{ perspective: '1800px' }}
            >
              {/* Warm chandelier/champagne light spilling forward behind the opening doors */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.25, scale: 0.92 }}
                animate={{
                  opacity: doorsOpen ? 1 : balconyActive ? 0.55 : 0.25,
                  scale: doorsOpen ? 1.18 : 0.98,
                }}
                transition={{ duration: prefersReducedMotion ? 0.35 : 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-6 inset-y-2 rounded-t-[16px]"
                style={{
                  background:
                    'radial-gradient(ellipse 75% 75% at 50% 42%, #FFFDF9 0%, #FCEAC0 42%, rgba(239, 230, 216, 0.65) 78%, rgba(250, 246, 240, 0) 100%)',
                }}
              />

              {/* Carved Palace Door Frame Pillars */}
              <div className="relative flex w-full rounded-t-[14px] border-x-[6px] border-t-[6px] border-[#C9AC72]/75 bg-[#E9DEC9]/35 p-1 shadow-[0_28px_70px_-24px_rgba(44,38,33,0.3)] sm:border-x-[10px] sm:border-t-[10px]">
                {/* Left Door Panel (swings open in 3D) */}
                <motion.div
                  className="h-full w-1/2 origin-left will-change-transform"
                  style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                  animate={{
                    rotateY: doorsOpen && !prefersReducedMotion ? -102 : 0,
                  }}
                  transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PalaceDoorLeaf side="left" />
                </motion.div>

                {/* Right Door Panel (swings open in 3D) */}
                <motion.div
                  className="h-full w-1/2 origin-right will-change-transform"
                  style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                  animate={{
                    rotateY: doorsOpen && !prefersReducedMotion ? 102 : 0,
                  }}
                  transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PalaceDoorLeaf side="right" />
                </motion.div>

                {/* Center Floating Invitation Trigger Seal (visible on gate stage) */}
                <AnimatePresence>
                  {stage === 'gate' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 z-20 flex items-center justify-center p-4"
                    >
                      <div className="gold-double-frame flex max-w-xs flex-col items-center rounded-3xl bg-[#FFFDF9]/94 px-6 py-6 text-center shadow-[0_24px_60px_-20px_rgba(44,38,33,0.3)] backdrop-blur-sm sm:px-8 sm:py-7">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B89658]">
                          Welcome to the Wedding
                        </p>
                        <h2 className="mt-2 font-script text-4xl leading-tight text-[#5D6B52] sm:text-5xl">
                          {weddingConfig.couple.groomFirst}{' '}
                          <span className="text-[0.82em] text-[#B89658]">&amp;</span>{' '}
                          {weddingConfig.couple.brideFirst}
                        </h2>
                        <p className="mt-1 font-serif text-sm tracking-[0.22em] text-[#2C2621]">
                          {weddingConfig.date.displayDate}
                        </p>

                        <button
                          type="button"
                          onClick={handleOpenPalace}
                          className="hover-lift mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#5D6B52] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFFDF9] shadow-[0_12px_26px_-10px_rgba(93,107,82,0.85)] transition-colors hover:bg-[#4A5641]"
                        >
                          <DoorOpen className="h-4 w-4" />
                          Open Palace Doors
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
