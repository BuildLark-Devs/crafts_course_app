import { catalogue, course } from '../content/index';
import type { ContentBundle } from '../core/index';
import { hasErrors, renderReport, validateContent } from '../core/index';

/**
 * The composition root for content.
 *
 * `src/app` is the only layer allowed to import `src/content`, so it is the only layer that can see
 * the whole course, and a course it cannot validate is one it must not render.
 *
 * This runs at module scope on purpose: `next build` imports this module while generating pages, so
 * malformed content fails the build rather than reaching a learner (research D4, FR-003).
 */
const bundle: ContentBundle = { course, catalogue };

const diagnostics = validateContent(bundle);

if (hasErrors(diagnostics)) {
  throw new Error(`Content validation failed.\n\n${renderReport(diagnostics)}\n`);
}

export const content = bundle;
export const contentDiagnostics = diagnostics;
