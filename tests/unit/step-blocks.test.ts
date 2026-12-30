import { describe, expect, it } from 'vitest';
import type { Step } from '../../src/core/index';
import { stepBlocks } from '../../src/engine/index';

/**
 * The order a learner reads a step in.
 *
 * This is the test that must be able to fail. The whole of research D2 is that the order lives in
 * one pure function instead of in a component, and a test of that order which cannot fail would
 * leave the guarantee resting on nothing.
 */

const text = (en: string) => ({ en, es: en });

const hazardousStep: Step = {
  position: 3,
  instruction: text('Cut the petals around the template.'),
  hazards: ['blade'],
  precaution: text('The knife is sharp.'),
  tip: text('Turn the board, not the knife.'),
  image: { asset: 'placeholder-step', alt: text('A knife beside a paper template.') },
};

const plainStep: Step = {
  position: 1,
  instruction: text('Knead the paste.'),
  hazards: [],
};

const kinds = (step: Step): readonly string[] =>
  stepBlocks(step).map((block) => block.kind);

describe('a precaution is never behind its instruction', () => {
  it('puts the precaution before the instruction', () => {
    const order = kinds(hazardousStep);
    expect(order.indexOf('precaution')).toBeLessThan(order.indexOf('instruction'));
  });

  it('puts the hazards before the precaution, so what and then what to do', () => {
    const order = kinds(hazardousStep);
    expect(order.indexOf('hazards')).toBeLessThan(order.indexOf('precaution'));
  });

  it('puts every block in the order the data model states', () => {
    expect(kinds(hazardousStep)).toEqual([
      'hazards',
      'precaution',
      'image',
      'instruction',
      'tip',
    ]);
  });
});

describe('a tip cannot occupy a precaution’s place', () => {
  it('comes after the instruction', () => {
    const order = kinds(hazardousStep);
    expect(order.indexOf('tip')).toBeGreaterThan(order.indexOf('instruction'));
  });

  it('is its own kind, so it can never be mistaken for one', () => {
    const tips = stepBlocks(hazardousStep).filter((block) => block.kind === 'tip');
    expect(tips).toHaveLength(1);
  });
});

describe('a step carrying little carries no empty blocks', () => {
  it('yields only an instruction when there is nothing else', () => {
    expect(kinds(plainStep)).toEqual(['instruction']);
  });

  it('includes a precaution on a step that declares no hazard, if the author wrote one', () => {
    // An author may be more cautious than the hazards require; the reverse is what is forbidden.
    const cautious: Step = { ...plainStep, precaution: text('Wash your hands first.') };
    expect(kinds(cautious)).toEqual(['precaution', 'instruction']);
  });

  it('always includes the instruction, which is the one block every step has', () => {
    for (const step of [hazardousStep, plainStep]) {
      expect(kinds(step)).toContain('instruction');
    }
  });
});

/**
 * Spec 008's block, and where it may never go.
 *
 * The template sits after the image and before the instruction, which is to say after the
 * precaution. That is the ordering this course protects, and it is checked here, in the rendered
 * view, in the accessibility tree and at byte offsets in every built page. This is the first of the
 * four.
 */
describe('a printable sheet inside a step', () => {
  const withTemplate: Step = {
    ...hazardousStep,
    template: 'fondant-cut-flower-template',
  };

  it('appears after the image and before the instruction', () => {
    expect(kinds(withTemplate)).toEqual([
      'hazards',
      'precaution',
      'image',
      'template',
      'instruction',
      'tip',
    ]);
  });

  it('still comes after the precaution, which is the ordering that matters', () => {
    const order = kinds(withTemplate);
    expect(order.indexOf('precaution')).toBeLessThan(order.indexOf('template'));
  });

  it('never comes between a learner and a warning about a blade', () => {
    // Stated as its own assertion rather than left implied by the full sequence above: if somebody
    // reorders the array, this is the line that says why they must not.
    const order = kinds(withTemplate);
    expect(order.indexOf('hazards')).toBeLessThan(order.indexOf('template'));
    expect(order.indexOf('precaution')).toBeLessThan(order.indexOf('template'));
  });

  it('is absent from a step that names none', () => {
    expect(kinds(hazardousStep)).not.toContain('template');
    expect(kinds(plainStep)).not.toContain('template');
  });

  it('carries the identifier the step named, and nothing resolved', () => {
    // The engine does not know what a template looks like or where its file is. It passes the name
    // through; src/app resolves it, because only that layer may see the content.
    const blocks = stepBlocks(withTemplate).filter((block) => block.kind === 'template');
    expect(blocks).toEqual([
      { kind: 'template', template: 'fondant-cut-flower-template' },
    ]);
  });
});
