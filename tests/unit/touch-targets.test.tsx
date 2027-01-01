import { readFileSync } from 'node:fs';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { createMessages } from '../../src/core/index';
import { LanguageSwitcher, StepAdvance, StepNavigation } from '../../src/ui/index';

/**
 * What these tests do NOT do: measure anything.
 *
 * FR-004 and SC-004 ask for controls of at least 44 by 44 pixels. jsdom does no layout, so every
 * element it renders has a width and a height of zero, and a test asserting on those numbers would
 * pass or fail for reasons unconnected to the requirement. Writing one would be worse than writing
 * none, because the suite would then appear to cover something it does not.
 *
 * So these two assert the chain instead: every control carries the shared class, and the shared
 * class sets the minimum. If both hold, the rule reaches the control. Whether the browser then
 * honours it is checked by hand at 375 pixels, per quickstart §7, and the plan records this as a
 * deviation rather than as coverage (research D7).
 */

const messages = createMessages('es', ES_MESSAGES);
const STYLESHEET = readFileSync('src/ui/player.module.css', 'utf8');
const GLOBALS = readFileSync('src/app/global.css', 'utf8');

describe('every control carries the shared class', () => {
  it('is on each of the navigation’s links', () => {
    const { container } = render(
      <StepNavigation
        materialsHref="/es/lesson/l1"
        materialsLabel={ES_MESSAGES['lesson.materials']}
        messages={messages}
        advance={
          <StepAdvance
            finishLabel={ES_MESSAGES['progress.finishLesson']}
            finishedLabel={ES_MESSAGES['progress.lessonFinished']}
            lessonId="l1"
            nextHref="/es/lesson/l1/step/3"
            nextLabel={ES_MESSAGES['step.next']}
            position={2}
          />
        }
        position={2}
        previousHref="/es/lesson/l1/step/1"
        total={3}
      />,
    );
    const controls = [...container.querySelectorAll('a, button')];
    expect(controls.length).toBeGreaterThan(0);
    for (const control of controls) {
      expect(
        control.className,
        `${control.textContent} carries no control class`,
      ).toContain('control');
    }
  });
});

describe('every control carries it, not only the player’s own', () => {
  it('is on the language switcher, which appears on every page', () => {
    // This is the one the manual check caught and the suite did not: at 375 pixels it measured
    // 53 by 22, because this test rendered only StepNavigation and the switcher predates it.
    const { container } = render(
      <LanguageSwitcher
        current="es"
        currentName="Español"
        label={ES_MESSAGES['switcher.label']}
        other="en"
        otherDocumentLanguage="en"
        otherHref="/en"
        otherName="English"
      />,
    );
    const link = container.querySelector('a');
    expect(link?.className).toContain('control');
  });
});

describe('the shared class sets the minimum', () => {
  it('declares both a minimum width and a minimum height', () => {
    const rule = STYLESHEET.slice(STYLESHEET.indexOf('.control {'));
    expect(rule).toContain('min-width: var(--touch-min)');
    expect(rule).toContain('min-height: var(--touch-min)');
  });

  it('resolves that minimum to at least 44 pixels', () => {
    // The number lives in one place, so this reads it there rather than repeating it.
    const declared = GLOBALS.match(/--touch-min:\s*(\d+)px/);
    expect(declared, 'global.css declares no --touch-min').not.toBeNull();
    expect(Number(declared?.[1])).toBeGreaterThanOrEqual(44);
  });
});
