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
  'course.unitsHeading': 'The units of this course',
  'courseUnit.lessonsHeading': 'Lessons in this unit',
  'courseUnit.backToCourse': 'Back to the course',
  'courseUnit.open': 'Open this unit',
  'courseUnit.notBegunYet': 'Start with the first lesson below.',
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
  // Spec 011. The final project, and the learner's own gallery.
  'project.heading': 'Your final project',
  'project.produces': 'What you will make',
  'project.examples': 'What it looks like along the way',
  'project.checklist': 'What this project draws on',
  // The mark an item carries once its lesson is finished. There is no companion for an unmarked
  // one, deliberately: see the note beside these keys in src/core/i18n/keys.ts.
  'project.checklist.done': 'Done',
  // What the course says when every lesson is finished. It acknowledges and issues NOTHING --
  // no certificate, no badge, no diploma, no downloadable token of any kind (FR-014, SC-013).
  'project.complete':
    'You have been through every lesson this project draws on. What you make next is yours.',
  'project.link': 'The final project',
  'gallery.heading': 'Your photographs',
  // Said to somebody who has added nothing. What the gallery is FOR, never that it is empty, late
  // or waiting -- the same rule the checklist follows with nothing marked (FR-013).
  'gallery.empty':
    'Photographs you add of what you have made will be kept here, on this device.',
  'gallery.add': 'Add a photograph',
  // ONE translatable unit with the figures inside it. "Up to", "8", "photographs" and the size do
  // not divide the same way in Spanish, which is spec 007's finding about "3 of 8 steps done"
  // (FR-036). The figures are the subject of this sentence, which is why it is the one key here
  // that contains a digit.
  'gallery.limits':
    'You can keep up to {count} photographs here, and each one is stored at about {size} kilobytes.',
  'gallery.reduces':
    'Photographs are made smaller before they are kept, so that adding them can never stop this device remembering where you are.',
  'gallery.refused.notAnImage':
    'That file is not a picture this browser can open, so nothing was kept.',
  'gallery.refused.tooLarge':
    'That photograph is too detailed to store at this size, even made smaller, so nothing was kept. A picture with less fine detail in it will fit.',
  'gallery.refused.full':
    'The gallery is full. Remove a photograph you no longer need and try again.',
  'gallery.refused.storage':
    'This device would not keep that photograph, so it was not added. Everything already here is untouched.',
  'gallery.unreadable':
    'Something is stored here that this browser cannot read. It has been left exactly as it is.',
  'gallery.caption.add': 'Say something about this photograph',
  // The description every photograph carries, with or without a caption (FR-034). A caption is
  // shown BESIDE this, never in place of it: a caption reading "finally!" would otherwise be the
  // only thing a learner using a screen reader was given.
  'gallery.description': 'A photograph you added to your gallery.',
  'gallery.needsScripts':
    'Adding photographs needs scripts, which are switched off. Everything else on this page works without them.',
  'gallery.remove': 'Remove this photograph',
  'gallery.remove.confirm':
    'Remove this photograph? A step can be walked again; a photograph cannot be retaken.',
  'progress.cannotBeUndoneWithGallery':
    'This cannot be undone, and it removes the photographs in your gallery as well.',
  'a11y.skipToContent': 'Skip to the lesson',

  'nav.label': 'Course sections',
  'nav.course': 'Course',
  'nav.designs': 'Designs',
  'nav.workshop': 'My workshop',
  'nav.project': 'Project',
  // Read aloud, never seen. The mark a sighted learner reads is drawn, not coloured (FR-023).
  'nav.current': 'Current section',
  'workshop.heading': 'My workshop',
  'workshop.intro': 'Everything you have made so far. Nothing here ever goes down.',
  'momentum.stepsTaken': 'Steps taken',
  'momentum.lessonsFinished': 'Lessons finished',
  'momentum.piecesYouCanMake': 'Pieces you can make',
  'momentum.yourPhotographs': 'Your photographs',
  'momentum.piecesHeading': 'Pieces you can make',
  // A beginning, never a reproach (FR-018). Whether it reads that way is quickstart work.
  'momentum.nothingYet': 'Your first step goes here. Open a lesson and begin.',
  'resume.continueHeading': 'Carry on where you stopped',
  'resume.continueAction': 'Carry on',
  'resume.startHeading': 'Start here',
  'resume.startAction': 'Open this lesson',
  'resume.finishedHeading': 'You have finished every lesson',
  'resume.finishedBody': 'The final project is waiting whenever you want it.',
  'resume.projectAction': 'Open the final project',
  'resume.stepsLeft.one': '{count} step left',
  'resume.stepsLeft.other': '{count} steps left',
  'resume.minutesLeft.one': 'about {count} minute',
  'resume.minutesLeft.other': 'about {count} minutes',
  // A permanent quiet state, never a celebration: nothing here is transient, so there is nothing
  // to remember having shown and no key to clear (FR-021).
  'unit.finished': 'Finished',
  'unit.lessonsHeading': 'Lessons in this unit',
  // Already true of the stored record since spec 010, and never once said to the learner. A
  // PROMISE: no gate can check that the Spanish half means what the English half promises.
  'checkpoint.noGrade': 'No grade. Nobody keeps your mistakes.',
  'offline.storedCopy':
    'You are offline. This is the copy saved on your device when you last opened it.',

  'app.title': 'Fondant and cold porcelain course',
  'app.name': 'Fondant and cold porcelain course',
  // ABOUT TWELVE CHARACTERS before a home screen truncates it. No type can express that and no
  // gate should guess it: the limit differs per device, so a check counting characters would be
  // inventing one. It is checked by a person, on a phone, against what is actually drawn.
  'app.shortName': 'Fondant',
  'app.description':
    'Learn to make decorations by hand in fondant and cold porcelain, step by step.',

  // ── Spec 017: paid access ──
  'gate.displacedHeading': 'Signed in somewhere else',
  'gate.displacedBody':
    'Your course is open on another device, so this one was signed out. Only one device at a time can be signed in.',
  'gate.displacedAction': 'Sign in again on this device',
  'gate.strangerBody':
    'Sign in to open the course. If you have not bought it yet, this page explains what it teaches and what it costs.',
  'gate.unavailableBody':
    'The course cannot be opened right now. This is a fault at our end, not a problem with your purchase, and nothing you have paid for is lost.',
  // Spec 017, FR-049. Said on the landing page after a learner leaves on purpose. It names the
  // offline copy because that is the part they cannot see and would otherwise not know about.
  'gate.signedOutBody':
    'You are signed out on this device, and the lessons stored on it for offline use have been removed. Your progress, your checkpoints and your photographs are untouched.',
  'signOut.action': 'Sign out on this device',
  // ── The welcome email and the buy control. Spec 017, phase 7. ─────────────────────────────────
  'email.welcomeSubject': 'Welcome to the Craft Course — your access is ready',
  'email.welcomeGreeting': 'Thank you for buying the Craft Course.',
  'email.welcomeBody':
    'Your payment went through and your access is ready. The whole course is open to you: every lesson, every design, the printable sheets and the final project, in English and in Spanish.',
  'email.codeIs': 'Your sign-in code is {code}',
  'email.codeLater':
    'Go to the sign-in page and ask for a code. One was requested for this address a moment ago, so if you do not see it, wait a few minutes and ask again.',
  'email.codeLifetime':
    'The code works for fifteen minutes, on any device. You can ask for a new one whenever you need it.',
  'email.oneDevice':
    'Your purchase signs in on one device at a time. Signing in somewhere else signs you out here, and both devices are told.',
  'buy.action': 'Buy access',
  // FR-055: no page may imply a protection or a capability that is not there. A buy control that
  // cannot reach the provider must say so rather than fail when pressed.
  'buy.notAvailable':
    'Buying is not available right now. This is a fault at our end, not a problem with your card. Please try again shortly.',
  'signOut.explains':
    'This removes the lessons stored on this device for offline use. It does not touch your progress or your photographs, and you can sign in again whenever you like.',
  'gate.closedAnother':
    'You were signed out on your other device, because only one device at a time can be signed in.',
  'signIn.heading': 'Sign in',
  'signIn.intro':
    'Enter the address you bought the course with. We will send you a code to type here.',
  'signIn.addressLabel': 'Email address',
  'signIn.sendCode': 'Send me a code',
  'signIn.codeLabel': 'The code from the email',
  'signIn.submitCode': 'Open the course',
  'signIn.sent':
    'If that address bought the course, a code is on its way. It works for fifteen minutes.',
  'signIn.wrongCode': 'That code is not right. Check the email and try again.',
  'signIn.expiredCode': 'That code has run out. Ask for a new one.',
  'signIn.tooManyAttempts':
    'That code has been tried too many times and no longer works. Ask for a new one.',
  'signIn.throttled':
    'Several codes have already been sent to that address. Wait a little, then ask again.',
  'signIn.codeFromAnotherDevice':
    'The code works on any device, not only the one that received the email.',
  'payment.heading': 'Your payment',
  'payment.approved':
    'Your payment went through. Check your email for the code that opens the course.',
  'payment.declined':
    'The payment did not go through, and nothing was charged. You can try again.',
  'payment.notYetKnown':
    'We do not know the result yet. Your bank has not told us either way, and we will email you as soon as it does.',
  'payment.backToWelcome': 'Back to the course page',
  'welcome.heading': 'Fondant and cold porcelain, made by hand',
  'welcome.intro':
    'A course that teaches you to make decorations by hand, one step at a time, with a photograph of every step.',
  // ── The landing page. Spec 017, phase 6. ──────────────────────────────────────────────────────
  //
  // Neither half of this block is a translation of the other: each was written in its own language
  // for a reader of that language, which FR-008 requires and no gate can establish.
  'welcome.teaches':
    'A course in making decorations by hand, in fondant and in cold porcelain. You learn to roll, colour, cut and shape paste into flowers, figures and lettering, and to finish a piece well enough to put it in front of people.',
  'welcome.seeHeading': 'What you will be making',
  'welcome.seeBody':
    'Every picture here is a piece the course teaches, photographed for this course. None of them is stock.',
  'welcome.insideHeading': 'What is inside',
  'welcome.lessonsInside.one': '{count} lesson, each one photographed step by step',
  'welcome.lessonsInside.other': '{count} lessons, each one photographed step by step',
  'welcome.designsInside.one':
    '{count} design to make, with its material and its difficulty',
  'welcome.designsInside.other':
    '{count} designs to make, each with its material and its difficulty',
  'welcome.templatesInside.one':
    '{count} printable sheet, at its real size on A4 or US Letter',
  'welcome.templatesInside.other':
    '{count} printable sheets, at their real size on A4 or US Letter',
  'welcome.checkpointsInside':
    'A practice checkpoint in every lesson, to catch the mistakes before the paste dries',
  'welcome.projectInside':
    'A final project that puts the lessons together into one finished piece',
  'welcome.galleryInside':
    'A place to keep photographs of what you make, stored on your own device',
  'welcome.offlineInside':
    'Every lesson you have opened stays readable with no connection, which matters when your hands are covered in paste',
  'welcome.bilingualInside':
    'The whole course in English and in Spanish, switchable at any time',
  'welcome.priceHeading': 'What it costs',
  // The figure a learner reads. Paired with PRICE_IN_CENTAVOS in src/content/price.ts by
  // tests/unit/price-agreement.test.ts, because a page that says one figure while the form charges
  // another is the defect that pairing exists to make impossible.
  'welcome.price': '$10,000 COP',
  'welcome.buys':
    'One payment for the whole course. There is no subscription, nothing renews, and access does not expire.',
  'welcome.notBuysHeading': 'What it does not include',
  'welcome.notBuys':
    'No materials, tools or ingredients are sent to you — you buy those yourself, and each lesson lists what it needs. There is no tutor to write to, no certificate, no feedback on your work, and no private group. What you are buying is the course as it stands on this page.',
  'welcome.withdrawalHeading': 'Changing your mind',
  // FR-012b. **The maintainer supplied five days on 2027-01-01.** Until then this string
  // carried a marked placeholder and `scripts/check-no-placeholders.mjs` refused the deploy,
  // naming both pages; that check stays, because the next placeholder will not announce itself
  // either. **The marker is deliberately not spelled out in this comment**: ten times in this
  // project a check has been unable to tell prose from code, and a note explaining a placeholder
  // should not read as one.
  //
  // IT IS WRITTEN IN WORDS, NOT DIGITS, AND THAT IS NOT STYLE. `tests/built/landing-page.test.ts`
  // asserts that no `welcome.*` string holds a figure except the price, so that no sentence on
  // this page can go stale when the course grows. A period in words keeps that true with no
  // exemption -- and an exemption is the thing that would later be widened.
  //
  // **Whether five days is lawful in Colombia for a digital sale is still a qualified person's
  // job**, and docs/PENDING-REVIEW.md T123 stays open. The figure is the maintainer's; the law is
  // not something this repository can establish.
  'welcome.withdrawal':
    'You may ask for a full refund within five days of buying, for any reason, by writing to the address on your receipt. We refund the whole amount and ask for no explanation.',
  'welcome.oneSessionHeading': 'One device at a time',
  'welcome.oneSession':
    'Your purchase signs in on one device at a time. Signing in somewhere else signs you out here, and both devices are told. You can move between your phone, your tablet and your computer as often as you like.',
  // FR-055 and FR-077 forbid claiming a protection that does not exist. It does not stop sharing.
  'welcome.sharingLimit':
    'This keeps one purchase from being read by several people at once. It does not make the course impossible to share, and we are not going to pretend otherwise.',
  'welcome.addressHeading': 'What we keep',
  'welcome.addressHolds':
    'Your email address is the only thing holding your access. We send a code to it when you sign in. We do not see your card, which stays with the payment provider.',
  'welcome.removal':
    'You can ask us to remove your address at any time, and we will. Doing so ends your access, because the address is what holds it. We keep a record of the payment itself — the reference, the amount and the date — because that is the receipt, and removing it would leave us unable to answer a question about your own purchase.',
  'welcome.signInLink': 'Already bought it? Sign in',
} as const satisfies MessageCatalogue;
