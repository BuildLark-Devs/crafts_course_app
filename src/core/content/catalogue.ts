import type { LocalisedText } from '../i18n/text';
import type { Decoration } from './decoration';
import type { CraftId, EntityId, OccasionId } from './ids';

/**
 * The catalogue: things defined once and referred to by identifier everywhere else.
 *
 * Definitions do not repeat. A decoration names the materials it is made from; it does not carry
 * copies of them. That is what keeps an edibility correction a single edit rather than a
 * search-and-replace across the course (research D2).
 */

/** A discipline such as working in fondant. Declared in content; `core` names none. */
export interface Craft {
  readonly id: CraftId;
  readonly name: LocalisedText;
}

/** What a decoration is for, such as a birthday. Declared in content, like a craft. */
export interface Occasion {
  readonly id: OccasionId;
  readonly name: LocalisedText;
}

/**
 * Something consumed in the making.
 *
 * `edible` is required and has no default. This is the single declaration from which decorations
 * inherit, and the reason an unmarked material cannot be expressed at all rather than merely
 * being discouraged (FR-009).
 */
export interface Material {
  readonly id: EntityId;
  readonly name: LocalisedText;
  readonly edible: boolean;
}

/** Something used but not consumed. Carries no edibility: nobody eats a rolling pin. */
export interface Tool {
  readonly id: EntityId;
  readonly name: LocalisedText;
}

/** A shape a learner traces, prints or cuts around. */
export interface Template {
  readonly id: EntityId;
  readonly name: LocalisedText;
  /** Identifier of the printable asset. Whether the file exists is spec 008's check, not ours. */
  readonly asset: string;
}

/** Everything the validator resolves references against. */
export interface Catalogue {
  readonly crafts: readonly Craft[];
  readonly occasions: readonly Occasion[];
  readonly materials: readonly Material[];
  readonly tools: readonly Tool[];
  readonly templates: readonly Template[];
  readonly decorations: readonly Decoration[];
}
