import type { Craft, Material, Occasion, Template, Tool } from '../../core/index';

/**
 * What exists, declared once.
 *
 * `as const satisfies` is what makes research decision D1 work: `satisfies` checks each entry
 * against the vocabulary in `core`, while `as const` keeps the literal types so the unions below
 * can be derived from them. `core` never learns that fondant exists, and a lesson naming a craft
 * that was never declared still fails to typecheck, here.
 *
 * Text is untranslated placeholder until spec 003.
 */

export const CRAFTS = [
  { id: 'fondant', name: 'Fondant' },
  { id: 'cold-porcelain', name: 'Cold porcelain' },
] as const satisfies readonly Craft[];

export const OCCASIONS = [
  { id: 'birthday', name: 'Birthday' },
  { id: 'wedding', name: 'Wedding' },
] as const satisfies readonly Occasion[];

export const MATERIALS = [
  { id: 'fondant-paste', name: 'Fondant paste', edible: true },
  { id: 'cornstarch', name: 'Cornstarch', edible: true },
] as const satisfies readonly Material[];

export const TOOLS = [
  { id: 'rolling-pin', name: 'Rolling pin' },
  { id: 'craft-knife', name: 'Craft knife' },
] as const satisfies readonly Tool[];

export const TEMPLATES = [] as const satisfies readonly Template[];

/**
 * The craft identifiers that actually exist, derived rather than written out.
 *
 * Adding a craft above extends this union automatically, and nothing in `core` or `engine`
 * changes. That is FR-013, expressed as a type.
 */
export type DeclaredCraftId = (typeof CRAFTS)[number]['id'];

/** The occasion identifiers that actually exist, on the same terms. */
export type DeclaredOccasionId = (typeof OCCASIONS)[number]['id'];

/** The material identifiers that actually exist. */
export type DeclaredMaterialId = (typeof MATERIALS)[number]['id'];

/** The tool identifiers that actually exist. */
export type DeclaredToolId = (typeof TOOLS)[number]['id'];

/** The template identifiers that actually exist. */
export type DeclaredTemplateId = (typeof TEMPLATES)[number]['id'];
