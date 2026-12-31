import type { LocaleCode, LocalisedText } from '../../i18n/index';
import { LOCALE_CODES, localise } from '../../i18n/index';
import type { Diagnostic } from '../diagnostic';
import { path, segment } from '../diagnostic';
import type { ContentBundle, Rule } from '../types';
import {
  CATALOGUE_ORDER_BASE,
  cataloguePath,
  coursePath,
  walkLessons,
  walkSteps,
} from '../walk';

/**
 * Structural completeness: containers that teach nothing, and required text that says nothing.
 *
 * An empty container is more likely an authoring accident than an intention, and whitespace is not
 * a title.
 */

function blank(text: string): boolean {
  return text.trim().length === 0;
}

/**
 * Which locales of a localised value say nothing.
 *
 * `LocalisedText` makes a *missing* translation a compile error, so what is left for a validator is
 * the half a type cannot see: a translation that is present and empty. An empty translation is a
 * forgotten one (FR-004), and it is reported per locale so the author is told which language to go
 * and write, rather than that something somewhere is blank.
 */
function blankLocales(text: LocalisedText): readonly LocaleCode[] {
  return LOCALE_CODES.filter((locale) => blank(localise(text, locale)));
}

const emptyContainers: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];

  if (bundle.course.units.length === 0) {
    found.push({
      rule: 'R-EMPTY-COURSE',
      path: coursePath(bundle),
      message: `course "${bundle.course.id}" contains no units, so it teaches nothing.`,
      severity: 'error',
      order: 0,
    });
  }

  let order = 1;
  for (const unit of bundle.course.units) {
    order += 1;
    if (unit.lessons.length === 0) {
      found.push({
        rule: 'R-EMPTY-UNIT',
        path: path(coursePath(bundle), segment('unit', unit.id)),
        message: `unit "${unit.id}" contains no lessons.`,
        severity: 'error',
        order,
      });
    }
  }

  for (const context of walkLessons(bundle)) {
    if (context.lesson.steps.length === 0) {
      found.push({
        rule: 'R-EMPTY-LESSON',
        path: context.path,
        message: `lesson "${context.lesson.id}" has no steps, so it teaches nothing.`,
        severity: 'error',
        order: context.order,
      });
    }
    if (context.lesson.materials.length === 0) {
      found.push({
        rule: 'R-NO-MATERIAL',
        path: context.path,
        message: `lesson "${context.lesson.id}" requires no material.`,
        severity: 'error',
        order: context.order,
      });
    }
  }

  return found;
};

const emptyText: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  const note = (where: string, what: string, order: number): void => {
    found.push({
      rule: 'R-EMPTY-TEXT',
      path: where,
      message: what,
      severity: 'error',
      order,
    });
  };

  /** Report every blank locale of every named field, so one pass names them all. */
  const check = (
    where: string,
    subject: string,
    fields: readonly (readonly [string, LocalisedText])[],
    order: number,
  ): void => {
    for (const [field, text] of fields) {
      for (const locale of blankLocales(text)) {
        note(
          where,
          `${subject} has an empty ${field} in the "${locale}" translation.`,
          order,
        );
      }
    }
  };

  check(
    coursePath(bundle),
    `course "${bundle.course.id}"`,
    [
      ['title', bundle.course.title],
      ['description', bundle.course.description],
    ],
    0,
  );

  let unitOrder = 1;
  for (const unit of bundle.course.units) {
    unitOrder += 1;
    check(
      path(coursePath(bundle), segment('unit', unit.id)),
      `unit "${unit.id}"`,
      [
        ['title', unit.title],
        ['summary', unit.summary],
      ],
      unitOrder,
    );
  }

  for (const context of walkLessons(bundle)) {
    check(
      context.path,
      `lesson "${context.lesson.id}"`,
      [
        ['title', context.lesson.title],
        ['objective', context.lesson.objective],
      ],
      context.order,
    );
  }

  // Every catalogue entry is shown to a learner by name. A blank one is a hole in the interface,
  // and far more likely a forgotten field than an intention.
  let catalogueOrder = CATALOGUE_ORDER_BASE;
  const named: readonly (readonly [
    string,
    readonly { id: string; name: LocalisedText }[],
  ])[] = [
    ['craft', bundle.catalogue.crafts],
    ['occasion', bundle.catalogue.occasions],
    ['material', bundle.catalogue.materials],
    ['tool', bundle.catalogue.tools],
    ['template', bundle.catalogue.templates],
    ['decoration', bundle.catalogue.decorations],
  ];
  for (const [kind, items] of named) {
    for (const item of items) {
      catalogueOrder += 1;
      check(
        cataloguePath(kind, item.id),
        `${kind} "${item.id}"`,
        [['name', item.name]],
        catalogueOrder,
      );
    }
  }

  /*
   * The alternative text of a decoration's picture, added by spec 009.
   *
   * The type system refuses an `alt` that is missing; this is the half a type cannot see, an
   * `alt` that is present and says nothing. The same gap as the asset rule's above, found the
   * same way: by blanking a half and watching the build accept it.
   */
  for (const decoration of bundle.catalogue.decorations) {
    catalogueOrder += 1;
    check(
      `${cataloguePath('decoration', decoration.id)}.image`,
      `decoration "${decoration.id}"`,
      [['picture alternative text', decoration.image.alt]],
      catalogueOrder,
    );
  }

  for (const context of walkSteps(bundle)) {
    const fields: [string, LocalisedText][] = [['instruction', context.step.instruction]];
    // An image's describing text is text a learner depends on, so it is checked like any other.
    // The type system already refuses an image with no `alt` at all (research D3); what is left
    // here is the half a type cannot see, an `alt` that is present and says nothing.
    if (context.step.image !== undefined) {
      fields.push(['image alternative text', context.step.image.alt]);
    }

    check(
      context.stepPath,
      `step ${context.step.position} of lesson "${context.lesson.id}"`,
      fields,
      context.order,
    );
  }

  /*
   * A checkpoint's four new text sites, added by spec 010: a question's prompt, an option's label,
   * an option's reason, and a comparison picture's alternative text.
   *
   * **This is the third time this rule has been found short, and for the same reason every time.**
   * Spec 006 added lesson covers, spec 009 added a decoration's alternative text — and the build
   * accepted a blank Spanish half until it did. The pattern is the one the asset rule records: this
   * rule enumerates text sites, so every new `LocalisedText` in the model is a new entry here, and
   * the type system refuses only the missing half, never the blank one. Four at once this time,
   * because an option carries two.
   *
   * Three of the four are exercised the moment this is written, because prompts, labels and reasons
   * exist. **The fourth, a comparison picture's alternative text, examines nothing until the
   * pictures arrive**, and is proven in the phase that adds them, not here.
   */
  for (const context of walkLessons(bundle)) {
    for (const question of context.lesson.checkpoint.questions) {
      const where = path(`${context.path}.checkpoint`, segment('question', question.id));
      check(
        where,
        `question "${question.id}" of lesson "${context.lesson.id}"`,
        [['prompt', question.prompt]],
        context.order,
      );
      // Written as two loops rather than one with a conditional, so that `option` is narrowed to
      // `ComparisonOption` where the picture is read and nothing has to be looked up by identifier.
      if (question.kind === 'comparison') {
        for (const option of question.options) {
          check(
            path(where, segment('option', option.id)),
            `option "${option.id}" of question "${question.id}"`,
            [
              ['label', option.label],
              ['reason', option.reason],
              ['picture alternative text', option.image.alt],
            ],
            context.order,
          );
        }
      } else {
        for (const option of question.options) {
          check(
            path(where, segment('option', option.id)),
            `option "${option.id}" of question "${question.id}"`,
            [
              ['label', option.label],
              ['reason', option.reason],
            ],
            context.order,
          );
        }
      }
    }
  }

  /*
   * Spec 011: the final project's own words.
   *
   * **The FOURTH time this loop has been found short**, exactly as the asset loop has — lesson
   * covers in spec 006, decoration names in 009, checkpoint prompts and labels in 010, and these
   * now. In spec 009 the build accepted a decoration with a blank Spanish alternative text until
   * the loop was grown. The count lives here because this is where somebody adding a
   * `LocalisedText` will read it.
   *
   * Five sites: the project's title, its brief, its picture's alternative text, each checklist
   * item's contribution, and each worked example's stage and alternative text.
   */
  const project = bundle.course.finalProject;
  const projectPath = path(coursePath(bundle), segment('finalProject', project.id));
  check(
    projectPath,
    `final project "${project.id}"`,
    [
      ['title', project.title],
      ['brief', project.brief],
      ['picture alternative text', project.image.alt],
    ],
    CATALOGUE_ORDER_BASE,
  );
  for (const item of project.checklist) {
    check(
      path(projectPath, segment('checklist', item.lesson)),
      `checklist item for lesson "${item.lesson}" of final project "${project.id}"`,
      [['contribution', item.contribution]],
      CATALOGUE_ORDER_BASE,
    );
  }
  for (const example of project.examples) {
    check(
      path(projectPath, segment('example', example.id)),
      `worked example "${example.id}" of final project "${project.id}"`,
      [
        ['stage', example.stage],
        ['picture alternative text', example.image.alt],
      ],
      CATALOGUE_ORDER_BASE,
    );
  }

  return found;
};

const catalogueCompleteness: Rule = (bundle: ContentBundle): readonly Diagnostic[] => {
  const found: Diagnostic[] = [];
  let order = CATALOGUE_ORDER_BASE;

  for (const decoration of bundle.catalogue.decorations) {
    order += 1;
    if (decoration.materials.length === 0) {
      found.push({
        rule: 'R-NO-MATERIAL',
        path: cataloguePath('decoration', decoration.id),
        message: `decoration "${decoration.id}" is made from no material, so it has no edibility to inherit.`,
        severity: 'error',
        order,
      });
    }
    if (decoration.occasions.length === 0) {
      found.push({
        rule: 'R-NO-OCCASION',
        path: cataloguePath('decoration', decoration.id),
        message: `decoration "${decoration.id}" suits no occasion, so nothing could ever show it.`,
        severity: 'error',
        order,
      });
    }
  }

  for (const template of bundle.catalogue.templates) {
    order += 1;
    if (blank(template.asset)) {
      found.push({
        rule: 'R-EMPTY-ASSET',
        path: cataloguePath('template', template.id),
        message: `template "${template.id}" names no asset.`,
        severity: 'error',
        order,
      });
    }
  }

  // A step's image names an asset on the same terms as a template does, so the same rule covers
  // it. It lives here, beside the template's, rather than with the text rules: an asset is a file
  // and not a sentence.
  for (const context of walkSteps(bundle)) {
    const { image } = context.step;
    if (image !== undefined && blank(image.asset)) {
      found.push({
        rule: 'R-EMPTY-ASSET',
        path: context.stepPath,
        message: `step ${context.step.position} of lesson "${context.lesson.id}" has an image that names no asset.`,
        severity: 'error',
        order: context.order,
      });
    }
  }

  return found;
};

export const structureRules: readonly Rule[] = [
  emptyContainers,
  emptyText,
  catalogueCompleteness,
];
