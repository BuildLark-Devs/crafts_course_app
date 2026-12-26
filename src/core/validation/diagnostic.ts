/**
 * What the validator reports.
 *
 * Severity is the only thing that separates a warning from an error: an error fails the build, a
 * warning does not. Nothing else about them differs (contract C5).
 */

/** Whether a diagnostic stops the build. */
export type Severity = 'error' | 'warning';

/** One violation, at one place, of one rule. */
export interface Diagnostic {
  /** A stable rule identifier such as `R-DANGLING-REF`, documented in the validation contract. */
  readonly rule: string;
  /** Where it is, built from identifiers rather than array indices so an author can search for it. */
  readonly path: string;
  /** One sentence naming the items involved. */
  readonly message: string;
  readonly severity: Severity;
  /**
   * Where this sits in a walk of the course, used only to order the report. Rules already walk the
   * content in order, so each one knows its own index; sorting on it is what makes a report read
   * top to bottom instead of grouped by whichever rule ran first.
   */
  readonly order: number;
}

/**
 * Builds an author-facing path.
 *
 * `path('course "crafts"', 'unit "sugar-flowers"')` gives
 * `course "crafts" › unit "sugar-flowers"`.
 */
export function path(...segments: readonly string[]): string {
  return segments.join(' › ');
}

/** Names an item the way a path segment should: `lesson "fondant-rose"`. */
export function segment(kind: string, id: string): string {
  return `${kind} "${id}"`;
}

/** True when any diagnostic would stop a build. */
export function hasErrors(diagnostics: readonly Diagnostic[]): boolean {
  return diagnostics.some((diagnostic) => diagnostic.severity === 'error');
}
