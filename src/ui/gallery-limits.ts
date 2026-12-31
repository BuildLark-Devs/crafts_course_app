/**
 * How much of a learner's device the gallery may use, and why these three numbers and not others.
 *
 * Photographs share `localStorage` with spec 007's progress record. That was decided against the
 * measurement rather than in ignorance of it, so FR-016's obligation — adding photographs must never
 * stop progress being recorded — is met by a declared ceiling, not by separation.
 *
 * **The arithmetic, measured rather than estimated.** Base64 expands a file by **1.3334**, measured
 * on a real course file: `public/assets/photograph/basic-shapes-1.webp`, 56,974 bytes, becomes 75,968
 * characters. So `MAX_PHOTOGRAPH_CHARS` is about 210,000 bytes of image — a 1,280-pixel long edge
 * re-encoded, which is an ordinary photograph and not a thumbnail.
 *
 * **Why it is safe where a browser offers least.** A full gallery is 2,240,000 characters. Safari's
 * documented per-origin limit is about 5 MB, which leaves roughly 2.76 MB; the progress record, the
 * checkpoint record and the stored locale together are a few kilobytes, so the headroom is three
 * orders of magnitude more than they need. The Chromium that was probed accepted 49 MiB and refused
 * the fiftieth 1 MiB chunk, so a full gallery is under five per cent of that ceiling.
 *
 * **What no gate here establishes**, stated rather than implied: whether these figures are generous
 * enough to be useful, and whether they hold on a browser nobody has measured. Safari's 5 MB is
 * documented, not probed, and Firefox's is neither. That is a row in the plan's honest table and a
 * quickstart step on a real device.
 */

/**
 * The stored size of one photograph, in characters.
 *
 * Characters, not bytes, because characters are what `localStorage` stores and therefore what it
 * counts. A figure in bytes would need the 1.3334 applied at every comparison and would drift the
 * first time somebody forgot.
 */
export const MAX_PHOTOGRAPH_CHARS = 280_000;

/** The greatest number of photographs the gallery holds. */
export const MAX_PHOTOGRAPHS = 8;

/**
 * The total the gallery may occupy, in characters.
 *
 * **An equality, not a bound**: `MAX_PHOTOGRAPHS × MAX_PHOTOGRAPH_CHARS === MAX_GALLERY_CHARS`
 * exactly. `tests/unit/gallery-limits.test.ts` asserts it, so a change to one of the three that is
 * not matched in another fails by name rather than drifting quietly. Spec 008 paired the 12.7 mm
 * margin in `global.css` with the limits in `numbers.ts` the same way, for the same reason.
 */
export const MAX_GALLERY_CHARS = 2_240_000;

/** The greatest length of a caption a learner writes. */
export const MAX_CAPTION_CHARS = 140;

/**
 * The longest edge a stored photograph is reduced to, in pixels.
 *
 * Not one of FR-018's three declared figures — it is how the reduction reaches
 * `MAX_PHOTOGRAPH_CHARS`, not a limit a learner meets — but it lives here so that the size, the
 * count and the dimension cannot be changed in three different places.
 */
export const REDUCED_LONG_EDGE_PX = 1_280;
