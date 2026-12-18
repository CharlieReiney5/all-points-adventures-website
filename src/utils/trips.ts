import type { CollectionEntry } from 'astro:content';

type Trip = CollectionEntry<'trips'>;

/**
 * A trip is "past" once its last day has passed. The end date is derived from
 * startDate + duration ("N days"); with no startDate a trip is never past.
 * Evaluated at build time, so the site must be rebuilt for trips to roll over.
 */
export function isPastTrip(trip: Trip, now = new Date()): boolean {
  const start = trip.data.startDate;
  if (!start) return false;
  const days = parseInt(trip.data.duration, 10) || 1;
  const end = new Date(`${start}T00:00:00`);
  end.setDate(end.getDate() + days); // midnight after the final day
  return end <= now;
}

const byStart = (a: Trip, b: Trip) =>
  (a.data.startDate || '').localeCompare(b.data.startDate || '');

export function splitTrips(trips: Trip[]) {
  const upcoming = trips.filter(t => !isPastTrip(t)).sort(byStart);
  const past = trips.filter(t => isPastTrip(t)).sort((a, b) => byStart(b, a)); // newest first
  return { upcoming, past };
}
