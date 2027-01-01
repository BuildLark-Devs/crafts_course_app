/**
 * Turning one hand-drawn mark into the files a home screen needs.
 *
 * Spec 015, FR-013. **Run by a person, never by a gate**: `npm run icon:build`. The output is
 * committed, in the way `src/content/assets.ts` is committed, so that a build never depends on this
 * having been run and so that no check in this project needs an image encoder.
 *
 * NO NEW DEPENDENCY. `sharp` is already in devDependencies -- it is an optional dependency of the
 * framework, declared explicitly because an optional one may be skipped -- and it is imported
 * LAZILY here for the same reason `tools/imagery/optimise.ts` does it: merely reading this module
 * should not load a 29 MB native addon.
 *
 * Rule R7 forbids `src` importing `tools`; rule R8 forbids `tools` importing `src/app`, `src/ui` or
 * `src/content`. This file imports neither, so both hold.
 *
 * WHAT THIS DOES NOT ESTABLISH, and nothing else does either: that the committed PNGs still match
 * `source.svg`. A byte comparison would be a promise about whether `sharp` encodes identically on
 * every machine, which is a promise about `sharp` and not about this repository. Redraw the source,
 * forget to run this, and every gate stays green. Recorded as row 5 of the plan's honest table.
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const SOURCE = 'tools/icon/source.svg';
const OUT_DIR = 'public/icons';

/** The background the maskable inset is filled with: `--clay`, the same as the drawing's. */
const BACKGROUND = { r: 0xa8, g: 0x54, b: 0x3c, alpha: 1 };

/**
 * The maskable icon is the same drawing at 80% of the square, centred.
 *
 * A circular crop on Android keeps roughly the middle 80%. Insetting is what keeps the cutter's
 * ring from being sliced. The plain icons are NOT inset: they would look shrunken on every surface
 * that does not crop, which is why this is a separate file rather than a second `purpose` on one.
 */
const MASKABLE_FRACTION = 0.8;

interface Output {
  readonly file: string;
  readonly pixels: number;
  readonly maskable: boolean;
}

const OUTPUTS: readonly Output[] = [
  { file: 'icon-192.png', pixels: 192, maskable: false },
  { file: 'icon-512.png', pixels: 512, maskable: false },
  { file: 'icon-maskable-512.png', pixels: 512, maskable: true },
  { file: 'apple-touch-icon-180.png', pixels: 180, maskable: false },
];

async function main(): Promise<void> {
  const { default: sharp } = await import('sharp');
  const svg = readFileSync(SOURCE);

  mkdirSync(OUT_DIR, { recursive: true });

  for (const output of OUTPUTS) {
    const target = `${OUT_DIR}/${output.file}`;
    mkdirSync(dirname(target), { recursive: true });

    if (!output.maskable) {
      const png = await sharp(svg, { density: 512 })
        .resize(output.pixels, output.pixels)
        .png()
        .toBuffer();
      writeFileSync(target, png);
    } else {
      const inner = Math.round(output.pixels * MASKABLE_FRACTION);
      const pad = Math.round((output.pixels - inner) / 2);
      const png = await sharp(svg, { density: 512 })
        .resize(inner, inner)
        .extend({
          top: pad,
          bottom: output.pixels - inner - pad,
          left: pad,
          right: output.pixels - inner - pad,
          background: BACKGROUND,
        })
        .png()
        .toBuffer();
      writeFileSync(target, png);
    }

    console.log(`icon:build: wrote ${target} at ${output.pixels} x ${output.pixels}`);
  }

  console.log(
    `icon:build: ${OUTPUTS.length} files from ${SOURCE}. They are COMMITTED; no gate runs this.`,
  );
}

await main();
