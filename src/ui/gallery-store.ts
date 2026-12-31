import { MAX_CAPTION_CHARS, MAX_GALLERY_CHARS, MAX_PHOTOGRAPHS } from './gallery-limits';

/**
 * The photographs a learner has added, kept on their device and sent nowhere.
 *
 * **The version is in the key's name**, as spec 007 settled and spec 010 repeated: a reader only ever
 * opens its own key, so it never has to decide what to do with a record it cannot parse, and FR-021 —
 * such a record is left exactly as it is — becomes structural rather than something this code must
 * remember. A future `v2` writes to its own key.
 *
 * **The key is deliberately outside `crafts-course.progress.`** That prefix is swept by spec 007's
 * `legacyKeys`, which returns every key under it whose suffix is not version-shaped, and
 * `migrateLegacy` then reads each one as a spec 004 lesson record. A gallery sitting there would be
 * destroyed or misread depending only on its suffix. That is also exactly why FR-022's removal has to
 * be an explicit line in `clearAllProgress` and cannot be a consequence of the sweep.
 *
 * **This module imports nothing from `lesson-progress.ts`, and that is forced rather than
 * preferred** — the same position spec 010's module was put in. FR-022 requires `clearAllProgress` to
 * take the photographs with it, and that guarantee has to belong to the function named *clear all
 * progress*, so that module imports this one's clearer, which fixes the direction: importing back
 * would be a cycle the dependency gate refuses.
 *
 * The cost is the four lines of `storage()` below, now kept in **three** places.
 * `tests/unit/gallery-store.test.ts` pins all three to the same answer. What no test can do is make a
 * future fix to one copy reach the other two; extracting them is named as spec 012's work in the
 * plan's deviation table, and the limit is a row in its honest table.
 */

/** The only key this version writes. */
const KEY = 'crafts-course.gallery.v1';

/**
 * A third copy of spec 007's four lines, for the reason given above.
 *
 * Some browsers throw on the property itself when storage is blocked, which is why this is a `try`
 * around a property read and not around a method call.
 */
function storage(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

/** One photograph a learner added. */
export interface GalleryPhotograph {
  /** Generated on the device. Every merge unions by this. */
  readonly id: string;
  /** The reduced photograph. */
  readonly image: string;
  /** Absent when the learner wrote none. Whitespace alone counts as none. */
  readonly caption?: string;
}

interface GalleryRecord {
  readonly photographs: readonly GalleryPhotograph[];
}

/** Why a photograph was not kept, for a sentence the learner reads. */
export type AddRefusal = 'too-large' | 'gallery-full' | 'storage-refused';

/**
 * What `addPhotograph` answers.
 *
 * **A returned value, not a module flag.** Spec 010's quickstart found that
 * `progressWriteFailed()` is a module variable set only by spec 007's own writes, and since every page
 * in this course is a whole load, a page that never writes never sees it — the notice could not
 * appear at all. A caller that uses a return value cannot miss it, and the caller here is in the same
 * turn as the learner's own click (FR-016a).
 */
export type AddResult =
  { readonly kept: true } | { readonly kept: false; readonly why: AddRefusal };

/** Whatever is stored, or `undefined` if it is missing or cannot be read. */
function readRecord(): GalleryRecord | undefined {
  const store = storage();
  if (store === undefined) return undefined;

  let stored: string | null = null;
  try {
    stored = store.getItem(KEY);
  } catch {
    return undefined;
  }
  if (stored === null) return undefined;

  try {
    const parsed: unknown = JSON.parse(stored);
    if (typeof parsed !== 'object' || parsed === null) return undefined;
    const photographs = (parsed as { photographs?: unknown }).photographs;
    if (!Array.isArray(photographs)) return undefined;

    const kept: GalleryPhotograph[] = [];
    for (const entry of photographs) {
      if (typeof entry !== 'object' || entry === null) continue;
      const { id, image, caption } = entry as Record<string, unknown>;
      if (typeof id !== 'string' || id.length === 0) continue;
      if (typeof image !== 'string' || image.length === 0) continue;
      kept.push(
        typeof caption === 'string' && caption.trim().length > 0
          ? { id, image, caption }
          : { id, image },
      );
    }
    return { photographs: kept };
  } catch {
    // Unreadable. Left byte for byte where it is, following spec 007's FR-008 rather than inventing
    // a second rule for the same situation. The caller reports it in place.
    return undefined;
  }
}

/**
 * The photographs, in the order they were stored.
 *
 * Synchronous, like every other reader in this layer. Choosing `localStorage` is what kept it so:
 * only the *adding* of a photograph is asynchronous, because decoding and reducing a file is.
 */
export function readGallery(): readonly GalleryPhotograph[] {
  return readRecord()?.photographs ?? [];
}

/** Whether something is stored that cannot be read, so the page can say so in place (FR-021). */
export function galleryUnreadable(): boolean {
  const store = storage();
  if (store === undefined) return false;
  try {
    const stored = store.getItem(KEY);
    if (stored === null) return false;
    const parsed: unknown = JSON.parse(stored);
    return (
      typeof parsed !== 'object' ||
      parsed === null ||
      !Array.isArray((parsed as { photographs?: unknown }).photographs)
    );
  } catch {
    return true;
  }
}

/** Whether this device can store anything at all, for the sentence FR-037 re-uses. */
export function canStoreGallery(): boolean {
  const store = storage();
  if (store === undefined) return false;
  try {
    store.getItem(KEY);
    return true;
  } catch {
    return false;
  }
}

/** Read, merge, store. The only way anything is written. */
function write(photographs: readonly GalleryPhotograph[]): boolean {
  const store = storage();
  if (store === undefined) return false;
  try {
    store.setItem(KEY, JSON.stringify({ photographs } satisfies GalleryRecord));
    return true;
  } catch {
    return false;
  }
}

/**
 * Add one photograph, keeping every other exactly as it was.
 *
 * Read, merge by identifier, write — spec 007's rule applied to a different store. Replacing the
 * record wholesale would lose whatever another tab had added between the read and the write; a union
 * by identifier loses nothing. What remains is the few microseconds between the two, and
 * `localStorage` offers no compare-and-swap, which spec 007's research D3 already recorded.
 */
export function addPhotograph(entry: GalleryPhotograph): AddResult {
  const existing = readGallery();
  const without = existing.filter((photograph) => photograph.id !== entry.id);

  if (without.length >= MAX_PHOTOGRAPHS) return { kept: false, why: 'gallery-full' };

  const merged = [...without, trim(entry)];
  if (sizeOf(merged) > MAX_GALLERY_CHARS) return { kept: false, why: 'too-large' };

  return write(merged) ? { kept: true } : { kept: false, why: 'storage-refused' };
}

/** Write a caption, or remove it where the learner left only whitespace. */
export function setCaption(id: string, caption: string): boolean {
  const existing = readGallery();
  if (!existing.some((photograph) => photograph.id === id)) return false;
  return write(
    existing.map((photograph) =>
      photograph.id === id ? trim({ ...photograph, caption }) : photograph,
    ),
  );
}

/** Remove one photograph, leaving every other exactly as it was. */
export function removePhotograph(id: string): boolean {
  const existing = readGallery();
  return write(existing.filter((photograph) => photograph.id !== id));
}

/**
 * Remove the whole gallery.
 *
 * Called by spec 007's `clearAllProgress`, which is the one line of that module this feature
 * changes. A learner who asks to be forgotten is forgotten, and FR-022 requires the confirmation to
 * have said so first — this is the only thing in the course that cannot be done again.
 */
export function clearGallery(): void {
  const store = storage();
  if (store === undefined) return;
  try {
    store.removeItem(KEY);
  } catch {
    // Nothing to report: the learner asked for it to be gone and it is either gone or unreachable.
  }
}

/** A caption of nothing but whitespace is no caption (FR-033, and the edge case that says so). */
function trim(entry: GalleryPhotograph): GalleryPhotograph {
  const caption = entry.caption?.trim().slice(0, MAX_CAPTION_CHARS) ?? '';
  return caption.length > 0
    ? { id: entry.id, image: entry.image, caption }
    : { id: entry.id, image: entry.image };
}

/** What the record would occupy, in the characters `localStorage` actually counts. */
function sizeOf(photographs: readonly GalleryPhotograph[]): number {
  return JSON.stringify({ photographs } satisfies GalleryRecord).length;
}
