import type { ReactElement } from 'react';
import type { Difficulty, Messages } from '../core/index';
import { edibilityKey } from '../core/index';
import styles from './player.module.css';

/**
 * Everything a learner needs before their hands are busy.
 *
 * The order is deliberate: what to gather comes before what to do with it, because a learner who
 * discovers a missing material on step four has fondant drying on the board (FR-009).
 *
 * It is handed already-resolved rows rather than identifiers and a catalogue. Resolving a reference
 * is content work and belongs to the composition root; this layer renders what it is given.
 */

export interface MaterialRow {
  readonly id: string;
  readonly name: string;
  /** Already formatted for this locale by the caller, or absent when the author gave none. */
  readonly quantity: string | undefined;
  readonly edible: boolean;
  readonly substitutes: readonly string[];
}

export interface MaterialsViewProps {
  readonly objective: string;
  readonly difficulty: Difficulty;
  readonly estimatedMinutes: number;
  readonly materials: readonly MaterialRow[];
  readonly tools: readonly string[];
  readonly templates: readonly string[];
  /*
    No locale. Every string here arrives already resolved, because resolving a reference against the
    catalogue is content work and src/app is the only layer that may see the content. A locale prop
    would be an invitation to resolve something here instead.
  */
  readonly messages: Messages;
}

export function MaterialsView({
  objective,
  difficulty,
  estimatedMinutes,
  materials,
  tools,
  templates,
  messages,
}: MaterialsViewProps): ReactElement {
  return (
    <div>
      <h2>{messages.t('lesson.objective')}</h2>
      <p>{objective}</p>
      <p className={styles.position}>{messages.t(`difficulty.${difficulty}`)}</p>
      <p className={styles.position}>
        {messages.t('lesson.time', { minutes: estimatedMinutes })}
      </p>

      <h2>{messages.t('lesson.materials')}</h2>
      <ul className={styles.list}>
        {materials.map((material) => (
          <li key={material.id}>
            {material.quantity === undefined
              ? material.name
              : `${material.quantity} ${material.name}`}
            {/*
              Stated, never implied. A learner reading a list of materials is deciding what to buy
              and what to let a child near, and "not edible" is not something to leave to an icon
              (FR-011). The label comes from edibilityKey so it is never assembled from fragments.
            */}
            {material.edible ? null : (
              <span className={styles.inedible}>
                {' '}
                — {messages.t(edibilityKey(false))}
              </span>
            )}
            {material.substitutes.length > 0 ? (
              // Shown under the material they replace, never as a separate requirement: a
              // substitute listed on its own reads as one more thing to buy (FR-010).
              <div className={styles.substitutes}>
                {messages.t('lesson.substitutes')} {material.substitutes.join(', ')}
              </div>
            ) : null}
          </li>
        ))}
      </ul>

      {/*
        An empty list is omitted entirely rather than rendered empty. A heading with nothing under
        it asks a learner to wonder whether something failed to load (FR-012).
      */}
      {tools.length > 0 ? (
        <>
          <h2>{messages.t('lesson.tools')}</h2>
          <ul className={styles.list}>
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </>
      ) : null}

      {templates.length > 0 ? (
        <>
          <h2>{messages.t('lesson.templates')}</h2>
          <ul className={styles.list}>
            {templates.map((template) => (
              <li key={template}>{template}</li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
