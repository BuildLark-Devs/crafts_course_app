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
