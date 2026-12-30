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
}

export interface TemplateSheetLabels {
  readonly print: string;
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
}: TemplateSheetProps): ReactElement {
  return (
    <section className={`${styles.sheet} print-sheet`} aria-labelledby={`template-${id}`}>
      <h3 id={`template-${id}`}>{name}</h3>
      <p>{use}</p>

      {figures.length > 0 ? (
        <ul className={styles.figures}>
          {figures.map((figure) => (
            <li key={figure}>{figure}</li>
          ))}
        </ul>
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
        <button
          type="button"
          className={styles.print}
          onClick={() => {
            window.print();
          }}
        >
          {labels.print}
        </button>
      </div>
    </section>
  );
}
