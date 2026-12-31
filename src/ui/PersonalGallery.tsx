'use client';

import type { ChangeEvent, ReactElement } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { MAX_PHOTOGRAPH_CHARS, REDUCED_LONG_EDGE_PX } from './gallery-limits';
import type { AddRefusal, GalleryPhotograph } from './gallery-store';
import {
  addPhotograph,
  canStoreGallery,
  galleryUnreadable,
  readGallery,
  removePhotograph,
  setCaption,
} from './gallery-store';
import styles from './project.module.css';

/**
 * The learner's own photographs, kept on their device and sent nowhere.
 *
 * **Every control renders only after mount, and the built test asserts their absence.** A file input
 * and a remove button are exactly the controls spec 009 and spec 010 both refused to put in the
 * built bytes: without scripts their state can never change, and a control a learner can click that
 * does nothing is worse than no control. What renders without scripts is the heading and the sentence
 * saying plainly that adding photographs needs them (FR-029).
 *
 * **Plain values only.** Every sentence was resolved in `src/app`, including the ones a refusal
 * reveals: this component cannot call `messages.t`, so a sentence not passed in is a sentence a
 * learner can never be shown.
 */

export interface GalleryStrings {
  readonly heading: string;
  readonly empty: string;
  readonly add: string;
  readonly limits: string;
  readonly reduces: string;
  readonly refusedNotAnImage: string;
  readonly refusedFull: string;
  readonly refusedStorage: string;
  readonly unreadable: string;
  readonly captionAdd: string;
  /** The description every photograph carries, from the course's own catalogue (FR-034). */
  readonly description: string;
  readonly needsScripts: string;
  readonly remove: string;
  readonly removeConfirm: string;
  readonly cannotSave: string;
  readonly maxCaption: number;
}

export interface PersonalGalleryProps {
  readonly strings: GalleryStrings;
}

/**
 * Decode a file, draw it smaller, and encode it again.
 *
 * **Browser facilities, not a package.** Decoding, canvas and encoding are all the browser's own; no
 * dependency was added and none is needed.
 *
 * **No gate establishes that the result is a recognisable picture of what the learner chose.** jsdom
 * does no canvas rendering, exactly as it does no layout for spec 008's 44-by-44 touch target. What a
 * gate can establish is that a file over the limit is routed here and that a result still over it is
 * refused rather than stored. The rest is quickstart §3, on a real device, by a person.
 */
async function reduce(file: File): Promise<string | undefined> {
  if (!file.type.startsWith('image/')) return undefined;

  const bitmap = await createImageBitmap(file).catch(() => undefined);
  if (bitmap === undefined) return undefined;

  const longEdge = Math.max(bitmap.width, bitmap.height);
  const scale = longEdge > REDUCED_LONG_EDGE_PX ? REDUCED_LONG_EDGE_PX / longEdge : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext('2d');
  if (context === null) return undefined;
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // Quality stepped down until it fits, rather than guessed at once. A photograph that will not fit
  // at the lowest quality is refused by the caller, not stored at any size.
  for (const quality of [0.82, 0.7, 0.6, 0.5]) {
    const encoded = canvas.toDataURL('image/webp', quality);
    if (encoded.length <= MAX_PHOTOGRAPH_CHARS) return encoded;
  }
  return undefined;
}

export function PersonalGallery({ strings }: PersonalGalleryProps): ReactElement {
  const [ready, setReady] = useState(false);
  const [photographs, setPhotographs] = useState<readonly GalleryPhotograph[]>([]);
  const [refusal, setRefusal] = useState<AddRefusal | 'not-an-image' | undefined>(
    undefined,
  );
  const [unreadable, setUnreadable] = useState(false);
  const [storable, setStorable] = useState(true);

  useEffect(() => {
    setReady(true);
    setPhotographs(readGallery());
    setUnreadable(galleryUnreadable());
    setStorable(canStoreGallery());
  }, []);

  const choose = useCallback(
    async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
      const file = event.target.files?.[0];
      // The input is cleared either way, so choosing the same file twice is still two attempts.
      event.target.value = '';
      if (file === undefined) return;

      setRefusal(undefined);
      const image = await reduce(file);
      if (image === undefined) {
        setRefusal('not-an-image');
        return;
      }

      const result = addPhotograph({ id: crypto.randomUUID(), image });
      if (!result.kept) setRefusal(result.why);
      setPhotographs(readGallery());
    },
    [],
  );

  const refusalSentence =
    refusal === undefined
      ? undefined
      : refusal === 'not-an-image' || refusal === 'too-large'
        ? strings.refusedNotAnImage
        : refusal === 'gallery-full'
          ? strings.refusedFull
          : strings.refusedStorage;

  return (
    <section aria-labelledby="personal-gallery" className={styles.gallery}>
      <h2 id="personal-gallery">{strings.heading}</h2>

      {/* Before mount, and for a learner with no scripts at all, this is what is here. */}
      {ready ? null : <p>{strings.needsScripts}</p>}

      {ready ? (
        <>
          <p className={styles.galleryNote}>{strings.limits}</p>
          {/* Said BEFORE a photograph is chosen, not after it has been shrunk (FR-019). */}
          <p className={styles.galleryNote}>{strings.reduces}</p>
          {storable ? null : <p className={styles.galleryNote}>{strings.cannotSave}</p>}
          {unreadable ? <p className={styles.galleryNote}>{strings.unreadable}</p> : null}

          <label className={styles.add}>
            {strings.add}
            <input
              accept="image/*"
              onChange={(event) => {
                void choose(event);
              }}
              type="file"
            />
          </label>

          {refusalSentence === undefined ? null : (
            <p className={styles.refusal} role="status">
              {refusalSentence}
            </p>
          )}

          {photographs.length === 0 ? (
            <p>{strings.empty}</p>
          ) : (
            <ul className={styles.photographs}>
              {photographs.map((photograph) => (
                <li className={styles.photograph} key={photograph.id}>
                  {/*
                    The description comes from the course's catalogue in the learner's language, and a
                    caption is shown BESIDE it rather than in place of it (FR-034). A caption reading
                    "finally!" would otherwise be the only thing a screen reader was given.

                    A plain <img>: next/image would want a loader, and this source is a data URL that
                    never leaves the device.
                  */}
                  {/* biome-ignore lint/performance/noImgElement: a data URL has no loader to give. */}
                  <img alt={strings.description} src={photograph.image} />
                  {photograph.caption === undefined ? null : <p>{photograph.caption}</p>}
                  <label>
                    {strings.captionAdd}
                    <input
                      defaultValue={photograph.caption ?? ''}
                      maxLength={strings.maxCaption}
                      onBlur={(event) => {
                        setCaption(photograph.id, event.target.value);
                        setPhotographs(readGallery());
                      }}
                      type="text"
                    />
                  </label>
                  <button
                    onClick={() => {
                      // The one thing in this course that cannot be done again, so it asks first.
                      if (!globalThis.confirm(strings.removeConfirm)) return;
                      removePhotograph(photograph.id);
                      setPhotographs(readGallery());
                    }}
                    type="button"
                  >
                    {strings.remove}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}
    </section>
  );
}
