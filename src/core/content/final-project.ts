import type { LocalisedText } from '../i18n/text';
import type { EntityId } from './ids';
import type { StepImage } from './step';

/**
 * What a learner is invited to make once the lessons are behind them.
 *
 * Like spec 010's checkpoint, the model's job here is to make several mistakes impossible to write
 * down rather than merely wrong to write, so that only what crosses an identifier needs a rule
 * (contract C1):
 *
 * - a project with no checklist item — the non-empty tuple `checklist`, the construct
 *   `HazardousStep.hazards` and `Checkpoint.questions` already use;
 * - a project that produces nothing — the non-empty tuple `produces`;
 * - a project with no worked example — the non-empty tuple `examples`;
 * - a checklist item that names a lesson and says nothing — `contribution` required;
 * - a worked example with no picture — `image` required;
 * - any picture without alternative text in both languages — `StepImage`, unchanged.
 *
 * What is left to rules is what a type cannot follow: a checklist item naming a lesson the course
 * does not have and a produced decoration the catalogue does not declare (both `R-DANGLING-REF`),
 * two worked examples sharing an identifier (`R-DUPLICATE-EXAMPLE`), and a project claiming edible
 * while producing something inedible (`R-PROJECT-EDIBLE-FROM-INEDIBLE`).
 *
 * **No field here is optional, and that is deliberate.** FR-002a says a project *may* declare
 * worked examples; this model says it *does*. An optional list is a list a check can walk without
 * finding anything, which is the failure `engine-craft-free` repeated vacuously for three
 * specifications and the reason spec 009 made `Decoration.image` required and spec 010 made
 * `Lesson.checkpoint` required. The consequence is that
 * `specs/002-content-model/data-model.md` needs no row for anything added here, and
 * `tests/unit/optional-fields-documented.test.ts` stays green without being edited. The narrowing
 * is recorded as a deviation in `specs/011-final-project-gallery/plan.md`.
 */
export interface FinalProject {
  readonly id: EntityId;
  readonly title: LocalisedText;
  /** What the learner is invited to make, in both languages. */
  readonly brief: LocalisedText;
  /**
   * A picture of the finished piece.
   *
   * Reuses `StepImage`, which `Lesson.cover`, `Decoration.image` and `ComparisonOption.image`
   * already use. That makes five uses of a type whose name has been wrong for four of them since
   * spec 009; `Decoration.image` settled that renaming it would touch every test in specs 004, 006,
   * 008 and 010 and change nothing a learner can see, so it stands.
   */
  readonly image: StepImage;
  /** At least one. A project that produces nothing is nothing to make. */
  readonly produces: readonly [EntityId, ...EntityId[]];
  /**
   * Whether what the project makes can be eaten. Required, with no default.
   *
   * `true` while producing any decoration declared inedible fails the build
   * (`R-PROJECT-EDIBLE-FROM-INEDIBLE`). `false` is always accepted: an author may be more cautious
   * than the materials require, never less.
   */
  readonly edible: boolean;
  /** At least one. A project with nothing to check off has no checklist. */
  readonly checklist: readonly [ChecklistItem, ...ChecklistItem[]];
  /** At least one. This course declares four. */
  readonly examples: readonly [WorkedExample, ...WorkedExample[]];
}

/**
 * One line of the project's checklist.
 *
 * **Carries no state of its own.** Whether it is marked is read from spec 007's record at the time
 * of reading, never stored here and never stored anywhere by this feature (FR-009, FR-010). A second
 * record of completion would be a second meaning of it, able to disagree with the first.
 */
export interface ChecklistItem {
  /** A lesson the course has, enforced by `R-DANGLING-REF`. */
  readonly lesson: EntityId;
  /**
   * What that lesson contributes to the project, in both languages.
   *
   * Required, because an item that names a lesson and says nothing is a list of lesson titles,
   * which the course already has (FR-007).
   */
  readonly contribution: LocalisedText;
}

/** One worked example of an intermediate stage, so a learner can see where they are going. */
export interface WorkedExample {
  /** Unique within its project, enforced by `R-DUPLICATE-EXAMPLE`. */
  readonly id: EntityId;
  /** Which stage it shows, in both languages. */
  readonly stage: LocalisedText;
  readonly image: StepImage;
}
