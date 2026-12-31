import type { Craft, Material, Occasion, Tool } from '../../core/index';

/**
 * What exists, declared once.
 *
 * `as const satisfies` is what makes research decision D1 work: `satisfies` checks each entry
 * against the vocabulary in `core`, while `as const` keeps the literal types so the unions below
 * can be derived from them. `core` never learns that fondant exists, and a lesson naming a craft
 * that was never declared still fails to typecheck, here.
 *
 * Every name carries both languages. `Fondant` is deliberately identical in the two, and is still
 * stated twice: inferring a translation from a match would make a forgotten field look finished
 * (spec 003, FR-005).
 */

export const CRAFTS = [
  { id: 'fondant', name: { en: 'Fondant', es: 'Fondant' } },
  { id: 'cold-porcelain', name: { en: 'Cold porcelain', es: 'Porcelanicrón' } },
] as const satisfies readonly Craft[];

/**
 * The occasions a decoration may suit.
 *
 * `Baby shower` is identical in both halves and is still stated twice, on exactly the terms
 * `Fondant` is: inferring a translation from a match would make a forgotten field look finished
 * (spec 003, FR-005).
 *
 * **Nothing in the validator examines occasions.** `W-UNUSED-DEFINITION`'s three reporting loops
 * walk materials, tools and templates, so an occasion no design references is invisible to it and
 * simply never gets a page. Spec 013's `tests/unit/catalogue-coverage.test.ts` is the only thing in
 * this project that looks, and it requires at least five designs per occasion.
 */
export const OCCASIONS = [
  { id: 'birthday', name: { en: 'Birthday', es: 'Cumpleaños' } },
  { id: 'wedding', name: { en: 'Wedding', es: 'Boda' } },
  { id: 'christening', name: { en: 'Christening', es: 'Bautizo' } },
  { id: 'christmas', name: { en: 'Christmas', es: 'Navidad' } },
  { id: 'baby-shower', name: { en: 'Baby shower', es: 'Baby shower' } },
  { id: 'graduation', name: { en: 'Graduation', es: 'Graduación' } },
] as const satisfies readonly Occasion[];

/**
 * The materials, and the first inedible ones this content has ever declared.
 *
 * Two of cold porcelain's four ingredients are food and the paste is not. Edibility belongs to a
 * material and is restated by the decoration; it is never inferred along a recipe, in either
 * direction. A model that derived the whole from its parts would call this paste edible, which is
 * the one mistake constitution principle VI exists to prevent.
 */
export const MATERIALS = [
  {
    id: 'fondant-paste',
    name: { en: 'Fondant paste', es: 'Pasta de fondant' },
    edible: true,
  },
  { id: 'cornstarch', name: { en: 'Cornstarch', es: 'Maicena' }, edible: true },
  { id: 'lemon-juice', name: { en: 'Lemon juice', es: 'Zumo de limón' }, edible: true },
  {
    id: 'cold-porcelain-paste',
    name: { en: 'Cold porcelain', es: 'Porcelanicrón' },
    edible: false,
  },
  { id: 'white-glue', name: { en: 'White PVA glue', es: 'Cola blanca' }, edible: false },
  { id: 'mineral-oil', name: { en: 'Mineral oil', es: 'Aceite mineral' }, edible: false },
  {
    id: 'gel-colour',
    name: { en: 'Gel food colour', es: 'Colorante en gel' },
    edible: true,
  },
  {
    id: 'floral-wire',
    name: { en: 'Floral wire', es: 'Alambre floral' },
    // **This is why three FONDANT decorations are inedible**, and it is the only reason they are.
    // Edibility is declared HERE and restated by the decoration; it is never inferred along a
    // recipe, in either direction. A wired blossom is made of fondant paste, which is edible, and
    // the paste being fondant is exactly what will make a later author reach for .
    // R-EDIBLE-FROM-INEDIBLE refuses that, naming the decoration and this material.
    edible: false,
  },
  {
    id: 'acrylic-paint',
    name: { en: 'Acrylic paint', es: 'Pintura acrílica' },
    edible: false,
  },
] as const satisfies readonly Material[];

export const TOOLS = [
  { id: 'rolling-pin', name: { en: 'Rolling pin', es: 'Rodillo' } },
  { id: 'craft-knife', name: { en: 'Craft knife', es: 'Bisturí' } },
  { id: 'smoother', name: { en: 'Smoother', es: 'Alisador' } },
  { id: 'palette-knife', name: { en: 'Palette knife', es: 'Espátula' } },
  { id: 'ball-tool', name: { en: 'Ball tool', es: 'Bolillo' } },
  { id: 'veining-tool', name: { en: 'Veining tool', es: 'Marcador de nervios' } },
  { id: 'small-brush', name: { en: 'Small brush', es: 'Pincel fino' } },
  { id: 'toothpick', name: { en: 'Toothpick', es: 'Palillo' } },
  { id: 'flower-cutter', name: { en: 'Flower cutter', es: 'Cortador de flor' } },
  { id: 'saucepan', name: { en: 'Saucepan', es: 'Cazo' } },
  { id: 'foam-pad', name: { en: 'Foam pad', es: 'Almohadilla de gomaespuma' } },
  { id: 'leaf-cutter', name: { en: 'Leaf cutter', es: 'Cortador de hoja' } },
  { id: 'scissors', name: { en: 'Scissors', es: 'Tijeras' } },
] as const satisfies readonly Tool[];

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
