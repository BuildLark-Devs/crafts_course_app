import type { CheckpointQuestion } from '../../content/checkpoint';
import type { Diagnostic } from '../diagnostic';
import { path, segment } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import { walkLessons } from '../walk';

/**
 * What a checkpoint's type cannot refuse.
 *
 * Five of this feature's mistakes have no shape at all — a checkpoint with no question, a question
 * with fewer than two options, a comparison with other than two, a comparison option with no
 * picture, an option with no reason — and `src/core/content/checkpoint.ts` says how. What is left
 * here is what a type cannot see: a name that matches nothing, two names that match each other, a
 * position that belongs to no step, and a count.
 *
 * A ninth file rather than rows added to the eight that exist, because those eight are grouped by
 * what they are about and these five are about one new entity. Somebody asking why a checkpoint was
 * refused should not have to read a file about dangling references.
 *
 * **`R-CHECKPOINT-NO-COMPARISON` arrived two phases after the other four, and the gap was the
 * point.** FR-035 requires exactly one comparison per checkpoint, but a comparison needs two
 * pictures, and until those pictures existed no checkpoint had one — so the rule would have failed
 * every build in between. It landed with the thing it checks. That is spec 007's lesson, which cost
 * a red branch to learn: a check unable to resolve anything yet cannot join lint before the thing it
 * checks exists.
 */

/** At most this many questions in one checkpoint. Three is the only testable form of *short*. */
const MOST_QUESTIONS = 3;

function questionPath(lessonPath: string, question: CheckpointQuestion): string {
  return path(`${lessonPath}.checkpoint`, segment('question', question.id));
}

/**
 * A question's declared answer must name one of its own options.
 *
 * This is the one rule the identifier-as-answer decision leaves behind. Flagging correctness on
 * each option would have needed three rules — none correct, many correct, and this one — and the
 * first two would have been counting rules over a boolean, which is a type pretending to be data.
 */
const answerIsAnOption: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: lessonPath, order } of walkLessons(bundle)) {
    for (const question of lesson.checkpoint.questions) {
      const offered = question.options.map((option) => option.id);
      if (offered.includes(question.answer)) continue;
      found.push({
        rule: 'R-ANSWER-NOT-AN-OPTION',
        path: questionPath(lessonPath, question),
        message:
          `question "${question.id}" of lesson "${lesson.id}" declares the answer ` +
          `"${question.answer}", which is not one of its options. ` +
          `It offers: ${offered.join(', ')}.`,
        severity: 'error',
        order,
      });
    }
  }

  return found;
};

/**
 * Two options of one question may not share an identifier, and neither may two questions of one
 * checkpoint.
 *
 * `R-DUP-ID` is not this rule and does not cover it. That one enforces identifiers unique within a
 * kind across the whole content; an option's identifier is unique only within its question and a
 * question's only within its checkpoint, so two lessons may both have a question called `too-dry`
 * and nothing is wrong. What is wrong is two inside one, because then the stored record cannot say
 * which was answered and the declared answer cannot say which it means.
 */
const identifiersAreDistinct: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: lessonPath, order } of walkLessons(bundle)) {
    const seenQuestions = new Set<string>();
    for (const question of lesson.checkpoint.questions) {
      if (seenQuestions.has(question.id)) {
        found.push({
          rule: 'R-DUPLICATE-QUESTION',
          path: `${lessonPath}.checkpoint`,
          message:
            `lesson "${lesson.id}" declares two questions with the identifier ` +
            `"${question.id}". A learner's answer to one would be recorded as an answer to both.`,
          severity: 'error',
          order,
        });
      }
      seenQuestions.add(question.id);

      const seenOptions = new Set<string>();
      for (const option of question.options) {
        if (seenOptions.has(option.id)) {
          found.push({
            rule: 'R-DUPLICATE-OPTION',
            path: questionPath(lessonPath, question),
            message:
              `question "${question.id}" offers two options with the identifier ` +
              `"${option.id}", so its declared answer cannot say which it means.`,
            severity: 'error',
            order,
          });
        }
        seenOptions.add(option.id);
      }
    }
  }

  return found;
};

/**
 * A question must name a step its own lesson has.
 *
 * The position is what tells a learner where to look when an answer surprises them, so a position
 * belonging to no step is a question about nothing. The type cannot see this: `step` is a number and
 * a type cannot follow a number into a list.
 */
const questionStepsExist: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: lessonPath, order } of walkLessons(bundle)) {
    const positions = lesson.steps.map((step) => step.position);
    for (const question of lesson.checkpoint.questions) {
      if (positions.includes(question.step)) continue;
      found.push({
        rule: 'R-QUESTION-STEP-UNKNOWN',
        path: questionPath(lessonPath, question),
        message:
          `question "${question.id}" of lesson "${lesson.id}" checks step ` +
          `${question.step}, which that lesson does not have. ` +
          `Its steps are: ${positions.join(', ') || '(none)'}.`,
        severity: 'error',
        order,
      });
    }
  }

  return found;
};

/**
 * A checkpoint holds at most three questions.
 *
 * The lower bound is the type's business: `questions` is a non-empty tuple, so a checkpoint with
 * none does not compile. The upper bound cannot be, because a tuple cannot say *at most*, and
 * because what is being protected is not correctness but the roadmap's word *short* — a check a
 * learner meets before spending materials must not become a thing to get through.
 */
const checkpointsAreShort: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: lessonPath, order } of walkLessons(bundle)) {
    const count = lesson.checkpoint.questions.length;
    if (count <= MOST_QUESTIONS) continue;
    found.push({
      rule: 'R-CHECKPOINT-TOO-LONG',
      path: `${lessonPath}.checkpoint`,
      message:
        `lesson "${lesson.id}" has a checkpoint of ${count} questions. ` +
        `A checkpoint holds at most ${MOST_QUESTIONS}.`,
      severity: 'error',
      order,
    });
  }

  return found;
};

/**
 * Every checkpoint holds exactly one comparison question (FR-035).
 *
 * **This rule could not exist before the pictures did.** Between the phase that declared the
 * checkpoint type and the phase that generated the twelve photographs, no checkpoint had a
 * comparison, so this would have failed every build in between — spec 007's lesson that a check
 * unable to resolve anything yet cannot join lint before the thing it checks. It arrives with the
 * thing it checks, and the note above records the gap deliberately rather than quietly.
 *
 * Exactly one, not at least one: a second comparison would be a second pair of photographs nobody
 * budgeted, and FR-035 says one per lesson. The upper bound is also what keeps
 * `R-CHECKPOINT-TOO-LONG`'s three from being spent entirely on pictures.
 */
const everyCheckpointCompares: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  for (const { lesson, path: lessonPath, order } of walkLessons(bundle)) {
    const comparisons = lesson.checkpoint.questions.filter(
      (question) => question.kind === 'comparison',
    ).length;
    if (comparisons === 1) continue;
    found.push({
      rule: 'R-CHECKPOINT-NO-COMPARISON',
      path: `${lessonPath}.checkpoint`,
      message:
        `lesson "${lesson.id}" has ${comparisons} comparison questions in its checkpoint. ` +
        `Every checkpoint holds exactly one.`,
      severity: 'error',
      order,
    });
  }

  return found;
};

export const checkpointRules: readonly Rule[] = [
  everyCheckpointCompares,
  answerIsAnOption,
  identifiersAreDistinct,
  questionStepsExist,
  checkpointsAreShort,
];
