import { describe, expect, it } from 'vitest';
import type { Catalogue, ContentBundle, Course, Diagnostic } from '../../src/core/index';
import { renderReport, validateContent } from '../../src/core/index';
import { catalogue, course } from '../fixtures/sample-course';

/**
 * One case per rule in specs/002-content-model/contracts/validation-rules.md.
 *
 * Each takes the valid fixture, applies exactly one defect, and asserts both the rule that fires
 * and the items the contract requires the message to name. SC-001 is measured against that
 * contract, not against whatever the validator happens to do.
 */

/**
 * A deeply mutable view of the content.
 *
 * The vocabulary is readonly by design, which is right for content and inconvenient for a test
 * whose whole job is to corrupt a copy. Unwrapping it once here beats scattering casts through
 * every case, where they would also hide a genuine type error.
 */
type Mutable<T> = T extends readonly (infer U)[]
  ? Mutable<U>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

interface Draft {
  course: Mutable<Course>;
  catalogue: Mutable<Catalogue>;
}

/** Deep clone, so a defect in one case cannot leak into another. */
function mutate(change: (draft: Draft) => void): ContentBundle {
  const draft = structuredClone({ course, catalogue }) as unknown as Draft;
  change(draft);
  return draft as unknown as ContentBundle;
}

function firstUnit(draft: Draft): Mutable<Course>['units'][number] {
  const unit = draft.course.units[0];
  if (!unit) throw new Error('the fixture must have a unit');
  return unit;
}

function lessonAt(
  draft: Draft,
  index: number,
): Mutable<Course>['units'][number]['lessons'][number] {
  const lesson = firstUnit(draft).lessons[index];
  if (!lesson) throw new Error(`the fixture must have a lesson at index ${index}`);
  return lesson;
}

/**
 * The item at an index, or a clear failure.
 *
 * Every index below points at something the fixture is required to have, so a missing one means
 * the fixture changed and the case no longer tests what it claims. Saying that is more useful
 * than a non-null assertion, which would report it as "cannot read property of undefined".
 */
function at<T>(items: readonly T[], index: number, what: string): T {
  const item = items[index];
  if (item === undefined)
    throw new Error(`the fixture must have ${what} at index ${index}`);
  return item;
}

function decorationAt(
  draft: Draft,
  index: number,
): Mutable<Catalogue>['decorations'][number] {
  const decoration = draft.catalogue.decorations[index];
  if (!decoration)
    throw new Error(`the fixture must have a decoration at index ${index}`);
  return decoration;
}

/** Asserts the rule fires exactly once and that its rendered message names everything required. */
function expectRule(
  bundle: ContentBundle,
  rule: string,
  mustName: readonly string[],
): Diagnostic {
  const found = validateContent(bundle).filter((diagnostic) => diagnostic.rule === rule);
  expect(found, `expected ${rule} to fire`).toHaveLength(1);
  const diagnostic = found[0] as Diagnostic;
  const rendered = renderReport([diagnostic]);
  for (const name of mustName) {
    expect(rendered, `${rule} must name ${name}`).toContain(name);
  }
  return diagnostic;
}

describe('the valid fixture', () => {
  it('produces no diagnostics at all, not even a warning', () => {
    expect(validateContent({ course, catalogue })).toEqual([]);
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
      at(lessonAt(draft, 0).steps, 0, 'a first step').instruction = '   ';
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
      draft.catalogue.tools.push({ id: 'unused-cutter', name: 'Unused cutter' });
    });
    const diagnostic = expectRule(bundle, 'W-UNUSED-DEFINITION', ['unused-cutter']);
    expect(diagnostic.severity).toBe('warning');
    expect(validateContent(bundle).filter((d) => d.severity === 'error')).toEqual([]);
  });
});
