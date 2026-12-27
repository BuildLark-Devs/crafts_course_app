import type { AssetManifest } from '../core/index';

/**
 * GENERATED FILE — regenerate with `npm run imagery:generate` or `npm run imagery:check --write`.
 *
 * Every asset that ships, with the file actually served. Hand-editing this works and is not the
 * intent: `npm run imagery:check` regenerates it from the files on disk and the ledger and fails
 * when the two disagree, so an edit that is not also true on disk does not survive the gate.
 *
 * It lives in `src/content` because declaring what exists is what the content layer is for. It is
 * the only place that says which assets this course has.
 */
export const ASSETS = [
  {
    // A fixture, not generated imagery: committed by spec 004 so the image slot and its alternative
    // text were exercised before any real picture existed. `origin: 'fixture'` is why it needs no
    // ledger entry and still resolves (FR-018).
    id: 'placeholder-step',
    file: 'assets/line-art/placeholder-step.svg',
    kind: 'line-art',
    format: 'svg',
    width: 160,
    height: 120,
    bytes: 886,
    origin: 'fixture',
  },
] as const satisfies AssetManifest;
