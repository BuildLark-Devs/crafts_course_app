/**
 * Every key this course writes to a learner's device, declared once.
 *
 * `scripts/check-no-exfiltration.mjs` scans the built output for these near an absolute address,
 * because that is what sending one would look like. Before spec 012 it knew exactly one of them —
 * the progress record — while four existed, and the one it did not know,
 * `crafts-course.gallery.v1`, holds the learner's photographs. That check's own header had claimed
 * since spec 011 that it covered them. Its `src/` half did; its built-output half never learned.
 *
 * A list maintained in two places drifts, and this one had already drifted twice: once when spec
 * 010 added the checkpoint record and once when spec 011 added the gallery. So the list lives here,
 * every store module reads it, and `tests/unit/storage-keys-known.test.ts` fails with the name of
 * any key the check does not mention.
 *
 * Not exported from `src/ui/index.ts`, for the reason given in `storage.ts`.
 */

/**
 * The keys, in the order the specs that introduced them arrived.
 *
 * `crafts-course.progress.` is deliberately **not** an entry. It is a prefix spec 007 sweeps when it
 * clears legacy records, not a key anything writes, and listing it would make the parity test demand
 * that a prefix be scanned for as though it were a key.
 */
export const STORAGE_KEYS = [
  'crafts-course.progress.v2',
  'crafts-course.progress.told',
  'crafts-course.checkpoints.v1',
  'crafts-course.gallery.v1',
  'crafts-course.locale',
] as const;

/** A key this course writes. */
export type StorageKey = (typeof STORAGE_KEYS)[number];
