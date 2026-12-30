import { describe, expect, it } from 'vitest';
import { validateContent } from '../../src/core/index';
import { assets, catalogue, course } from '../fixtures/sample-course';
import { at, expectRule, lessonAt, mutate } from '../helpers/content-draft';

/**
 * One case per rule in contracts/checkpoints.md C5, plus the two loops this feature added to rules
 * that already existed.
 *
 * Each takes the valid fixture, applies exactly one defect, and asserts the rule that fires and the
 * items the contract requires the message to name. Every case also has its mirror: the sound
 * fixture produces nothing. Without the mirror a rule that reported everything would pass all five.
 */

/** The first question of the first lesson's checkpoint, or a clear failure if the fixture moved. */
function firstQuestion(draft: Parameters<Parameters<typeof mutate>[0]>[0]) {
  return at(lessonAt(draft, 0).checkpoint.questions, 0, 'a checkpoint question');
}

describe('the valid fixture', () => {
  it('has a checkpoint on every lesson and no checkpoint diagnostic anywhere', () => {
    // The count guard first: if the fixture ever stops declaring checkpoints, every assertion
    // below would examine nothing and still pass.
    const lessons = course.units.flatMap((unit) => unit.lessons);
    expect(lessons.length).toBeGreaterThan(0);
    for (const lesson of lessons) {
      expect(lesson.checkpoint.questions.length).toBeGreaterThan(0);
    }

    const checkpointRules = validateContent({ course, catalogue, assets }).filter(
      (d) =>
        d.rule.includes('QUESTION') ||
        d.rule.includes('CHECKPOINT') ||
        d.rule.includes('OPTION'),
    );
    expect(checkpointRules).toEqual([]);
  });
});

describe('R-ANSWER-NOT-AN-OPTION', () => {
  it('names the lesson, the question and the answer that matches nothing', () => {
    const bundle = mutate((draft) => {
      firstQuestion(draft).answer = 'a-fourth-thing';
    });
    const diagnostic = expectRule(bundle, 'R-ANSWER-NOT-AN-OPTION', [
      'fondant-rose-lesson',
      'thin-enough',
      'a-fourth-thing',
    ]);
    expect(diagnostic.severity).toBe('error');
  });
});

describe('R-DUPLICATE-OPTION', () => {
  it('names the question and the identifier two options share', () => {
    const bundle = mutate((draft) => {
      const question = firstQuestion(draft);
      at(question.options, 1, 'a second option').id = 'see-hand';
    });
    // The declared answer now matches both, which is exactly the state this rule exists to refuse:
    // R-ANSWER-NOT-AN-OPTION cannot see it, because the name does resolve.
    const diagnostic = expectRule(bundle, 'R-DUPLICATE-OPTION', [
      'thin-enough',
      'see-hand',
    ]);
    expect(diagnostic.severity).toBe('error');
  });
});

describe('R-DUPLICATE-QUESTION', () => {
  it('names the lesson and the identifier two questions share', () => {
    const bundle = mutate((draft) => {
      const checkpoint = lessonAt(draft, 0).checkpoint;
      const first = at(checkpoint.questions, 0, 'a checkpoint question');
      checkpoint.questions.push(structuredClone(first));
    });
    const diagnostic = expectRule(bundle, 'R-DUPLICATE-QUESTION', [
      'fondant-rose-lesson',
      'thin-enough',
    ]);
    expect(diagnostic.severity).toBe('error');
  });
});

describe('R-QUESTION-STEP-UNKNOWN', () => {
  it('names the lesson, the question and the position that belongs to no step', () => {
    const bundle = mutate((draft) => {
      firstQuestion(draft).step = 99;
    });
    const diagnostic = expectRule(bundle, 'R-QUESTION-STEP-UNKNOWN', [
      'fondant-rose-lesson',
      'thin-enough',
      '99',
    ]);
    expect(diagnostic.severity).toBe('error');
  });
});

describe('R-CHECKPOINT-TOO-LONG', () => {
  it('names the lesson and how many questions it found', () => {
    const bundle = mutate((draft) => {
      const checkpoint = lessonAt(draft, 0).checkpoint;
      const first = at(checkpoint.questions, 0, 'a checkpoint question');
      for (const suffix of ['b', 'c', 'd']) {
        checkpoint.questions.push({
          ...structuredClone(first),
          id: `${first.id}-${suffix}`,
        });
      }
    });
    const diagnostic = expectRule(bundle, 'R-CHECKPOINT-TOO-LONG', [
      'fondant-rose-lesson',
      '4',
    ]);
    expect(diagnostic.severity).toBe('error');
  });

  it('accepts three, because three is the limit and not the first refusal', () => {
    const bundle = mutate((draft) => {
      const checkpoint = lessonAt(draft, 0).checkpoint;
      const first = at(checkpoint.questions, 0, 'a checkpoint question');
      for (const suffix of ['b', 'c']) {
        checkpoint.questions.push({
          ...structuredClone(first),
          id: `${first.id}-${suffix}`,
        });
      }
    });
    const found = validateContent(bundle).filter(
      (d) => d.rule === 'R-CHECKPOINT-TOO-LONG',
    );
    expect(found).toEqual([]);
  });
});

describe('the two loops this feature added to rules that already existed', () => {
  it('R-EMPTY-TEXT fires per locale on a blank prompt, label and reason', () => {
    const bundle = mutate((draft) => {
      const question = firstQuestion(draft);
      question.prompt.es = '   ';
      at(question.options, 0, 'an option').label.es = '';
      at(question.options, 0, 'an option').reason.es = '';
    });
    const blanks = validateContent(bundle).filter((d) => d.rule === 'R-EMPTY-TEXT');
    expect(blanks).toHaveLength(3);
    for (const blank of blanks) {
      expect(blank.message).toContain('"es"');
    }
    // And nothing is reported for English, because English is not blank. A rule that reported both
    // halves would look identical here without this line.
    expect(blanks.filter((d) => d.message.includes('"en"'))).toEqual([]);
  });

  it('R-EMPTY-TEXT says which field, not merely that something is blank', () => {
    const bundle = mutate((draft) => {
      at(firstQuestion(draft).options, 1, 'a second option').reason.en = '';
    });
    const diagnostic = expectRule(bundle, 'R-EMPTY-TEXT', [
      'two-fingers',
      'reason',
      'thin-enough',
    ]);
    expect(diagnostic.severity).toBe('error');
  });
});
