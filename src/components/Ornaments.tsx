import React from 'react';

/**
 * Delicate antique-gold crystal chandelier silhouette inspired by classic
 * draped champagne wedding reception halls. Pure SVG — crisp at every resolution.
 */
export const ChandelierMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="chandelierGlow" cx="50%" cy="58%" r="48%">
        <stop offset="0%" stopColor="#F4DFAC" stopOpacity="0.6" />
        <stop offset="55%" stopColor="#E6CFA0" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FAF6F0" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9E7E43" />
        <stop offset="50%" stopColor="#C9AC72" />
        <stop offset="100%" stopColor="#B89658" />
      </linearGradient>
    </defs>

    {/* Warm diffused chandelier light halo */}
    <ellipse cx="180" cy="88" rx="150" ry="56" fill="url(#chandelierGlow)" className="animate-candle-glow" />

    {/* Hanging chain & canopy */}
    <path d="M180 0 V42" stroke="url(#goldStroke)" strokeWidth="1.2" />
    <ellipse cx="180" cy="4" rx="14" ry="3.5" stroke="url(#goldStroke)" strokeWidth="1" fill="#FAF6F0" />
    <circle cx="180" cy="22" r="2.2" fill="#C9AC72" opacity="0.8" />
    <path d="M170 42 C174 35, 186 35, 190 42" stroke="url(#goldStroke)" strokeWidth="1" />

    {/* Central finial column */}
    <path
      d="M173 42 H187 L184 62 C188 66, 188 73, 183 78 L187 96 H173 L177 78 C172 73, 172 66, 176 62 Z"
      stroke="url(#goldStroke)"
      strokeWidth="0.95"
      fill="#FFFDF9"
      fillOpacity="0.55"
    />

    {/* Sweeping crystal festoon strands */}
    <path d="M180 46 Q142 64 114 58" stroke="#C9AC72" strokeWidth="0.7" strokeDasharray="1.8 2.2" opacity="0.85" />
    <path d="M180 46 Q218 64 246 58" stroke="#C9AC72" strokeWidth="0.7" strokeDasharray="1.8 2.2" opacity="0.85" />
    <path d="M180 46 Q155 76 138 72" stroke="#B89658" strokeWidth="0.65" strokeDasharray="1.6 2" opacity="0.75" />
    <path d="M180 46 Q205 76 222 72" stroke="#B89658" strokeWidth="0.65" strokeDasharray="1.6 2" opacity="0.75" />

    {/* Upper & lower sweeping brass arms */}
    <path d="M174 78 C148 94, 114 82, 92 64" stroke="url(#goldStroke)" strokeWidth="1.05" />
    <path d="M186 78 C212 94, 246 82, 268 64" stroke="url(#goldStroke)" strokeWidth="1.05" />
    <path d="M175 88 C154 108, 128 98, 116 78" stroke="url(#goldStroke)" strokeWidth="1" />
    <path d="M185 88 C206 108, 232 98, 244 78" stroke="url(#goldStroke)" strokeWidth="1" />
    <path d="M176 94 C162 110, 149 102, 144 86" stroke="url(#goldStroke)" strokeWidth="0.9" />
    <path d="M184 94 C198 110, 211 102, 216 86" stroke="url(#goldStroke)" strokeWidth="0.9" />

    {/* Lower crystal drape arcs */}
    <path d="M96 72 Q126 106 154 96" stroke="#C9AC72" strokeWidth="0.6" strokeDasharray="1.5 2.4" opacity="0.75" />
    <path d="M264 72 Q234 106 206 96" stroke="#C9AC72" strokeWidth="0.6" strokeDasharray="1.5 2.4" opacity="0.75" />
    <path d="M122 86 Q151 114 180 105" stroke="#C9AC72" strokeWidth="0.6" strokeDasharray="1.5 2.4" opacity="0.7" />
    <path d="M238 86 Q209 114 180 105" stroke="#C9AC72" strokeWidth="0.6" strokeDasharray="1.5 2.4" opacity="0.7" />

    {/* Candleholders & soft ivory taper flames */}
    {[
      { x: 92, y: 64 },
      { x: 116, y: 78 },
      { x: 144, y: 86 },
      { x: 216, y: 86 },
      { x: 244, y: 78 },
      { x: 268, y: 64 },
    ].map((c, idx) => (
      <g key={idx}>
        <ellipse cx={c.x} cy={c.y} rx="5.5" ry="1.8" stroke="url(#goldStroke)" strokeWidth="0.85" fill="#FFFDF9" />
        <rect x={c.x - 1.3} y={c.y - 10} width="2.6" height="9.5" rx="1" fill="#FFFDF9" stroke="#D5C5A3" strokeWidth="0.4" />
        <path
          d={`M${c.x} ${c.y - 17} C${c.x + 2.4} ${c.y - 13.5}, ${c.x + 2} ${c.y - 10.6}, ${c.x} ${c.y - 10.2} C${c.x - 2} ${c.y - 10.6}, ${c.x - 2.4} ${c.y - 13.5}, ${c.x} ${c.y - 17} Z`}
          fill="#EBC97C"
          opacity="0.92"
        />
        <circle cx={c.x} cy={c.y - 13} r="6.5" fill="#F2D794" opacity="0.22" />
      </g>
    ))}

    {/* Crystal teardrop pendants */}
    {[
      { x: 92, y: 72 },
      { x: 116, y: 86 },
      { x: 144, y: 94 },
      { x: 162, y: 109 },
      { x: 180, y: 121 },
      { x: 198, y: 109 },
      { x: 216, y: 94 },
      { x: 244, y: 86 },
      { x: 268, y: 72 },
    ].map((d, idx) => (
      <g key={idx}>
        <line x1={d.x} y1={d.y - 5} x2={d.x} y2={d.y} stroke="#C9AC72" strokeWidth="0.6" />
        <path
          d={`M${d.x} ${d.y} L${d.x + 2.4} ${d.y + 4.5} L${d.x} ${d.y + 9} L${d.x - 2.4} ${d.y + 4.5} Z`}
          fill="#FFFDF9"
          fillOpacity="0.88"
          stroke="#C9AC72"
          strokeWidth="0.65"
        />
      </g>
    ))}

    {/* Central finial pendant stem */}
    <path d="M180 96 V118" stroke="url(#goldStroke)" strokeWidth="0.9" />
    <circle cx="180" cy="108" r="2.8" fill="#FAF6F0" stroke="url(#goldStroke)" strokeWidth="0.85" />
  </svg>
);

/**
 * Muted botanical sage/olive & antique-gold corner branch inspired by lush foliage framing silk drapes.
 */
export const BotanicalCorner: React.FC<{ className?: string; flipX?: boolean; flipY?: boolean }> = ({
  className = '',
  flipX = false,
  flipY = false,
}) => {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      aria-hidden="true"
    >
      {/* Main graceful arching stem */}
      <path
        d="M-6 4 C46 18, 92 48, 134 94 C156 118, 174 148, 188 186"
        stroke="#5D6B52"
        strokeWidth="1.2"
        strokeOpacity="0.62"
      />
      {/* Secondary delicate gold-tipped branch */}
      <path
        d="M4 22 C44 48, 72 86, 86 146"
        stroke="#76846A"
        strokeWidth="0.95"
        strokeOpacity="0.55"
      />
      <path
        d="M42 18 C82 20, 128 36, 178 68"
        stroke="#B89658"
        strokeWidth="0.85"
        strokeOpacity="0.52"
      />

      {/* Botanical olive/eucalyptus leaves along main stem */}
      {[
        { x: 24, y: 12, rot: -26, s: 1.05, fill: '#6C7B60' },
        { x: 46, y: 28, rot: 42, s: 0.98, fill: '#5D6B52' },
        { x: 64, y: 24, rot: -18, s: 1.1, fill: '#7D8B71' },
        { x: 86, y: 48, rot: 52, s: 1.08, fill: '#5D6B52' },
        { x: 102, y: 50, rot: -12, s: 0.95, fill: '#707E64' },
        { x: 122, y: 78, rot: 58, s: 1.02, fill: '#6C7B60' },
        { x: 138, y: 86, rot: -6, s: 0.9, fill: '#88967B' },
        { x: 154, y: 118, rot: 68, s: 0.92, fill: '#5D6B52' },
        { x: 168, y: 132, rot: 8, s: 0.8, fill: '#7B8A6F' },
        { x: 178, y: 158, rot: 76, s: 0.72, fill: '#6C7B60' },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}>
          <path
            d="M0 0 C12 -9, 28 -7, 36 0 C28 7, 12 9, 0 0 Z"
            fill={leaf.fill}
            fillOpacity="0.28"
            stroke="#5D6B52"
            strokeWidth="0.7"
            strokeOpacity="0.58"
          />
          <path d="M2 0 L30 0" stroke="#5D6B52" strokeWidth="0.5" strokeOpacity="0.4" />
        </g>
      ))}

      {/* Secondary vertical leaves */}
      {[
        { x: 24, y: 42, rot: 78, s: 0.9 },
        { x: 48, y: 66, rot: 122, s: 0.88 },
        { x: 62, y: 92, rot: 62, s: 0.86 },
        { x: 76, y: 118, rot: 108, s: 0.78 },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}>
          <path
            d="M0 0 C10 -7, 23 -5, 30 0 C23 5, 10 7, 0 0 Z"
            fill="#7D8B71"
            fillOpacity="0.22"
            stroke="#5D6B52"
            strokeWidth="0.6"
            strokeOpacity="0.48"
          />
        </g>
      ))}

      {/* Soft ivory blossom buds & antique gold berries */}
      {[
        { x: 84, y: 24, r: 3.5 },
        { x: 118, y: 34, r: 2.8 },
        { x: 152, y: 50, r: 3.2 },
        { x: 174, y: 66, r: 2.3 },
        { x: 60, y: 110, r: 2.6 },
        { x: 132, y: 110, r: 2.8 },
      ].map((b, i) => (
        <circle
          key={i}
          cx={b.x}
          cy={b.y}
          r={b.r}
          fill="#FFFDF9"
          stroke="#B89658"
          strokeWidth="0.85"
          opacity="0.85"
        />
      ))}

      {/* Delicate white garden rose accent near corner */}
      <g transform="translate(36, 36)">
        <circle cx="0" cy="0" r="10" fill="#FFFDF9" fillOpacity="0.85" stroke="#C9AC72" strokeWidth="0.7" />
        <path
          d="M-6 -2 C-4 -7, 4 -7, 6 -2 C7 3, 2 7, -3 5 C-6 3, -5 -2, -1 -3 C2 -4, 4 -1, 2 2 C0 3, -2 2, -1 0"
          stroke="#B89658"
          strokeWidth="0.65"
          strokeOpacity="0.75"
        />
      </g>
    </svg>
  );
};

/**
 * Refined hairline gold divider with central botanical diamond motif.
 */
export const GoldDivider: React.FC<{ className?: string; compact?: boolean }> = ({
  className = '',
  compact = false,
}) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span
      className={`h-px bg-gradient-to-r from-transparent via-[#B89658]/60 to-[#B89658]/75 ${
        compact ? 'w-10 sm:w-14' : 'w-16 sm:w-28'
      }`}
    />
    <svg viewBox="0 0 36 16" className="h-4 w-9 shrink-0" fill="none">
      <path d="M18 1 L24 8 L18 15 L12 8 Z" stroke="#B89658" strokeWidth="0.9" fill="#FFFDF9" />
      <circle cx="18" cy="8" r="1.8" fill="#5D6B52" />
      <path d="M2 8 C6 4, 9 4, 12 8 C9 12, 6 12, 2 8 Z" stroke="#5D6B52" strokeWidth="0.7" fill="#5D6B52" fillOpacity="0.2" />
      <path d="M34 8 C30 4, 27 4, 24 8 C27 12, 30 12, 34 8 Z" stroke="#5D6B52" strokeWidth="0.7" fill="#5D6B52" fillOpacity="0.2" />
    </svg>
    <span
      className={`h-px bg-gradient-to-l from-transparent via-[#B89658]/60 to-[#B89658]/75 ${
        compact ? 'w-10 sm:w-14' : 'w-16 sm:w-28'
      }`}
    />
  </div>
);

/**
 * Circular antique-gold & botanical wreath monogram crest ("S & S").
 */
export const MonogramSeal: React.FC<{ className?: string; text?: string }> = ({
  className = 'h-16 w-16',
  text = 'S&S',
}) => (
  <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
    <circle cx="48" cy="48" r="44" stroke="#B89658" strokeWidth="0.9" strokeOpacity="0.7" />
    <circle cx="48" cy="48" r="39" stroke="#C9AC72" strokeWidth="0.6" strokeDasharray="2 2.5" strokeOpacity="0.8" />
    {/* Minimal wreath ticks */}
    <path d="M22 68 C13 54, 14 35, 25 22" stroke="#5D6B52" strokeWidth="0.75" strokeOpacity="0.55" />
    <path d="M74 68 C83 54, 82 35, 71 22" stroke="#5D6B52" strokeWidth="0.75" strokeOpacity="0.55" />
    <circle cx="48" cy="9" r="1.6" fill="#B89658" />
    <circle cx="48" cy="87" r="1.6" fill="#B89658" />
    <text
      x="48"
      y="51"
      textAnchor="middle"
      dominantBaseline="middle"
      className="fill-[#5D6B52]"
      style={{
        fontFamily: 'Cormorant Garamond, Georgia, serif',
        fontSize: '21px',
        fontStyle: 'italic',
        fontWeight: 500,
        letterSpacing: '0.06em',
      }}
    >
      {text}
    </text>
  </svg>
);

/**
 * Small botanical leaf icon used in section eyebrows.
 */
export const LeafAccent: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 19 C5 11, 11 5, 19 5 C19 13, 13 19, 5 19 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <path d="M5 19 L14 10" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" />
  </svg>
);
