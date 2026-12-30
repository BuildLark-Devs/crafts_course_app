import type { LocalisedText } from '../i18n/text';
import type { EntityId } from './ids';
import type { StepImage } from './step';

/**
 * A short check a learner can work through before spending materials on a mistake.
 *
 * The model's whole job here is to make five mistakes impossible to write down rather than merely
 * wrong to write, so that only one of them needs a validation rule at all (contract C1):
 *
 * - a checkpoint with no question — the non-empty tuple `Checkpoint.questions`, the construct
 *   `HazardousStep.hazards` already uses;
 * - a question offering fewer than two options — the two-plus tuple on `TextQuestion`;
 * - a comparison with other than exactly two options — the fixed pair on `ComparisonQuestion`;
 * - a comparison option carrying no picture — `ComparisonOption` declares `image` required;
 * - an option with no reason, a question with no prompt, a lesson with no checkpoint — required
 *   fields, every one of them.
 *
 * The sixth and seventh, *no correct answer* and *every answer correct*, have no shape either:
 * `answer` names one option by its identifier, so there is no correctness flag to set on none or
 * on all. That single decision removes two classes of mistake and leaves exactly one rule,
 * `R-ANSWER-NOT-AN-OPTION`, for the name that matches nothing (research D4).
 *
 * **No field this feature adds is optional.** `specs/002-content-model/data-model.md` registers
 * what an optional field means when absent and `tests/unit/optional-fields-documented.test.ts`
 * reads it; this file deliberately gives that test nothing new to find.
 */

/** One of the answers a question offers. */
export interface CheckpointOption {
  /**
   * Unique within its question, enforced by `R-DUPLICATE-OPTION`.
   *
   * Unique only there: two questions may both have an option called `too-dry`. That is why
   * `R-DUP-ID`, which enforces identifiers unique within a kind across the whole content, is not
   * the same guarantee and does not cover this.
   */
  readonly id: EntityId;
  /** What the option says. A required half per locale, neither blank. */
  readonly label: LocalisedText;
  /**
   * Why this option is what it is.
   *
   * **Required on every option, not only the wrong ones.** A learner who guessed right still needs
   * to know why, and an optional field here would make the explanation the exception.
   */
  readonly reason: LocalisedText;
}

/**
 * An option of a comparison question, which is a picture.
 *
 * `StepImage` is reused rather than copied: it is the type `Lesson.cover` and `Decoration.image`
 * already use, carrying a required `asset` that must resolve in the manifest and a required `alt`
 * per locale with neither half blank. A third type of the same shape would be a third place for the
 * same obligation.
 */
export interface ComparisonOption extends CheckpointOption {
  readonly image: StepImage;
}

interface QuestionBase {
  /**
   * Unique within its checkpoint, enforced by `R-DUPLICATE-QUESTION`.
   *
   * It is what the stored record holds, so renaming one forgets that a learner answered it. That is
   * a consequence of the record being a set of identifiers and is accepted deliberately: the
   * alternative is a record that holds something an author cannot rename, and there is no such
   * thing.
   */
  readonly id: EntityId;
  /** A step position its own lesson has, enforced by `R-QUESTION-STEP-UNKNOWN`. Positive integer. */
  readonly step: number;
  /** What the learner is asked. A required half per locale, neither blank. */
  readonly prompt: LocalisedText;
  /**
   * The identifier of one of its own options, enforced by `R-ANSWER-NOT-AN-OPTION`.
   *
   * Exactly one correct answer exists by construction. See the note at the top of this file.
   */
  readonly answer: EntityId;
}

/** A question whose options are sentences. */
export interface TextQuestion extends QuestionBase {
  readonly kind: 'text';
  /** At least two options, enforced by the type. No option carries a picture. */
  readonly options: readonly [CheckpointOption, CheckpointOption, ...CheckpointOption[]];
}

/** A question whose options are two pictures, one of them showing the fault. */
export interface ComparisonQuestion extends QuestionBase {
  readonly kind: 'comparison';
  /** Exactly two options, enforced by the type, each carrying a picture. */
  readonly options: readonly [ComparisonOption, ComparisonOption];
}

/**
 * The two kinds differ here, in the model, and not in the interface.
 *
 * A learner meets one kind of thing: a question with options to choose between. What distinguishes
 * them is that a comparison's options are pictures and there are exactly two, which is a fact about
 * the data and not about how it is read.
 */
export type CheckpointQuestion = TextQuestion | ComparisonQuestion;

/** The check belonging to one lesson. */
export interface Checkpoint {
  /**
   * At least one question, enforced by the type and not by a rule. At most three, enforced by
   * `R-CHECKPOINT-TOO-LONG`, because three is the only testable form of the roadmap's word *short*.
   *
   * From the phase that adds the pictures, exactly one question is a comparison, enforced by
   * `R-CHECKPOINT-NO-COMPARISON`. That rule cannot exist before then: until a comparison exists it
   * would fail every build, which is spec 007's lesson that a check unable to resolve anything yet
   * cannot join lint before the thing it checks.
   */
  readonly questions: readonly [CheckpointQuestion, ...CheckpointQuestion[]];
}
