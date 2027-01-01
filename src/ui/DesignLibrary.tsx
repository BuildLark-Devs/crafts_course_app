'use client';

import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import styles from './designs.module.css';
import { readRecord, subscribeToProgress } from './lesson-progress';

/**
 * One design, with every string already resolved.
 *
 * **Plain values only.** `Messages` holds functions and cannot cross the client boundary (spec 004),
 * and `src/ui` may not read `src/content` at all, so every sentence here was resolved in `src/app`.
 * The craft and difficulty arrive twice over: once as a label a learner reads and once as the
 * identifier the filter compares, because comparing the labels would make filtering depend on the
 * language the page is in.
 */
/** Somewhere an entry leads: a lesson, or a printable sheet. Named by the thing itself. */
export interface DesignLink {
  readonly id: string;
  readonly href: string;
  readonly name: string;
}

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
  /**
   * Every lesson that produces the design, never only the first.
   *
   * FR-007: a design two lessons teach appears once and both lessons stay reachable from it. One
   * link would make the entry a lie about where the design is taught, and nothing in the model says
   * a decoration has one producing lesson — all six do today, which is precisely why a list is the
   * shape to build now rather than the day a second one appears.
   */
  readonly lessons: readonly DesignLink[];
  readonly lessonsLabel: string;
  /** Empty for the two designs that deliberately have no printable sheet. */
  readonly templates: readonly DesignLink[];
  readonly templatesLabel: string;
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

  /*
   * **What the learner has made, read here and derived nowhere else.**
   *
   * Research D8 put this derivation in `src/app`, and it cannot live there: that layer runs at
   * build time, before any learner exists, so the flag would be `false` for everyone forever. The
   * deviation and the evidence are recorded in the plan. The mapping from a design to the lessons
   * that teach it does come from `src/app` — it is already on the card for FR-007 — so this only
   * reduces it.
   *
   * FR-021a: **any** producing lesson finished means made, which is the same `some` over the same
   * identifiers that FR-005's easiest difficulty reduces in the engine.
   *
   * **It reads and never writes.** Spec 007 owns the key, the shape version, the merging and the
   * clearing; this adds no storage code. `subscribeToProgress` is spec 007's own listener, so
   * finishing a lesson in another tab removes nothing and updates this one.
   */
  const [made, setMade] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    const look = (): void => {
      const record = readRecord();
      setMade(
        new Set(
          designs
            .filter((design) =>
              design.lessons.some(
                (lesson) => record?.lessons[lesson.id]?.finished === true,
              ),
            )
            .map((design) => design.id),
        ),
      );
    };
    look();
    return subscribeToProgress(look);
  }, [designs]);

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
          {/*
            CHIPS, NOT DROPDOWNS. Spec 016, FR-024.

            They render only after mount, exactly where the two <select> elements rendered
            before, and that is the whole point rather than an implementation detail:
            tests/built/design-library.test.ts fails when a filter control reaches the built
            bytes, because a control a learner can press that does nothing until scripts run
            is worse than no control -- and a CHIP that does nothing is the same defect in a
            prettier shape. Refusal 3 renders them the ordinary way and watches that test go
            red, which is how we know the guarantee survived the change of shape.

            THE OCCASION CHIPS ON THE SAME PAGE ARE THE OPPOSITE CASE and are not here: they
            are links to six pages spec 009 built, they MUST ship in the markup, and they work
            with no scripts at all. The two look alike and are not alike.

            There is deliberately no ALL chip beside the occasions (FR-026a), though the
            approved mockup draws one. Here `Any` is a real filter state and belongs; there it
            would be a chip with nowhere to lead.
          */}
          <fieldset className={styles.group}>
            <legend className={styles.groupLabel}>{craftFilterLabel}</legend>
            <div className="chip-row">
              {[{ id: ANY, label: anyLabel }, ...crafts].map((option) => (
                <button
                  aria-pressed={craft === option.id}
                  className="chip"
                  key={option.id}
                  onClick={() => setCraft(option.id)}
                  type="button"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className={styles.group}>
            <legend className={styles.groupLabel}>{difficultyFilterLabel}</legend>
            <div className="chip-row">
              {[{ id: ANY, label: anyLabel }, ...difficulties].map((option) => (
                <button
                  aria-pressed={difficulty === option.id}
                  className="chip"
                  key={option.id}
                  onClick={() => setDifficulty(option.id)}
                  type="button"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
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
              {/*
               * Deferred. This page carries six photographs and a learner scrolls to most of them.
               * An image already in view still loads at once, so the first card costs nothing.
               *
               * width and height STAY, and the two are independent: dimensions stop the layout
               * moving as a picture arrives, which is what spec 004 protected and said nothing
               * about deferral. A lesson step keeps its one photograph eager, because that picture
               * is why the page exists.
               */}
              <img
                alt={design.imageAlt}
                className={styles.picture}
                height={design.imageHeight}
                loading="lazy"
                src={design.imageSrc}
                width={design.imageWidth}
              />
              {/*
               * h2, not h3. The designs page went h1 then h3 with no h2 between, which is WCAG
               * 1.3.1 and the one page in the course that skipped a level — the project page is h1
               * then five h2, the course page h1 then h2. Nothing depends on this level: it carries
               * no id and no aria-labelledby points at it. TemplateSheet.tsx also renders an h3 and
               * is CORRECT and untouched: it sits beneath an h2 on a lesson page and its id is what
               * spec 009's aria-labelledby relies on.
               */}
              <h2 className={styles.name}>{design.name}</h2>
              {made.has(design.id) ? (
                <p className={styles.made}>{design.madeLabel}</p>
              ) : null}
              {/* The material and whether it is edible: principle VI, on every entry. */}
              <p className={styles.materials}>{design.materialsLabel}</p>
              <p className={styles.edibility}>{design.edibilityLabel}</p>
              {design.chokingWarning === undefined ? null : (
                <p className={styles.warning}>{design.chokingWarning}</p>
              )}
              <p className={styles.craft}>{design.craftLabel}</p>
              <p className={styles.difficulty}>{design.difficultyLabel}</p>
              {/*
                A link per producing lesson, named by the lesson rather than by a label repeated
                once per link. Two links reading "learn to make it" would leave a learner to guess
                which lesson is which; the label above them says what the list is for, and each
                link says where it goes.
              */}
              <p className={styles.linksLabel}>{design.lessonsLabel}</p>
              <ul className={styles.links}>
                {design.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <a className={styles.lesson} href={lesson.href}>
                      {lesson.name}
                    </a>
                  </li>
                ))}
              </ul>
              {/* Only where a sheet exists. Two designs have none, and a dead control would lie. */}
              {design.templates.length === 0 ? null : (
                <>
                  <p className={styles.linksLabel}>{design.templatesLabel}</p>
                  <ul className={styles.links}>
                    {design.templates.map((template) => (
                      <li key={template.id}>
                        <a className={styles.template} href={template.href}>
                          {template.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
