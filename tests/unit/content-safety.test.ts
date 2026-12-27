import { describe, expect, it } from 'vitest';
import type { Step } from '../../src/core/index';
import { validateContent } from '../../src/core/index';
import {
  decorationAt,
  expectNoErrors,
  expectRule,
  lessonAt,
  mutate,
} from '../helpers/content-draft';

/**
 * Constitution principle VI, checked.
 *
 * These four rules are the reason this specification treats edibility as a content-model concern
 * rather than a presentation one. A learner who mistakes a cold porcelain figure for a fondant one
 * is the failure the whole model is shaped around.
 */

describe('a decoration may not claim to be edible when it is not', () => {
  it('R-EDIBLE-FROM-INEDIBLE names the decoration and the inedible material', () => {
    const bundle = mutate((draft) => {
      // The fondant rose is edible. Craft glue is not.
      decorationAt(draft, 0).materials.push('craft-glue');
    });
    expectRule(bundle, 'R-EDIBLE-FROM-INEDIBLE', ['fondant-rose', 'craft-glue']);
  });

  it('accepts a decoration marked inedible however it is made', () => {
    const bundle = mutate((draft) => {
      // An author may always be more cautious than the materials require.
      decorationAt(draft, 0).edible = false;
    });
    expectNoErrors(bundle);
    expect(
      validateContent(bundle).filter((d) => d.rule === 'R-EDIBLE-FROM-INEDIBLE'),
    ).toEqual([]);
  });
});

describe('a substitution may not change what the result is', () => {
  it('R-SUBSTITUTE-EDIBILITY names the lesson, both materials and the inedible one', () => {
    const bundle = mutate((draft) => {
      // Cold porcelain in place of fondant: the swap principle VI exists to prevent.
      lessonAt(draft, 0).materials[0] = {
        material: 'fondant-paste',
        quantity: { amount: 200, unit: 'g' },
        substitutes: ['cold-porcelain-paste'],
      };
    });
    expectRule(bundle, 'R-SUBSTITUTE-EDIBILITY', [
      'fondant-rose-lesson',
      'fondant-paste',
      'cold-porcelain-paste',
    ]);
  });

  it('R-SUBSTITUTE-SELF names the lesson and the material', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).materials[0] = {
        material: 'fondant-paste',
        quantity: { amount: 200, unit: 'g' },
        substitutes: ['fondant-paste'],
      };
    });
    expectRule(bundle, 'R-SUBSTITUTE-SELF', ['fondant-rose-lesson', 'fondant-paste']);
  });

  it('accepts a substitution between two edible materials', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).materials[0] = {
        material: 'fondant-paste',
        quantity: { amount: 200, unit: 'g' },
        substitutes: ['gum-paste'],
      };
    });
    expectNoErrors(bundle);
  });
});

describe('a hazard is never left unwarned', () => {
  it('R-HAZARD-NO-PRECAUTION fires for content assembled past the typed path', () => {
    const bundle = mutate((draft) => {
      const steps = lessonAt(draft, 0).steps;
      // The cast is the point of this case. Typed content cannot express a declared hazard with
      // no precaution, so the only way to reach this rule is to go around the type system, which
      // is exactly what the rule exists to catch.
      const third = steps[2] as unknown as {
        hazards: Step['hazards'];
        precaution?: { en: string; es: string };
      };
      // Present in English, blank in Spanish. This is the shape spec 003 had to add: the type
      // system now refuses a missing half, so what still reaches this rule is a half that is
      // present and says nothing.
      third.precaution = {
        en: 'The knife is sharp. Cut away from your fingers and onto the board.',
        es: '   ',
      };
    });
    expectRule(bundle, 'R-HAZARD-NO-PRECAUTION', [
      'fondant-rose-lesson',
      'step 3',
      'blade',
      '"es"',
    ]);
  });

  it('R-HAZARD-NO-PRECAUTION fires once per locale when the precaution is absent entirely', () => {
    const bundle = mutate((draft) => {
      const steps = lessonAt(draft, 0).steps;
      const third = steps[2] as unknown as {
        hazards: Step['hazards'];
        precaution?: { en: string; es: string };
      };
      third.precaution = undefined;
    });

    const found = validateContent(bundle).filter(
      (diagnostic) => diagnostic.rule === 'R-HAZARD-NO-PRECAUTION',
    );
    const messages = found.map((diagnostic) => diagnostic.message).join('\n');

    // Two readers, two warnings missing. Reporting it once would tell the author to fix one
    // language and leave the other exactly as dangerous (FR-008).
    expect(found).toHaveLength(2);
    expect(messages).toContain('"en"');
    expect(messages).toContain('"es"');
  });

  it('accepts a precaution on a step that declares no hazard', () => {
    const bundle = mutate((draft) => {
      lessonAt(draft, 0).steps[0] = {
        position: 1,
        instruction: {
          en: 'Knead the paste until it stops cracking at the edges.',
          es: 'Amasa la pasta hasta que deje de agrietarse en los bordes.',
        },
        hazards: [],
        precaution: {
          en: 'Nothing here can hurt you, but wash your hands first.',
          es: 'Aquí nada puede lastimarte, pero lávate las manos primero.',
        },
        durationMinutes: 5,
      };
    });
    expectNoErrors(bundle);
  });
});
