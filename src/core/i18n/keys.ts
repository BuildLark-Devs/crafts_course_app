/**
 * Every interface string's key, declared once.
 *
 * This list is the authority that both catalogues answer to. Deriving the union from the English
 * catalogue, which is the ordinary way to do this, would quietly make English authoritative: a key
 * present only in English would become the definition of correct, against FR-001. A third thing
 * both answer to is the only arrangement that treats the two languages equally (research D3).
 *
 * The list also gives a runtime value, which the type alone would not, and the completeness test
 * needs one to catch a key that exists in a catalogue and not here.
 */
export const MESSAGE_KEYS = [
  'step.position',
  'step.next',
  'step.previous',
  'step.produces',
  'step.producesHeading',
  'lesson.open',
  'course.lessonsHeading',
  'storage.cannotSave',
  'progress.notStarted',
  'progress.clearLesson',
  'progress.clearAll',
  'progress.cannotBeUndone',
  'progress.confirmClear',
  'progress.keepIt',
  'progress.stepsDone.one',
  'progress.stepsDone.other',
  'progress.lessonsDone.one',
  'progress.lessonsDone.other',
  'progress.finishLesson',
  'progress.lessonFinished',
  'course.lessonCount.one',
  'course.lessonCount.other',
  'lesson.materials',
  'lesson.tools',
  'lesson.templates',
  'template.outlineUse',
  'template.sizeGuideUse',
  'template.print',
  'template.beforePrinting',
  'template.checkSquare',
  'template.doNotMeasureOnSheet',
  'template.ifWrong',
  'template.download',
  'lesson.substitutes',
  'lesson.time',
  'lesson.start',
  'lesson.resume',
  'lesson.objective',
  'difficulty.beginner',
  'difficulty.intermediate',
  'difficulty.advanced',
  'keepAwake.on',
  'keepAwake.off',
  'keepAwake.unavailable',
  'unit.g',
  'unit.ml',
  'unit.cm',
  'unit.unit',
  'switcher.label',
  'switcher.changeLanguage',
  'root.chooseLanguage',
  'safety.edible',
  'safety.notEdible',
  'safety.chokingHazard',
  'safety.inkNotFood',
  'safety.useBarrier',
  'safety.keepFromFood',
  'safety.precautionHeading',
  'hazard.heat',
  'hazard.blade',
  'hazard.wire',
  // The design library, spec 009. 'safety.chokingHazard' is NOT here because it already is:
  // FR-010b forbids a second wording of a caution the course already gives, so the library
  // reuses the key rather than adding designs.notEdibleWarning beside it.
  'designs.title',
  'designs.intro',
  'designs.filterCraft',
  'designs.filterDifficulty',
  'designs.filterAny',
  'designs.noMatches',
  'designs.clearFilters',
  'designs.made',
  'designs.openLesson',
  'designs.openTemplate',
  'designs.madeOf',
  'designs.forOccasion',
  // Practice checkpoints, spec 010. Two keys are deliberately NOT here because they already are:
  // 'storage.cannotSave' says exactly what a browser that cannot store does to a checkpoint
  // (FR-021a), and every 'hazard.*' and 'safety.*' key is reused word for word where a question
  // concerns a step that declares a hazard (FR-022). Spec 009's FR-010b is the precedent: a
  // learner must not meet one sentence about a blade in a lesson and a different one in a check.
  //
  // No value of any key below contains a digit. There is no "n of m", no "you got k right", and
  // nothing that counts — which is what keeps a check from becoming a verdict (FR-018, FR-020).
  'checkpoint.title',
  'checkpoint.intro',
  'checkpoint.open',
  'checkpoint.backToLesson',
  'checkpoint.aboutStep',
  'checkpoint.showAnswer',
  'checkpoint.correct',
  'checkpoint.incorrect',
  'checkpoint.answerIs',
  'checkpoint.alreadyRight',
  'checkpoint.remembered',
] as const;

export type MessageKey = (typeof MESSAGE_KEYS)[number];

/**
 * One locale's strings.
 *
 * Total over `MessageKey`: every key is present, so a lookup cannot fail. There is therefore no
 * missing-key branch for a fallback to live in, which is half of what makes FR-007 structural
 * rather than a convention. The other half is that the resolver only ever receives one of these.
 *
 * Named `MessageCatalogue` rather than `Catalogue` because `src/core/content` already owns that
 * name for the catalogue of crafts, materials and tools. data-model.md calls it `Catalogue`; the
 * collision was found while building, and the content catalogue had the name first.
 */
export type MessageCatalogue = Record<MessageKey, string>;

/**
 * A message that varies by quantity. Each form is a whole sentence, never half of one (FR-009).
 */
export type PluralBase =
  'course.lessonCount' | 'progress.lessonsDone' | 'progress.stepsDone';
