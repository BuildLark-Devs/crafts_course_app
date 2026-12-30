import type { Hazard, LocalisedText, Step, StepImage } from '../core/index';

/**
 * The ordered parts of a step, as a learner reads them.
 *
 * **This is where constitution principle VI enters the interface.** The principle requires a
 * precaution to come before a step involving heat, blades or wire. Specs 002 and 003 made the data
 * correct: such a step cannot omit its precaution, and cannot carry it in one language only.
 * Neither of them put it on a screen.
 *
 * The order lives here and nowhere else. A component is handed this list and loops over it; it is
 * never handed a step, so it has no `precaution` and `instruction` to arrange, and there is no
 * exported component that renders an instruction alone. A warning shown after the instruction is a
 * warning the learner meets after the cut, and that is not a mistake a review should have to catch
 * (research D2).
 */

export type StepBlock =
  | { readonly kind: 'hazards'; readonly hazards: readonly [Hazard, ...Hazard[]] }
  | { readonly kind: 'precaution'; readonly text: LocalisedText }
  | { readonly kind: 'image'; readonly image: StepImage }
  | { readonly kind: 'template'; readonly template: string }
  | { readonly kind: 'instruction'; readonly text: LocalisedText }
  | { readonly kind: 'tip'; readonly text: LocalisedText };

/**
 * Hazards, then the precaution, then the image, then the instruction, then the tip.
 *
 * Hazards come before the precaution so a learner reads *what this involves* and then *what to do
 * about it*. The tip is last and is a different kind, so it cannot occupy the precaution's place
 * (FR-007).
 */
export function stepBlocks(step: Step): readonly StepBlock[] {
  const blocks: StepBlock[] = [];

  // Destructured rather than length-checked: `length > 0` does not narrow a tuple union, and the
  // non-empty shape is what the block type promises a consumer. Rebuilding it here keeps that
  // promise without a cast, which would have thrown the guarantee away to satisfy the compiler.
  const [firstHazard, ...otherHazards] = step.hazards;
  if (firstHazard !== undefined) {
    blocks.push({ kind: 'hazards', hazards: [firstHazard, ...otherHazards] });
  }
  if (step.precaution !== undefined) {
    blocks.push({ kind: 'precaution', text: step.precaution });
  }
  if (step.image !== undefined) {
    blocks.push({ kind: 'image', image: step.image });
  }
  // After the image and before the instruction, which is to say **after the precaution**. That
  // is the ordering this course protects: nothing may come between a learner and a warning
  // about a blade. Inserting a block between the precaution and the instruction moves
  // neither, so tests/built/precaution-order.test.ts must pass untouched. If it ever needs
  // editing to accommodate a template, the template is in the wrong place and the fix is
  // this function.
  if (step.template !== undefined) {
    blocks.push({ kind: 'template', template: step.template });
  }

  blocks.push({ kind: 'instruction', text: step.instruction });
  if (step.tip !== undefined) {
    blocks.push({ kind: 'tip', text: step.tip });
  }

  return blocks;
}
