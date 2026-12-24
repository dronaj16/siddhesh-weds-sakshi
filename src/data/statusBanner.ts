import { celebrationTimeline, type TimelineEvent } from './timeline';

export type StatusBannerBadge =
  | 'LIVE UPDATE'
  | 'LIVE NOW'
  | 'UP NEXT'
  | 'COUNTING DOWN'
  | 'ANNOUNCEMENT'
  | 'DAY-OF NOTICE'
  | 'THANK YOU';

export type StatusBannerTone = 'sage' | 'gold' | 'warm';

export interface ManualAnnouncementConfig {
  /**
   * Toggle to `true` to broadcast a manual day-of announcement
   * (e.g., muhurat timing updates, shuttle departures, or venue transitions).
   * When `false`, the banner automatically switches to the schedule-aware fallback mode.
   */
  enabled: boolean;
  badge: StatusBannerBadge;
  message: string;
  detail?: string;
  tone: StatusBannerTone;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ResolvedStatusBanner {
  id: string;
  mode: 'manual' | 'live' | 'upcoming' | 'countdown' | 'concluded';
  badge: StatusBannerBadge;
  message: string;
  detail?: string;
  tone: StatusBannerTone;
  ctaLabel?: string;
  ctaHref?: string;
  pulse?: boolean;
}

/**
 * Centralized configuration for the Live / Dynamic Event Status Banner.
 * Edit `manualAnnouncement` for instant day-of notices without touching layout code.
 */
export const statusBannerConfig: {
  manualAnnouncement: ManualAnnouncementConfig;
  dynamicFallbackEnabled: boolean;
} = {
  manualAnnouncement: {
    enabled: false,
    badge: 'DAY-OF NOTICE',
    message: 'Welcome shuttles depart from The Alabaster Grand Hotel 30 minutes before each ceremony.',
    detail: 'Need assistance? Call the Family Coordinators in the Venue section.',
    tone: 'gold',
    ctaLabel: 'View Venue & Contacts',
    ctaHref: '#venue',
  },
  dynamicFallbackEnabled: true,
};

function eventStartMs(event: TimelineEvent): number {
  return new Date(`${event.isoDate}T${event.startTime}:00+05:30`).getTime();
}

function eventEndMs(event: TimelineEvent): number {
  return new Date(`${event.isoDate}T${event.endTime}:00+05:30`).getTime();
}

function formatTimeUntil(diffMs: number): string {
  const totalMinutes = Math.max(1, Math.floor(diffMs / 60000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 1) return `in ${days} days`;
  if (days === 1) return hours > 0 ? `in 1 day, ${hours}h` : 'tomorrow';
  if (hours >= 1) return `in ${hours}h ${minutes}m`;
  return `in ${minutes} min`;
}

/**
 * Resolves which status banner to display:
 * 1. Manual day-of announcement (highest priority when enabled)
 * 2. Active celebration currently happening (LIVE NOW)
 * 3. Next upcoming celebration from the 5-event schedule (UP NEXT / COUNTING DOWN)
 * 4. Post-wedding gratitude message once all celebrations conclude
 */
export function resolveActiveBanner(nowMs: number = Date.now()): ResolvedStatusBanner | null {
  const { manualAnnouncement, dynamicFallbackEnabled } = statusBannerConfig;

  if (manualAnnouncement.enabled && manualAnnouncement.message.trim()) {
    return {
      id: `manual-${manualAnnouncement.badge}-${manualAnnouncement.message.slice(0, 24)}`,
      mode: 'manual',
      badge: manualAnnouncement.badge,
      message: manualAnnouncement.message.trim(),
      detail: manualAnnouncement.detail?.trim(),
      tone: manualAnnouncement.tone,
      ctaLabel: manualAnnouncement.ctaLabel,
      ctaHref: manualAnnouncement.ctaHref,
      pulse: manualAnnouncement.badge === 'LIVE UPDATE' || manualAnnouncement.badge === 'LIVE NOW',
    };
  }

  if (!dynamicFallbackEnabled || celebrationTimeline.length === 0) {
    return null;
  }

  const ordered = [...celebrationTimeline].sort((a, b) => eventStartMs(a) - eventStartMs(b));

  // Active celebration right now
  const activeEvent = ordered.find((ev) => nowMs >= eventStartMs(ev) && nowMs <= eventEndMs(ev));
  if (activeEvent) {
    return {
      id: `live-${activeEvent.id}`,
      mode: 'live',
      badge: 'LIVE NOW',
      message: `${activeEvent.title} is underway at ${activeEvent.venueName}`,
      detail: activeEvent.displayTime,
      tone: 'sage',
      ctaLabel: 'Event Details',
      ctaHref: '#events',
      pulse: true,
    };
  }

  // Next upcoming celebration
  const nextEvent = ordered.find((ev) => eventStartMs(ev) > nowMs);
  if (nextEvent) {
    const diffMs = eventStartMs(nextEvent) - nowMs;
    const within48Hours = diffMs <= 48 * 60 * 60 * 1000;
    const shortDate = nextEvent.dateLabel.replace(/^[A-Za-z]+,\s*/, '');
    return {
      id: `${within48Hours ? 'upnext' : 'countdown'}-${nextEvent.id}`,
      mode: within48Hours ? 'upcoming' : 'countdown',
      badge: within48Hours ? 'UP NEXT' : 'COUNTING DOWN',
      message: within48Hours
        ? `${nextEvent.title} begins ${formatTimeUntil(diffMs)} · ${nextEvent.venueName}`
        : `Celebrations open with ${nextEvent.title} on ${shortDate} (${formatTimeUntil(diffMs)})`,
      detail: nextEvent.displayTime,
      tone: within48Hours ? 'gold' : 'warm',
      ctaLabel: within48Hours ? 'View Schedule' : 'View Timeline',
      ctaHref: '#events',
      pulse: within48Hours,
    };
  }

  // All 5 celebrations completed
  return {
    id: 'concluded-2027',
    mode: 'concluded',
    badge: 'THANK YOU',
    message: 'Thank you for celebrating Siddhesh & Sakshi’s wedding weekend with us.',
    tone: 'warm',
    ctaLabel: 'Read Wishes',
    ctaHref: '#wishes',
  };
}
