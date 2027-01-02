/**
 * Reading the time, behind a seam.
 *
 * A code expires and a throttle opens, and both are statements about *when*. A test that waited
 * fifteen real minutes to prove an expiry would never be run, and one that called the real clock
 * twice in the same millisecond cannot tell a figure that reads a clock from one that does not —
 * spec 014's momentum assertion moves the clock a year forward for exactly that reason.
 *
 * This is the whole of it. There is deliberately no formatting, no timezone and no duration
 * arithmetic here: those would be a date library growing inside a seam whose only job is `now`.
 */

export interface Clock {
  /** Milliseconds since the epoch. */
  now(): number;
}

/** The clock the application runs on. Tests are handed a different one. */
export const systemClock: Clock = {
  now: () => Date.now(),
};
