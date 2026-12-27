import type { AuthoredLesson } from '../../src/content/index';
import type { Material, Step } from '../../src/core/index';

/**
 * Three things the model must make impossible to write, not merely wrong to write.
 *
 * Each `@ts-expect-error` below is an assertion, not a suppression: if the line underneath ever
 * stops being an error, TypeScript reports the directive itself as unused and `npm run typecheck`
 * fails. That is what stops a safety rule from quietly sliding out of the type system and into
 * the validator, where a passing test suite would hide the move.
 *
 * This file is deliberately not a `.test.ts`: it is checked by the type gate, not run by Vitest.
 */

/**
 * A step that declares a hazard must carry its precaution.
 *
 * Constitution principle VI requires the precaution to come before a step involving heat, blades
 * or wire. Prose cannot enforce placement, so the obligation is carried by the type.
 */
// @ts-expect-error a step that declares a hazard cannot omit its precaution
export const hazardWithoutPrecaution: Step = {
  position: 1,
  instruction: {
    en: 'Melt the sugar until it runs clear.',
    es: 'Derrite el azúcar hasta que quede transparente.',
  },
  hazards: ['heat'],
};

/** A material must say whether it can be eaten. There is no default and no omitting it. */
// @ts-expect-error a material cannot omit its edibility
export const materialWithoutEdibility: Material = {
  id: 'mystery-paste',
  name: { en: 'Mystery paste', es: 'Masa misteriosa' },
};

/**
 * A lesson may not name a craft this content never declared.
 *
 * `core` types the field as an open identifier so that it names no craft. The content layer
 * narrows it to what the catalogue declares, which is where the knowledge lives (research D1).
 *
 * The value is a misspelling rather than an invented craft, because a misspelling is what actually
 * happens, and because a plausible craft name here would collide the day someone adds that craft.
 */
// @ts-expect-error "fondnat" is not a declared craft
export const undeclaredCraft: AuthoredLesson['craft'] = 'fondnat';
