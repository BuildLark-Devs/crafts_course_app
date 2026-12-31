import type { MessageCatalogue } from '../../core/index';

/**
 * The English interface strings.
 *
 * `satisfies Record<MessageKey, string>` catches a key this catalogue is missing, at the type
 * level. A key it has that `MESSAGE_KEYS` does not list is permitted by `satisfies` and caught by
 * the completeness test instead; that split is deliberate (research D3).
 *
 * Each value is a whole sentence. A value is never half of one, and a quantity goes inside the
 * sentence rather than being joined to it, because word order differs between the two languages
 * (FR-009, FR-010).
 */
export const EN_MESSAGES = {
  'step.position': 'Step {position} of {total}',
  'step.next': 'Next step',
  // A fact about the browser, not an error the learner caused. One whole sentence (FR-017).
  'storage.cannotSave':
    'This browser cannot save your place, so you will start each lesson from the beginning.',
  'progress.notStarted': 'Not started',
  'progress.clearLesson': "Clear this lesson's progress",
  'progress.clearAll': 'Clear all progress',
  // A fact about the action. No countdown, no deadline, and nothing suggesting that waiting costs
  // the learner anything (FR-021, constitution principle VI).
  'progress.cannotBeUndone': 'This cannot be undone.',
  'progress.confirmClear': 'Yes, clear it',
  'progress.keepIt': 'Keep it',
  // One sentence with parameters, never three pieces joined. "3", "of" and "8 steps" do not divide
  // the same way in Spanish, where the plural agreement reaches the noun (research D9).
  'progress.stepsDone.one': '{done} of {total} step done',
  'progress.stepsDone.other': '{done} of {total} steps done',
  'progress.lessonsDone.one': '{done} of {total} lesson finished',
  'progress.lessonsDone.other': '{done} of {total} lessons finished',
  'progress.finishLesson': 'I have finished this lesson',
  'progress.lessonFinished': 'Finished',
  // The design library, spec 009. 'safety.chokingHazard' is reused, never re-worded.
  'designs.title': 'Designs you could make',
  'designs.intro': 'Every design this course teaches, with the lesson that teaches it.',
  'designs.filterCraft': 'Craft',
  'designs.filterDifficulty': 'Difficulty',
  'designs.filterAny': 'Any',
  'designs.noMatches':
    'No design matches {craft} and {difficulty}. Clear the filters to see them all.',
  'designs.clearFilters': 'Clear the filters',
  'designs.made': 'You have made this',
  'designs.openLesson': 'Learn to make it',
  'designs.openTemplate': 'Printable sheet',
  'designs.madeOf': 'Made of {materials}',
  'designs.forOccasion': 'Designs for {occasion}',
  'checkpoint.title': 'Check what you understood',
  'checkpoint.intro':
    'A few questions about this lesson, to try before you spend any paste. Nothing here is marked and nothing is timed.',
  'checkpoint.open': 'Check what you understood',
  'checkpoint.backToLesson': 'Back to the lesson',
  'checkpoint.aboutStep': 'About step {position}',
  'checkpoint.showAnswer': 'Show the answer and the reasons',
  'checkpoint.correct': 'That is the one this course would choose.',
  'checkpoint.incorrect': 'This course would choose a different one.',
  'checkpoint.answerIs': 'The one it would choose: {label}',
  'checkpoint.alreadyRight': 'You chose this one before, on this device.',
  'checkpoint.remembered':
    'What you choose correctly is remembered on this device only, and you can clear it from the home page.',
  'step.previous': 'Previous step',
  'step.produces': 'You have made {name}.',
  'step.producesHeading': 'What you have made',
  'lesson.open': 'Open this lesson',
  'course.lessonsHeading': 'Lessons in this course',
  'course.lessonCount.one': '{count} lesson',
  'course.lessonCount.other': '{count} lessons',
  'lesson.materials': 'What you need',
  'lesson.tools': 'Tools',
  'lesson.templates': 'Templates',
  'template.outlineUse': 'Cut along the line.',
  'template.sizeGuideUse': 'Hold each piece against its outline until it matches.',
  'template.print': 'Print this template',
  'template.beforePrinting': 'Printers usually resize what they print.',
  // One sentence with two parameters, never assembled from "100", "mm", "which is", "3.94" and
  // "inches": those five pieces do not divide the same way in Spanish. No pluralisation, because
  // the number is fixed at one hundred.
  'template.checkSquare':
    'Measure the square on the sheet: it should be {millimetres} mm, which is {inches} inches.',
  'template.doNotMeasureOnSheet':
    'Measure against a ruler, never against anything printed on the sheet.',
  'template.ifWrong':
    'If it does not measure right, set your printer to print at actual size and print it again.',
  'template.download': 'Get the file',
  'lesson.substitutes': 'Or instead:',
  'lesson.time': 'About {minutes} minutes',
  'lesson.start': 'Start the first step',
  'lesson.resume': 'Carry on at step {position} of {total}',
  'lesson.objective': 'What you will learn',
  'difficulty.beginner': 'Beginner',
  'difficulty.intermediate': 'Intermediate',
  'difficulty.advanced': 'Advanced',
  'keepAwake.on': 'Keep the screen awake',
  'keepAwake.off': 'Let the screen sleep',
  'keepAwake.unavailable': 'This device will not keep the screen awake.',
  'unit.g': '{amount} g',
  'unit.ml': '{amount} ml',
  'unit.cm': '{amount} cm',
  'unit.unit': '{amount}',
  'switcher.label': 'Language',
  'switcher.changeLanguage': 'Change language',
  'root.chooseLanguage': 'Choose the language you want to read the course in',

  // Safety strings. FR-008 puts these beyond the reach of any substitution: a learner reading one
  // language must never be shown the other language's warning, and a missing half fails the build
  // exactly as a missing precaution does.
  'safety.edible': 'Edible: this decoration is made from food and may be eaten.',
  'safety.notEdible': 'Not edible: this must not be eaten.',
  'safety.chokingHazard': 'Small dried pieces can cause choking.',
  // Two sentences, two keys, two elements. Spec 006 learned for real that warning sentences joined
  // by a literal are refused: a sentence is one translatable unit.
  'safety.inkNotFood': 'Printed ink is not food.',
  'safety.useBarrier':
    'Put baking paper or a plastic sleeve over the sheet before you put paste on it.',
  'safety.keepFromFood':
    'Keep this piece away from food and out of the reach of small children.',
  'safety.precautionHeading': 'Read this before you start the step',
  'hazard.heat': 'This step involves heat.',
  'hazard.blade': 'This step involves a blade.',
  'hazard.wire': 'This step involves wire.',
} as const satisfies MessageCatalogue;
