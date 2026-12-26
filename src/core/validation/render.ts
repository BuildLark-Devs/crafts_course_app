import type { Diagnostic } from './diagnostic';

/**
 * Renders diagnostics in the format research D5 fixes:
 *
 * ```text
 * content: R-DANGLING-REF
 *   at  course "crafts" › unit "sugar-flowers" › lesson "fondant-rose"
 *   why lesson "fondant-rose" requires material "gum-tragacanth", which no material defines.
 * ```
 *
 * SC-002 is measured by whether a reviewer who has never read the validator can fix the content
 * from this alone, which is why the path carries identifiers and the sentence names the items.
 */
export function renderDiagnostic(diagnostic: Diagnostic): string {
  return [
    `content: ${diagnostic.rule}`,
    `  at  ${diagnostic.path}`,
    `  why ${diagnostic.message}`,
  ].join('\n');
}

/** Renders a whole report, in the order the validator produced it. */
export function renderReport(diagnostics: readonly Diagnostic[]): string {
  return diagnostics.map(renderDiagnostic).join('\n\n');
}
