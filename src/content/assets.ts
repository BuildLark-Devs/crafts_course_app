import type { AssetManifest } from '../core/index';

/**
 * GENERATED FILE — regenerate with `npm run imagery:check -- --write`.
 *
 * Every asset that ships, with the file actually served. Hand-editing this works and is not the
 * intent: `npm run imagery:check` regenerates it from the files on disk and the ledger and fails
 * when the two disagree, so an edit that is not also true on disk does not survive the gate.
 *
 * It lives in `src/content` because declaring what exists is what the content layer is for.
 */
export const ASSETS = [
  {
    id: 'fondant-conditioning-1',
    file: 'assets/photograph/fondant-conditioning-1.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 67662,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-2',
    file: 'assets/photograph/fondant-conditioning-2.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 51484,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-3',
    file: 'assets/photograph/fondant-conditioning-3.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 35048,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-4',
    file: 'assets/photograph/fondant-conditioning-4.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 50330,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-5',
    file: 'assets/photograph/fondant-conditioning-5.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 45106,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-6',
    file: 'assets/photograph/fondant-conditioning-6.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 53494,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-7',
    file: 'assets/photograph/fondant-conditioning-7.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 48792,
    origin: 'generated',
  },
  {
    id: 'fondant-conditioning-8',
    file: 'assets/photograph/fondant-conditioning-8.webp',
    kind: 'photograph',
    format: 'webp',
    width: 1024,
    height: 1024,
    bytes: 40576,
    origin: 'generated',
  },
  {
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
