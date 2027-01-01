'use client';

import { type ReactElement, useEffect, useState } from 'react';
import { readGallery } from './gallery-store';
import { readRecord } from './lesson-progress';
import styles from './momentum.module.css';

/**
 * What a learner has built up. Spec 014, FR-009 to FR-012 and FR-017 to FR-019.
 *
 * **Every figure here has two halves and they cannot be computed in the same place.** The
 * catalogue's half — which decoration a lesson produces, how many steps it has — is content, known
 * at build time, and arrives through props already resolved for this page's locale. The learner's
 * half is in `localStorage`, which exists only in a browser, only after mount.
 *
 * **Spec 009 put a derivation needing both into `src/app` and shipped it.** That layer runs at build
 * time, before any learner exists, so the flag was `false` for everyone forever and the label
 * appeared only inside the script payload. Specs 010 and 011 each recorded the same lesson. This is
 * the fourth time, and it is why the split is in the types rather than in a comment.
 *
 * **A figure not yet known renders as NOTHING, never as zero.** A zero that becomes six is a false
 * statement briefly shown, and on a slow device it is shown for a long time. So the whole panel is
 * absent until the device answers — absent, not present and empty, which are different failures and
 * only one of them is the requirement (FR-017).
 *
 * **Nothing here writes.** Specs 007, 010 and 011 own their records; this reads three of them and
 * adds no key, no field and no record of its own.
 */

/** One decoration a finished lesson has taught the learner to make. */
export interface MomentumPiece {
  readonly id: string;
  readonly name: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** The catalogue's half of one lesson, resolved in `src/app`. */
export interface MomentumLesson {
  readonly id: string;
  readonly stepCount: number;
  readonly produces: readonly MomentumPiece[];
}

export interface MomentumLabels {
  readonly stepsTaken: string;
  readonly lessonsFinished: string;
  readonly piecesYouCanMake: string;
  readonly yourPhotographs: string;
  readonly piecesHeading: string;
  /** What a learner with nothing stored reads. A beginning, never a reproach (FR-018). */
  readonly nothingYet: string;
}

export interface MomentumPanelProps {
  readonly lessons: readonly MomentumLesson[];
  readonly labels: MomentumLabels;
}

export interface Figures {
  readonly stepsTaken: number;
  readonly lessonsFinished: number;
  readonly pieces: readonly MomentumPiece[];
  readonly photographs: number;
}

/**
 * The arithmetic, with nothing read and nothing stored.
 *
 * **Pure, and exported, because the one property that matters about these figures cannot be
 * observed in a component.** FR-009 says no figure may ever fall: doing nothing cannot lose a
 * learner anything, and doing something cannot either. That is a statement about two records and
 * two answers, so it needs a function that takes a record and returns an answer.
 *
 * It is lower-case on purpose. `tests/unit/player-surface.test.ts` lists every export beginning
 * with a capital, because that is what a component name looks like; spec 011 recorded that three
 * SCREAMING_SNAKE constants entered that list as though they rendered something, and that widening
 * the filter would weaken the one check that makes adding a component visible.
 */
export function momentumFigures(
  lessons: readonly MomentumLesson[],
  record:
    | {
        readonly lessons: Readonly<
          Record<
            string,
            { readonly completed: readonly number[]; readonly finished: boolean }
          >
        >;
      }
    | undefined,
  photographs: number,
): Figures {
  const lessonsById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  let stepsTaken = 0;
  let lessonsFinished = 0;
  const pieces = new Map<string, MomentumPiece>();

  for (const [id, progress] of Object.entries(record?.lessons ?? {})) {
    // A set, so a step counted twice is counted once. There is no clock anywhere in the record and
    // FR-006 of spec 007 forbids adding one.
    stepsTaken += new Set(progress.completed).size;
    if (progress.finished) {
      lessonsFinished += 1;
      for (const piece of lessonsById.get(id)?.produces ?? []) {
        pieces.set(piece.id, piece);
      }
    }
  }

  return {
    stepsTaken,
    lessonsFinished,
    // Declaration order, so two readers of this list cannot disagree.
    pieces: lessons.flatMap((lesson) =>
      lesson.produces.filter((piece) => pieces.has(piece.id)),
    ),
    photographs,
  };
}

function figuresFrom(lessons: readonly MomentumLesson[]): Figures {
  return momentumFigures(lessons, readRecord(), readGallery().length);
}

export function MomentumPanel({
  lessons,
  labels,
}: MomentumPanelProps): ReactElement | null {
  const [figures, setFigures] = useState<Figures | undefined>(undefined);

  useEffect(() => {
    setFigures(figuresFrom(lessons));
  }, [lessons]);

  // Absent, not empty. Until the device answers there is no honest figure to show.
  if (figures === undefined) {
    return null;
  }

  const nothingStored =
    figures.stepsTaken === 0 &&
    figures.lessonsFinished === 0 &&
    figures.photographs === 0;

  return (
    <>
      <ul className={styles.figures}>
        <li className={styles.figure}>
          <span className={styles.count}>{figures.stepsTaken}</span>
          <span className={styles.caption}>{labels.stepsTaken}</span>
        </li>
        <li className={styles.figure}>
          <span className={styles.count}>{figures.lessonsFinished}</span>
          <span className={styles.caption}>{labels.lessonsFinished}</span>
        </li>
        <li className={styles.figure}>
          <span className={styles.count}>{figures.pieces.length}</span>
          <span className={styles.caption}>{labels.piecesYouCanMake}</span>
        </li>
        <li className={styles.figure}>
          <span className={styles.count}>{figures.photographs}</span>
          <span className={styles.caption}>{labels.yourPhotographs}</span>
        </li>
      </ul>
      {nothingStored ? <p className={styles.beginning}>{labels.nothingYet}</p> : null}
      {figures.pieces.length > 0 ? (
        <section aria-labelledby="momentum-pieces">
          <h2 id="momentum-pieces">{labels.piecesHeading}</h2>
          <ul className={styles.pieces}>
            {figures.pieces.map((piece) => (
              <li className={styles.piece} key={piece.id}>
                <img
                  alt={piece.alt}
                  className={styles.pieceImage}
                  height={piece.height}
                  src={piece.src}
                  width={piece.width}
                />
                <span>{piece.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
