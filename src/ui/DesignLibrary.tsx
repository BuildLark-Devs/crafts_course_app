'use client';

import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import styles from './designs.module.css';

/**
 * One design, with every string already resolved.
 *
 * **Plain values only.** `Messages` holds functions and cannot cross the client boundary (spec 004),
 * and `src/ui` may not read `src/content` at all, so every sentence here was resolved in `src/app`.
 * The craft and difficulty arrive twice over: once as a label a learner reads and once as the
 * identifier the filter compares, because comparing the labels would make filtering depend on the
 * language the page is in.
 */
export interface DesignCard {
  readonly id: string;
  readonly name: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly craftId: string;
  readonly craftLabel: string;
  readonly difficultyId: string;
  readonly difficultyLabel: string;
  readonly edibilityLabel: string;
  /** Present only when the decoration is inedible: spec 006's wording, reused and never re-worded. */
  readonly chokingWarning: string | undefined;
  readonly materialsLabel: string;
  readonly lessonHref: string;
  readonly lessonLabel: string;
  /** Absent for the two designs that deliberately have no printable sheet. */
  readonly templateHref: string | undefined;
  readonly templateLabel: string;
  readonly made: boolean;
  readonly madeLabel: string;
}

export interface DesignLibraryProps {
  readonly designs: readonly DesignCard[];
  readonly craftFilterLabel: string;
  readonly difficultyFilterLabel: string;
  readonly anyLabel: string;
  readonly clearLabel: string;
  /** Already carries {craft} and {difficulty}: one sentence, one translatable unit (FR-016). */
  readonly noMatchesTemplate: string;
  readonly crafts: readonly { readonly id: string; readonly label: string }[];
  readonly difficulties: readonly { readonly id: string; readonly label: string }[];
}

const ANY = '';

export function DesignLibrary({
  designs,
  craftFilterLabel,
  difficultyFilterLabel,
  anyLabel,
  clearLabel,
  noMatchesTemplate,
  crafts,
  difficulties,
}: DesignLibraryProps): ReactElement {
  const [craft, setCraft] = useState(ANY);
  const [difficulty, setDifficulty] = useState(ANY);

  /*
   * **The controls render only after mount, and that is the whole of FR-017.**
   *
   * This course navigates with plain anchors and every step is a whole page load (spec 007), so a
   * filter cannot be an address without pre-rendering a page per combination. It is therefore
   * client-side work over data already on the page — which means that without scripts the state
   * never changes, and a control that cannot change anything is a control a learner can click and
   * be ignored by. Worse than no control.
   *
   * Rendering them after mount makes them absent from the built HTML, so a learner without scripts
   * sees the whole library and no dead control. `tests/built/design-library.test.ts` asserts that
   * absence over the built bytes, and T066 proved it fails when this is rendered the ordinary way.
   */
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  const shown = designs.filter(
    (design) =>
      (craft === ANY || design.craftId === craft) &&
      (difficulty === ANY || design.difficultyId === difficulty),
  );

  const labelOf = (
    options: readonly { readonly id: string; readonly label: string }[],
    id: string,
  ): string => options.find((option) => option.id === id)?.label ?? anyLabel;

  return (
    <div>
      {ready ? (
        <div className={styles.filters}>
          <label className={styles.control}>
            {craftFilterLabel}
            <select onChange={(event) => setCraft(event.target.value)} value={craft}>
              <option value={ANY}>{anyLabel}</option>
              {crafts.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.control}>
            {difficultyFilterLabel}
            <select
              onChange={(event) => setDifficulty(event.target.value)}
              value={difficulty}
            >
              <option value={ANY}>{anyLabel}</option>
              {difficulties.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          {(craft !== ANY || difficulty !== ANY) && (
            <button
              className={styles.clear}
              onClick={() => {
                setCraft(ANY);
                setDifficulty(ANY);
              }}
              type="button"
            >
              {clearLabel}
            </button>
          )}
        </div>
      ) : null}

      {shown.length === 0 ? (
        /*
         * One sentence from one key, with both values placed inside it. Assembling it from two
         * translated fragments would put the word order of English into Spanish, which is what
         * spec 003 forbade and what no script in this repository can catch.
         */
        <p className={styles.empty}>
          {noMatchesTemplate
            .replace('{craft}', labelOf(crafts, craft))
            .replace('{difficulty}', labelOf(difficulties, difficulty))}
        </p>
      ) : (
        <ul className={styles.grid}>
          {shown.map((design) => (
            <li className={styles.card} key={design.id}>
              {/* Width and height from the manifest, so a picture cannot move the text as it loads. */}
              <img
                alt={design.imageAlt}
                className={styles.picture}
                height={design.imageHeight}
                src={design.imageSrc}
                width={design.imageWidth}
              />
              <h3 className={styles.name}>{design.name}</h3>
              {design.made ? <p className={styles.made}>{design.madeLabel}</p> : null}
              {/* The material and whether it is edible: principle VI, on every entry. */}
              <p className={styles.materials}>{design.materialsLabel}</p>
              <p className={styles.edibility}>{design.edibilityLabel}</p>
              {design.chokingWarning === undefined ? null : (
                <p className={styles.warning}>{design.chokingWarning}</p>
              )}
              <p className={styles.craft}>{design.craftLabel}</p>
              <p className={styles.difficulty}>{design.difficultyLabel}</p>
              <a className={styles.lesson} href={design.lessonHref}>
                {design.lessonLabel}
              </a>
              {/* Only where a sheet exists. Two designs have none, and a dead control would lie. */}
              {design.templateHref === undefined ? null : (
                <a className={styles.template} href={design.templateHref}>
                  {design.templateLabel}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
