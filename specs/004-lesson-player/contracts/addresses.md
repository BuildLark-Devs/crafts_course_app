# Contract: addresses and what is built

**Feature**: 004-lesson-player

## The shape

| Page | Address |
| --- | --- |
| The course | `/{locale}` |
| A lesson's materials | `/{locale}/lesson/{lessonId}` |
| A step | `/{locale}/lesson/{lessonId}/step/{position}` |

`{position}` is the step's own 1-based `position`, not an index. The two already agree in the model,
and using the author's number means an address in a diagnostic and an address in a browser are the
same number.

No unit appears. Identifiers are unique within their kind, so a lesson identifier is unique across
the course, and an address with the unit in it would break the day a lesson moves between units,
which spec 006 will do (research D4).

## What is built

For a course with **L** lessons and **S** steps in total, across **2** locales:

```text
pages = 2 × (1 + L + S)
```

One course page, one materials page per lesson, one page per step, per locale. That is SC-010 stated
as arithmetic, and `tests/built` checks it against what the build emitted rather than against a
count written down by hand.

For the seed course today: L = 1, S = 3, so 2 × 5 = 10 pages, plus the entry address that states no
locale.

## Where an address may not lead

- A lesson identifier the course does not have: not built, and `dynamicParams` stays false, so it is
  not a page.
- A step position the lesson does not have: the same.
- A step at position 0 or negative: positions are the author's 1-based numbers and nothing else is
  enumerated.

## What an address does not carry

Not the learner's language preference, which the address overrides (spec 003, FR-015). Not their
place in the lesson, which is on their device. An address says what is shown; it is not where state
lives.
