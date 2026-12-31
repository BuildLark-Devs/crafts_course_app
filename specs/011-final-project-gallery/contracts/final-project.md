# Contract: Final project and personal gallery

**Spec**: [../spec.md](../spec.md) · **Date**: 2026-12-31

Seven contracts, C1 to C7, and **twelve numbered refusals**. Each refusal is a negative check an
implementation task must perform for real — break it, observe the failure, confirm it is the gate
named here, restore, and report what it printed.

---

## C1 · What cannot be written down

Six states are unrepresentable, each asserted in `tests/types/unrepresentable.ts`. **These are
assertions, not suppressions**: a `@ts-expect-error` fails the type gate if the line below it stops
being an error, so a directive that stops erroring means something unsafe became representable and
the fix is the model.

1. A project with no checklist item.
2. A project that produces nothing.
3. A project with no worked example.
4. A checklist item with no contribution.
5. A worked example with no picture.
6. Any picture without alternative text in both languages.

No refusal is numbered for these: a type error is not a diagnostic.

---

## C2 · The engine's view of the checklist

`projectChecklist(course)` returns one entry per declared item, **in declared order**, carrying the
lesson identifier, the contribution and the lesson's resolved title. It returns **nothing about
whether an item is marked.**

**The count guard comes first.** The test asserts that the number of entries equals the number of
items the project declares **before** it asserts anything about order or contents.

> **Refusal 1.** Drop the last item from the engine's mapping. The count guard fails while the order
> and title assertions still pass. Spec 008, 009 and 010 each added such a guard before asserting a
> property; this one exists because a mapping that returns fewer entries than it was given is the
> failure a per-entry assertion cannot see.

---

## C3 · The stored record

`addPhotograph` is read-merge-write and unions by identifier.

> **Refusal 2.** Replace the merge with an assignment. Two records that each hold what the other
> lacks must both survive; with a replacement, one is lost and the test names which.

> **Refusal 3.** Make `addPhotograph` return `undefined` rather than whether it kept the photograph.
> The caller can no longer tell, and the test that asserts the learner is told fails. This is
> FR-016a, and it exists because spec 010's quickstart found that a module flag cannot survive a
> whole page load.

> **Refusal 4.** Write anything resembling a clock into the record — a date, an epoch, a field named
> for a time. The scan of the stored bytes fails, as spec 007's does.

> **Refusal 5.** Store the learner's file name. Refused by the same scan (FR-035).

> **Refusal 6.** Remove the `clearGallery()` line from `clearAllProgress`. The **new**
> `tests/unit/gallery-store.test.ts` fails; `never touches a key belonging to another version` in
> `tests/unit/progress-store.test.ts` **stays green**, because it knows nothing about this key — the
> same asymmetry spec 010 confirmed by removing its own line. Report both.

---

## C4 · The three figures

`MAX_PHOTOGRAPHS × MAX_PHOTOGRAPH_CHARS === MAX_GALLERY_CHARS`.

> **Refusal 7.** Change `MAX_PHOTOGRAPHS` from 8 to 9 and leave the total alone. The equality test
> fails and names all three constants and which disagreed — in one assertion, because "mismatch"
> would leave somebody guessing which of three numbers to change. Spec 008's template-size test is
> the precedent for naming all the values.

> **Refusal 8.** Offer a photograph already over `MAX_PHOTOGRAPH_CHARS` after reduction. It is
> refused before anything is stored, and the stored record is byte for byte what it was.

> **Refusal 9.** Add a ninth photograph to a full gallery. Refused, with the limit named in the
> learner's own language, and the eight already there untouched.

---

## C5 · The validation rules

> **Refusal 10.** Mark the project `edible: true` while it produces a decoration declared inedible.
> `R-PROJECT-EDIBLE-FROM-INEDIBLE` fires by name, severity `error`, naming the project and the
> decoration. Then mark it `edible: false` and confirm it is **accepted** — an author may be more
> cautious than the materials require, never less.

> **Refusal 11.** Point the project's picture, and then one worked example's picture, at an asset
> nothing declares. `R-UNKNOWN-ASSET` fires by name for each. **This is the fourth time that loop has
> been found short**, after specs 006, 009 and 010, and the comment must record it as the fourth
> occurrence rather than fix it quietly.

> **Refusal 12.** Blank the Spanish half of the project's `title`, its `brief`, one `contribution`,
> one `stage` and one `alt`. `R-EMPTY-TEXT` fires **per locale**, naming the field and the language,
> once per site — five sites from five breaks. Also the fourth occurrence of the same loop.

Two more, unnumbered because they reuse a rule that already exists and needs only a new loop site:
a checklist item naming a lesson the course does not have, and a produced decoration the catalogue
does not declare, both fire `R-DANGLING-REF`. **No new reference rule is created**, because
`kindsOf` already registers `lesson` and `decoration`.

---

## C6 · The built bytes

Per locale, the project page MUST contain the brief, the picture, every produced decoration and
every checklist item with its contribution, and MUST contain the sentence saying that adding a
photograph needs scripts.

It MUST NOT contain `<input`, nor any control to add, caption or remove a photograph, **within the
gallery's own region** — matched by the CSS-module class suffix, because Next.js hashes the name.

**The count guard comes first**: the test asserts that `out/{locale}/project.html` exists in both
locales **before** reading a byte of either, and the existing
`2 × (1 + 2 × lessons + steps)` = 122 assertion must pass **unchanged** — it walks `lesson/` only, so
a project page that landed inside that segment would fail it.

The no-control assertion is proven load-bearing by rendering the chooser the ordinary way, running
`npm run check:built`, confirming the failure names `<input`, and putting the after-mount rendering
back. Spec 009's T066 and spec 010's T073 are the precedent, and in both the assertion was known to
be load-bearing only because somebody broke it.

---

## C7 · What leaves the device

`scripts/check-no-exfiltration.mjs` refuses `createObjectURL`, `FormData`, a form element or any
`action=`/`formAction`, and a drop target. All four are at zero in `src/` today.

A `download` attribute is permitted **only** in `src/ui/TemplateSheet.tsx`, pinned by file and by
count, because spec 008 ships one deliberately so a learner can keep a printable template. A blanket
refusal of the kind FR-023 literally asks for would fail the build on an intended feature; the
reasoning is research D11 and it was found by grep rather than by thinking about it.

The header states, and must keep stating, that this is an argument from absence over this project's
own code: it establishes that nothing here contains the means to send a photograph anywhere, and
**not** that no photograph ever leaves a learner's device. No gate in this repository can establish
the second.
