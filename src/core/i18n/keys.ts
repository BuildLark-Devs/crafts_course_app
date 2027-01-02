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
  // Spec 016: was 'course.lessonsHeading' until the course page stopped listing lessons and
  // started listing units. Renamed rather than left, because a key named for what it no longer
  // holds is the quietly-wrong name this project has recorded six times as the way defects start.
  'course.unitsHeading',
  // A unit OF THE COURSE. The 'unit.' prefix was already taken by grams, millilitres and
  // centimetres when this arrived, so these read 'courseUnit.' -- found by looking, not assumed.
  'courseUnit.lessonsHeading',
  'courseUnit.backToCourse',
  'courseUnit.open',
  'courseUnit.notBegunYet',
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
  // Spec 011. The final project and the learner's own gallery.
  //
  // **There is deliberately no `project.checklist.notYet`.** An unmarked item carries no label at
  // all. A word for *not done* is precisely where FR-013 would break -- the checklist must read as
  // what the project needs, never as what the learner lacks -- and the surest way to stop it being
  // written is to leave nowhere to write it.
  //
  // No value of any key below contains a digit except `gallery.limits`, where the figures ARE the
  // sentence's subject and are placed inside it as values rather than joined to it.
  'project.heading',
  'project.produces',
  'project.examples',
  'project.checklist',
  'project.checklist.done',
  'project.complete',
  'project.link',
  'gallery.heading',
  'gallery.empty',
  'gallery.add',
  'gallery.limits',
  'gallery.reduces',
  'gallery.refused.notAnImage',
  // Added after the quickstart: a picture that will not fit is NOT a file the browser cannot open,
  // and saying so told a learner something false about their own photograph.
  'gallery.refused.tooLarge',
  'gallery.refused.full',
  'gallery.refused.storage',
  'gallery.unreadable',
  'gallery.caption.add',
  'gallery.description',
  'gallery.needsScripts',
  'gallery.remove',
  'gallery.remove.confirm',
  // The warning the everything-scoped reset shows, which had to be a NEW key rather than a
  // re-wording. `progress.cannotBeUndone` is passed by BOTH clear controls -- the lesson-scoped one
  // on a lesson page and the everything-scoped one on the course page -- so re-wording it to mention
  // the photographs would have made the lesson control claim something false (FR-022, SC-018).
  'progress.cannotBeUndoneWithGallery',
  'a11y.skipToContent',

  // Spec 014. The navigation, and the workshop it made reachable.
  'nav.label',
  'nav.course',
  'nav.designs',
  'nav.workshop',
  'nav.project',
  'nav.current',
  'workshop.heading',
  'workshop.intro',
  // The figures. Each is a label beside a number, never a sentence with a number inside it.
  'momentum.stepsTaken',
  'momentum.lessonsFinished',
  'momentum.piecesYouCanMake',
  'momentum.yourPhotographs',
  'momentum.piecesHeading',
  'momentum.nothingYet',

  // The course page. The two counts are plural bases: the figure is only known in the browser,
  // so the whole sentence cannot be resolved in src/app and the two forms cross instead. That is
  // the pattern ProgressSummary established, and writing a second plural rule is what it avoids.
  'resume.continueHeading',
  'resume.continueAction',
  'resume.startHeading',
  'resume.startAction',
  'resume.finishedHeading',
  'resume.finishedBody',
  'resume.projectAction',
  'resume.stepsLeft.one',
  'resume.stepsLeft.other',
  'resume.minutesLeft.one',
  'resume.minutesLeft.other',
  'unit.finished',
  'unit.lessonsHeading',
  'checkpoint.noGrade',
  'offline.storedCopy',

  // Spec 015. The application names itself. `app.title` is what a browser tab and a bookmark
  // show; `app.name` and `app.shortName` are what an install prompt and a home screen show. They
  // are separate keys because they are separate surfaces: a title could one day become per-page,
  // and a manifest name cannot.
  'app.title',
  'app.name',
  'app.shortName',
  'app.description',

  // Spec 017. The gate speaks in only five sentences, and four of them are refusals. A refusal
  // that does not say WHY is indistinguishable from a fault (FR-074), which is why `displaced`
  // and `stranger` have separate wording rather than one polite apology covering both.
  'gate.displacedHeading',
  'gate.displacedBody',
  'gate.displacedAction',
  'gate.strangerBody',
  'gate.unavailableBody',
  'gate.closedAnother',
  'gate.signedOutBody',
  'signOut.action',
  'signOut.explains',

  // Spec 017, phase 7. The welcome email and the one buy control.
  //
  // The email is PLAIN TEXT and every line is a whole sentence: there is no layout to hold it
  // together, and a message assembled from halves reads worse in a plain-text client than
  // anywhere else. No tracking pixel and no open-tracking link — plain text has nowhere to put
  // either, which is a second reason for choosing it.
  'email.welcomeSubject',
  'email.welcomeGreeting',
  'email.welcomeBody',
  'email.codeIs',
  'email.codeLater',
  'email.codeLifetime',
  'email.oneDevice',
  'buy.action',
  'buy.notAvailable',
  'signIn.heading',
  'signIn.intro',
  'signIn.addressLabel',
  'signIn.sendCode',
  'signIn.codeLabel',
  'signIn.submitCode',
  'signIn.sent',
  'signIn.wrongCode',
  'signIn.expiredCode',
  'signIn.tooManyAttempts',
  'signIn.throttled',
  'signIn.codeFromAnotherDevice',
  'payment.heading',
  'payment.approved',
  'payment.declined',
  'payment.notYetKnown',
  'payment.backToWelcome',
  'welcome.heading',
  'welcome.intro',
  'welcome.signInLink',

  // Spec 017, phase 6. The landing page: the largest block of new content text this project has
  // added outside a lesson, and the one page where principle VI's anti-urgency clause stops
  // being theoretical.
  //
  // NO FIGURE IS WRITTEN IN ANY OF THESE STRINGS except the price. What the course holds is
  // counted from the content at build time and pluralised through the i18n layer, so a sentence
  // that says how many lessons there are cannot go stale when a lesson is added, and nobody has
  // to remember to change it. `check-claims.mjs` counts a digit in learner-facing text as a
  // claim about the world; these have none to count.
  'welcome.teaches',
  'welcome.seeHeading',
  'welcome.seeBody',
  'welcome.insideHeading',
  'welcome.lessonsInside.one',
  'welcome.lessonsInside.other',
  'welcome.designsInside.one',
  'welcome.designsInside.other',
  'welcome.templatesInside.one',
  'welcome.templatesInside.other',
  'welcome.checkpointsInside',
  'welcome.projectInside',
  'welcome.galleryInside',
  'welcome.offlineInside',
  'welcome.bilingualInside',
  'welcome.priceHeading',
  'welcome.price',
  'welcome.buys',
  'welcome.notBuysHeading',
  'welcome.notBuys',
  'welcome.withdrawalHeading',
  'welcome.withdrawal',
  'welcome.oneSessionHeading',
  'welcome.oneSession',
  'welcome.sharingLimit',
  'welcome.addressHeading',
  'welcome.addressHolds',
  'welcome.removal',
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
 *
 * ──────────────────────────────────────────────────────────────────────────────────────────────
 * DERIVED FROM THE KEYS, BY SPEC 017, WHERE IT USED TO BE A HAND-WRITTEN UNION OF FIVE.
 *
 * It was a SECOND LIST OF THE SAME FACTS, and two copies agree until somebody changes one. Two
 * mistakes were representable: a base whose two forms sit in both catalogues but whose name
 * nobody added here, which is a compile error at the call site for a message that exists; and a
 * member here with no forms anywhere, which resolves to nothing at runtime.
 *
 * Deriving it from `MESSAGE_KEYS` removes BOTH, and the second one was a surprise: no test was
 * needed. `resolve.ts` falls back to `` `${base}.other` `` and annotates it `MessageKey`, so a
 * base with a `.one` and no `.other` makes that assignment fail to compile. Confirmed by deleting
 * `resume.minutesLeft.other` and watching `resolve.ts:52` name it. A test asserting the pairing
 * would be a test that cannot fail, which this project does not write.
 *
 * `MESSAGE_KEYS` is the authority both catalogues answer to, which spec 003 settled; this makes
 * it the authority the plural bases answer to as well.
 * ──────────────────────────────────────────────────────────────────────────────────────────────
 */
export type PluralBase = MessageKey extends infer Key
  ? Key extends `${infer Base}.one`
    ? Base
    : never
  : never;
