import type { LocaleCode } from '../core/index';

/**
 * Everything the two web app manifests declare, except the words.
 *
 * Spec 015. The words — name, short name and description — come from the locale's catalogue, which
 * is why they are not here: this module holds the values that are the same in both languages, and
 * the two that are not only because they name a locale.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS SPECIFICATION WRITES NONE OF THE THREE STORED RECORDS. FR-027.
 *
 *   | Key                            | Owner    | What it holds                              | Written here? |
 *   | crafts-course.progress.v2      | Spec 007 | completed, lastVisited, finished           | No            |
 *   | crafts-course.checkpoints.v1   | Spec 010 | the questions answered correctly, nothing else | No        |
 *   | crafts-course.gallery.v1       | Spec 011 | the learner's own photographs              | No            |
 *
 * There is no fourth key and nothing here reads localStorage. `storage-single-reader` and
 * `storage-keys-known`, which spec 014 added after a refusal passed the whole gate, both pass
 * untouched.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

/**
 * The colour the system frame sits against, and what a device paints before the first frame.
 *
 * **Paired with `--paper` in `src/app/global.css`, and that pairing is one decision in two places.**
 * `tests/unit/manifest-values.test.ts` reads both and fails naming both values and which drifted.
 * Spec 008 paired a print margin with a numeric limit the same way, and recorded that changing one
 * alone makes the other quietly wrong. Here the cost of a drift is a seam of a colour this course
 * never uses, around every page of an installed application.
 *
 * Both members hold the same value deliberately: this interface is light only and has one surface
 * colour. That is not a simplification waiting to be "fixed".
 */
export const SURFACE_COLOUR = '#fdfbf8';

/**
 * No browser chrome, on both platforms.
 *
 * `minimal-ui` would keep a back control on Android and be ignored entirely by iOS, which is a
 * guarantee that holds on half the devices. The cost of this choice is that there is no browser
 * back button anywhere, and FR-017 — every page carries a control to another page — is what pays
 * it. `tests/built/no-dead-ends.test.ts` is that requirement's gate.
 */
export const DISPLAY_MODE = 'standalone';

/**
 * The whole origin, which is WIDER than where the application starts, on purpose.
 *
 * A scope narrowed to `/{locale}` would throw a learner out of the installed application the
 * moment they used the language switcher — the browser would open the other language in an
 * ordinary window. The installed course opens in the language it was installed in and may still
 * roam everything, including the entry page.
 */
export const SCOPE = '/';

/**
 * Where an installed course opens: its own locale's address.
 */
export function startUrl(locale: LocaleCode): string {
  return `/${locale}`;
}

/**
 * Which installation this is.
 *
 * **Declared separately from `startUrl`, though both return the same string today.** They answer
 * different questions — *which installation is this* and *where does it open* — and a browser
 * recognises an already-installed application by this value. A future change to where the course
 * opens must not hand a learner a second icon beside the first.
 *
 * The two locales MUST resolve to different values. If they did not, installing Spanish would
 * replace English with no warning and no error anywhere; `tests/unit/manifest-values.test.ts`
 * asserts the difference, naming both values.
 */
export function manifestId(locale: LocaleCode): string {
  return `/${locale}`;
}

/** One icon as a manifest declares it. */
export interface IconEntry {
  readonly src: string;
  readonly sizes: string;
  readonly type: string;
  readonly purpose?: 'maskable';
}

/**
 * The icons, at the sizes a home screen and an install prompt require.
 *
 * Produced from one hand-drawn `tools/icon/source.svg` by `tools/icon/build.ts` and **committed**,
 * in the way `src/content/assets.ts` is committed, so that a build never depends on the tool having
 * been run and no gate ever needs an image encoder.
 *
 * They live in `public/` because a manifest has to NAME their paths, and `public/` is the one
 * directory served verbatim at addresses nobody generates. That costs a second pin in
 * `scripts/check-public-shipped.mjs`, which lists these four by exact name.
 *
 * **The maskable icon is a separate FILE and not a flag on the 512.** Maskable artwork must be inset
 * so a circular crop does not cut it, and the plain icon must not be inset or it looks shrunken
 * wherever nothing crops.
 *
 * `apple-touch-icon-180.png` is not listed here: iOS ignores a manifest's icons entirely and reads
 * a `<link>`, which both root layouts declare.
 */
export const MANIFEST_ICONS: readonly IconEntry[] = [
  // The smallest size Android requires before it will offer an install at all.
  { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
  // The install prompt and the launch screen draw from this.
  { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
  // Android's adaptive crop.
  {
    src: '/icons/icon-maskable-512.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'maskable',
  },
];

/** Read by a `<link>` in both root layouts, because iOS reads nothing else. */
export const APPLE_TOUCH_ICON = '/icons/apple-touch-icon-180.png';

/**
 * Every icon file this specification ships, including the Apple one.
 *
 * One list, read by the test that checks each file's real pixel dimensions against what is
 * declared. A second list would be a second truth.
 */
export const ICON_FILES: readonly { readonly path: string; readonly pixels: number }[] = [
  { path: 'public/icons/icon-192.png', pixels: 192 },
  { path: 'public/icons/icon-512.png', pixels: 512 },
  { path: 'public/icons/icon-maskable-512.png', pixels: 512 },
  { path: 'public/icons/apple-touch-icon-180.png', pixels: 180 },
];

/**
 * No orientation is declared, and the absence is the decision.
 *
 * FR-004: a learner props a phone at whatever angle their hands allow, often with paste on their
 * fingers, and locking an orientation takes that away for nothing. There is deliberately no
 * constant here to set.
 */
