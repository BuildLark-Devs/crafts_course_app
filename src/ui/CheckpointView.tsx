'use client';

import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import styles from './checkpoint.module.css';
import {
  answeredCorrectly,
  canStore,
  recordCorrect,
  subscribeToAnswers,
} from './checkpoint-answers';

/**
 * One option of one question, with every string already resolved.
 *
 * **Plain values only**, and `isAnswer` already decided by the engine, so nothing here compares an
 * identifier with an answer.
 */
export interface CheckpointOptionCard {
  readonly id: string;
  readonly label: string;
  readonly reason: string;
  readonly isAnswer: boolean;
  /** Present on a comparison's two options and on nothing else. */
  readonly image?: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

export interface CheckpointQuestionCard {
  readonly id: string;
  /** Already carries the position: one sentence, one translatable unit (FR-023). */
  readonly stepLabel: string;
  readonly prompt: string;
  readonly options: readonly CheckpointOptionCard[];
}

export interface CheckpointViewProps {
  /** Plain, because `Messages` cannot cross this boundary and the record is keyed by it. */
  readonly lessonId: string;
  readonly questions: readonly CheckpointQuestionCard[];
  readonly showAnswerLabel: string;
  readonly correctLabel: string;
  readonly incorrectLabel: string;
  /** Already carries {label}: the answer and the sentence introducing it are one unit. */
  readonly answerIsTemplate: string;
  readonly alreadyRightLabel: string;
  /**
   * The sentence the course already has for a browser that cannot save.
   *
   * `storage.cannotSave`, reused word for word and never re-worded (FR-021a, and spec 009's
   * FR-010b before it). It is passed in rather than read here because `src/ui` cannot reach a
   * catalogue, and it is this component's job rather than `StorageNotice`'s because that component
   * reads spec 007's write flag, which nothing on a checkpoint page ever sets.
   */
  readonly cannotSaveLabel: string;
}

export function CheckpointView({
  lessonId,
  questions,
  showAnswerLabel,
  correctLabel,
  incorrectLabel,
  answerIsTemplate,
  alreadyRightLabel,
  cannotSaveLabel,
}: CheckpointViewProps): ReactElement {
  /*
   * **The chooser renders only after mount, and that is the whole of FR-033.**
   *
   * This site is fully pre-rendered and navigates with plain anchors, so choosing an option is
   * client-side work over data already on the page. Without scripts the choice can never be made,
   * and a control a learner can click and be ignored by is worse than no control at all. Rendering
   * it after mount keeps it out of the built bytes, and `tests/built/checkpoint-pages.test.ts`
   * asserts that absence over the checkpoint's own region. Spec 009's filter controls are the
   * precedent, and T066 there proved the same assertion fails when rendered the ordinary way.
   *
   * What renders *before* mount is everything a learner needs: the prompt, every option with its
   * label and picture, and a disclosure holding the answer and every reason. Nothing is withheld,
   * which is FR-034 and spec 008's precedent — a learner who has not measured is withheld nothing.
   */
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  /** Which option the learner has chosen for each question. Nothing counts how often it changes. */
  const [chosen, setChosen] = useState<Readonly<Record<string, string>>>({});

  /*
   * **Whether this device can keep anything, which the quickstart found nothing was saying.**
   *
   * The page renders spec 007's `StorageNotice` too, and it is still right to: a learner who came
   * from a step page where a write failed should meet the same sentence. But that component reads a
   * module flag that only spec 007's own writes set, and nothing on this page sets it, so on its own
   * it would stay silent here forever. This is the half that speaks on a checkpoint.
   *
   * Set after mount for the usual reason: a built page knows nothing about any learner's browser.
   */
  const [cannotSave, setCannotSave] = useState(false);
  useEffect(() => {
    setCannotSave(!canStore());
  }, []);

  /*
   * **What this device remembers, read here and derived nowhere else.**
   *
   * Not in `src/app`: that layer runs at build time, before any learner exists, so the mark would
   * be false for everyone forever. Spec 009's phase 8 proved exactly that by building it and
   * finding the label only inside the script payload of the built page.
   *
   * It reads and it writes one thing — a question answered correctly — through the module that owns
   * the key. Spec 007 owns the clearing; nothing here clears.
   */
  const [remembered, setRemembered] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    const look = (): void => {
      setRemembered(answeredCorrectly(lessonId));
    };
    look();
    return subscribeToAnswers(look);
  }, [lessonId]);

  const choose = (questionId: string, option: CheckpointOptionCard): void => {
    setChosen((current) => ({ ...current, [questionId]: option.id }));
    if (option.isAnswer && !recordCorrect(lessonId, questionId)) setCannotSave(true);
  };

  return (
    <div className={styles.checkpoint}>
      {cannotSave ? (
        <p className={styles.cannotSave} role="status" aria-live="polite">
          {cannotSaveLabel}
        </p>
      ) : null}
      {questions.map((question) => {
        const chosenId = chosen[question.id];
        const chosenOption = question.options.find((option) => option.id === chosenId);
        const answer = question.options.find((option) => option.isAnswer);

        return (
          <section className={styles.question} key={question.id}>
            <h2 className={styles.prompt}>{question.prompt}</h2>
            <p className={styles.step}>{question.stepLabel}</p>

            {/* Before mount this is the whole question: labels, pictures, and nothing to click. */}
            <ul className={styles.options}>
              {question.options.map((option) => (
                <li className={styles.option} key={option.id}>
                  {ready ? (
                    <button
                      aria-pressed={chosenId === option.id}
                      className={styles.choice}
                      onClick={() => {
                        choose(question.id, option);
                      }}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ) : (
                    <span className={styles.label}>{option.label}</span>
                  )}
                  {option.image === undefined ? null : (
                    // biome-ignore lint/performance/noImgElement: the site is exported statically.
                    <img
                      alt={option.image.alt}
                      className={styles.picture}
                      height={option.image.height}
                      src={option.image.src}
                      width={option.image.width}
                    />
                  )}
                </li>
              ))}
            </ul>

            {/*
              The feedback, after a choice. Both cases give the chosen option's own reason; the wrong
              case also gives the answer's, so a learner is never left to go and look for it (FR-017).
            */}
            {chosenOption === undefined ? null : (
              <div className={styles.feedback} role="status" aria-live="polite">
                <p>{chosenOption.isAnswer ? correctLabel : incorrectLabel}</p>
                <p>{chosenOption.reason}</p>
                {chosenOption.isAnswer || answer === undefined ? null : (
                  <>
                    <p>{answerIsTemplate.replace('{label}', answer.label)}</p>
                    <p>{answer.reason}</p>
                  </>
                )}
              </div>
            )}

            {/* Read after mount, so a built page says nothing about any learner. */}
            {remembered.has(question.id) ? (
              <p className={styles.remembered}>{alreadyRightLabel}</p>
            ) : null}

            {/*
              `<details>` is the one interactive element HTML gives for free, so the answer and every
              reason are reachable with no scripts at all. The reasons are in the built bytes for
              everyone either way: hiding them until an answer is chosen would be theatre, since the
              page the browser was sent contains them.
            */}
            <details className={styles.answer}>
              <summary>{showAnswerLabel}</summary>
              {answer === undefined ? null : (
                <p>{answerIsTemplate.replace('{label}', answer.label)}</p>
              )}
              <ul>
                {question.options.map((option) => (
                  <li key={option.id}>
                    {option.label} — {option.reason}
                  </li>
                ))}
              </ul>
            </details>
          </section>
        );
      })}
    </div>
  );
}
