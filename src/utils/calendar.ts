import type { TimelineEvent } from '../data/timeline';
import { weddingConfig } from '../data/weddingConfig';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

/**
 * Converts a local IST date ('YYYY-MM-DD') and time ('HH:mm') to a UTC iCal timestamp string.
 */
function istToUtcIcs(isoDate: string, timeHHmm: string): string {
  const istDate = new Date(`${isoDate}T${timeHHmm}:00+05:30`);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${istDate.getUTCFullYear()}${pad(istDate.getUTCMonth() + 1)}${pad(istDate.getUTCDate())}` +
    `T${pad(istDate.getUTCHours())}${pad(istDate.getUTCMinutes())}00Z`
  );
}

function triggerIcsDownload(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function buildIcsString(params: {
  uid: string;
  summary: string;
  description: string;
  location: string;
  dtStartUtc: string;
  dtEndUtc: string;
}): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const dtStamp =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Siddhesh and Sakshi Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${params.uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${params.dtStartUtc}`,
    `DTEND:${params.dtEndUtc}`,
    `SUMMARY:${escapeIcsText(params.summary)}`,
    `DESCRIPTION:${escapeIcsText(params.description)}`,
    `LOCATION:${escapeIcsText(params.location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadMainWeddingIcs(): void {
  const ics = buildIcsString({
    uid: 'siddhesh-sakshi-wedding-2027@siddheshwedssakshi.com',
    summary: weddingConfig.date.calendarSummary,
    description: weddingConfig.date.calendarDescription,
    location: weddingConfig.date.calendarLocation,
    dtStartUtc: weddingConfig.date.calendarStartUtc,
    dtEndUtc: weddingConfig.date.calendarEndUtc,
  });
  triggerIcsDownload('siddhesh-and-sakshi-wedding-2027.ics', ics);
}

export function getMainWeddingGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: weddingConfig.date.calendarSummary,
    dates: `${weddingConfig.date.calendarStartUtc}/${weddingConfig.date.calendarEndUtc}`,
    details: weddingConfig.date.calendarDescription,
    location: weddingConfig.date.calendarLocation,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadEventIcs(event: TimelineEvent): void {
  const dtStartUtc = istToUtcIcs(event.isoDate, event.startTime);
  const dtEndUtc = istToUtcIcs(event.isoDate, event.endTime);
  const ics = buildIcsString({
    uid: `${event.id}-2027@siddheshwedssakshi.com`,
    summary: `${event.title} — Siddhesh & Sakshi`,
    description: `${event.description} Dress code: ${event.dressCode}. ${event.guestGuidance}`,
    location: `${event.venueName}, ${event.venueArea}, ${event.address}`,
    dtStartUtc,
    dtEndUtc,
  });
  triggerIcsDownload(`siddhesh-sakshi-${event.id}.ics`, ics);
}

export function getEventGoogleCalendarUrl(event: TimelineEvent): string {
  const dtStartUtc = istToUtcIcs(event.isoDate, event.startTime);
  const dtEndUtc = istToUtcIcs(event.isoDate, event.endTime);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — Siddhesh & Sakshi`,
    dates: `${dtStartUtc}/${dtEndUtc}`,
    details: `${event.description} Dress code: ${event.dressCode}. ${event.guestGuidance}`,
    location: `${event.venueName}, ${event.venueArea}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
