'use client';

import type { ReactElement } from 'react';
import styles from './template.module.css';

/**
 * A printable sheet, on screen and on paper.
 *
 * One component in two places — the materials page, where a learner gathers what they need, and the
 * step that uses it, so somebody already working need not go back. Two components would be two places
 * for the same sheet to be described differently.
 *
 * **Plain values only, and no `Messages`.** This runs in the browser, because printing is something
 * only the browser can start, and `Messages` holds functions which cannot cross that boundary. So
 * every string arrives resolved from `src/app`, which is the same shape spec 004 settled for every
 * other client component here.
 *
 * That also closes FR-003 structurally. The sentence saying what to do with the sheet is chosen from
 * the template's kind in `src/app/template-sheet.ts`; there is no field here and none in the content
 * where an author could write *cut around this* on a size guide, whose pieces are rolled between the
 * palms rather than cut.
 */

export interface TemplateSheetProps {
  readonly id: string;
  readonly name: string;
  /** What to do with the sheet. Resolved from the template's kind, never authored. */
  readonly use: string;
  /** The silhouettes on a size guide, already localised. Empty for an outline. */
  readonly figures: readonly string[];
  readonly widthMm: number;
  readonly heightMm: number;
  /** The path the drawing is served at, and the one the download link points at. One file. */
  readonly src: string;
  readonly alt: string;
  /** Every remaining string, resolved. No catalogue and no locale: see the note above. */
  readonly labels: TemplateSheetLabels;
  /**
   * What to say about ink and food, or nothing at all.
   *
   * Derived in src/app from the decoration's declared edibility, never authored on the template, so
   * a new edible decoration cannot acquire a sheet without the warning. Absent means the decoration
   * is not edible and there is no food to keep off the ink — not that somebody forgot.
   */
  readonly barrier: TemplateBarrier | undefined;
}

export interface TemplateBarrier {
  readonly inkNotFood: string;
  readonly useBarrier: string;
}

export interface TemplateSheetLabels {
  readonly print: string;
  readonly download: string;
  readonly beforePrinting: string;
  /** Already carries the square's size in both units: one sentence, never assembled here. */
  readonly checkSquare: string;
  readonly doNotMeasureOnSheet: string;
  readonly ifWrong: string;
}

export function TemplateSheet({
  id,
  name,
  use,
  figures,
  widthMm,
  heightMm,
  src,
  alt,
  labels,
  barrier,
}: TemplateSheetProps): ReactElement {
  return (
    /*
      **The identifier is the template's own, and that is the one thing this feature changes outside
      its own files.** A template has no address: spec 008 renders a sheet on the materials page of
      the lesson that teaches it, so the design library can only reach one as a fragment of that
      page. Naming the root with the template identifier itself means the library builds the fragment
      from the same string the content declares, rather than from a convention the two files would
      have to agree on and could drift apart over.

      The heading keeps `template-${id}` for `aria-labelledby`: two elements cannot share one
      identifier, and the accessible name was here first.
    */
    <section
      id={id}
      className={`${styles.sheet} print-sheet`}
      aria-labelledby={`template-${id}`}
    >
      {/*
       * h2, not h3 — and the plan said this heading was CORRECT and should be left alone, on the
       * belief that it sat beneath an h2 on a lesson page. It does not. The built test found six
       * pages going h1 then h3 with nothing between: the three steps that carry a template, in
       * both locales. A step with no template has only an h1.
       *
       * The id is untouched. Spec 009 relies on it for aria-labelledby and for the fragment the
       * design library links to; the heading LEVEL is part of neither.
       */}
      <h2 id={`template-${id}`}>{name}</h2>
      <p>{use}</p>

      {figures.length > 0 ? (
        <ul className={styles.figures}>
          {figures.map((figure) => (
            <li key={figure}>{figure}</li>
          ))}
        </ul>
      ) : null}

      {/*
        Before the drawing, not after it. A learner reads downwards and then puts paste on the
        sheet; a warning about doing that, placed below the thing they are about to do it to, is a
        warning that arrives late. Same reasoning as the precaution before the instruction.

        Two sentences, two elements. The second names what a barrier is rather than leaving a
        learner to deduce one (FR-030).
      */}
      {barrier !== undefined ? (
        <div className={styles.barrier}>
          <p>{barrier.inkNotFood}</p>
          <p>{barrier.useBarrier}</p>
        </div>
      ) : null}

      {/*
        Rendered at the millimetres the template declares, never as a proportion of a container: a
        percentage is how a drawing silently becomes the size of its box. The print stylesheet
        overrides the screen's `max-width` so the paper, not a container, is what bounds it.
      */}
      <img
        className={styles.drawing}
        src={src}
        alt={alt}
        width={widthMm}
        height={heightMm}
        style={{ width: `${widthMm}mm`, height: `${heightMm}mm` }}
      />

      {/*
        What the course says about scale, and what it refuses to say.

        It never states that the sheet is to scale: it cannot see the learner's printer. It says
        printers resize, how to find out whether this one did, where not to measure, and what to
        change. Four sentences, four elements, four keys — a sentence is one translatable unit.

        Nothing is withheld from a learner who has not measured. There is no confirmation control and
        nothing is recorded: a box ticked without measuring would turn a real check into a formality
        and leave the course believing somebody checked (FR-020).
      */}
      <div className={styles.scale} data-print="omit">
        <p>{labels.beforePrinting}</p>
        <p>{labels.checkSquare}</p>
        <p>{labels.doNotMeasureOnSheet}</p>
        <p>{labels.ifWrong}</p>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.print}
            onClick={() => {
              window.print();
            }}
          >
            {labels.print}
          </button>
          {/*
            Pointing at `src`: the very file the page above prints. FR-035 is true because there is
            one drawing, not because two are kept in step — which is also why the square had to be
            drawn into the file rather than composed around it at print time. A learner who takes
            this to a copy shop takes the measuring square with it.
          */}
          <a className={styles.download} download href={src}>
            {labels.download}
          </a>
        </div>
      </div>
    </section>
  );
}
