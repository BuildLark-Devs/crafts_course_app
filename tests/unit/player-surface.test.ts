import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as ui from '../../src/ui/index';

/**
 * What the UI layer does *not* offer.
 *
 * Research D2's claim is that a precaution cannot be rendered after its instruction because nothing
 * in the interface takes an instruction on its own to render. Every other test in this feature
 * checks that the ordering is right; this one checks that there is no second way to do it wrongly.
 *
 * It reads source rather than types because the thing being asserted is the absence of an export,
 * and a type cannot be absent in a way a test can see.
 */

const SURFACE = readFileSync('src/ui/index.ts', 'utf8');

describe('the UI layer offers no way to render an instruction alone', () => {
  it('exports StepView and nothing else that renders a step’s text', () => {
    const components = Object.keys(ui).filter((name) => /^[A-Z]/.test(name));
    expect(components).toContain('StepView');
    // This list is the point. Adding a component to src/ui fails this test, which is where the
    // decision becomes visible rather than quiet: MaterialsView and then the three progress
    // components each failed it on the way in, and each had to be looked at. None of them renders
    // a step's text, and StepVisit renders nothing at all.
    expect(components.sort()).toEqual([
      // Spec 010. The whole checkpoint, in one component: a learner meets one kind of thing — a
      // question with options — and what distinguishes a comparison from a text question is a fact
      // about the data, so one component per kind would be two places for one arrangement. It sits
      // first because the list is sorted alphabetically and not chronologically.
      // Spec 017, phase 7. The ONE way to buy, and the TWENTY-EIGHTH component.
      //
      // It is not a client component, which T064 said it would be: every value is known by the
      // time it renders, it holds no state, and a plain form submits with no JavaScript. It
      // carries no credential either — it posts to this course, and the handler signs a fresh
      // reference and redirects, because a PRE-RENDERED page cannot hold a reference that is
      // unique per attempt.
      'BuyAccess',
      'CheckpointView',
      // Spec 007. How a learner forgets what this device remembers. A store nobody can empty is a
      // store nobody can consent to, and the confirmation it shows is a second deliberate action
      // rather than a dialog, because a dialog is harder to leave than the thing it guards.
      'ClearProgress',
      // Spec 009. The one component the design library needs, and the only one it adds. The list is
      // sorted, so this sits here and not beside spec 008's entry: the order is alphabetical and not
      // chronological. Updating this list is the point of the test — loosening it to a length or a
      // subset would destroy the only thing it does, which is to make adding a component a decision
      // somebody writes down rather than one that happens quietly.
      'DesignLibrary',
      // Spec 017. Why the gate refused, said on the page it refused the learner to. It is the
      // TWENTY-SIXTH component and the first this project has added that renders nothing for a
      // learner who has paid: its whole job is to explain a refusal, and on a lesson page it
      // would never appear. It reads the address after mount, for the reason spec 009 learned by
      // building a derivation in src/app and shipping a flag that was false for everyone for
      // ever -- and because reading searchParams in a page would make that page dynamic, which
      // is the server contributing a second thing that constitution v2.0.0 forbids in so many
      // words.
      // Spec 017, phase 6. Sends a returning learner to the language they last read, and renders
      // NOTHING. It is the TWENTY-SEVENTH component and the only one in this course whose output
      // is `null`.
      //
      // It exists because the entry page was a client component that resolved BOTH catalogues to
      // render two links, putting 202 keys twice into every page's JavaScript. Splitting the
      // browser-only part out is what a component is for; the alternative was leaving about 30 KB
      // in the shared bundle for ever.
      'EntryRedirect',
      'GateNotice',
      'KeepAwakeToggle',
      'LanguageSwitcher',
      'MaterialsView',
      // Spec 014. The workshop's figures, and the fourth time this project has had to put a
      // derivation in two places. Its props carry the catalogue's half, resolved at build time;
      // the learner's half is read after mount, because spec 009 put both in src/app and shipped
      // a flag that was false for everyone forever.
      'MomentumPanel',
      'OfflineNotice',
      // Spec 011. The learner's own photographs, kept on their device. It earns its place because
      // every control it carries renders only after mount: a file input, a caption field and a remove
      // button are exactly the controls specs 009 and 010 refused to put in the built bytes, and the
      // arrangement of a picture, its description and its caption is one decision that belongs in one
      // place. It sits here because the list is sorted alphabetically and not chronologically.
      'PersonalGallery',
      // Spec 007. One summary used three times — per lesson, per unit, and for the course — because
      // those differ only in their numbers and their noun, and three components would be three
      // places for the same question to be answered slightly differently.
      'ProgressMeter',
      'ProgressSummary',
      // Spec 011. What the project draws on, and which of it the learner has behind them. It earns
      // its place for the same reason the made mark did in spec 009: the mark must be read in the
      // browser, because `src/app` runs before any learner exists. Neither this nor PersonalGallery
      // renders a step's text, and nothing here writes to any record.
      'ProjectChecklist',
      // Spec 014. One component in THREE states, never three components, because the first visit
      // is not an afterthought and a separate component for it would be the one nobody styled.
      // Its "not started" state needs no record, so it is also what renders before the device
      // answers -- unlike the figures, it always has something honest to say.
      'ResumeCard',
      'ResumeLink',
      'ServiceWorkerRegistration',
      // Spec 014. The course had NO persistent navigation anywhere until this one: eight routes,
      // and the only way between top-level areas was a link in the body text of the course page,
      // so forty-five designs sat behind it. It is rendered by each page that carries it and never
      // by a layout, because layouts nest and cannot be removed by a child, and FR-008 keeps it off
      // the 304 step pages where the next control owns the thumb.
      'SiteNavigation',
      'SkipLink',
      // Spec 007. The control that leaves a step: onward, or on the last step, how a learner says
      // they have finished. It must run in the browser because it writes to the learner's device
      // and because the finished state it shows is not knowable when the page is built.
      'StepAdvance',
      'StepNavigation',
      // Spec 014. Position and total, read from NO record, which is a deviation from the plan.
      // Marking the completed steps would need a client component on the thinnest-budget page in
      // the course -- 744 KB against 780, on 304 of 403 pages -- to re-say what the position
      // already says. It is also the only version with no moment at which it is wrong.
      'StepProgress',
      'StepView',
      'StepVisit',
      // Spec 007, and a fourth component where the plan named three. It tells a learner, once, that
      // this browser cannot save their place. It is not folded into StepVisit because that
      // component renders nothing at all by contract — the comment above depends on it — and
      // because what it reports is about the browser rather than about the step.
      'StorageNotice',
      // Spec 008. One sheet in two places — the materials page, where a learner gathers what they
      // need, and the step that uses it, so somebody already working need not go back. Two
      // components would be two places for the same sheet to be described differently, and the
      // sentence saying what to do with it is resolved from the template's kind in src/app, so
      // nothing here and nothing in the content can tell a learner to cut around a size guide.
      // Spec 014. A unit that is finished says so PERMANENTLY and quietly. A celebration that
      // goes away would have to remember being seen, which is stored state FR-016 forbids; there
      // is no moment here, so there is nothing to remember and no key to clear.
      'TemplateSheet',
      'UnitProgress',
    ]);
  });

  it('exports no component named for an instruction, a precaution or a block', () => {
    for (const forbidden of ['Instruction', 'Precaution', 'StepBlock', 'Hazard']) {
      expect(Object.keys(ui)).not.toContain(forbidden);
      expect(SURFACE).not.toContain(`export { ${forbidden}`);
    }
  });

  it('hands StepView blocks rather than a step', () => {
    // The props are the guarantee: a component given a step would have a precaution and an
    // instruction to arrange, and arranging them is the decision this design removes.
    const source = readFileSync('src/ui/StepView.tsx', 'utf8');
    expect(source).toContain('readonly blocks: readonly StepBlock[];');
    expect(source).not.toMatch(/readonly step\s*:/);
  });
});
