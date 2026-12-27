import type { EntityId } from './ids';

/**
 * What an asset identifier means on disk.
 *
 * Spec 002 typed a step image and a template as naming an asset and said nothing about where that
 * asset lives. Spec 004 turned an identifier into a path by appending `.svg`, which was right for one
 * committed placeholder with no text in it and wrong for photography. This is the replacement.
 *
 * The manifest is **declared**, not inferred: no layer assumes a file extension (FR-014), and an
 * identifier content refers to either resolves to a file somebody committed or fails the build.
 */

/**
 * Photography is raster and compresses lossily; line art is vector and must not.
 *
 * Two kinds rather than one because they are served differently, and because spec 008's printable
 * templates are line art reaching the learner through this same mechanism (FR-019).
 */
export type AssetKind = 'photograph' | 'line-art';

/**
 * What may ship.
 *
 * The provider returns PNG or JPEG and neither is on this list. That is how an unoptimised original
 * becomes *undeclarable* rather than merely discouraged: it cannot be written into the manifest at
 * all, and a file in the asset directory that is not in the manifest fails the check (FR-016,
 * FR-017).
 */
export type AssetFormat = 'webp' | 'svg';

/** Whether this asset was paid for. Decides whether a ledger entry is required. */
export type AssetOrigin = 'generated' | 'fixture';

export interface AssetEntry {
  /** What content refers to. Unique across every kind, because content names an id and not a path. */
  readonly id: EntityId;
  /** The path served, relative to the public root. Declared, never assembled from the id. */
  readonly file: string;
  readonly kind: AssetKind;
  readonly format: AssetFormat;
  /**
   * Pixels. Required, and not for tidiness: a step image whose height is unknown until it loads
   * moves the instruction down the page while a learner is reading it with their hands full.
   */
  readonly width: number;
  readonly height: number;
  /** What the check compares against the file on disk. */
  readonly bytes: number;
  /**
   * `generated` requires a ledger entry; `fixture` must not have one.
   *
   * This is what lets FR-018 and FR-022 both hold. Spec 004's placeholder was never generated, has
   * no ledger entry, and is exempt **by declaration** rather than by a name hardcoded into a script.
   */
  readonly origin: AssetOrigin;
}

export type AssetManifest = readonly AssetEntry[];
