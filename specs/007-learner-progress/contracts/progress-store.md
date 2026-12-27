# Contract: the progress store

**Branch**: `007-learner-progress`. What `src/ui/lesson-progress.ts` promises, and what it refuses.

## C1 · It only ever touches keys it owns

Those keys are `crafts-course.progress.v2` and, for migration and reset only, keys matching
`crafts-course.progress.<suffix>` where the suffix is not `v<digits>`.

It never reads, writes or deletes any other key, including `crafts-course.locale` and including any
key of a version it does not know. **A future `v3` is not its business and neither is a corrupted
`v2` of somebody else's making.**

## C2 · Nine behaviours, each one a test

| # | Given | Then |
| --- | --- | --- |
| 1 | no key at all | reads as no progress, writes nothing until asked |
| 2 | a `v2` key that does not parse | reads as no progress, **and the key's bytes are unchanged afterwards** |
| 3 | a `v2` key with one malformed lesson | that lesson is ignored, every other lesson survives |
| 4 | legacy keys and no `v2` | they are migrated by D2's table, a `v2` key appears, and the legacy keys are still there |
| 5 | legacy keys and a `v2` key | the legacy keys are ignored; migration does not run twice |
| 6 | a completion written while another record is stored | the stored record is re-read and merged; nothing already stored is lost |
| 7 | another tab writes | the `storage` event causes a re-read |
| 8 | a reset of one lesson | that lesson's entry and legacy key go; the rest and `crafts-course.locale` stay |
| 9 | a reset of everything | the `v2` key and every legacy key go; `crafts-course.locale` stays |

Behaviour 2 is the one this spec exists for. It is asserted on the bytes, not on a return value: read
the raw string before and after and compare, because a function that returns `undefined` while having
quietly rewritten the key would pass any weaker test.

## C3 · Writing never replaces

Every write is read, merge, store:

- `completed` merges by **union**, never by assignment.
- `lastVisited` takes the value being written, because the tab doing the writing is the one the
  learner is looking at.
- `finished` merges by **or**. Only a reset makes it false again.

A caller cannot ask the store to replace a record. The function to do so does not exist, which is
what makes C2 behaviour 6 structural rather than a matter of calling it correctly.

## C4 · Failure is silent to the caller and visible to the learner

A store that cannot write returns normally. It does not throw, because a learner mid-step should not
meet a stack trace, and every caller would otherwise need a handler that does nothing.

It does report, once, through a flag the step page reads, so that FR-024 is met without the store
knowing anything about rendering. See research D7 for what "once" means and why it is not stored.

## C5 · The engine is given values, never the store

`lessonSummary` and `summariseLessons` take a record and return numbers. They do not read storage, are
not asynchronous, and do not know a browser exists. `src/app` reads, `src/engine` decides,
`src/ui` renders — which is the layer order this project has enforced since spec 001.

## C6 · What the absence check establishes

`scripts/check-no-exfiltration.mjs` is an argument from absence, like spec 005's three. It
establishes that this project's own code has no means of sending anything anywhere and that no
installed package exists whose purpose is to. It establishes nothing about the framework, a future
dependency, a browser extension or the hosting provider. It prints every surface it examined and says
`NOT SCANNED` rather than passing when one is missing.
