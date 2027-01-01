import type { Catalogue, Course, LocaleCode, Messages } from '../core/index';
import { localise } from '../core/index';
import { projectChecklist, projectProduces } from '../engine/index';
import {
  MAX_CAPTION_CHARS,
  MAX_PHOTOGRAPH_CHARS,
  MAX_PHOTOGRAPHS,
} from '../ui/gallery-limits';
import type { GalleryStrings, ProjectChecklistItem } from '../ui/index';
import { assetHref, resolveAsset } from './assets';

/**
 * The final project, resolved into plain values.
 *
 * **Every string is resolved here, and that is forced rather than chosen**, exactly as it was for the
 * checkpoint in spec 010: a client component takes plain values only, because `Messages` holds
 * functions and cannot cross the boundary (spec 004), and `src/ui` may not import `src/content`, so it
 * cannot turn an asset identifier into a path. This is the only layer that sees the content, the
 * catalogue and the manifest at once.
 *
 * **What is NOT resolved here is which checklist items are marked.** Specs 009 and 010 each proved by
 * building it that a derivation placed in this layer runs before any learner exists — spec 009's
 * made-mark came out `false` for every design, and the label appeared only inside the script payload.
 * This module says which items exist and which lesson each names; the component reads the record.
 */

/**
 * A picture with its name, resolved.
 *
 * Declared here rather than in `src/ui`, because the page renders these itself: no component takes
 * them, and a type in the UI barrel that no component uses would be vocabulary with nothing to say.
 * The width and height travel with it so a picture cannot move the text as it loads.
 */
export interface ProjectProduced {
  readonly id: string;
  readonly name: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

/** A picture, resolved to a path and a size so it cannot move the text as it loads. */
function picture(asset: string, alt: string): ProjectProduced['image'] | undefined {
  const resolved = resolveAsset(asset);
  if (resolved === undefined) return undefined;
  return {
    src: assetHref(resolved),
    alt,
    width: resolved.width,
    height: resolved.height,
  };
}

export interface ProjectView {
  readonly heading: string;
  readonly title: string;
  readonly brief: string;
  readonly image: ProjectProduced['image'];
  /** The project's own edibility sentence, from the keys spec 002 already had (FR-038). */
  readonly edibility: string;
  readonly producesHeading: string;
  readonly produces: readonly ProjectProduced[];
  readonly examplesHeading: string;
  readonly examples: readonly ProjectProduced[];
  readonly checklistHeading: string;
  readonly checklist: readonly ProjectChecklistItem[];
  readonly doneLabel: string;
  readonly completeLabel: string;
}

/** Everything the project's page needs, with no function and no content type in sight. */
export function projectView(
  course: Course,
  catalogue: Catalogue,
  locale: LocaleCode,
  messages: Messages,
): ProjectView {
  const project = course.finalProject;
  const projectImage = picture(project.image.asset, localise(project.image.alt, locale));
  if (projectImage === undefined)
    throw new Error(
      `the final project's picture "${project.image.asset}" is in no manifest entry`,
    );

  return {
    heading: messages.t('project.heading'),
    title: localise(project.title, locale),
    brief: localise(project.brief, locale),
    image: projectImage,
    // Reused, never re-worded. FR-038 forbids restating a safety caution in this feature's own words,
    // and these two keys have said it since spec 002.
    edibility: messages.t(project.edible ? 'safety.edible' : 'safety.notEdible'),
    producesHeading: messages.t('project.produces'),
    produces: projectProduces(project, catalogue).flatMap((decoration) => {
      const image = picture(
        decoration.image.asset,
        localise(decoration.image.alt, locale),
      );
      return image === undefined
        ? []
        : [{ id: decoration.id, name: localise(decoration.name, locale), image }];
    }),
    examplesHeading: messages.t('project.examples'),
    examples: project.examples.flatMap((example) => {
      const image = picture(example.image.asset, localise(example.image.alt, locale));
      return image === undefined
        ? []
        : [{ id: example.id, name: localise(example.stage, locale), image }];
    }),
    checklistHeading: messages.t('project.checklist'),
    checklist: projectChecklist(course).map((entry) => ({
      lesson: entry.lesson,
      title: localise(entry.title, locale),
      contribution: localise(entry.contribution, locale),
      href: `/${locale}/lesson/${entry.lesson}`,
    })),
    doneLabel: messages.t('project.checklist.done'),
    completeLabel: messages.t('project.complete'),
  };
}

/**
 * Every sentence the gallery can show, resolved up front.
 *
 * All of them, including the ones only a refusal reveals: the component cannot call `messages.t`
 * after mount, so a sentence not resolved here is a sentence a learner can never be shown.
 */
export function galleryStrings(messages: Messages): GalleryStrings {
  return {
    heading: messages.t('gallery.heading'),
    empty: messages.t('gallery.empty'),
    add: messages.t('gallery.add'),
    // ONE translatable unit carrying its figures as values. "Up to", "8" and "photographs" do not
    // divide the same way in Spanish, which is spec 007's finding about "3 of 8 steps done" (FR-036).
    limits: messages.t('gallery.limits', {
      count: MAX_PHOTOGRAPHS,
      size: Math.round(MAX_PHOTOGRAPH_CHARS / 1_000),
    }),
    reduces: messages.t('gallery.reduces'),
    refusedNotAnImage: messages.t('gallery.refused.notAnImage'),
    refusedTooLarge: messages.t('gallery.refused.tooLarge'),
    refusedFull: messages.t('gallery.refused.full'),
    refusedStorage: messages.t('gallery.refused.storage'),
    unreadable: messages.t('gallery.unreadable'),
    captionAdd: messages.t('gallery.caption.add'),
    description: messages.t('gallery.description'),
    needsScripts: messages.t('gallery.needsScripts'),
    remove: messages.t('gallery.remove'),
    removeConfirm: messages.t('gallery.remove.confirm'),
    // The same sentence spec 007 already had, passed in as a plain value and never re-worded
    // (FR-037). Spec 010's quickstart found that `StorageNotice` is silent on a page that never
    // writes, so the component reads `canStoreGallery()` and shows this itself.
    cannotSave: messages.t('storage.cannotSave'),
    maxCaption: MAX_CAPTION_CHARS,
  };
}
