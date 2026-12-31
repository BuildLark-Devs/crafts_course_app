# Quickstart: Final project and personal gallery

**Spec**: [spec.md](./spec.md) · **Contract**: [contracts/final-project.md](./contracts/final-project.md)

Ten scenarios. **Scenarios 3 to 6 cannot be replaced by a gate** — jsdom does no canvas rendering, so
nothing in the test suite ever reduces a real photograph or sees the result. Each records what it
actually showed, not what it should show.

## Prerequisites

```bash
npm run check          # must be green before starting
npm run dev            # or the crafts-course-dev preview
```

Both gates must be green before the walkthrough begins. Run it at **375 pixels** as well as on a
desktop width, as spec 004 established for touch targets.

---

## 1 · The brief, with no scripts at all

Disable JavaScript entirely, then open `/en/project` and `/es/project`.

**Expect**: the title, the brief, the picture of the finished piece, every produced decoration, all
four worked examples with the stage each names, and every checklist item with its contribution.
Plus the sentence saying plainly that adding a photograph needs scripts. **No file chooser, no
add control, no caption field, no remove control.**

Record: the number of checklist items found, the number of worked examples, and the exact sentence
about scripts in both languages.

## 2 · The checklist, derived and never stored

With scripts on and nothing finished, open the project page.

**Expect**: every item present and **none marked**. It reads as what the project needs, never as
what the learner lacks — no count, no fraction, no "0 of 6", nothing suggesting lateness.

Then finish three lessons and return.

**Expect**: exactly three marked, and the three that are marked are the three finished. Then check
the stored bytes: `crafts-course.gallery.v1` must still be `null` — the checklist stores nothing.

Record: what the page reads with nothing marked, and the key's value.

## 3 · Adding a photograph — the part no gate reaches

Choose a real photograph from the device, 2 MB or larger.

**Expect**: it is reduced, kept, and shown. Reload: still there.

Then read the stored record and record **the actual character length** of its `image`. It must be at
or under `MAX_PHOTOGRAPH_CHARS` (280,000).

**This is the scenario that matters most.** Look at the reduced photograph beside the original and
confirm it is a recognisable picture of the same thing. **No gate establishes this**, because
nothing in the test environment draws.

Record: the original file's size, the stored character length, and whether the picture is still
recognisable.

## 4 · The limits, met rather than described

Add photographs until the gallery refuses.

**Expect**: it refuses at the ninth, naming the limit in the learner's own language, and the eight
already there are untouched. The figures were stated **before** the learner met them.

Then offer a file that is not an image at all.

**Expect**: refused outright with a reason, not reduced, nothing stored.

Record: the wording of each refusal in both languages, and confirm neither contains a digit that
reads as a score rather than as a limit.

## 5 · Storage refused, and the progress record still writable

Fill the gallery, then — in the same browser — complete a step and finish a lesson.

**Expect**: the progress record is still written. Read `crafts-course.progress.v2` and confirm it
changed. This is what FR-016's ceiling exists to buy and it is the whole reason the arithmetic in
research D7 was done.

Then block storage entirely (site settings) and reload the project page.

**Expect**: the brief and the checklist are complete and unmarked, and the gallery says this browser
cannot keep photographs **in the sentence the course already has**, word for word, not a second
wording of it.

Record: the progress record before and after, and the exact sentence.

## 6 · What reducing costs

Add a photograph the camera marked as rotated, and one carrying a location.

**Expect**: it may appear rotated, because re-encoding does not carry the orientation flag. That is
FR-026 and it is recorded rather than corrected.

Record: whether it appeared rotated, and confirm the page does not claim to strip metadata
protectively.

## 7 · Two tabs

Open the project page in two tabs. Add a photograph in each.

**Expect**: both survive. Neither tab's photograph replaces the other's. Read the record and confirm
both identifiers are present.

Record: the record's contents after both writes.

## 8 · A caption, and what it is not

Caption a photograph with `<script>alert(1)</script>` and reload.

**Expect**: those literal characters appear, nothing is interpreted, and nothing executes. Then
confirm with a screen reader or the accessibility tree that the photograph's **description comes
from the course's own catalogue** and the caption is read **beside** it rather than in place of it.

Then caption one with nothing but spaces.

**Expect**: treated as no caption; the photograph keeps the course's description.

Record: what the accessibility tree showed for a captioned and an uncaptioned photograph.

## 9 · Removing, and clearing

Remove one photograph.

**Expect**: a confirmation first, then it is gone after a reload, and the others are untouched.

Then clear all progress with photographs in the gallery.

**Expect**: the confirmation says **before** the learner confirms that the photographs will go too.
After confirming, `crafts-course.gallery.v1`, `crafts-course.progress.v2` and
`crafts-course.checkpoints.v1` are all `null` and only `crafts-course.locale` remains.

Record: the confirmation's exact wording, and the keys that remained.

## 10 · Everything finished, and nothing issued

Mark every lesson finished.

**Expect**: the course acknowledges it in plain words and **issues nothing** — no certificate, no
badge, no diploma, no award, no downloadable token. Search the page and the built bytes for an
anchor carrying `download` and confirm the only one in the whole application is spec 008's printable
template.

Record: the acknowledgement's wording in both languages, and what the page offers afterwards.

---

## What this walkthrough establishes that no gate does

| Scenario | What only a person can settle |
| --- | --- |
| 3 | That a reduced photograph is a recognisable picture of what the learner chose |
| 4 | That the three figures are generous enough to be useful and small enough to be safe |
| 5 | That a real browser keeps the photographs, and that the ceiling holds in **that** browser |
| 6 | That the page does not imply a protection re-encoding does not perform |
| 8 | That the course's description is of any use to somebody who cannot see the picture |
| 2, 10 | That no wording reads as a verdict. *"Still to do"* has no digit in it |
