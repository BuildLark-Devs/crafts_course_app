import { describe, expect, it } from 'vitest';
import { validateContent } from '../../src/core/index';
import { assets, catalogue, course } from '../fixtures/sample-course';
import {
  at,
  decorationAt,
  expectNoErrors,
  expectRule,
  firstUnit,
  lessonAt,
  mutate,
} from '../helpers/content-draft';

/**
 * One case per rule in specs/002-content-model/contracts/validation-rules.md.
 *
 * Each takes the valid fixture, applies exactly one defect, and asserts both the rule that fires
 * and the items the contract requires the message to name. SC-001 is measured against that
 * contract, not against whatever the validator happens to do.
 */

describe('the valid fixture', () => {
  it('produces no diagnostics at all, not even a warning', () => {
    expect(validateContent({ course, catalogue, assets })).toEqual([]);
  });
});

describe('structural rules', () => {
  it('R-DUP-ID names the identifier and the kind', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 1).id = 'fondant-rose-lesson';
    });
    const diagnostic = expectRule(bundle, 'R-DUP-ID', ['fondant-rose-lesson', 'lesson']);
    expect(diagnostic.severity).toBe('error');
  });

  it('R-DANGLING-REF names the lesson, the kind and the missing identifier', () => {
    const bundle = mutate((draft) => {
      at(lessonAt(draft, 0).materials, 0, 'a material').material = 'gum-tragacanth';
    });
    expectRule(bundle, 'R-DANGLING-REF', [
      'fondant-rose-lesson',
      'material',
      'gum-tragacanth',
    ]);
  });

  it('R-EMPTY-COURSE names the course', () => {
    const bundle = mutate((draft) => {
      draft.course.units = [];
    });
    expectRule(bundle, 'R-EMPTY-COURSE', ['crafts-course']);
  });

  it('R-EMPTY-UNIT names the unit', () => {
    const bundle = mutate((draft) => {
      firstUnit(draft).lessons = [];
    });
    expectRule(bundle, 'R-EMPTY-UNIT', ['first-shapes']);
  });

  it('R-EMPTY-LESSON names the lesson', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).steps = [];
    });
    expectRule(bundle, 'R-EMPTY-LESSON', ['fondant-rose-lesson']);
  });

  it('R-STEP-ORDER names the lesson and the missing position', () => {
    const bundle = mutate((draft) => {
      at(lessonAt(draft, 0).steps, 2, 'a third step').position = 4;
    });
    expectRule(bundle, 'R-STEP-ORDER', ['fondant-rose-lesson', '3']);
  });

  it('R-EMPTY-TEXT names the lesson and the step position', () => {
    const bundle = mutate((draft) => {
      // Blank in one language only. That is both a tighter assertion than blanking both and a
      // proof that the rule looks at each language rather than at "the text".
      at(lessonAt(draft, 0).steps, 0, 'a first step').instruction = {
        en: 'Knead the paste until it stops cracking at the edges.',
        es: '   ',
      };
    });
    expectRule(bundle, 'R-EMPTY-TEXT', ['fondant-rose-lesson', 'step 1']);
  });

  it('R-NO-MATERIAL names the decoration', () => {
    const bundle = mutate((draft) => {
      decorationAt(draft, 0).materials = [];
    });
    expectRule(bundle, 'R-NO-MATERIAL', ['fondant-rose']);
  });

  it('R-NO-OCCASION names the decoration', () => {
    const bundle = mutate((draft) => {
      decorationAt(draft, 0).occasions = [];
    });
    expectRule(bundle, 'R-NO-OCCASION', ['fondant-rose']);
  });

  it('R-NONPOSITIVE-QUANTITY names the lesson and the material', () => {
    const bundle = mutate((draft) => {
      at(lessonAt(draft, 0).materials, 0, 'a material').quantity = {
        amount: 0,
        unit: 'g',
      };
    });
    expectRule(bundle, 'R-NONPOSITIVE-QUANTITY', [
      'fondant-rose-lesson',
      'fondant-paste',
    ]);
  });

  it('R-NONPOSITIVE-TIME names the lesson', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).estimatedMinutes = 0;
    });
    expectRule(bundle, 'R-NONPOSITIVE-TIME', ['fondant-rose-lesson']);
  });

  it('R-EMPTY-ASSET names the template', () => {
    const bundle = mutate((draft) => {
      at(draft.catalogue.templates, 0, 'a template').asset = '';
    });
    expectRule(bundle, 'R-EMPTY-ASSET', ['petal-template']);
  });
});

describe('a warning does not stop a build', () => {
  it('W-UNUSED-DEFINITION reports a tool no lesson requires, and nothing fails', () => {
    const bundle = mutate((draft) => {
      draft.catalogue.tools.push({
        id: 'unused-cutter',
        name: { en: 'Unused cutter', es: 'Cortador sin usar' },
      });
    });
    const diagnostic = expectRule(bundle, 'W-UNUSED-DEFINITION', ['unused-cutter']);
    expect(diagnostic.severity).toBe('warning');
    expect(validateContent(bundle).filter((d) => d.severity === 'error')).toEqual([]);
  });
});

describe('every text a learner reads must say something', () => {
  it('R-EMPTY-TEXT names a unit with a blank title', () => {
    const bundle = mutate((draft) => {
      firstUnit(draft).title = { en: 'First shapes', es: '  ' };
    });
    expectRule(bundle, 'R-EMPTY-TEXT', ['first-shapes']);
  });

  it('R-EMPTY-TEXT names a unit with a blank summary', () => {
    const bundle = mutate((draft) => {
      firstUnit(draft).summary = {
        en: 'Placeholder summary for the fixture unit.',
        es: '',
      };
    });
    expectRule(bundle, 'R-EMPTY-TEXT', ['first-shapes']);
  });

  it.each([
    ['craft', 'crafts'],
    ['occasion', 'occasions'],
    ['material', 'materials'],
    ['tool', 'tools'],
    ['template', 'templates'],
    ['decoration', 'decorations'],
  ] as const)('R-EMPTY-TEXT names a %s with a blank name', (kind, collection) => {
    const bundle = mutate((draft) => {
      at(draft.catalogue[collection], 0, `a ${kind}`).name = { en: 'A name', es: '   ' };
    });
    const diagnostic = expectRule(bundle, 'R-EMPTY-TEXT', [kind]);
    expect(diagnostic.severity).toBe('error');
  });
});

describe('a dangling reference is caught whatever it points at', () => {
  it('R-DANGLING-REF names a tool no tool defines', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).tools[0] = 'sugar-torch';
    });
    expectRule(bundle, 'R-DANGLING-REF', ['fondant-rose-lesson', 'tool', 'sugar-torch']);
  });

  it('R-DANGLING-REF names a template no template defines', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).templates[0] = 'leaf-template';
    });
    expectRule(bundle, 'R-DANGLING-REF', [
      'fondant-rose-lesson',
      'template',
      'leaf-template',
    ]);
  });

  it('R-DANGLING-REF names a decoration no decoration defines', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).produces[0] = 'sugar-lily';
    });
    expectRule(bundle, 'R-DANGLING-REF', [
      'fondant-rose-lesson',
      'decoration',
      'sugar-lily',
    ]);
  });
});

/**
 * Spec 008's four rules.
 *
 * Each breaks the fixture's one template, or the step that offers it, in exactly one way. The
 * numbers quoted are data-model.md's constraint table: `widthMm` and `heightMm` are integers greater
 * than zero, `widthMm` at most 184, `heightMm` at most 254, and the asset's origin is `drawn`.
 */
describe('template rules', () => {
  it('R-NONPOSITIVE-SIZE names the template and the field', () => {
    const bundle = mutate((draft) => {
      at(draft.catalogue.templates, 0, 'a template').widthMm = 0;
    });
    expectRule(bundle, 'R-NONPOSITIVE-SIZE', ['petal-template', 'widthMm', '0']);
  });

  it('R-NONPOSITIVE-SIZE refuses a fraction of a millimetre as well as a zero', () => {
    // A whole number, because a template declares how much paper the drawing occupies and 90.5 mm
    // is far more likely to be an arithmetic slip than an intention.
    const bundle = mutate((draft) => {
      at(draft.catalogue.templates, 0, 'a template').heightMm = 90.5;
    });
    expectRule(bundle, 'R-NONPOSITIVE-SIZE', ['petal-template', 'heightMm', '90.5']);
  });

  it('R-TEMPLATE-TOO-LARGE names the value, the limit and why it is the limit', () => {
    const bundle = mutate((draft) => {
      at(draft.catalogue.templates, 0, 'a template').widthMm = 200;
    });
    expectRule(bundle, 'R-TEMPLATE-TOO-LARGE', [
      'petal-template',
      '200',
      '184',
      'A4',
      'US Letter',
      'never scaled to fit',
    ]);
  });

  it('R-TEMPLATE-TOO-LARGE checks the height against 254 as well', () => {
    const bundle = mutate((draft) => {
      at(draft.catalogue.templates, 0, 'a template').heightMm = 300;
    });
    expectRule(bundle, 'R-TEMPLATE-TOO-LARGE', ['petal-template', '300', '254']);
  });

  it('R-TEMPLATE-NOT-DRAWN names the template, the asset and the origin found', () => {
    const bundle = mutate((draft) => {
      at(draft.assets, 1, 'the template asset').origin = 'generated';
    });
    expectRule(bundle, 'R-TEMPLATE-NOT-DRAWN', [
      'petal-template',
      'petal-outlines-a4',
      'generated',
      'drawn',
    ]);
  });

  it('R-TEMPLATE-NOT-FOR-LESSON names the template, its decoration and what the lesson makes', () => {
    const bundle = mutate((draft) => {
      // The template is for fondant-rose; this lesson produces something else.
      at(lessonAt(draft, 1).steps, 0, 'a step').template = 'petal-template';
    });
    expectRule(bundle, 'R-TEMPLATE-NOT-FOR-LESSON', ['petal-template', 'fondant-rose']);
  });

  it('accepts a step offering a template for what its own lesson produces', () => {
    const bundle = mutate((draft) => {
      at(lessonAt(draft, 0).steps, 0, 'a step').template = 'petal-template';
    });
    // The positive half. Without it the rule could refuse every step that names a template and this
    // suite would still be green.
    expectNoErrors(bundle);
  });

  /*
   * R-DECORATION-NOT-PRODUCED, spec 009's FR-006.
   *
   * The library promises a learner can make what it shows, and this rule is what makes that promise
   * enforced rather than trusted. Before it, a decoration nothing produces was invisible to every
   * rule here: `W-UNUSED-DEFINITION` reports unused materials, tools and templates, and decorations
   * appear in none of its three reporting loops.
   */
  it('R-DECORATION-NOT-PRODUCED names a decoration no lesson produces', () => {
    const bundle = mutate((draft) => {
      // Stop the only lesson that makes it from making it.
      lessonAt(draft, 0).produces = [];
    });
    expectRule(bundle, 'R-DECORATION-NOT-PRODUCED', ['fondant-rose']);
  });

  it('accepts a decoration some lesson produces', () => {
    // The positive half. Without it the rule could report every decoration in the catalogue and this
    // suite would still be green, which is the shape of a rule that looks like it works.
    expectNoErrors(mutate(() => {}));
  });
  it('R-DANGLING-REF fires for a step naming a template nothing declares', () => {
    const bundle = mutate((draft) => {
      at(lessonAt(draft, 0).steps, 0, 'a step').template = 'no-such-sheet';
    });
    expectRule(bundle, 'R-DANGLING-REF', ['no-such-sheet', 'template']);
  });
});
