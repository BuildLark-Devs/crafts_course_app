import { describe, expect, it } from 'vitest';
import { DECORATIONS } from '../../src/content/catalogue/decorations';
import { course } from '../../src/content/course';
import { MATERIALS } from '../../src/content/catalogue/items';

/**
 * Edibility belongs to a material and is never inferred along a recipe.
 *
 * Until this spec every material in shipped content was edible, so the inedible path had only ever
 * run in fixtures. These assertions exist because the mistake they guard against is the one
 * constitution principle VI names: a learner taking an inedible figure for food.
 */

const byId = new Map(MATERIALS.map((material) => [material.id as string, material]));

describe('the shipped catalogue', () => {
  it('declares at least one inedible material, which it did not before spec 006', () => {
    expect(MATERIALS.some((material) => !material.edible)).toBe(true);
  });

  it.each(['cold-porcelain-paste', 'white-glue', 'mineral-oil'])(
    'marks %s inedible',
    (id) => {
      expect(byId.get(id)?.edible).toBe(false);
    },
  );

  it.each(['fondant-paste', 'cornstarch', 'lemon-juice'])('marks %s edible', (id) => {
    expect(byId.get(id)?.edible).toBe(true);
  });
});

describe('a recipe does not carry edibility either way', () => {
  it('has edible ingredients inside an inedible paste', () => {
    // Cornstarch and lemon juice are food; the paste made from them, with PVA glue, is not. A model
    // that derived the whole from its parts would call this paste edible, which is the single
    // mistake this unit exists to prevent.
    expect(byId.get('cornstarch')?.edible).toBe(true);
    expect(byId.get('lemon-juice')?.edible).toBe(true);
    expect(byId.get('cold-porcelain-paste')?.edible).toBe(false);
  });
});

describe('every decoration', () => {
  it('takes its edibility from its MATERIALS and never from its craft', () => {
    /*
     * **This read `decoration.craft === 'cold-porcelain' ? false : true` until spec 013, and that
     * is the exact inference constitution principle VI forbids.** Edibility belongs to a material
     * and is restated by the decoration; it is never derived, in either direction. The old line was
     * true of every decoration in the catalogue — while every fondant piece was made only of food —
     * so it passed for four specifications while asserting the wrong thing.
     *
     * Spec 013 produced the counterexample: THREE FONDANT DECORATIONS THAT ARE NOT EDIBLE, each
     * because it carries `floral-wire`. The paste is edible and the wire inside it is not, and a
     * learner must not be told otherwise because of what the paste is called.
     */
    const fondantInedible = DECORATIONS.filter(
      (decoration) => decoration.craft === 'fondant' && !decoration.edible,
    );
    // Without one of these the assertion proves nothing, which is the state it was in before.
    expect(
      fondantInedible.length,
      'no inedible fondant piece exists, so craft and edibility still happen to agree',
    ).toBeGreaterThan(0);
    for (const decoration of fondantInedible) {
      const inedible = decoration.materials.filter(
        (material) => byId.get(material)?.edible === false,
      );
      expect(
        inedible,
        `${decoration.id} is inedible but every material it names is food`,
      ).not.toEqual([]);
    }

    // And the direction that does hold: an inedible material forces an inedible decoration. The
    // reverse is always allowed — an author may be more cautious than the materials require.
    for (const decoration of DECORATIONS) {
      const carriesInedible = decoration.materials.some(
        (material) => byId.get(material)?.edible === false,
      );
      if (carriesInedible) {
        expect(decoration.edible, `${decoration.id} names an inedible material`).toBe(
          false,
        );
      }
    }
  });

  it('is made only from materials that permit its edibility', () => {
    // The build rejects an edible decoration built from an inedible material. Asserting it here as
    // well means the rule is visible to a reader of the content, not only to the validator.
    for (const decoration of DECORATIONS) {
      if (!decoration.edible) continue;
      for (const material of decoration.materials) {
        expect(byId.get(material)?.edible, `${decoration.id} uses ${material}`).toBe(
          true,
        );
      }
    }
  });

  it('pairs the one object two lessons really make, and claims no more than that', () => {
    // Research D8 wanted four more pairs, one per craft for lessons 3 to 6. **The content model
    // cannot express them.** A lesson declares exactly one craft, and offering cold porcelain as a
    // substitute for an edible material is refused by R-SUBSTITUTE-EDIBILITY — rightly, since that
    // rule is what stops a learner being told an inedible paste will do. So the unit was reduced
    // rather than the model bent, and this asserts what survives: the disc pair, which lessons 1
    // and 2 really do make one per craft, with opposite edibility.
    const fondant = DECORATIONS.find((d) => d.id === 'fondant-disc');
    const porcelain = DECORATIONS.find((d) => d.id === 'porcelain-disc');
    expect(fondant?.edible).toBe(true);
    expect(porcelain?.edible).toBe(false);

    // And no decoration is declared that no lesson produces, because that is drift. This was
    // `toHaveLength(6)`, which stood in for that sentence while the catalogue was small. Spec 013
    // took it to forty-five in five commits, so it now says what it meant and FAILS WITH THE
    // DECORATION'S NAME rather than with a number nobody can act on.
    const produced = new Set(
      course.units.flatMap((unit) => unit.lessons).flatMap((lesson) => lesson.produces),
    );
    expect(DECORATIONS.length).toBeGreaterThanOrEqual(6);
    expect(
      DECORATIONS.filter((each) => !produced.has(each.id)).map((each) => each.id),
    ).toEqual([]);
  });
});

describe('a substitution that would change edibility', () => {
  it('is rejected by the validator against the real catalogue, not merely against a fixture', async () => {
    // **A correction to task T010.** The task asked for a type-level assertion that an inedible
    // substitute for an edible material does not compile. The type cannot see that: the authoring
    // types narrow `material` and `substitutes` to declared identifiers, and edibility lives on the
    // material object, not in its id. Expressing it in the type would mean splitting the identifier
    // union by edibility and narrowing `substitutes` by the material's own — a change to spec 002's
    // design, for a rule the validator already carries.
    //
    // What is new, and is what this asserts, is that the rule can now fire against *shipped*
    // content. Until this spec every material here was edible, so R-SUBSTITUTE-EDIBILITY had no
    // inedible material to be offered and could only ever be exercised on the fixture.
    const { validateContent } = await import('../../src/core/index');
    const { ASSETS } = await import('../../src/content/assets');
    const { catalogue, course } = await import('../../src/content/index');

    const offending = structuredClone({
      course,
      catalogue,
      assets: ASSETS,
    }) as unknown as Parameters<typeof validateContent>[0];
    const lesson = offending.course.units[0]?.lessons[0];
    if (lesson === undefined) throw new Error('the shipped course has no first lesson');
    // The clone is mutable in fact and readonly in type, so one `unknown` hop is needed to write to
    // it. Casting straight from LessonMaterial is what TS2352 refuses, and rightly: the two shapes do
    // not overlap enough for the compiler to take it on trust.
    const required = lesson.materials[0] as unknown as {
      material: string;
      substitutes: string[];
    };
    if (required === undefined) throw new Error('its first lesson requires no material');
    required.material = 'fondant-paste';
    required.substitutes = ['cold-porcelain-paste'];

    const found = validateContent(offending).filter(
      (diagnostic) => diagnostic.rule === 'R-SUBSTITUTE-EDIBILITY',
    );
    expect(found).toHaveLength(1);
    expect(found[0]?.message).toContain('cold-porcelain-paste');
    expect(found[0]?.severity).toBe('error');
  });
});
