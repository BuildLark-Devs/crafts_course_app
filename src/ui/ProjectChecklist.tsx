'use client';

import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import { readRecord, subscribeToProgress } from './lesson-progress';
import styles from './project.module.css';

/**
 * What the final project draws on, and which of it the learner has behind them.
 *
 * **Plain values only.** `Messages` holds functions and cannot cross the client boundary (spec 004),
 * and `src/ui` may not read `src/content` at all, so every sentence here was resolved in `src/app`.
 *
 * **There is no label for an unmarked item, and there is nowhere to put one.** FR-013 requires the
 * checklist to read as what the project needs, never as what the learner lacks, and the catalogue has
 * no `project.checklist.notYet` key to resolve. An unmarked item is simply an item.
 */

export interface ProjectChecklistItem {
  readonly lesson: string;
  readonly title: string;
  readonly contribution: string;
  readonly href: string;
}

export interface ProjectChecklistProps {
  readonly heading: string;
  readonly items: readonly ProjectChecklistItem[];
  /** Shown beside an item whose lesson the learner has finished. */
  readonly doneLabel: string;
  /** Shown once every item is marked. Acknowledges; issues nothing (FR-014). */
  readonly completeLabel: string;
}

export function ProjectChecklist({
  completeLabel,
  doneLabel,
  heading,
  items,
}: ProjectChecklistProps): ReactElement {
  /*
   * **The marks are read here, after mount, and derived nowhere else.**
   *
   * Specs 009 and 010 each proved by building it that this derivation cannot live in `src/app`: that
   * layer runs at build time, before any learner exists, so every mark would be `false` for everyone
   * forever. `src/app` owns which lesson each item names; this component owns the reading.
   *
   * Nothing here writes. Spec 007 owns the key, the merging and the clearing.
   */
  const [finished, setFinished] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    const read = (): void => {
      const record = readRecord();
      const done = new Set<string>();
      for (const [lesson, progress] of Object.entries(record?.lessons ?? {})) {
        if (progress?.finished === true) done.add(lesson);
      }
      setFinished(done);
    };
    read();
    return subscribeToProgress(read);
  }, []);

  const everyItemDone =
    items.length > 0 && items.every((item) => finished.has(item.lesson));

  return (
    <section aria-labelledby="project-checklist" className={styles.checklist}>
      <h2 id="project-checklist">{heading}</h2>
      {/*
        The items themselves render before mount and without scripts (FR-027). Only the mark waits
        for the browser, because only the mark depends on what this device remembers.
      */}
      <ul className={styles.checklistItems}>
        {items.map((item) => (
          <li className={styles.checklistItem} key={item.lesson}>
            <a href={item.href}>{item.title}</a>
            <p>{item.contribution}</p>
            {finished.has(item.lesson) ? (
              <p className={styles.done}>{doneLabel}</p>
            ) : null}
          </li>
        ))}
      </ul>
      {everyItemDone ? <p className={styles.complete}>{completeLabel}</p> : null}
    </section>
  );
}
