import type { Template } from '../../core/index';

/**
 * The five printable sheets.
 *
 * Every size here is in millimetres and every one matches its file exactly: a template declares
 * `widthMm`, the file declares `width="<n>mm"` with a matching `viewBox`, and
 * `tests/unit/template-files.test.ts` compares the two on the bytes. Change one and the gate names
 * which of the three numbers disagreed.
 *
 * **Three outlines and TWO size guides, and the difference is not cosmetic.** A disc and a cut flower
 * are made by cutting a rolled sheet, so a closed line to follow with a blade is exactly the help
 * they need. The five basic shapes are a ball, a teardrop, a log, a disc and a cone, rolled between
 * the palms: an outline to cut around would be no help at all, so that one is a size guide, held
 * against a piece rather than cut.
 *
 * Nothing here says what a learner does with the sheet. That sentence comes from `kind` out of the
 * message catalogue, so a size guide cannot be labelled *cut around this* (FR-003).
 *
 * Two of the original six decorations have no template, and that is a judgement rather than a gap.
 * `fondant-colour-strip` is about colour and not shape. `fondant-figure` is modelled in three
 * dimensions and has no single silhouette worth holding it against — a flat outline of it would look
 * like help and would not be. Spec 013 added thirty-nine decorations and ONE sheet, on the same
 * judgement: a sheet goes where a lesson genuinely works to a printed shape, and nowhere else.
 *
 * **The letter sheet is a SIZE GUIDE where the plan said outline, and the reason is the content.** An
 * outline carries one letter, and a learner's initial is their own; a sheet showing the A would be
 * help for one learner in twenty-six. What every letter and number needs is the height to cut to and
 * the stroke width that still holds together, and those are held against a piece rather than cut
 * around — which is the distinction `kind` exists to carry, and the reason `kind` and not a field of
 * the template is where the verb comes from. Recorded as a deviation in plan.md.
 */
export const TEMPLATES = [
  {
    id: 'fondant-disc-template',
    kind: 'outline',
    name: { en: 'Fondant disc outline', es: 'Contorno del disco de fondant' },
    decoration: 'fondant-disc',
    widthMm: 124,
    heightMm: 130,
    asset: 'fondant-disc-outline',
  },
  {
    id: 'porcelain-disc-template',
    kind: 'outline',
    name: {
      en: 'Cold porcelain disc outline',
      es: 'Contorno del disco de porcelanicrón',
    },
    decoration: 'porcelain-disc',
    // No step of the cold porcelain lesson uses this sheet: that lesson makes the paste and ends
    // with wrapping and storing it, and the disc is cut later. So it is listed on the materials page,
    // where a learner gathers what they need, and no step shows it. FR-022 asks the step that uses a
    // sheet to show it; where no step uses one, none does.
    widthMm: 124,
    heightMm: 130,
    asset: 'porcelain-disc-outline',
  },
  {
    id: 'fondant-cut-flower-template',
    kind: 'outline',
    name: { en: 'Cut flower outline', es: 'Contorno de la flor recortada' },
    decoration: 'fondant-cut-flower',
    widthMm: 124,
    heightMm: 136,
    asset: 'fondant-cut-flower-outline',
  },
  {
    id: 'fondant-shape-set-template',
    kind: 'size-guide',
    name: { en: 'Basic shapes size guide', es: 'Guía de tamaño de las formas básicas' },
    decoration: 'fondant-shape-set',
    widthMm: 124,
    heightMm: 196,
    asset: 'fondant-shape-set-guide',
    // One sheet carrying five silhouettes, not five templates: a learner checking a ball against a
    // teardrop wants both in front of them.
    figures: [
      { en: 'Ball', es: 'Bola' },
      { en: 'Teardrop', es: 'Lágrima' },
      { en: 'Log', es: 'Churro' },
      { en: 'Disc', es: 'Disco' },
      { en: 'Cone', es: 'Cono' },
    ],
  },
  {
    id: 'fondant-letter-template',
    kind: 'size-guide',
    name: {
      en: 'Letters and numbers size guide',
      es: 'Guía de tamaño de letras y números',
    },
    decoration: 'fondant-initial',
    widthMm: 124,
    heightMm: 160,
    asset: 'fondant-letter-guide',
    figures: [
      { en: 'Letter height', es: 'Altura de la letra' },
      { en: 'Stroke width', es: 'Grosor del trazo' },
      { en: 'Plaque, with its border', es: 'Cartel, con su filete' },
    ],
  },
] as const satisfies readonly Template[];

/** The template identifiers that actually exist, derived rather than written out. */
export type DeclaredTemplateId = (typeof TEMPLATES)[number]['id'];
