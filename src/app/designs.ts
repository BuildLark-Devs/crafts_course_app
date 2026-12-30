import { catalogue, course } from '../content/index';
import type { LocaleCode, Messages } from '../core/index';
import { localise } from '../core/index';
import type { DesignEntry } from '../engine/index';
import { designEntries } from '../engine/index';
import type { DesignCard } from '../ui/index';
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
    const template = entry.templateIds[0];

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
      lessonHref: lessonAddress(locale, firstLesson),
      lessonLabel: messages.t('designs.openLesson'),
      templateHref:
        template === undefined
          ? undefined
          : `${lessonAddress(locale, firstLesson)}#${template}`,
      templateLabel: messages.t('designs.openTemplate'),
      // Phase 8 derives this in the browser: the store is client-side and this runs at build time.
      made: false,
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
