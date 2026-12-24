import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { MonogramSeal } from './Ornaments';

/**
 * Exact 10.0-second cinematic choreography:
 * gate      -> Sandstone archway idle with sheer ivory curtains & hanging marigold strands
 * dolly     -> 0.0s – 2.6s: Slow dolly through archway as curtains part softly
 * rack      -> 2.6s – 4.3s: Rack focus from archway to jharokha balcony (couple idle motion)
 * varmimala -> 4.3s – 7.4s: Non-robotic varmimala + vermilion exchange with cloth inertia
 * petals    -> 7.4s – 8.8s: Multi-depth foreground rose & marigold petal shower
 * bloom     -> 8.8s – 10.0s: Warm golden-hour light bloom & depth blur directly into live Hero
 * complete  -> Unmounts cleanly so GPU layers are released
 */
type CinemaStage =
  | 'gate'
  | 'dolly'
  | 'rack'
  | 'varmimala'
  | 'petals'
  | 'bloom'
  | 'complete';

interface PalaceEntranceProps {
  /** Incrementing signal from the footer "Replay Entrance" button */
  replayToken: number;
  /** Optional callback triggered inside the user gesture to start ambient music */
  onStart?: () => void;
}

const SESSION_SEEN_KEY = 'ss_palace_intro_seen_v3';

interface CinemaPetal {
  id: number;
  left: string;
  size: number;
  near: boolean;
  isMarigold: boolean;
  fill: string;
  stroke: string;
  delay: string;
  dur: string;
  swayMid: string;
  swayEnd: string;
  rStart: string;
  rMid: string;
  rEnd: string;
  scale: string;
  opacity: string;
}

/**
 * Hanging beaded marigold strand suspended from the sandstone archway soffit.
 */
const MarigoldStrand: React.FC<{
  x: number;
  length: number;
  delay: string;
  dur: string;
}> = ({ x, length, delay, dur }) => {
  const count = Math.floor(length / 17);
  return (
    <g
      className="marigold-strand"
      style={
        {
          '--sway-delay': delay,
          '--sway-dur': dur,
          transformOrigin: `${x}px 0px`,
        } as React.CSSProperties
      }
    >
      <line x1={x} y1="0" x2={x} y2={length + 10} stroke="#B89658" strokeWidth="1" strokeOpacity="0.65" />
      {Array.from({ length: count }).map((_, i) => {
        const y = 14 + i * 17;
        const isCream = i % 4 === 3;
        const fill = isCream ? '#FFF8E8' : i % 2 === 0 ? '#E8AE44' : '#DFA032';
        const r = isCream ? 4.8 : 6.2 + (i % 2) * 0.8;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={fill} stroke="#B87A1F" strokeWidth="0.55" />
            <circle cx={x - 1.4} cy={y - 1.5} r={r * 0.36} fill="#FCE7A8" opacity="0.72" />
          </g>
        );
      })}
      {/* Delicate brass bell tassel at bottom */}
      <path
        d={`M${x - 4} ${length + 6} L${x + 4} ${length + 6} L${x + 6} ${length + 14} H${x - 6} Z`}
        fill="#C9AC72"
        stroke="#96763F"
        strokeWidth="0.6"
      />
      <circle cx={x} cy={length + 17} r="2.2" fill="#E8AE44" />
    </g>
  );
};

/**
 * Foreground Carved Sandstone Archway, Hanging Marigold Strands & Sheer Ivory Curtains (z-index: 30)
 */
const SandstoneArchwayForeground: React.FC = () => (
  <div className="cinema-arch-stage">
    {/* Warm golden-hour rim light hugging the sandstone opening */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 46% 62% at 50% 48%, rgba(255, 244, 210, 0) 0%, rgba(255, 232, 172, 0.24) 58%, rgba(164, 122, 74, 0.22) 100%)',
      }}
    />

    {/* Carved Sandstone Archway Cutout Frame */}
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sandstoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9D8BE" />
          <stop offset="35%" stopColor="#DCC4A0" />
          <stop offset="70%" stopColor="#CFB289" />
          <stop offset="100%" stopColor="#BFA075" />
        </linearGradient>
        <linearGradient id="archRimGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCE7A8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#D7B276" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#9E7642" stopOpacity="0.5" />
        </linearGradient>
        {/* Outer full-screen frame minus central scalloped Rajput/Mughal sandstone arch */}
        <path
          id="archOpening"
          d="M0 0 H1440 V900 H0 Z M360 900 V430 C360 250, 520 175, 720 112 C920 175, 1080 250, 1080 430 V900 Z"
        />
      </defs>

      {/* Main sandstone façade with cutout opening */}
      <path
        d="M0 0 H1440 V900 H0 Z M360 900 V430 C360 250, 520 175, 720 112 C920 175, 1080 250, 1080 430 V900 Z"
        fill="url(#sandstoneGrad)"
        fillRule="evenodd"
      />

      {/* Subtle horizontal sandstone ashlar courses */}
      {[120, 240, 360, 480, 600, 720, 840].map((y) => (
        <g key={y} opacity="0.22">
          <line x1="0" y1={y} x2="360" y2={y} stroke="#8F6E45" strokeWidth="1" />
          <line x1="1080" y1={y} x2="1440" y2={y} stroke="#8F6E45" strokeWidth="1" />
        </g>
      ))}

      {/* Inner golden-hour beveled arch molding */}
      <path
        d="M360 900 V430 C360 250, 520 175, 720 112 C920 175, 1080 250, 1080 430 V900"
        stroke="url(#archRimGlow)"
        strokeWidth="12"
      />
      <path
        d="M336 900 V424 C336 232, 508 152, 720 86 C932 152, 1104 232, 1104 424 V900"
        stroke="#B89658"
        strokeWidth="2.5"
        strokeOpacity="0.68"
      />
      <path
        d="M320 900 V418 C320 218, 496 136, 720 68 C944 136, 1120 218, 1120 418 V900"
        stroke="#8F6E45"
        strokeWidth="1.2"
        strokeOpacity="0.35"
      />

      {/* Carved pillar fluting lines */}
      {[180, 240, 1200, 1260].map((px) => (
        <line key={px} x1={px} y1="0" x2={px} y2="900" stroke="#9A784B" strokeWidth="1.5" opacity="0.24" />
      ))}

      {/* Hanging warm accent lanterns inside archway corners */}
      {[420, 1020].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1="0" x2={lx} y2="270" stroke="#96763F" strokeWidth="1.6" />
          <circle cx={lx} cy="292" r="46" fill="#FCE2A0" opacity="0.28" className="animate-candle-glow" />
          <path
            d={`M${lx - 11} 276 H${lx + 11} L${lx + 15} 302 H${lx - 15} Z`}
            fill="#FDEAB8"
            stroke="#96763F"
            strokeWidth="1.5"
          />
          <circle cx={lx} cy="289" r="5" fill="#FFFDF9" opacity="0.9" />
        </g>
      ))}

      {/* Hanging Marigold Strands framing the golden-hour archway */}
      <MarigoldStrand x={392} length={210} delay="0s" dur="5.6s" />
      <MarigoldStrand x={448} length={165} delay="0.6s" dur="6.2s" />
      <MarigoldStrand x={508} length={125} delay="1.1s" dur="5.2s" />
      <MarigoldStrand x={932} length={125} delay="0.4s" dur="5.5s" />
      <MarigoldStrand x={992} length={165} delay="0.9s" dur="6.0s" />
      <MarigoldStrand x={1048} length={210} delay="1.3s" dur="5.4s" />
    </svg>

    {/* Sheer Ivory Curtains (left & right) gently billowing in the breeze & parting on dolly */}
    <div
      className="sheer-curtain-left pointer-events-none fixed inset-y-0 left-0 w-[48%]"
      style={{
        background:
          'linear-gradient(90deg, rgba(255,253,249,0.88) 0%, rgba(250,245,235,0.72) 28%, rgba(242,233,216,0.52) 55%, rgba(255,253,249,0.34) 80%, rgba(255,253,249,0) 100%)',
        boxShadow: 'inset -30px 0 60px rgba(252,235,192,0.22)',
      }}
      aria-hidden="true"
    >
      <div
        className="h-full w-full opacity-55"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(206,184,148,0.28) 0px, rgba(255,253,249,0.05) 26px, rgba(196,172,134,0.22) 52px)',
        }}
      />
    </div>
    <div
      className="sheer-curtain-right pointer-events-none fixed inset-y-0 right-0 w-[48%]"
      style={{
        background:
          'linear-gradient(270deg, rgba(255,253,249,0.88) 0%, rgba(250,245,235,0.72) 28%, rgba(242,233,216,0.52) 55%, rgba(255,253,249,0.34) 80%, rgba(255,253,249,0) 100%)',
        boxShadow: 'inset 30px 0 60px rgba(252,235,192,0.22)',
      }}
      aria-hidden="true"
    >
      <div
        className="h-full w-full opacity-55"
        style={{
          backgroundImage:
            'repeating-linear-gradient(270deg, rgba(206,184,148,0.28) 0px, rgba(255,253,249,0.05) 26px, rgba(196,172,134,0.22) 52px)',
        }}
      />
    </div>
  </div>
);

/**
 * Distant Golden-Hour Jharokha Balcony with Siddhesh & Sakshi (z-index: 10).
 * Snaps into razor-sharp focus during rack focus, exhibits natural idle breathing &
 * cloth inertia, then performs a non-robotic varmimala + vermilion exchange.
 */
const JharokhaBalconyScene: React.FC<{
  exchangeActive: boolean;
  caption: { title: string; subtitle: string } | null;
}> = ({ exchangeActive, caption }) => {
  const dustMotes = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        id: i,
        left: `${18 + ((i * 4.7) % 64)}%`,
        top: `${22 + ((i * 7.3) % 52)}%`,
        size: 2.5 + (i % 3) * 1.4,
        driftX: `${((i % 5) - 2) * 14}px`,
        dur: `${5.2 + (i % 4) * 1.2}s`,
        delay: `${(i % 6) * 0.45}s`,
      })),
    []
  );

  return (
    <div className="cinema-balcony-layer flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#EED6AA] via-[#F4E7CE] to-[#E5D3B3]">
      {/* Golden-hour atmospheric sunlight shaft */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 58% at 50% 24%, rgba(255, 250, 228, 0.96) 0%, rgba(246, 214, 148, 0.56) 44%, rgba(226, 189, 130, 0.14) 76%, rgba(235, 215, 182, 0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Lazy golden-hour dust motes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {dustMotes.map((m) => (
          <span
            key={m.id}
            className="dust-mote"
            style={
              {
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                backgroundColor: '#FFF8DC',
                boxShadow: '0 0 8px rgba(252,226,154,0.85)',
                '--drift-x': m.driftX,
                '--mote-dur': m.dur,
                '--mote-delay': m.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Jharokha Balcony Composition */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-4">
        <div className="relative w-full max-w-[540px]">
          <svg
            viewBox="0 0 480 290"
            className="h-auto w-full overflow-visible drop-shadow-[0_26px_48px_rgba(92,66,34,0.22)]"
            fill="none"
            role="img"
            aria-label="Jharokha balcony at golden hour with Siddhesh and Sakshi exchanging varmimala"
          >
            <defs>
              <linearGradient id="jharokhaSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFEEC4" />
                <stop offset="48%" stopColor="#F5D9A4" />
                <stop offset="100%" stopColor="#E6C38C" />
              </linearGradient>
              <linearGradient id="jharokhaStone" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F3E5CE" />
                <stop offset="50%" stopColor="#DFC7A2" />
                <stop offset="100%" stopColor="#C8AA7D" />
              </linearGradient>
              <radialGradient id="sunsetRimHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#E8AE44" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#E8AE44" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sindoorSoftBloom" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#C84534" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#EA9A5A" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#FCE7A8" stopOpacity="0" />
              </radialGradient>
              <clipPath id="jharokhaOpenClip">
                <path d="M56 238 V116 C56 48, 142 20, 240 20 C338 20, 424 48, 424 116 V238 Z" />
              </clipPath>
            </defs>

            {/* Outer carved sandstone jharokha pavilion */}
            <path
              d="M28 244 V108 C28 28, 134 2, 240 2 C346 2, 452 28, 452 108 V244 Z"
              fill="url(#jharokhaStone)"
              stroke="#A98249"
              strokeWidth="2.4"
            />
            <path
              d="M42 240 V112 C42 39, 138 12, 240 12 C342 12, 438 39, 438 112 V240 Z"
              fill="#FAF3E6"
              stroke="#C9AC72"
              strokeWidth="1"
            />

            <g clipPath="url(#jharokhaOpenClip)">
              <rect x="48" y="16" width="384" height="226" fill="url(#jharokhaSky)" />

              {/* Golden-hour sun rim behind couple */}
              <circle cx="240" cy="148" r="108" fill="url(#sunsetRimHalo)" />

              {/* Distant warm palace domes in haze */}
              <path
                d="M50 238 V186 Q110 144 168 186 Q210 158 240 182 Q270 158 312 186 Q370 144 430 186 V238 Z"
                fill="#D9B783"
                fillOpacity="0.45"
              />

              {/* Delicate hanging brass lanterns */}
              {[116, 240, 364].map((lx, i) => (
                <g key={lx}>
                  <line x1={lx} y1="20" x2={lx} y2={i === 1 ? '48' : '66'} stroke="#96763F" strokeWidth="1" />
                  <circle
                    cx={lx}
                    cy={i === 1 ? 56 : 74}
                    r={i === 1 ? 24 : 18}
                    fill="#FCE2A0"
                    opacity="0.38"
                    className="animate-candle-glow"
                  />
                  <path
                    d={`M${lx - 5} ${i === 1 ? 52 : 70} H${lx + 5} L${lx + 7} ${i === 1 ? 62 : 80} H${lx - 7} Z`}
                    fill="#FFF3C8"
                    stroke="#96763F"
                    strokeWidth="0.9"
                  />
                </g>
              ))}

              {/* Subtle hanging marigold accents inside balcony */}
              <path d="M58 68 Q106 80 134 118" stroke="#5D6B52" strokeWidth="1.3" strokeOpacity="0.52" />
              <path d="M422 68 Q374 80 346 118" stroke="#5D6B52" strokeWidth="1.3" strokeOpacity="0.52" />
              {[76, 98, 118, 362, 382, 404].map((cx, i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={i % 3 === 0 ? 74 : i % 3 === 1 ? 86 : 102}
                  r="4.2"
                  fill={i % 2 === 0 ? '#E8AE44' : '#FFF8E8'}
                  stroke="#B87A1F"
                  strokeWidth="0.5"
                />
              ))}

              {/* NATURAL IDLE BREATHING GROUP */}
              <g className="couple-breath">
                {/* GROOM — Siddhesh (left) */}
                <g
                  style={{
                    transform: exchangeActive ? 'translateX(14px)' : 'translateX(0px)',
                    transition: 'transform 1.3s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {/* Ivory silk sherwani */}
                  <path
                    d="M164 240 L171 172 C174 157, 186 149, 200 149 C214 149, 224 158, 225 173 L229 240 Z"
                    fill="#FFFDF9"
                    stroke="#B89658"
                    strokeWidth="1.35"
                  />
                  <path d="M204 150 V238" stroke="#C9AC72" strokeWidth="1.25" />

                  {/* Muted sage-gold stole with secondary cloth inertia */}
                  <g className="cloth-stole-idle">
                    <path
                      className="cloth-stole-follow"
                      d="M179 154 C194 178, 208 189, 222 199 L226 218 C206 207, 184 190, 171 170 Z"
                      fill="#5D6B52"
                      fillOpacity="0.82"
                      stroke="#C9AC72"
                      strokeWidth="0.8"
                    />
                  </g>

                  {/* Head with gentle micro-tilt toward Sakshi during exchange */}
                  <g
                    style={{
                      transformOrigin: '200px 140px',
                      transform: exchangeActive ? 'rotate(4deg)' : 'rotate(0deg)',
                      transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.12s',
                    }}
                  >
                    <circle cx="200" cy="128" r="14.5" fill="#E8CFB8" stroke="#96763F" strokeWidth="0.9" />
                    {/* Champagne safa turban */}
                    <path
                      d="M183 126 C183 109, 198 100, 212 105 C219 108, 220 116, 216 121 C205 115, 192 118, 183 126 Z"
                      fill="#EFE6D8"
                      stroke="#B89658"
                      strokeWidth="1.2"
                    />
                    <path d="M210 107 L214 95 L217 107" stroke="#B89658" strokeWidth="1.1" fill="#F6E2A8" />
                  </g>

                  {/* Non-robotic shoulder-pivoting arm lifting garland / vermilion */}
                  <g
                    style={{
                      transformOrigin: '212px 164px',
                      transform: exchangeActive ? 'rotate(-58deg)' : 'rotate(6deg)',
                      transition: 'transform 1.35s cubic-bezier(0.22, 1.08, 0.36, 1) 0.35s',
                    }}
                  >
                    <path d="M212 164 Q232 168 252 160" stroke="#FFFDF9" strokeWidth="8.5" strokeLinecap="round" />
                    <path d="M212 164 Q232 168 252 160" stroke="#B89658" strokeWidth="1.2" strokeLinecap="round" />
                    <circle cx="254" cy="159.5" r="3.6" fill="#E8CFB8" stroke="#96763F" strokeWidth="0.65" />
                  </g>
                </g>

                {/* BRIDE — Sakshi (right) */}
                <g
                  style={{
                    transform: exchangeActive ? 'translateX(-14px)' : 'translateX(0px)',
                    transition: 'transform 1.25s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {/* Flowing sheer bridal odhani / veil with organic cloth inertia */}
                  <g className="cloth-veil-idle">
                    <path
                      className="cloth-veil-follow"
                      d="M276 112 C304 109, 326 135, 336 178 L346 240 H276 Z"
                      fill="#FFFBF2"
                      fillOpacity="0.88"
                      stroke="#C9AC72"
                      strokeWidth="1.05"
                    />
                  </g>

                  {/* Bridal saree / lehenga with gold & soft vermilion zari */}
                  <path
                    d="M254 240 L261 174 C264 159, 273 151, 286 151 C298 151, 308 160, 312 175 L322 240 Z"
                    fill="#FAF6F0"
                    stroke="#B89658"
                    strokeWidth="1.35"
                  />
                  <path d="M261 189 C280 177, 297 167, 309 160" stroke="#B89658" strokeWidth="1.5" />
                  <path d="M258 205 C278 192, 297 182, 314 174" stroke="#B84A39" strokeWidth="1.15" strokeOpacity="0.62" />

                  {/* Graceful bridal arm offering varmimala upward */}
                  <g
                    style={{
                      transformOrigin: '266px 168px',
                      transform: exchangeActive ? 'rotate(54deg)' : 'rotate(-4deg)',
                      transition: 'transform 1.25s cubic-bezier(0.22, 1.12, 0.36, 1)',
                    }}
                  >
                    <path d="M266 168 Q248 172 232 164" stroke="#FAF6F0" strokeWidth="7.5" strokeLinecap="round" />
                    <path d="M266 168 Q248 172 232 164" stroke="#B89658" strokeWidth="1.1" strokeLinecap="round" />
                    <circle cx="230" cy="163.5" r="3.2" fill="#E8CFB8" stroke="#96763F" strokeWidth="0.6" />
                  </g>

                  {/* Head with gentle affectionate tilt */}
                  <g
                    style={{
                      transformOrigin: '280px 144px',
                      transform: exchangeActive ? 'rotate(-3.5deg)' : 'rotate(0deg)',
                      transition: 'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.18s',
                    }}
                  >
                    <circle cx="280" cy="131" r="14" fill="#E8CFB8" stroke="#96763F" strokeWidth="0.9" />
                    <path
                      d="M270 123 C275 112, 292 113, 295 129 C295 135, 292 139, 289 140 C288 129, 282 122, 270 123 Z"
                      fill="#3B302A"
                    />
                    <circle cx="296" cy="131" r="5.8" fill="#3B302A" />
                    <path
                      d="M293 124 C299 124, 301 133, 295 137"
                      stroke="#FFFDF9"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray="0.1 3.1"
                    />
                    {/* Maang tikka & vermilion accent */}
                    <circle cx="270" cy="121" r="1.6" fill="#C9AC72" />
                    <circle
                      cx="271"
                      cy="120.5"
                      r={exchangeActive ? 3 : 0.9}
                      fill="#C84534"
                      opacity={exchangeActive ? 0.98 : 0.4}
                      style={{ transition: 'r 750ms ease 650ms, opacity 750ms ease 650ms' }}
                    />
                  </g>
                </g>

                {/* Luminous vermilion glow bloom */}
                <g
                  style={{
                    opacity: exchangeActive ? 1 : 0,
                    transform: exchangeActive ? 'scale(1)' : 'scale(0.35)',
                    transformOrigin: '254px 120px',
                    transition: 'opacity 750ms ease 600ms, transform 950ms cubic-bezier(0.22, 1, 0.36, 1) 600ms',
                  }}
                >
                  <circle cx="254" cy="120" r="26" fill="url(#sindoorSoftBloom)" />
                </g>
              </g>

              <rect x="46" y="236" width="388" height="8" fill="#D5B689" />
            </g>

            {/* Carved Sandstone Jharokha Balustrade */}
            <rect
              x="20"
              y="234"
              width="440"
              height="46"
              rx="4"
              fill="#F3E5CE"
              stroke="#A98249"
              strokeWidth="2.2"
            />
            <rect x="20" y="234" width="440" height="8" fill="#E8D3B0" stroke="#B89658" strokeWidth="1" />
            <rect x="20" y="272" width="440" height="8" fill="#E8D3B0" stroke="#B89658" strokeWidth="1" />
            {Array.from({ length: 15 }).map((_, idx) => {
              const bx = 38 + idx * 27.5;
              return (
                <path
                  key={bx}
                  d={`M${bx} 271 V255 C${bx} 247, ${bx + 14} 247, ${bx + 14} 255 V271 Z`}
                  fill="#E4CCA6"
                  stroke="#B89658"
                  strokeWidth="0.9"
                />
              );
            })}
          </svg>

          {/* Varmimala weighted garland arc layer with damped pendulum settle */}
          <div
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            style={{ paddingTop: '8%' }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 180 120"
              className="varmimala-garland-cinema h-24 w-36 drop-shadow-[0_12px_22px_rgba(184,74,57,0.24)] sm:h-28 sm:w-44"
              fill="none"
            >
              <path
                d="M36 22 C44 82, 74 104, 90 104 C106 104, 136 82, 144 22"
                stroke="#B89658"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {[
                { x: 39, y: 34, c: '#FFFDF9', r: 6.5 },
                { x: 46, y: 51, c: '#E8AE44', r: 6.2 },
                { x: 55, y: 67, c: '#C84534', r: 6.4 },
                { x: 66, y: 82, c: '#FFFDF9', r: 6.6 },
                { x: 78, y: 94, c: '#E8AE44', r: 6.2 },
                { x: 90, y: 98, c: '#C84534', r: 7.6 },
                { x: 102, y: 94, c: '#E8AE44', r: 6.2 },
                { x: 114, y: 82, c: '#FFFDF9', r: 6.6 },
                { x: 125, y: 67, c: '#C84534', r: 6.4 },
                { x: 134, y: 51, c: '#E8AE44', r: 6.2 },
                { x: 141, y: 34, c: '#FFFDF9', r: 6.5 },
              ].map((b, i) => (
                <g key={i}>
                  <circle cx={b.x} cy={b.y} r={b.r} fill={b.c} stroke="#A97B35" strokeWidth="0.7" />
                  <circle cx={b.x - 1} cy={b.y - 1} r={b.r * 0.34} fill="#FCE7A8" opacity="0.78" />
                </g>
              ))}
              <ellipse cx="48" cy="42" rx="6" ry="2.6" transform="rotate(35 48 42)" fill="#5D6B52" fillOpacity="0.74" />
              <ellipse cx="132" cy="42" rx="6" ry="2.6" transform="rotate(-35 132 42)" fill="#5D6B52" fillOpacity="0.74" />
            </svg>
          </div>
        </div>

        {/* Poetic subtitle fading gracefully with each cinema beat */}
        <div className="mt-5 min-h-[3.2rem] text-center">
          <AnimatePresence mode="wait">
            {caption && (
              <motion.div
                key={caption.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="inline-flex items-center gap-2 font-serif text-lg italic text-[#5D6B52] sm:text-2xl">
                  <Sparkles className="h-3.5 w-3.5 text-[#C84534]" aria-hidden="true" />
                  {caption.title}
                  <Sparkles className="h-3.5 w-3.5 text-[#B89658]" aria-hidden="true" />
                </p>
                <p
                  className="mt-0.5 text-xs text-[#96763F]"
                  style={{ fontFamily: 'var(--font-devanagari)' }}
                >
                  {caption.subtitle}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/**
 * Multi-depth foreground shower of rose & marigold petals (near blurred + crisp mid-plane)
 */
const ForegroundPetalShower: React.FC<{ petals: CinemaPetal[] }> = ({ petals }) => (
  <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
    {petals.map((p) => (
      <svg
        key={p.id}
        viewBox="0 0 38 42"
        className="cinema-petal"
        style={
          {
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.12}px`,
            filter: p.near ? 'blur(2.2px)' : 'none',
            '--p-delay': p.delay,
            '--p-dur': p.dur,
            '--sway-mid': p.swayMid,
            '--sway-end': p.swayEnd,
            '--r-start': p.rStart,
            '--r-mid': p.rMid,
            '--r-end': p.rEnd,
            '--p-scale': p.scale,
            '--p-opacity': p.opacity,
          } as React.CSSProperties
        }
        fill="none"
      >
        {p.isMarigold ? (
          /* Ruffled marigold blossom petal */
          <path
            d="M19 3 C28 5, 35 13, 33 23 C31 32, 24 39, 19 39 C14 39, 7 32, 5 23 C3 13, 10 5, 19 3 Z"
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="0.9"
          />
        ) : (
          /* Velvet rose petal */
          <path
            d="M19 3 C31 8, 36 22, 28 34 C23 40, 15 40, 10 34 C2 22, 7 8, 19 3 Z"
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="0.8"
          />
        )}
      </svg>
    ))}
  </div>
);

export const PalaceEntrance: React.FC<PalaceEntranceProps> = ({ replayToken, onStart }) => {
  const [stage, setStage] = useState<CinemaStage>(() => {
    if (typeof window === 'undefined') return 'complete';
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has('intro') || params.has('replay')) {
        window.sessionStorage.removeItem(SESSION_SEEN_KEY);
        return 'gate';
      }
      return window.sessionStorage.getItem(SESSION_SEEN_KEY) ? 'complete' : 'gate';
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

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Footer "Replay Entrance" button
  useEffect(() => {
    if (replayToken === 0) return;
    clearTimers();
    try {
      window.sessionStorage.removeItem(SESSION_SEEN_KEY);
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStage('gate');
  }, [replayToken]);

  const isActive = phaseIsActive(stage);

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
        setStage('complete');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isActive]);

  // 48 layered foreground rose & marigold petals (near blurred + crisp mid-plane)
  const petals = useMemo<CinemaPetal[]>(() => {
    const rosePalette = [
      { fill: '#C84B3B', stroke: '#9B3124' }, // Deep crimson rose
      { fill: '#D97B6C', stroke: '#B84A39' }, // Soft velvet rose
      { fill: '#F4DFC8', stroke: '#D8C2A2' }, // Champagne rose
    ];
    const marigoldPalette = [
      { fill: '#E8AE44', stroke: '#C28522' }, // Golden marigold
      { fill: '#DF9428', stroke: '#AE6D16' }, // Deep marigold
      { fill: '#FCE5A4', stroke: '#C9AC72' }, // Pale gold marigold
    ];

    return Array.from({ length: 48 }).map((_, i) => {
      const isMarigold = i % 2 === 0;
      const near = i % 4 === 0;
      const palette = isMarigold
        ? marigoldPalette[i % marigoldPalette.length]
        : rosePalette[i % rosePalette.length];

      return {
        id: i,
        left: `${(i * 2.12 + (i % 3) * 1.4) % 98}%`,
        size: near ? 36 + (i % 3) * 12 : 18 + (i % 4) * 6,
        near,
        isMarigold,
        fill: palette.fill,
        stroke: palette.stroke,
        delay: `${((i % 10) * 0.09).toFixed(2)}s`,
        dur: `${(near ? 1.35 : 1.75 + (i % 3) * 0.22).toFixed(2)}s`,
        swayMid: `${((i % 5) - 2) * 26}px`,
        swayEnd: `${((i % 7) - 3) * 34}px`,
        rStart: `${((i * 29) % 120) - 60}deg`,
        rMid: `${((i * 47) % 220) + 60}deg`,
        rEnd: `${((i * 67) % 340) + 140}deg`,
        scale: near ? '1.15' : '0.96',
        opacity: near ? '0.82' : '0.95',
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
    setStage('complete');
  };

  /**
   * Starts the exact 10.0-second cinematic timeline:
   * 0.0s -> dolly through sandstone archway
   * 2.6s -> rack focus to jharokha balcony & couple idle motion
   * 4.3s -> varmimala & vermilion exchange with cloth inertia
   * 7.4s -> foreground rose & marigold petal shower
   * 8.8s -> warm light bloom & depth blur dissolve
   * 10.0s -> complete (live hero revealed cleanly)
   */
  const handleStartCinema = () => {
    if (stage !== 'gate') return;
    clearTimers();
    onStart?.();

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    setStage('dolly');
    timersRef.current.push(window.setTimeout(() => setStage('rack'), 2600));
    timersRef.current.push(window.setTimeout(() => setStage('varmimala'), 4300));
    timersRef.current.push(window.setTimeout(() => setStage('petals'), 7400));
    timersRef.current.push(window.setTimeout(() => setStage('bloom'), 8800));
    timersRef.current.push(window.setTimeout(finishIntro, 10000));
  };

  if (stage === 'complete') return null;

  const isPlaying = stage !== 'gate';
  const caption =
    stage === 'rack'
      ? {
          title: 'Siddhesh & Sakshi — Upon the Jharokha',
          subtitle: 'सोनेरी संध्याकाळ · Golden Hour Blessings',
        }
      : stage === 'varmimala'
        ? {
            title: 'Vermilion & Varmimala — Two Souls United',
            subtitle: `शुभ विवाह · ${weddingConfig.date.marathiDate}`,
          }
        : null;

  return (
    <div
      className={`cinema-overlay cinema-stage-${stage}`}
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic golden-hour wedding entrance for Siddhesh Shirsath and Sakshi Sonawane"
    >
      {/* LAYER 10: Distant Golden-Hour Jharokha Balcony (snaps sharp on rack focus) */}
      <JharokhaBalconyScene
        exchangeActive={stage === 'varmimala' || stage === 'petals' || stage === 'bloom'}
        caption={caption}
      />

      {/* LAYER 30: Foreground Sandstone Archway, Marigold Strands & Sheer Ivory Curtains */}
      <SandstoneArchwayForeground />

      {/* Initial Click-to-Enter Medallion (visible on gate stage) */}
      <AnimatePresence>
        {stage === 'gate' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex items-center justify-center p-5"
          >
            <div className="gold-double-frame flex w-full max-w-sm flex-col items-center rounded-3xl bg-[#FFFDF9]/92 px-7 py-8 text-center shadow-[0_32px_80px_-24px_rgba(44,38,33,0.34)] backdrop-blur-sm sm:px-9 sm:py-10">
              <MonogramSeal className="h-14 w-14 sm:h-16 sm:w-16" text="S&S" />
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B89658]">
                Golden Hour Entrance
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
                onClick={handleStartCinema}
                className="hover-lift mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#5D6B52] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFFDF9] shadow-[0_12px_28px_-10px_rgba(93,107,82,0.85)] transition-colors hover:bg-[#4A5641]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Enter Celebration
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 40: Multi-Depth Foreground Rose & Marigold Petal Shower */}
      <ForegroundPetalShower petals={petals} />

      {/* LAYER 45: Warm Light Bloom Dissolving Directly into Live Hero */}
      <div className="cinema-bloom-layer" aria-hidden="true" />

      {/* Discreet Skip Intro Button */}
      {stage !== 'bloom' && (
        <button
          type="button"
          onClick={finishIntro}
          className="fixed top-4 right-4 z-[60] rounded-full border border-[#B89658]/50 bg-[#FFFDF9]/90 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6E6256] shadow-sm backdrop-blur-sm transition-colors hover:border-[#5D6B52] hover:text-[#2C2621] sm:top-6 sm:right-6"
        >
          Skip Intro
        </button>
      )}

      {/* Subtle Antique Gold 10s Progress Hairline */}
      {isPlaying && (
        <div
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] h-[2px] bg-[#B89658]/20"
          aria-hidden="true"
        >
          <div className="cinema-progress-fill h-full w-full bg-gradient-to-r from-[#5D6B52] via-[#C9AC72] to-[#E8AE44]" />
        </div>
      )}
    </div>
  );
};

function phaseIsActive(stage: CinemaStage): boolean {
  return stage !== 'complete';
}
