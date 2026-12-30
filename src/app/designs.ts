import { catalogue, course } from '../content/index';
import type { LocaleCode, Messages } from '../core/index';
import { localise } from '../core/index';
import type { DesignEntry } from '../engine/index';
import { designEntries, findLesson } from '../engine/index';
import type { DesignCard, DesignLink } from '../ui/index';
import { lessonAddress } from './addresses';
import { assetHref, resolveAsset } from './assets';

/**
 * The design library, resolved.
 *
 * **Every string a learner reads is resolved here, and that is forced rather than chosen.** `src/ui`
 * may not import `src/content`, so a component cannot turn `fondant` into "Fondant"; the engine may
 * not either, and would have to be handed a catalogue to do it. This is the only layer that sees
 * both, so this is where an identifier becomes a sentence.
 *
 * The engine decides which designs exist and in what order. Nothing here re-decides that.
 */

export function entries(): readonly DesignEntry[] {
  return designEntries(course, catalogue);
}

/** Every occasion some design declares. FR-014's live half for occasions. */
export function occasionsWithDesigns(): readonly string[] {
  const seen = new Set<string>();
  for (const entry of entries()) {
    for (const occasion of entry.decoration.occasions) seen.add(occasion);
  }
  // Catalogue order, not insertion order, so two readers of this list cannot disagree.
  return catalogue.occasions.filter((occasion) => seen.has(occasion.id)).map((o) => o.id);
}

function nameOf(
  items: readonly {
    readonly id: string;
    readonly name: Parameters<typeof localise>[0];
  }[],
  id: string,
  locale: LocaleCode,
): string {
  const found = items.find((item) => item.id === id);
  // Loud at build time: every page is pre-rendered, so a dangling reference stops the build rather
  // than reaching a learner as an empty label. The validator proves this cannot happen; this is the
  // second half of that argument, the half that holds if a rule ever stops firing.
  if (found === undefined) throw new Error(`nothing in the catalogue is named "${id}"`);
  return localise(found.name, locale);
}

export function cardsFor(
  locale: LocaleCode,
  messages: Messages,
  occasion?: string,
): readonly DesignCard[] {
  const shown =
    occasion === undefined
      ? entries()
      : entries().filter((entry) => entry.decoration.occasions.includes(occasion));

  return shown.map((entry) => {
    const { decoration } = entry;
    const asset = resolveAsset(decoration.image.asset);
    const firstLesson = entry.lessonIds[0];
    if (firstLesson === undefined) {
      // Unreachable: the engine omits an entry nothing produces, and R-DECORATION-NOT-PRODUCED
      // fails the build before that. Stated rather than assumed.
      throw new Error(`design "${decoration.id}" reached the library with no lesson`);
    }

    // Every producing lesson, named by its own title (FR-007). The engine decided which they are
    // and in what order; this only turns each identifier into an address and a name.
    const lessons: readonly DesignLink[] = entry.lessonIds.map((lessonId) => {
      const lesson = findLesson(course, lessonId);
      if (lesson === undefined) {
        throw new Error(
          `design "${decoration.id}" names a lesson "${lessonId}" that is not in the course`,
        );
      }
      return {
        id: lessonId,
        href: lessonAddress(locale, lessonId),
        name: localise(lesson.title, locale),
      };
    });

    /*
     * A sheet has no address of its own: spec 008 renders it on the materials page of the lesson
     * that teaches it, so a link is that page plus the template's identifier as a fragment. The
     * identifier is the same string `TemplateSheet` puts on its root element, which is why the two
     * cannot drift apart — there is no second convention to keep in step.
     *
     * The page linked to is the lesson that *declares* the template, which spec 008's
     * `R-TEMPLATE-NOT-FOR-LESSON` ties to the decoration the lesson produces.
     */
    const templates: readonly DesignLink[] = entry.templateIds.map((templateId) => {
      const lessonId =
        entry.lessonIds.find((candidate) =>
          findLesson(course, candidate)?.templates.includes(templateId),
        ) ?? firstLesson;
      return {
        id: templateId,
        href: `${lessonAddress(locale, lessonId)}#${templateId}`,
        name: nameOf(catalogue.templates, templateId, locale),
      };
    });

    return {
      id: decoration.id,
      name: localise(decoration.name, locale),
      imageSrc: assetHref(asset),
      imageAlt: localise(decoration.image.alt, locale),
      imageWidth: asset.width,
      imageHeight: asset.height,
      craftId: decoration.craft,
      craftLabel: nameOf(catalogue.crafts, decoration.craft, locale),
      difficultyId: entry.difficulty,
      difficultyLabel: messages.t(`difficulty.${entry.difficulty}`),
      edibilityLabel: messages.t(
        decoration.edible ? 'safety.edible' : 'safety.notEdible',
      ),
      /*
       * Derived from `edible: false`, exactly as spec 006 derives it, and reusing that key.
       * FR-010b forbids a second wording of a caution the course already gives: a learner must not
       * meet one sentence about small dried pieces in a lesson and a different one in the library.
       */
      chokingWarning: decoration.edible ? undefined : messages.t('safety.chokingHazard'),
      // The materials the decoration declares, as it declares them. Principle VI requires the
      // material, and craft is not material: fondant is a craft, fondant paste is a material.
      materialsLabel: messages.t('designs.madeOf', {
        materials: decoration.materials
          .map((material) => nameOf(catalogue.materials, material, locale))
          .join(', '),
      }),
      lessons,
      lessonsLabel: messages.t('designs.openLesson'),
      templates,
      templatesLabel: messages.t('designs.openTemplate'),
      /*
       * **No `made` flag, and research D8 is corrected rather than implemented.**
       *
       * D8 said this layer would read the record with spec 007's reader and pass a set of made
       * identifiers in. It cannot: the site is fully pre-rendered with no server at runtime, so
       * this function runs at build time, before any learner exists, where there is no storage to
       * read. Done that way the flag is `false` for every design, for every learner, forever —
       * which was built and confirmed rather than argued: the mark appeared nowhere in the markup
       * of `out/en/designs.html`, only six times inside its script payload as a label nothing used.
       *
       * What this layer does own is the mapping. Each card already carries every producing lesson's
       * identifier for FR-007, so the component has what it needs to reduce FR-021a in the browser,
       * and nothing here has to know what a learner has done.
       */
      madeLabel: messages.t('designs.made'),
    };
  });
}

/** Only values some shown design actually has, so a filter cannot offer an empty result (FR-014). */
export function filterOptions(cards: readonly DesignCard[]): {
  readonly crafts: readonly { readonly id: string; readonly label: string }[];
  readonly difficulties: readonly { readonly id: string; readonly label: string }[];
} {
  const unique = (
    pairs: readonly (readonly [string, string])[],
  ): readonly { readonly id: string; readonly label: string }[] => {
    const byId = new Map(pairs);
    return [...byId].map(([id, label]) => ({ id, label }));
  };
  return {
    crafts: unique(cards.map((card) => [card.craftId, card.craftLabel] as const)),
    difficulties: unique(
      cards.map((card) => [card.difficultyId, card.difficultyLabel] as const),
    ),
  };
}
