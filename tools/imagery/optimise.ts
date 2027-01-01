import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { AssetEntry, AssetKind } from '../../src/core/index';
import { FORMAT_FOR, pathFor } from './assets.ts';
import { REPOSITORY, type Workspace } from './workspace.ts';

/**
 * Turning what the provider returned into what ships.
 *
 * `sharp` is used here and in `tools/icon/build.ts`, and nowhere else. (Until spec 015 this line
 * said "here and nowhere else", which that specification made false. A comment that is quietly
 * wrong is how spec 012’s three prose-counted-as-code findings started, so it is corrected rather
 * than left.) It is already installed as an optional dependency of Next,
 * declared in devDependencies because an optional dependency may be skipped, and reachable from no
 * layer the application is built from (rules R7 and R8). The constitution prefers a package to a
 * bespoke implementation and Node has no image codec, so writing an encoder by hand to avoid a
 * package already on disk would invert the rule it claims to honour (research D2).
 *
 * Imported lazily so that nothing which merely *reads* this module loads a 29 MB native addon.
 */

export interface OptimiseResult {
  readonly entry: Omit<AssetEntry, 'id' | 'origin'> & { readonly id: string };
  readonly originalBytes: number;
  readonly optimisedBytes: number;
}

/**
 * Photography becomes WebP; line art is passed through.
 *
 * Line art is vector and re-encoding it would be the one thing optimisation must not do: a template
 * a learner prints at a measured scale cannot be resampled.
 */
export async function optimise(
  originalPath: string,
  id: string,
  kind: AssetKind,
  workspace: Workspace = REPOSITORY,
): Promise<OptimiseResult> {
  const destination = pathFor(id, kind, workspace);
  mkdirSync(dirname(destination), { recursive: true });
  const originalBytes = statSync(originalPath).size;

  if (kind === 'line-art') {
    copyFileSync(originalPath, destination);
    const svg = readFileSync(destination, 'utf8');
    const { width, height } = svgDimensions(svg);
    return {
      entry: {
        id,
        file: destination.replace(/\\/g, '/').slice(`${workspace.publicRoot}/`.length),
        kind,
        format: FORMAT_FOR[kind],
        width,
        height,
        bytes: statSync(destination).size,
      },
      originalBytes,
      optimisedBytes: statSync(destination).size,
    };
  }

  const { default: sharp } = await import('sharp');
  const image = sharp(originalPath);
  const metadata = await image.metadata();
  // Quality 82 is the usual point where WebP stops being distinguishable from the original at a
  // glance; a step photograph is looked at, not inspected.
  const encoded = await image.webp({ quality: 82 }).toBuffer();
  writeFileSync(destination, encoded);

  return {
    entry: {
      id,
      file: destination.replace(/\\/g, '/').slice(`${workspace.publicRoot}/`.length),
      kind,
      format: FORMAT_FOR[kind],
      width: metadata.width ?? 0,
      height: metadata.height ?? 0,
      bytes: encoded.byteLength,
    },
    originalBytes,
    optimisedBytes: encoded.byteLength,
  };
}

/**
 * An SVG's own stated size.
 *
 * Read from the markup rather than rendered, because line art carries its dimensions and rendering
 * it to measure them would need the codec this branch exists to avoid.
 */
export function svgDimensions(svg: string): { width: number; height: number } {
  const viewBox = /viewBox\s*=\s*"([^"]+)"/.exec(svg);
  if (viewBox?.[1] !== undefined) {
    const parts = viewBox[1].trim().split(/[\s,]+/).map(Number);
    const width = parts[2];
    const height = parts[3];
    if (width !== undefined && height !== undefined && width > 0 && height > 0) {
      return { width, height };
    }
  }
  const width = /\bwidth\s*=\s*"(\d+)/.exec(svg);
  const height = /\bheight\s*=\s*"(\d+)/.exec(svg);
  if (width?.[1] !== undefined && height?.[1] !== undefined) {
    return { width: Number(width[1]), height: Number(height[1]) };
  }
  throw new Error(
    'the SVG states neither a viewBox nor a width and height, so its dimensions are unknown. ' +
      'An asset without dimensions would let a step image move the instruction as it loads.',
  );
}
