# Quickstart: Learner progress

**Branch**: `007-learner-progress`. How to see that this works, and what no command can show you.

## Both gates

```bash
npm run check
npm run check:built
```

Baselines to beat or match, measured on this branch before any change: recorded in `plan.md`.

## 1 · A learner comes back

```bash
npm run dev
```

Open a lesson, move through three steps, close the tab, open it again. The materials page offers to
continue from step 3 and does not redirect. Go back to step 2 before closing: it offers step 2, and
the summary still says three steps done.

## 2 · Nothing is thrown away (the one that matters)

In the browser's console, with progress already stored:

```js
localStorage.setItem('crafts-course.progress.v2', 'not json at all');
```

Reload. Every lesson reads as not started — **and the key still contains `not json at all`**. Check
it. If it has been replaced, FR-008 is broken and so is the promise this spec is built on.

## 3 · The old shape survives

```js
localStorage.clear();
localStorage.setItem('crafts-course.progress.fondant-conditioning', '{"position":4,"reachedEnd":false}');
```

Reload. The fondant lesson offers to continue from step 4 and reports three steps done — three, not
four, because step 4 is where the learner was, not something they finished. The legacy key is still
present.

## 4 · Two tabs

Open the same lesson in two tabs. Complete a different step in each. Reload both: both completions
are there.

**What this does not show.** The remaining window is the microseconds between a read and its store
inside one function; two clicks timed that closely by hand will not reproduce it. Research D3 states
what is lost when it happens and why `localStorage` offers nothing better.

## 5 · The reset

Clear one lesson, then check in the console that the other lessons' entries and
`crafts-course.locale` are untouched. Clear everything, then check that `crafts-course.locale` is
still there and that reloading does not resurrect the legacy records.

## 6 · Storage unavailable

In the browser's settings, block storage for the site, or use a window where it is blocked. Open a
step. You are told once that this browser cannot save your place. Move through four more steps: you
are not told again. Reload: you are told again, because "once" means once per load of the
application — research D7 says so, and this is the limit it describes.

Every lesson and every step must still work. Only the coming back does not.

**What "once" is, exactly.** Once per visit, where a visit lasts until the tab is closed. The fact
that you have been told is kept in `sessionStorage`, which survives the whole page load that every
step of this course causes.

If storage is blocked *entirely* rather than merely full, `sessionStorage` fails too and you are told
once per page instead. Nothing can do better: there is nowhere left to remember anything. A reader
who expected "once, ever" would be wrong, and this paragraph is how they find out.

**This scenario has not been run in a real browser.** A JavaScript override of `setItem` does not
survive the full page load that every step causes — which is the same fact that made the first
design wrong — so blocking storage needs the browser's own settings. Both branches are covered by
tests/unit/storage-notice.test.tsx; this confirmation is the maintainer's.

## 7 · The absence check, made to fail

```bash
node scripts/check-no-exfiltration.mjs
```

Then add `fetch('https://example.com')` to any file under `src/`, run it again, and watch it name the
file and the line. Remove it. Then rename a dependency in `package.json` and watch it refuse that
too. Record what each printed.

Delete `out/` and run it again: it must say `out/ NOT SCANNED` and still fail or pass on the other
surfaces, never pass quietly on nothing. That is spec 005's lesson and this check inherits it.

## 8 · The surface test

```bash
npm run test -- player-surface
```

It fails until its list names the three new components, and that failure is the point: it exists so
that somebody looks when the shared interface grows. Update the list; do not loosen the test.

---

## What a real browser showed, on 2026-12-27

Scenarios 1 to 5 were run against `npm run dev`. What each printed:

| | Result |
| --- | --- |
| §2, the one that matters | Stored `not json at all` under the v2 key, reloaded. The key still held
`not json at all`, the legacy key was untouched, the language choice was untouched, and the page read
*Sin empezar* rather than *0 de 6* |
| §3, the old shape | A real spec 004 record, `{"position":4,"reachedEnd":false}`, became
`{"completed":[1,2,3],"lastVisited":4,"finished":false}`. The page said **3 de 8 pasos hechos** —
three, not four — and offered *Seguir en el paso 4 de 8* **and** *Empezar por el primer paso*. It
offers; it does not redirect |
| Finishing | Pressing *He terminado esta lección* on step 8 wrote `finished:true`, the control became
*Terminada*, and the course page counted **1 de 6 lecciones terminadas** |
| §4, two tabs | Two real tabs on one lesson, each advancing from a different step, ended with
`completed:[2,5]`. Neither lost the other's work |
| §5, the reset | After clearing everything the only key left was `crafts-course.locale`. The v2 key
and the spec 004 key were both gone, and reloading did not bring them back |
| The confirmation | *Esto no se puede deshacer.* with *Sí, bórralo* and *Consérvalo* as two controls
of equal weight. No countdown, no red, nothing louder than anything else |

**And one failure, which is why these are run.** A marker set on `window` did not survive one click
on *next*: this course navigates with plain anchors, so every step is a whole page load. The
storage-unavailable notice had been built on the opposite assumption and would have spoken on every
step. Research D7 is corrected and the fix is in `sessionStorage`.

## What no command here can establish

| | Who has to look |
| --- | --- |
| That a real second browsing context behaves as the tests model. jsdom has no second tab; the tests drive two store instances over one fake storage and dispatch the event by hand | The maintainer, scenario 4 |
| That a real private window throws where the tests make it throw | The maintainer, scenario 6 |
| That the reset's wording reads as a plain fact rather than as a warning, in both languages | The maintainer |
| That "Not started" does not read as failure | The maintainer |
| That progress is never sent anywhere. The check is an argument from absence over this project's own code and says nothing about the framework, a future dependency, an extension or the host | Nobody. The limit is recorded rather than covered |
