import { describe, expect, it } from 'vitest';
import {
  checkpointAddress,
  designsAddress,
  lessonAddress,
  stepAddress,
} from '../../src/app/addresses';
import { course } from '../../src/content/index';
import { LOCALE_CODES } from '../../src/core/index';
import { lessonOutlines } from '../../src/engine/index';

/**
 * FR-028: nothing is gated, and no address became unreachable.
 *
 * The addresses are this layer's business, so this is where the guard belongs. The built half —
 * that the files exist — is `tests/built/checkpoint-pages.test.ts`; this is the half that says the
 * addresses themselves did not move.
 */

describe('the addresses a learner can reach', () => {
  it('gives every lesson a checkpoint address, derived from the lesson and nothing else', () => {
    for (const locale of LOCALE_CODES) {
      for (const outline of lessonOutlines(course)) {
        expect(checkpointAddress(locale, outline.lessonId)).toBe(
          `/${locale}/lesson/${outline.lessonId}/checkpoint`,
        );
      }
    }
  });

  it('carries no unit segment and no question position', () => {
    // FR-024: adding or removing a question changes no address. A position in the address is
    // exactly what would break that, and a question is the kind of thing an author adds.
    const address = checkpointAddress('en', 'fondant-conditioning');
    expect(address.split('/')).toHaveLength(5);
    for (const unit of course.units) expect(address).not.toContain(unit.id);
    expect(address).not.toMatch(/\d/);
  });

  it('cannot collide with a step address', () => {
    for (const locale of LOCALE_CODES) {
      for (const outline of lessonOutlines(course)) {
        const checkpoint = checkpointAddress(locale, outline.lessonId);
        for (let position = 1; position <= outline.stepCount; position += 1) {
          expect(stepAddress(locale, outline.lessonId, position)).not.toBe(checkpoint);
        }
      }
    }
  });

  it('leaves every address spec 004 and spec 009 produced exactly as it was', () => {
    // If one of these ever changes, every bookmark a learner made breaks. Written out rather than
    // derived, so a change to the builders cannot quietly agree with itself.
    expect(lessonAddress('es', 'basic-shapes')).toBe('/es/lesson/basic-shapes');
    expect(stepAddress('es', 'basic-shapes', 4)).toBe('/es/lesson/basic-shapes/step/4');
    expect(designsAddress('es')).toBe('/es/designs');
  });
});

describe('nothing a learner has not done is required of them', () => {
  it('builds a checkpoint address without consulting any record', () => {
    // The address is a pure function of the locale and the lesson. There is no record to read, so
    // there is nothing a checkpoint could be gated on. Stated here because the absence of a
    // parameter is the guarantee, and a test cannot assert a parameter that is not there — only
    // show that the address is the same whatever a device remembers.
    globalThis.localStorage.clear();
    const empty = checkpointAddress('en', 'fondant-conditioning');
    globalThis.localStorage.setItem(
      'crafts-course.checkpoints.v1',
      JSON.stringify({ lessons: { 'fondant-conditioning': ['ready-to-roll'] } }),
    );
    expect(checkpointAddress('en', 'fondant-conditioning')).toBe(empty);
    globalThis.localStorage.clear();
  });
});
