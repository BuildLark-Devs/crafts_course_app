import type {
  CheckpointOption,
  CheckpointQuestion,
  ComparisonOption,
  Lesson,
  LocalisedText,
} from '../core/index';

/**
 * What a checkpoint is, to the interface, and what a device remembers about one.
 *
 * Two things live here, and they are both pure. The first is the view the interface is handed: a
 * question whose options are already in declared order and whose correct one is already marked, so
 * that `src/ui` never compares an identifier with an answer. That is `stepBlocks`' rule applied to a
 * question — the interface receives something whose arrangement has been decided, never a thing to
 * arrange.
 *
 * The second is the shape of the answered-correctly record and the merge that combines two of them.
 * It sits beside `ProgressRecord` in `position.ts` because a pure function over a stored shape is
 * engine work; the module that touches `localStorage` is `src/ui/checkpoint-answers.ts` and is not.
 */

/* -------------------------------------------------------------------------- *
 * What the interface is handed
 * -------------------------------------------------------------------------- */

/** One option of a question, with everything already decided about it. */
export interface OptionView {
  readonly id: string;
  readonly label: LocalisedText;
  readonly reason: LocalisedText;
  /**
   * The picture, where this option has one.
   *
   * Optional here and required on `ComparisonOption`, which is not a contradiction: the content
   * model refuses a comparison option without a picture, and this is the flattened view of both
   * kinds at once. A component asking "is there a picture?" is asking the right question; a
   * component asking "which kind of question is this?" would be arranging, which is what the engine
   * does for it.
   */
  readonly image?: { readonly asset: string; readonly alt: LocalisedText };
  /**
   * Whether this is the option the course would choose.
   *
   * **Resolved here, exactly once.** The alternative — handing the component the question and
   * letting it read `question.answer` — would put the comparison in a second place and give a
   * component a decision to make about an answer, which is what this design removes.
   */
  readonly isAnswer: boolean;
}

/** One question, with its options in declared order. */
export interface QuestionView {
  readonly id: string;
  /** The step this question checks. The interface shows it; it does not resolve it. */
  readonly step: number;
  readonly kind: 'text' | 'comparison';
  readonly prompt: LocalisedText;
  readonly options: readonly OptionView[];
}

/**
 * The questions of one lesson's checkpoint, in declared order, each option resolved.
 *
 * Takes a `Lesson` and nothing more. **Not a `Course`**, which is more than a checkpoint needs, and
 * **not a `ContentBundle`**: that type is declared under `src/core/validation` and carries an asset
 * manifest this function has no use for, so taking it would make the engine depend on the
 * validator's vocabulary for nothing. Spec 009 settled the same point for `designEntries`.
 */
export function checkpointQuestions(lesson: Lesson): readonly QuestionView[] {
  return lesson.checkpoint.questions.map((question) => ({
    id: question.id,
    step: question.step,
    kind: question.kind,
    prompt: question.prompt,
    options: optionViews(question),
  }));
}

/**
 * The options of one question, in declared order.
 *
 * Split in two on `kind` so that `option` is narrowed to `ComparisonOption` where the picture is
 * read. Narrowing inside the mapping would not work: the options were taken from the question
 * before the question was narrowed, so each one is the union and has no picture to read.
 */
function optionViews(question: CheckpointQuestion): readonly OptionView[] {
  const view = (option: CheckpointOption): OptionView => ({
    id: option.id,
    label: option.label,
    reason: option.reason,
    isAnswer: option.id === question.answer,
  });

  if (question.kind === 'text') return question.options.map(view);

  return question.options.map((option: ComparisonOption) => ({
    ...view(option),
    image: { asset: option.image.asset, alt: option.image.alt },
  }));
}

/* -------------------------------------------------------------------------- *
 * What a device remembers
 * -------------------------------------------------------------------------- */

/**
 * The questions a learner has answered correctly, per lesson.
 *
 * Identifiers and nothing else. Not which option was chosen, not how many attempts were made, not a
 * score, and nothing resembling a clock — which is spec 007's FR-006 applied to this record, and the
 * reason FR-019's promise that nothing records how anybody failed is a property of the data rather
 * than of the interface. A wrong answer has nowhere to go.
 */
export interface CheckpointAnswers {
  readonly lessons: Readonly<Record<string, readonly string[]>>;
}

/**
 * Two records, combined by union.
 *
 * **No identifier present in either argument is absent from the result.** That is the whole
 * contract, and it is what makes two tabs unable to lose each other's work: a last write over a
 * union contains both, while a last write over a replace contains only its own. Spec 007 made that
 * structural for its record, and there is deliberately nothing here to call wrongly either.
 */
export function mergeAnswers(
  a: CheckpointAnswers,
  b: CheckpointAnswers,
): CheckpointAnswers {
  const lessons: Record<string, readonly string[]> = {};
  for (const lessonId of new Set([
    ...Object.keys(a.lessons),
    ...Object.keys(b.lessons),
  ])) {
    lessons[lessonId] = [
      ...new Set([...(a.lessons[lessonId] ?? []), ...(b.lessons[lessonId] ?? [])]),
    ].sort();
  }
  return { lessons };
}
