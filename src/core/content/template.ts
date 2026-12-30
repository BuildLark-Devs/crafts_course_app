import type { LocalisedText } from '../i18n/text';
import type { EntityId } from './ids';

/**
 * A sheet a learner prints and works with.
 *
 * Spec 002 declared a `Template` with an id, a name and an asset, and said of the asset: "whether the
 * file exists is spec 008's check, not ours." This is that spec. The type gains what a printed sheet
 * needs and the catalogue's list, empty since 002, gains four entries.
 *
 * The whole feature rests on one line: **one user unit in the drawing is one millimetre on paper**.
 * A template declares `widthMm`, its file declares `width="<n>mm"` with a matching `viewBox`, and
 * from that single constraint the drawing is provably its declared size at natural scale, the
 * measuring square is literally `100` wide, and a declaration that disagrees with its drawing is a
 * string comparison away from being caught.
 *
 * The size belongs to the template and not to the decoration. A decoration can be made at many
 * sizes, and fixing one in the catalogue would be a claim this course cannot support. The template
 * says how big *this drawing* is, which is a fact about the drawing (FR-006).
 */

/**
 * One silhouette on a size guide.
 *
 * Named, because a learner holding a rolled piece against a sheet needs to know which outline is the
 * teardrop. An outline has no figures: there is one shape and the line around it is the whole point.
 */
export type TemplateFigure = LocalisedText;

/**
 * The measuring square every template carries, in both units a reader might own a ruler for.
 *
 * Part of the contract rather than a presentation detail, which is why it lives here: every template
 * file draws a 100 x 100 rectangle, the millimetre coordinate system makes that 100 mm, and
 * `tests/unit/template-files.test.ts` asserts it on the bytes. A sheet without it would be a sheet
 * with no way to find out whether it printed at the size it claims.
 *
 * The inch value is given to two places, which is as precise as any domestic ruler. **A number and
 * not a string**, so that the i18n layer formats it with `Intl.NumberFormat` for the reader's locale:
 * English gets 3.94 and Spanish 3,94. Passing it as a string shipped an English decimal point to
 * Spanish readers, which reading both halves side by side is what found.
 *
 * The sheet itself carries only `100 mm`. One file serves both locales, so a word on it would be a
 * translation that cannot happen, and this is exactly why the inches live in the page text instead:
 * there, each language writes them its own way.
 */
export const SQUARE_MM = 100;
export const SQUARE_INCHES = 3.94;

interface TemplateBase {
  readonly id: EntityId;
  readonly name: LocalisedText;
  /** The decoration this sheet is for. Must exist: `R-DANGLING-REF`. */
  readonly decoration: EntityId;
  /**
   * How much paper the drawing occupies, in millimetres.
   *
   * Integers greater than zero, at most 184 wide and 254 tall — the area printable on both A4 and
   * US Letter at a 12.7 mm margin. `R-NONPOSITIVE-SIZE` and `R-TEMPLATE-TOO-LARGE`.
   */
  readonly widthMm: number;
  readonly heightMm: number;
  /**
   * Identifier of the printable asset. Its origin must be `drawn`: `R-TEMPLATE-NOT-DRAWN`.
   *
   * Whether the file exists is `R-UNKNOWN-ASSET`, and whether it measures what this template claims
   * is `tests/unit/template-files.test.ts`, which compares the declaration with the bytes.
   */
  readonly asset: string;
}

/**
 * A closed line to cut along with a blade.
 *
 * What the cut flower needs: the blade follows the drawn line and the piece comes out the size the
 * course said it would.
 */
export interface OutlineTemplate extends TemplateBase {
  readonly kind: 'outline';
}

/**
 * Silhouettes to hold a hand-rolled piece against.
 *
 * What the five basic shapes need. A ball, a teardrop, a log, a disc and a cone are rolled between
 * the palms, never cut from a sheet, so a line to cut around would be no help at all for them. The
 * first draft of spec 008 assumed all four templated decorations were flat and cut around an
 * outline; reading the lesson showed that was false, and this is the correction.
 *
 * `figures` is non-empty by its type. A size guide with nothing on it is a blank sheet.
 */
export interface SizeGuideTemplate extends TemplateBase {
  readonly kind: 'size-guide';
  readonly figures: readonly [TemplateFigure, ...TemplateFigure[]];
}

/**
 * A template is one of two things, and it says which.
 *
 * **No field holds the sentence telling a learner what to do with the sheet.** It is resolved from
 * `kind` out of the message catalogue, so there is nowhere an author could write *cut around this*
 * on a size guide. FR-003 is therefore unwritable rather than merely discouraged — the same move
 * spec 006 made when it derived the choking warning from edibility instead of asking authors to
 * remember it.
 *
 * The kind is a closed union in `core`, which spec 002 forbade for crafts and occasions. The test
 * spec 002 set was whether adding a member needs new code anyway: a new craft needs none, because
 * the engine teaches and knows nothing about fondant, so closing crafts would have made every new
 * one an edit to the shared model. A third template kind would need the interface to do something it
 * does not currently do. A kind is a behaviour, not vocabulary, and leaving it open would let a
 * template exist that nothing knows how to present.
 */
export type Template = OutlineTemplate | SizeGuideTemplate;
