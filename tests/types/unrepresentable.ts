import type { AuthoredLesson } from '../../src/content/index';
import type {
  Checkpoint,
  ChecklistItem,
  ComparisonQuestion,
  Decoration,
  FinalProject,
  Material,
  OutlineTemplate,
  SizeGuideTemplate,
  Step,
  Template,
  TextQuestion,
  WorkedExample,
} from '../../src/core/index';

/**
 * The things the model must make impossible to write, not merely wrong to write.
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

/**
 * A hazardous step's precaution must exist in both languages.
 *
 * This is where principle VI meets principle II. Spec 002 made a hazardous step with no precaution
 * unrepresentable; spec 003 makes one translated into a single language unrepresentable too. A
 * learner reading Spanish must never meet an English warning before a blade, and FR-007 forbids
 * substituting one for the other, so a half that does not exist is a warning that does not exist.
 */
export const precautionInOneLanguage: Step = {
  position: 1,
  instruction: { en: 'Cut the petals.', es: 'Corta los pétalos.' },
  hazards: ['blade'],
  // The directive sits on the property rather than on the declaration, because TypeScript reports
  // a *missing* property at the object literal and a *mistyped* one at the property itself. The
  // other assertions here omit a property; this one supplies a wrong type, so the error lands here.
  // @ts-expect-error a precaution cannot carry one language and not the other
  precaution: { en: 'The knife is sharp.' },
};

/**
 * An image must say what it shows.
 *
 * A learner who cannot see the picture depends entirely on this text, and a step whose image has
 * none is a step that teaches them less than it teaches everyone else (FR-021). The obligation is
 * unconditional, so it needs no union: a required field on a required object is enough.
 */
export const imageWithoutAlternativeText: Step = {
  position: 1,
  instruction: { en: 'Roll the paste out.', es: 'Extiende la pasta.' },
  hazards: [],
  // The directive is on the property for the reason given above: a missing property inside an
  // object is reported at that property, not at the declaration.
  // @ts-expect-error an image cannot omit the text describing it
  image: { asset: 'placeholder-step' },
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

/**
 * A size guide with nothing on it is a blank sheet.
 *
 * Non-empty by its type rather than by a rule, on the same terms as a hazardous step's precaution:
 * the obligation is unconditional for this kind, so the type can carry it and a validator need not.
 */
export const sizeGuideWithNoFigures: SizeGuideTemplate = {
  id: 'empty-guide',
  kind: 'size-guide',
  name: { en: 'Empty guide', es: 'Guía vacía' },
  decoration: 'fondant-shape-set',
  widthMm: 100,
  heightMm: 100,
  asset: 'fondant-shape-set-guide',
  // On the property, for the reason the image directive above gives: an empty tuple is reported
  // where the value is, not at the declaration.
  // @ts-expect-error a size guide cannot declare an empty list of figures
  figures: [],
};

/**
 * An outline has no figures, and saying so is not an oversight.
 *
 * There is one shape and the line around it is the whole point. A field here would invite an author
 * to list parts that the sheet does not draw.
 */
export const outlineWithFigures: OutlineTemplate = {
  id: 'outline-with-parts',
  kind: 'outline',
  name: { en: 'Outline', es: 'Contorno' },
  decoration: 'fondant-disc',
  widthMm: 100,
  heightMm: 100,
  asset: 'fondant-disc-outline',
  // @ts-expect-error an outline has no figures
  figures: [{ en: 'Petal', es: 'Pétalo' }],
};

/**
 * A template must say which kind it is.
 *
 * The sentence telling a learner what to do with the sheet is resolved from this and from nothing
 * else, so a template without it is a sheet nothing knows how to present (FR-002).
 */
// @ts-expect-error a template cannot omit its kind
export const templateWithoutKind: Template = {
  id: 'kindless',
  name: { en: 'Kindless', es: 'Sin clase' },
  decoration: 'fondant-disc',
  widthMm: 100,
  heightMm: 100,
  asset: 'fondant-disc-outline',
};

/**
 * A decoration must have a picture of itself.
 *
 * Contract C4's refusal 3, spec 009. The design library shows what a learner could make, and an
 * entry with no picture and no alternative text is not an entry. Required rather than optional
 * because an optional field would let the library's checks pass by examining nothing — the failure
 * specs 005 and 008 both recorded.
 */
// @ts-expect-error a decoration cannot omit its picture
export const decorationWithoutImage: Decoration = {
  id: 'pictureless',
  name: { en: 'Pictureless', es: 'Sin foto' },
  craft: 'fondant',
  materials: ['fondant-paste'],
  occasions: ['birthday'],
  edible: true,
};

/**
 * A picture cannot exist without words describing it.
 *
 * Unconditional, unlike a precaution, which is required only when a hazard is declared. `StepImage`
 * was given this shape by spec 004 so that an image without alternative text is unrepresentable
 * rather than merely discouraged, and a decoration reusing it inherits the obligation.
 */
export const decorationWithoutAlt: Decoration = {
  id: 'wordless',
  name: { en: 'Wordless', es: 'Sin palabras' },
  craft: 'fondant',
  materials: ['fondant-paste'],
  occasions: ['birthday'],
  edible: true,
  // @ts-expect-error a picture cannot omit its alternative text
  image: { asset: 'fondant-disc-design' },
};

/**
 * A checkpoint cannot hold no question at all.
 *
 * The non-empty tuple `HazardousStep.hazards` has used since spec 002. A rule counting questions
 * could say *at least one*, but then an author would learn it from a failing build rather than from
 * the editor, and the zero case would be one more thing a validator has to remember to look at.
 */
export const checkpointWithoutQuestions: Checkpoint = {
  // @ts-expect-error a checkpoint cannot declare an empty list of questions
  questions: [],
};

/**
 * A question cannot offer only one option.
 *
 * Two is what makes it a question. The two-plus tuple says so, so the one-option case has no shape
 * and needs no rule, exactly as the zero-question case above.
 */
export const questionWithOneOption: TextQuestion = {
  kind: 'text',
  id: 'single',
  step: 1,
  prompt: { en: 'Which one?', es: '¿Cuál?' },
  answer: 'only',
  // @ts-expect-error a text question cannot offer fewer than two options
  options: [
    {
      id: 'only',
      label: { en: 'The only one.', es: 'La única.' },
      reason: {
        en: 'There is nothing to choose between.',
        es: 'No hay entre qué elegir.',
      },
    },
  ],
};

/**
 * A comparison carries exactly two options, never three.
 *
 * A fixed pair rather than a two-plus tuple with a rule, because *compare these three pictures* is
 * not a longer version of the same task: FR-036 requires a matched pair differing in the fault, and
 * a third picture has nothing to be the pair of.
 */
export const comparisonWithThreeOptions: ComparisonQuestion = {
  kind: 'comparison',
  id: 'three-pictures',
  step: 1,
  prompt: { en: 'Which one is right?', es: '¿Cuál está bien?' },
  answer: 'a',
  // @ts-expect-error a comparison cannot carry other than exactly two options
  options: [
    {
      id: 'a',
      label: { en: 'The first.', es: 'La primera.' },
      reason: { en: 'Because it is.', es: 'Porque sí.' },
      image: { asset: 'placeholder', alt: { en: 'One.', es: 'Una.' } },
    },
    {
      id: 'b',
      label: { en: 'The second.', es: 'La segunda.' },
      reason: { en: 'Because it is not.', es: 'Porque no.' },
      image: { asset: 'placeholder', alt: { en: 'Two.', es: 'Dos.' } },
    },
    {
      id: 'c',
      label: { en: 'The third.', es: 'La tercera.' },
      reason: { en: 'There is no third.', es: 'No hay tercera.' },
      image: { asset: 'placeholder', alt: { en: 'Three.', es: 'Tres.' } },
    },
  ],
};

/**
 * A comparison option cannot be a sentence where a picture belongs.
 *
 * `ComparisonOption` declares `image` required, so a comparison with one illustrated half and one
 * bare half — which no gate would notice, because each half is individually well formed — cannot be
 * written at all.
 */
export const comparisonOptionWithoutImage: ComparisonQuestion = {
  kind: 'comparison',
  id: 'half-illustrated',
  step: 1,
  prompt: { en: 'Which one is right?', es: '¿Cuál está bien?' },
  answer: 'shown',
  options: [
    {
      id: 'shown',
      label: { en: 'This one.', es: 'Esta.' },
      reason: { en: 'It is the one pictured.', es: 'Es la de la foto.' },
      image: { asset: 'placeholder', alt: { en: 'Shown.', es: 'Mostrada.' } },
    },
    // @ts-expect-error a comparison option cannot omit its picture
    {
      id: 'unshown',
      label: { en: 'The other one.', es: 'La otra.' },
      reason: { en: 'There is no picture of it.', es: 'No hay foto de ella.' },
    },
  ],
};

/**
 * An option cannot omit the reason it is what it is.
 *
 * Required on every option and not only the wrong ones: a learner who guessed right still needs to
 * know why, and FR-016 makes that an obligation of the data rather than of whoever authors it.
 */
export const optionWithoutReason: TextQuestion = {
  kind: 'text',
  id: 'unexplained',
  step: 1,
  prompt: { en: 'Which one?', es: '¿Cuál?' },
  answer: 'right',
  options: [
    {
      id: 'right',
      label: { en: 'This one.', es: 'Esta.' },
      reason: { en: 'Because the step says so.', es: 'Porque lo dice el paso.' },
    },
    // @ts-expect-error an option cannot omit its reason
    {
      id: 'wrong',
      label: { en: 'That one.', es: 'Esa.' },
    },
  ],
};

/* -------------------------------------------------------------------------- *
 * Spec 011 — the final project (contract C1)
 * -------------------------------------------------------------------------- */

/** The fields every assertion below starts from, so each one differs in exactly one thing. */
const projectPicture = {
  asset: 'placeholder',
  alt: { en: 'A finished set.', es: 'Un juego terminado.' },
};

const oneItem: ChecklistItem = {
  lesson: 'a-lesson',
  contribution: { en: 'It contributes this.', es: 'Aporta esto.' },
};

const oneExample: WorkedExample = {
  id: 'a-stage',
  stage: { en: 'This stage.', es: 'Esta etapa.' },
  image: projectPicture,
};

/**
 * A project cannot have an empty checklist.
 *
 * The non-empty tuple, the construct `HazardousStep.hazards` and `Checkpoint.questions` already
 * use. A project with nothing to check off has no checklist, and FR-003 says that must be
 * unrepresentable rather than merely refused.
 */
export const projectWithoutChecklist: FinalProject = {
  id: 'empty-checklist',
  title: { en: 'A project.', es: 'Un proyecto.' },
  brief: { en: 'Make this.', es: 'Haz esto.' },
  image: projectPicture,
  produces: ['a-decoration'],
  edible: true,
  // @ts-expect-error a project cannot declare an empty checklist
  checklist: [],
  examples: [oneExample],
};

/** A project cannot produce nothing: there would be nothing to make. */
export const projectProducingNothing: FinalProject = {
  id: 'makes-nothing',
  title: { en: 'A project.', es: 'Un proyecto.' },
  brief: { en: 'Make this.', es: 'Haz esto.' },
  image: projectPicture,
  // @ts-expect-error a project cannot produce nothing
  produces: [],
  edible: true,
  checklist: [oneItem],
  examples: [oneExample],
};

/**
 * A project cannot declare an empty list of worked examples.
 *
 * FR-002a says a project *may* declare them; this model says it *does*, so that an asset loop and a
 * text loop cannot pass by walking an absent list. The narrowing is a recorded deviation.
 */
export const projectWithoutExamples: FinalProject = {
  id: 'no-examples',
  title: { en: 'A project.', es: 'Un proyecto.' },
  brief: { en: 'Make this.', es: 'Haz esto.' },
  image: projectPicture,
  produces: ['a-decoration'],
  edible: true,
  checklist: [oneItem],
  // @ts-expect-error a project cannot declare an empty list of worked examples
  examples: [],
};

/** A checklist item cannot name a lesson and say nothing about it (FR-007). */
// @ts-expect-error a checklist item cannot omit what its lesson contributes
export const itemWithoutContribution: ChecklistItem = {
  lesson: 'a-lesson',
};

/**
 * A worked example cannot omit its picture.
 *
 * Unlike a precaution, which is required *only when* a hazard is declared, this obligation is
 * unconditional, so it needs no discriminated union — the same reasoning `StepImage` was given in
 * spec 004 and `ComparisonOption.image` in spec 010.
 */
// @ts-expect-error a worked example cannot omit its picture
export const exampleWithoutPicture: WorkedExample = {
  id: 'a-stage',
  stage: { en: 'This stage.', es: 'Esta etapa.' },
};

/** A project's picture cannot omit a half of its alternative text. */
export const projectPictureWithoutSpanishAlt: FinalProject = {
  id: 'half-alt',
  title: { en: 'A project.', es: 'Un proyecto.' },
  brief: { en: 'Make this.', es: 'Haz esto.' },
  image: {
    asset: 'placeholder',
    // @ts-expect-error a picture's alternative text cannot omit a locale
    alt: { en: 'A finished set.' },
  },
  produces: ['a-decoration'],
  edible: true,
  checklist: [oneItem],
  examples: [oneExample],
};
