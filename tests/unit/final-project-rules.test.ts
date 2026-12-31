import { describe, expect, it } from 'vitest';
import { validateContent } from '../../src/core/index';
import { assets, catalogue, course } from '../fixtures/sample-course';
import { at, expectNoErrors, expectRule, mutate } from '../helpers/content-draft';

/**
 * The one rule spec 011 adds, the one it adds without a requirement asking, and the three loops it
 * grows in rules that already existed (contract C5).
 *
 * Each case takes the valid fixture, applies exactly one defect, and asserts the rule that fires and
 * what its message must name. Every case has its mirror in the suite below: the sound fixture
 * produces nothing, without which a rule that reported everything would pass every case here.
 */

describe('the valid fixture', () => {
  it('declares a final project, and no project diagnostic fires anywhere', () => {
    // The count guard first. If the fixture ever stopped declaring a project — which it cannot,
    // since the field is required — every assertion below would examine nothing and still pass.
    const project = course.finalProject;
    expect(project.checklist.length).toBeGreaterThan(0);
    expect(project.produces.length).toBeGreaterThan(0);
    expect(project.examples.length).toBeGreaterThan(0);

    expectNoErrors({ course, catalogue, assets });
  });
});

describe('R-PROJECT-EDIBLE-FROM-INEDIBLE', () => {
  it('refuses a project marked edible that produces an inedible decoration', () => {
    const bundle = mutate((draft) => {
      const inedible = draft.catalogue.decorations.find((d) => !d.edible);
      if (inedible === undefined)
        throw new Error('the fixture must declare an inedible decoration');
      draft.course.finalProject.edible = true;
      draft.course.finalProject.produces = [inedible.id];
    });

    expectRule(bundle, 'R-PROJECT-EDIBLE-FROM-INEDIBLE', [
      'sample-project',
      'porcelain-figure',
      'declared inedible',
    ]);
  });

  it('accepts a project marked inedible whatever it produces', () => {
    // The reverse is always allowed, everywhere in this project: an author may be more cautious
    // than the materials require, never less. Without this case the rule could be inverted and the
    // case above would still pass.
    const bundle = mutate((draft) => {
      const inedible = draft.catalogue.decorations.find((d) => !d.edible);
      if (inedible === undefined)
        throw new Error('the fixture must declare an inedible decoration');
      draft.course.finalProject.edible = false;
      draft.course.finalProject.produces = [inedible.id];
    });

    const fired = validateContent(bundle).filter(
      (d) => d.rule === 'R-PROJECT-EDIBLE-FROM-INEDIBLE',
    );
    expect(fired).toEqual([]);
  });
});

describe('R-DUPLICATE-EXAMPLE', () => {
  it('refuses two worked examples of one project sharing an identifier', () => {
    const bundle = mutate((draft) => {
      const first = at(draft.course.finalProject.examples, 0, 'a worked example');
      draft.course.finalProject.examples = [first, structuredClone(first)];
    });

    expectRule(bundle, 'R-DUPLICATE-EXAMPLE', [
      'sample-project',
      'sample-stage',
      'unique',
    ]);
  });
});

describe('R-UNKNOWN-ASSET, grown to the project — the fourth time this loop was short', () => {
  it('refuses a project picture naming an asset nothing declares', () => {
    const bundle = mutate((draft) => {
      draft.course.finalProject.image.asset = 'no-such-asset';
    });

    expectRule(bundle, 'R-UNKNOWN-ASSET', ['no-such-asset', 'finalProject']);
  });

  it("refuses a worked example's picture naming an asset nothing declares", () => {
    const bundle = mutate((draft) => {
      at(draft.course.finalProject.examples, 0, 'a worked example').image.asset =
        'nor-this-one';
    });

    expectRule(bundle, 'R-UNKNOWN-ASSET', ['nor-this-one', 'sample-stage']);
  });
});

describe('R-EMPTY-TEXT, grown to the project — also the fourth time', () => {
  it('refuses a blank half of the title, naming the field and the language', () => {
    const bundle = mutate((draft) => {
      draft.course.finalProject.title.es = '   ';
    });

    expectRule(bundle, 'R-EMPTY-TEXT', ['title', 'es', 'sample-project']);
  });

  it('refuses a blank half of the brief', () => {
    const bundle = mutate((draft) => {
      draft.course.finalProject.brief.es = '';
    });

    expectRule(bundle, 'R-EMPTY-TEXT', ['brief', 'es']);
  });

  it("refuses a blank half of a checklist item's contribution", () => {
    const bundle = mutate((draft) => {
      at(draft.course.finalProject.checklist, 0, 'a checklist item').contribution.es = '';
    });

    expectRule(bundle, 'R-EMPTY-TEXT', ['contribution', 'es']);
  });

  it("refuses a blank half of a worked example's stage", () => {
    const bundle = mutate((draft) => {
      at(draft.course.finalProject.examples, 0, 'a worked example').stage.es = '';
    });

    expectRule(bundle, 'R-EMPTY-TEXT', ['stage', 'es', 'sample-stage']);
  });

  it("refuses a blank half of the project picture's alternative text", () => {
    const bundle = mutate((draft) => {
      draft.course.finalProject.image.alt.es = '';
    });

    expectRule(bundle, 'R-EMPTY-TEXT', ['picture alternative text', 'es']);
  });
});

describe('R-DANGLING-REF, grown to the project — and no new rule was needed', () => {
  it('refuses a checklist item naming a lesson the course does not have', () => {
    const bundle = mutate((draft) => {
      at(draft.course.finalProject.checklist, 0, 'a checklist item').lesson =
        'no-such-lesson';
    });

    expectRule(bundle, 'R-DANGLING-REF', ['no-such-lesson', 'lesson', 'draws on']);
  });

  it('refuses a produced decoration the catalogue does not declare', () => {
    const bundle = mutate((draft) => {
      draft.course.finalProject.produces = ['no-such-decoration'];
    });

    expectRule(bundle, 'R-DANGLING-REF', [
      'no-such-decoration',
      'decoration',
      'produces',
    ]);
  });
});

describe('R-DECORATION-NOT-PRODUCED still does not know about the project', () => {
  it('fires for a decoration only the final project produces', () => {
    // The rule reads "a learner cannot make what nothing teaches". A final project teaches nothing,
    // so a decoration only it names must still be refused. If this ever stops firing, the loop grew
    // when it must not have, and a decoration no lesson teaches would reach the design library.
    const bundle = mutate((draft) => {
      const taught = at(draft.catalogue.decorations, 0, 'a decoration');
      const orphan = structuredClone(taught);
      orphan.id = 'only-the-project-makes-this';
      draft.catalogue.decorations = [...draft.catalogue.decorations, orphan];
      draft.course.finalProject.produces = [taught.id, orphan.id];
    });

    expectRule(bundle, 'R-DECORATION-NOT-PRODUCED', [
      'only-the-project-makes-this',
      'nothing teaches',
    ]);
  });
});
