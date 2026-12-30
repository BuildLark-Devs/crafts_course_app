import type { ReactElement } from 'react';
import type { Messages } from '../core/index';
import styles from './template.module.css';

/**
 * A printable sheet, on screen and on paper.
 *
 * One component in two places — the materials page, where a learner gathers what they need, and the
 * step that uses it, so somebody already working need not go back. Two components would be two places
 * for the same sheet to be described differently.
 *
 * Every string arrives resolved. `src/ui` may not read `src/content`, and the sentence saying what to
 * do with the sheet is chosen from the template's kind in `src/app`, so there is nowhere here, and
 * nowhere in the content, that an author could write *cut around this* on a size guide (FR-003).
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
  readonly messages: Messages;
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
  messages,
}: TemplateSheetProps): ReactElement {
  return (
    <section className={styles.sheet} aria-labelledby={`template-${id}`}>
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
        Rendered at the millimetres the template declares, never as a proportion of a container:
        a percentage is how a drawing silently becomes the size of its box. The same inline size is
        what the print stylesheet uses, so screen and paper agree.
      */}
      <img
        className={styles.drawing}
        src={src}
        alt={alt}
        width={widthMm}
        height={heightMm}
        style={{ width: `${widthMm}mm`, height: `${heightMm}mm` }}
      />
    </section>
  );
}
