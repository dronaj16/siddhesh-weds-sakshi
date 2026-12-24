import React, { useState } from 'react';
import {
  Accessibility,
  Building2,
  Car,
  Check,
  Compass,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Plane,
  Sun,
  TrainFront,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { EditorialReveal } from './MotionPrimitives';
import { GoldDivider } from './Ornaments';

export const VenueTravel: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { venue } = weddingConfig;

  const fullAddress = `${venue.name}, ${venue.addressLine1}, ${venue.addressLine2}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const tipIcons = [Plane, TrainFront, Sun];

  return (
    <section id="venue" className="relative bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#B89658]">
            Destination &amp; Hospitality
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2621] sm:text-5xl">
            Venue, Directions &amp; <span className="italic text-[#5D6B52]">Travel Guide</span>
          </h2>
          <GoldDivider className="mt-6" compact />
        </EditorialReveal>

        {/* Main Venue Card + Map Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-12 grid overflow-hidden rounded-3xl border border-[#B89658]/35 bg-[#FFFDF9] shadow-[0_24px_60px_-30px_rgba(44,38,33,0.16)] lg:grid-cols-12"
        >
          {/* Left: Address & Guest Notes */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE6D8] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5D6B52]">
                <MapPin className="h-3 w-3" />
                Primary Wedding Venue
              </span>
              <h3 className="mt-4 font-serif text-3xl font-medium text-[#2C2621] sm:text-[2.15rem]">
                {venue.name}
              </h3>
              <p className="mt-1 font-serif text-sm italic text-[#B89658]">{venue.subtitle}</p>

              <div className="mt-5 rounded-2xl border border-[#E7DCCB] bg-[#FAF6F0]/85 p-4 text-sm leading-relaxed text-[#2C2621]">
                <p>{venue.addressLine1}</p>
                <p>{venue.addressLine2}</p>
                <p className="mt-1.5 text-xs text-[#6E6256]">{venue.coordinatesLabel}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5D6B52] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#4A5641]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-full border border-[#B89658]/50 bg-[#FFFDF9] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#2C2621] transition-colors hover:bg-[#F5EFE6]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#5D6B52]" />
                      Address Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#B89658]" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#E7DCCB] pt-6">
              <div className="flex items-start gap-3">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#5D6B52]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C2621]">
                    Parking &amp; Valet
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6256]">{venue.parkingNote}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-[#B89658]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C2621]">
                    Guest Comfort &amp; Accessibility
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6256]">
                    {venue.accessibilityNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Embedded Map (if configured) or Architectural Map Placeholder */}
          <div className="relative min-h-[320px] border-t border-[#B89658]/25 bg-[#EFE6D8] lg:col-span-6 lg:border-t-0 lg:border-l">
            {venue.mapsEmbedUrl ? (
              <iframe
                title="Wedding venue map"
                src={venue.mapsEmbedUrl}
                className="h-full min-h-[320px] w-full border-0 grayscale-[20%] sepia-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden p-8 text-center">
                {/* Tasteful vector cartography lines (pure SVG, zero broken assets) */}
                <svg
                  viewBox="0 0 600 420"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="mapGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                      <path
                        d="M 48 0 L 0 0 0 48"
                        fill="none"
                        stroke="#C9AC72"
                        strokeWidth="0.6"
                        strokeOpacity="0.45"
                      />
                    </pattern>
                  </defs>
                  <rect width="600" height="420" fill="url(#mapGrid)" />
                  {/* Stylized winding avenues */}
                  <path
                    d="M-20 310 C120 270, 210 220, 300 205 C395 188, 490 120, 620 95"
                    stroke="#FFFDF9"
                    strokeWidth="12"
                    fill="none"
                  />
                  <path
                    d="M-20 310 C120 270, 210 220, 300 205 C395 188, 490 120, 620 95"
                    stroke="#B89658"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d="M170 -20 C190 110, 250 165, 300 205 C355 248, 390 340, 440 440"
                    stroke="#FFFDF9"
                    strokeWidth="9"
                    fill="none"
                  />
                  <path
                    d="M90 120 Q230 140 310 210 T530 280"
                    stroke="#FFFDF9"
                    strokeWidth="6"
                    fill="none"
                    opacity="0.85"
                  />
                  {/* Subtle botanical park shapes */}
                  <ellipse cx="445" cy="215" rx="68" ry="42" fill="#5D6B52" fillOpacity="0.1" />
                  <ellipse cx="145" cy="245" rx="52" ry="30" fill="#5D6B52" fillOpacity="0.08" />
                </svg>

                {/* Central Pin Card */}
                <div className="relative z-10 flex flex-col items-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B89658]/60 bg-[#FFFDF9] shadow-[0_14px_30px_-10px_rgba(44,38,33,0.22)]">
                    <MapPin className="h-7 w-7 text-[#5D6B52]" />
                  </span>
                  <div className="mt-4 max-w-xs rounded-2xl border border-[#B89658]/40 bg-[#FFFDF9]/94 px-5 py-4 shadow-sm backdrop-blur-xs">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89658]">
                      <Compass className="h-3 w-3" />
                      Interactive Map Slot
                    </p>
                    <p className="mt-1.5 font-serif text-lg font-medium text-[#2C2621]">
                      {venue.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E6256]">
                      Paste your Google Maps embed link in <code className="font-mono text-[10px]">weddingConfig.ts</code> to show a live map right here.
                    </p>
                    <a
                      href={venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D6B52] underline decoration-[#B89658]/60 underline-offset-4 hover:text-[#2C2621]"
                    >
                      Launch Directions
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Travel Tips Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {venue.travelTips.map((tip, idx) => {
            const Icon = tipIcons[idx] ?? Compass;
            return (
              <div
                key={tip.title}
                className="rounded-2xl border border-[#B89658]/28 bg-[#FFFDF9] p-6 shadow-[0_12px_30px_-24px_rgba(44,38,33,0.14)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B89658]/40 bg-[#F5EFE6] text-[#5D6B52]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#2C2621]">{tip.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6256]">{tip.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Nearby Accommodations */}
        <div className="mt-16">
          <div className="flex flex-col items-center justify-between gap-2 border-b border-[#B89658]/25 pb-5 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89658]">
                Where to Stay
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#2C2621] sm:text-3xl">
                Recommended Nearby Accommodations
              </h3>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#6E6256]">
              <Building2 className="h-3.5 w-3.5 text-[#5D6B52]" />
              Placeholder hotels — customize before sharing
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {venue.accommodations.map((hotel) => (
              <article
                key={hotel.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DCCB] bg-[#EFE6D8]/55 p-6 transition-colors hover:border-[#B89658]/50 hover:bg-[#FFFDF9]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5D6B52]">
                      {hotel.distance}
                    </span>
                    <span className="rounded-full border border-[#B89658]/35 bg-[#FFFDF9] px-2.5 py-0.5 text-[10px] text-[#6E6256]">
                      {hotel.tier}
                    </span>
                  </div>
                  <h4 className="mt-3 font-serif text-xl font-medium text-[#2C2621]">
                    {hotel.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#6E6256]">{hotel.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#B89658]/20 pt-3.5 text-xs">
                  <a
                    href={`tel:${hotel.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#2C2621] hover:text-[#5D6B52]"
                  >
                    <Phone className="h-3 w-3 text-[#B89658]" />
                    {hotel.phone}
                  </a>
                  <a
                    href={hotel.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5D6B52] hover:underline"
                  >
                    Map →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Family Coordinator Contacts Quick-Card */}
        <div className="mt-10 rounded-3xl border border-[#B89658]/30 bg-[#FFFDF9] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 border-b border-[#EFE6D8] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89658]">
                Concierge &amp; Directions Support
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#2C2621]">
                Family Coordinators
              </h3>
            </div>
            <p className="text-xs text-[#6E6256]">
              Call anytime for arrival coordination or hotel block assistance.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {weddingConfig.coordinators.map((coord) => (
              <div
                key={coord.name}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7DCCB] bg-[#FAF6F0]/75 px-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-medium text-[#2C2621]">
                    {coord.name}
                  </p>
                  <p className="truncate text-[11px] text-[#6E6256]">{coord.role}</p>
                </div>
                <a
                  href={`tel:${coord.phone}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#5D6B52]/35 bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-medium text-[#5D6B52] transition-colors hover:bg-[#5D6B52] hover:text-[#FFFDF9]"
                >
                  <Phone className="h-3 w-3" />
                  Call
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
