import { hasErrors } from './diagnostic';
import { renderReport } from './render';
import type { ContentBundle } from './types';
import { validateContent } from './validate';

/**
 * Validates content and refuses to go on when anything is wrong.
 *
 * This lives here rather than inline in the composition root so that it can be tested. A guard
 * written where only a malformed real course could reach it is a guard nobody can prove, which is
 * how it stood until the convergence pass said so.
 *
 * Warnings are reported by the caller if it wants them; they never stop anything (contract C5).
 *
 * @throws when any diagnostic is an error, with the whole report rendered into the message, so a
 * build log shows every problem at once rather than the first.
 */
export function assertContentValid(bundle: ContentBundle): void {
  const diagnostics = validateContent(bundle);
  if (hasErrors(diagnostics)) {
    const errors = diagnostics.filter((diagnostic) => diagnostic.severity === 'error');
    throw new Error(`Content validation failed.\n\n${renderReport(errors)}\n`);
  }
}
